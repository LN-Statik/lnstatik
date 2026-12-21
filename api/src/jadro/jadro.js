// JADRO PRIHLÁSENIA – jediné miesto, ktoré pozná heslá, zariadenia a relácie.
// Používa len vlastnú databázu env.JADRO (nič iné do nej nesiaha). Ostatné časti servera dostanú od jadra len overeného používateľa (overRelaciu).
//
// Postup prihlásenia:
//   1. /jadro/vyzva                → jednorazová výzva (zariadenie ju podpíše svojím kľúčom)
//   2. /jadro/prihlasit            → meno + heslo + podpis zariadenia (+ kód z overovacej appky, keď ho jadro pýta)
//      prvé prihlásenie            → krok 'totp-nastav' (QR pre overovaciu appku) → /jadro/totp-potvrd
//      nové / zmenené zariadenie   → krok 'kod' (kód z appky) → krok 'caka' (čaká na schválenie správcom) → /jadro/cakanie
//      známe schválené zariadenie  → krok 'hotovo' + token relácie
//   3. správca schvaľuje zariadenia v nastaveniach (/jadro/sprava/…), vždy s kódom z overovacej appky
import {token, sha256, nahodne, b64u, rovnake, hesloHash, zasifruj, desifruj} from './krypto.js';
import {base32, over as totpOver, uri as totpUri, posun as totpPosun} from './totp.js';
import {kluc as klucZ, odtlacok, podpisSedi, popis} from './zariadenie.js';

// Hranice jadra (jedno miesto; neskôr v nastaveniach správcu)
export const HRANICE = {
  relaciaMax: 12 * 3600e3,        // relácia platí najviac 12 h
  relaciaNecinnost: 2 * 3600e3,   // bez práce 2 h → odhlásenie
  vyzva: 120e3,                   // výzva na podpis platí 2 min
  listokTotp: 10 * 60e3,          // nastavenie overovacej appky do 10 min
  listokCaka: 30 * 60e3,          // čakanie na schválenie zariadenia 30 min
  pokusyMeno: 5, zamokMeno: 15 * 60e3,     // 5 chýb na meno → zámok 15 min
  pokusyIp: 30, oknoIp: 3600e3, zamokIp: 3600e3,   // 30 chýb z jednej adresy za hodinu → zámok 1 h
  hesloMin: 12,
};

class Chyba extends Error { constructor(stav, sprava) { super(sprava); this.stav = stav; } }
export const chyba = (stav, sprava) => { throw new Chyba(stav, sprava); };
export const jeChyba = e => e instanceof Chyba;
const ZLE = 'Nesprávne meno alebo heslo';
const now = () => Date.now();

// ---------- pomocné ----------
const db = env => env.JADRO;
const udalostSt = (env, pouzivatel, typ, ip, detail = '') => db(env).prepare('INSERT INTO udalosti (cas,pouzivatel,typ,ip,detail) VALUES (?,?,?,?,?)').bind(now(), pouzivatel, typ, ip, String(detail).slice(0, 300));
const udalost = (...a) => udalostSt(...a).run();
const loginOk = s => typeof s === 'string' && /^[a-z0-9._-]{2,40}$/.test(s);
const hesloOk = s => typeof s === 'string' && s.length >= 1 && s.length <= 200;

async function zamknute(env, k) { const r = await db(env).prepare('SELECT zamknute_do FROM pokusy WHERE kluc=?').bind(k).first(); return !!(r && r.zamknute_do > now()); }
async function chybnyPokus(env, k, max, okno, zamok) {
  const r = await db(env).prepare('SELECT pocet, od FROM pokusy WHERE kluc=?').bind(k).first(), t = now();
  const n = r && t - r.od < okno ? r.pocet + 1 : 1, od = r && t - r.od < okno ? r.od : t;
  await db(env).prepare('INSERT INTO pokusy (kluc,pocet,od,zamknute_do) VALUES (?,?,?,?) ON CONFLICT(kluc) DO UPDATE SET pocet=excluded.pocet, od=excluded.od, zamknute_do=excluded.zamknute_do').bind(k, n, od, n >= max ? t + zamok : 0).run();
}
const chybaPrihlasenia = async (env, login, ip) => { if (login) await chybnyPokus(env, 'm:' + login, HRANICE.pokusyMeno, HRANICE.zamokMeno, HRANICE.zamokMeno); await chybnyPokus(env, 'ip:' + ip, HRANICE.pokusyIp, HRANICE.oknoIp, HRANICE.zamokIp); };

// prvý správca z tajných údajov servera (len keď ešte nie je nikto)
async function zabezpecSpravcu(env) {
  const r = await db(env).prepare('SELECT COUNT(*) n FROM pouzivatelia').first(); if (r.n > 0 || !env.ADMIN_PASSWORD || !env.ADMIN_LOGIN) return;
  const sol = b64u(nahodne(16)), h = await hesloHash(env.JADRO_TAJNE, env.ADMIN_PASSWORD, sol);
  await db(env).prepare("INSERT OR IGNORE INTO pouzivatelia (login,meno,rola,heslo_hash,heslo_sol,zmena_hesla,vytvoreny) VALUES (?,?,'spravca',?,?,?,?)").bind(env.ADMIN_LOGIN, env.ADMIN_NAME || env.ADMIN_LOGIN, h, sol, env.ADMIN_PASSWORD.length < HRANICE.hesloMin ? 1 : 0, now()).run();
}

// podpis zariadenia nad jednorazovou výzvou (výzva musí existovať a nevypršať; po použití zmizne) → {kluc, id} alebo chyba
// pred = príkaz, ktorý sa vykoná v tom istom kole s databázou (rýchlosť), kontrola(výsledok) ho vyhodnotí ešte pred výzvou
async function zariadenieZ(env, b, pred = null, kontrola = null) {
  const k = klucZ(b.kluc); if (!k) chyba(400, 'Chýba kľúč zariadenia');
  if (typeof b.vyzva !== 'string' || !/^[A-Za-z0-9_-]{43}$/.test(b.vyzva)) chyba(400, 'Výzva vypršala – skús znova');
  const R = await db(env).batch([...(pred ? [pred] : []), db(env).prepare('DELETE FROM vyzvy WHERE nonce=? RETURNING vyprsi').bind(b.vyzva)]);
  if (kontrola) kontrola(R[0].results);
  const v = R[R.length - 1].results[0]; if (!v || v.vyprsi <= now()) chyba(400, 'Výzva vypršala – skús znova');
  if (!(await podpisSedi(k, b.vyzva, b.podpis))) chyba(400, 'Podpis zariadenia nesedí');
  return {kluc: k, id: await odtlacok(k)};
}

// nová relácia; všetky zápisy (aj „dalsie“ – záznam udalosti a pod.) v jednom kole s databázou
async function novaRelacia(env, login, zar, ip, dalsie = []) {
  const t = token(), cas = now();
  await db(env).batch([...dalsie,
    db(env).prepare('INSERT INTO relacie (token_hash,pouzivatel,zariadenie,vytvorena,posledna,ip) VALUES (?,?,?,?,?,?)').bind(await sha256(t), login, zar, cas, cas, ip),
    db(env).prepare('UPDATE zariadenia SET naposledy=?, ip=? WHERE pouzivatel=? AND id=?').bind(cas, ip, login, zar),
    db(env).prepare('DELETE FROM relacie WHERE vytvorena<? OR posledna<?').bind(cas - HRANICE.relaciaMax, cas - HRANICE.relaciaNecinnost)]);
  return t;
}
async function novyListok(env, ucel, login, zar, data, trvanie) {
  const t = token(); await db(env).prepare('DELETE FROM listky WHERE vyprsi<?').bind(now()).run();
  await db(env).prepare('INSERT INTO listky (token_hash,ucel,pouzivatel,zariadenie,data,vyprsi) VALUES (?,?,?,?,?,?)').bind(await sha256(t), ucel, login, zar, data, now() + trvanie).run(); return t;
}
async function listok(env, t, ucel) { if (typeof t !== 'string' || !/^[A-Za-z0-9_-]{43}$/.test(t)) return null; const r = await db(env).prepare('SELECT * FROM listky WHERE token_hash=? AND ucel=?').bind(await sha256(t), ucel).first(); return r && r.vyprsi > now() ? r : null; }

// záložný kód: XXXX-XXXX (bez zameniteľných znakov)
const ZK = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const zaloznyKod = () => { const b = nahodne(8); let s = ''; for (let i = 0; i < 8; i++) s += ZK[b[i] % ZK.length]; return s.slice(0, 4) + '-' + s.slice(4); };
async function pouziZalozny(env, login, kod) {
  if (typeof kod !== 'string') return false; const k = kod.toUpperCase().replace(/[^A-Z0-9]/g, ''); if (k.length !== 8) return false;
  const h = await sha256(env.JADRO_TAJNE + '|zk|' + k.slice(0, 4) + '-' + k.slice(4));
  const r = await db(env).prepare('UPDATE zalozne_kody SET pouzity=? WHERE pouzivatel=? AND kod_hash=? AND pouzity IS NULL RETURNING kod_hash').bind(now(), login, h).first(); return !!r;
}
async function kodSedi(env, u, kod) {
  if (!u.totp_tajne) return false; const k = await totpOver(await desifruj(env.JADRO_TAJNE, u.totp_tajne), kod, u.totp_posledny); if (!k) return false;
  const r = await db(env).prepare('UPDATE pouzivatelia SET totp_posledny=? WHERE login=? AND totp_posledny<? RETURNING login').bind(k, u.login, k).first(); return !!r;   // ten istý kód nejde použiť dvakrát
}

// rozhodnutie o zariadení po overení hesla (a pri prvom prihlásení po nastavení appky)
// zPred = stav zariadenia, ak už je načítaný; dalsie = zápisy, ktoré sa majú vykonať v každej vetve (spolu s reláciou, ak vznikne)
async function krokZariadenia(env, u, zar, b, ip, ua, kraj, pouzitKod, zPred, dalsie = []) {
  const z = zPred !== undefined ? zPred : await db(env).prepare('SELECT stav FROM zariadenia WHERE pouzivatel=? AND id=?').bind(u.login, zar.id).first();
  if (z && z.stav === 'povolene') return {krok: 'hotovo', token: await novaRelacia(env, u.login, zar.id, ip, [...dalsie, udalostSt(env, u.login, 'prihlasenie', ip, popis(ua))])};
  if (dalsie.length) await db(env).batch(dalsie);
  if (z && z.stav === 'zamietnute') { await udalost(env, u.login, 'zamietnute-zariadenie', ip, popis(ua)); chyba(403, 'Toto zariadenie bolo zamietnuté. Kontaktuj správcu.'); }
  // nové zariadenie: najprv kód z overovacej appky (alebo záložný kód), aby žiadosť nemohol poslať niekto len s heslom
  let zal = false;
  if (!pouzitKod) { if (b.zalozny) zal = await pouziZalozny(env, u.login, b.zalozny); else if (b.kod) pouzitKod = await kodSedi(env, u, b.kod);
    if (!pouzitKod && !zal) { if (b.kod || b.zalozny) { await chybaPrihlasenia(env, u.login, ip); chyba(401, 'Kód nesedí'); } return {krok: 'kod'}; } }
  const prve = !(await db(env).prepare("SELECT 1 FROM zariadenia WHERE stav='povolene' LIMIT 1").first());   // úplne prvé zariadenie v systéme (správca pri spustení)
  const stav = prve || (zal && u.rola === 'spravca') ? 'povolene' : 'caka';   // správca si nové zariadenie povolí záložným kódom; inak schvaľuje správca
  await db(env).prepare('INSERT INTO zariadenia (pouzivatel,id,kluc,stav,popis,ip,krajina,vytvorene,rozhodnute,rozhodol) VALUES (?,?,?,?,?,?,?,?,?,?) ON CONFLICT(pouzivatel,id) DO UPDATE SET stav=excluded.stav, ip=excluded.ip').bind(u.login, zar.id, JSON.stringify(zar.kluc), stav, popis(ua), ip, kraj, now(), stav === 'povolene' ? now() : null, stav === 'povolene' ? (prve ? 'prve-zariadenie' : 'zalozny-kod') : null).run();
  if (stav === 'povolene') { await udalost(env, u.login, prve ? 'prve-zariadenie' : 'zariadenie-zaloznym-kodom', ip, popis(ua)); return {krok: 'hotovo', token: await novaRelacia(env, u.login, zar.id, ip)}; }
  await udalost(env, u.login, 'nove-zariadenie', ip, popis(ua) + (kraj ? ' · ' + kraj : ''));
  return {krok: 'caka', listok: await novyListok(env, 'caka', u.login, zar.id, '', HRANICE.listokCaka)};
}

// ---------- overenie relácie pre ostatné časti servera ----------
export async function overRelaciu(req, env) {
  const a = req.headers.get('Authorization') || '', m = /^Bearer ([A-Za-z0-9_-]{43})$/.exec(a); if (!m) return null;
  const r = await db(env).prepare("SELECT r.token_hash, r.posledna, r.vytvorena, r.zariadenie, u.login, u.meno, u.rola, u.zmena_hesla, u.aktivny, z.stav FROM relacie r JOIN pouzivatelia u ON u.login=r.pouzivatel LEFT JOIN zariadenia z ON z.pouzivatel=r.pouzivatel AND z.id=r.zariadenie WHERE r.token_hash=?").bind(await sha256(m[1])).first();
  const t = now(); if (!r) return null;
  if (!r.aktivny || r.stav !== 'povolene' || t - r.vytvorena > HRANICE.relaciaMax || t - r.posledna > HRANICE.relaciaNecinnost) { await db(env).prepare('DELETE FROM relacie WHERE token_hash=?').bind(r.token_hash).run(); return null; }
  if (t - r.posledna > 60e3) await db(env).prepare('UPDATE relacie SET posledna=? WHERE token_hash=?').bind(t, r.token_hash).run();
  return {login: r.login, meno: r.meno, rola: r.rola, spravca: r.rola === 'spravca', zmenaHesla: !!r.zmena_hesla, zariadenie: r.zariadenie, th: r.token_hash};
}

// ---------- požiadavky /jadro/… ----------
export async function jadro(req, env, cesta, b, ip, kraj) {
  const ua = req.headers.get('User-Agent') || '', m = req.method;
  if (m !== 'POST' && !(m === 'GET' && (cesta === '/jadro/ja' || cesta.startsWith('/jadro/sprava/')))) chyba(405, 'Nepovolená metóda');

  if (cesta === '/jadro/vyzva') { if (await zamknute(env, 'ip:' + ip)) chyba(429, 'Priveľa pokusov – skús neskôr');
    const n = token(); await db(env).prepare('DELETE FROM vyzvy WHERE vyprsi<?').bind(now()).run(); await db(env).prepare('INSERT INTO vyzvy (nonce,vyprsi) VALUES (?,?)').bind(n, now() + HRANICE.vyzva).run(); return {vyzva: n}; }

  if (cesta === '/jadro/prihlasit') {
    const login = String(b.meno || '').trim().toLowerCase(); if (!loginOk(login) || !hesloOk(b.heslo)) chyba(401, ZLE);
    // rýchlo: zámok + výzva v jednom kole, používateľ + zariadenie v druhom, zápisy v treťom (21. 12. používateľ: „pár sekúnd, kým prejde na načítavanie“)
    const zar = await zariadenieZ(env, b, db(env).prepare('SELECT 1 x FROM pokusy WHERE kluc IN (?,?) AND zamknute_do>? LIMIT 1').bind('ip:' + ip, 'm:' + login, now()), r => { if (r.length) chyba(429, 'Priveľa pokusov – skús neskôr'); });
    const [ru, rz] = await db(env).batch([db(env).prepare('SELECT * FROM pouzivatelia WHERE login=?').bind(login), db(env).prepare('SELECT stav FROM zariadenia WHERE pouzivatel=? AND id=?').bind(login, zar.id)]);
    let u = ru.results[0] || null; const zPred = rz.results[0] || null;
    if (!u) { await zabezpecSpravcu(env); u = await db(env).prepare('SELECT * FROM pouzivatelia WHERE login=?').bind(login).first(); }      // prvý správca vznikne len pri úplne prázdnej databáze
    const h = await hesloHash(env.JADRO_TAJNE, b.heslo, u ? u.heslo_sol : 'AAAAAAAAAAAAAAAAAAAAAA');   // aj pre neexistujúce meno rovnaká práca (čas neprezradí, či meno existuje)
    if (!u || !u.aktivny || !rovnake(h, u.heslo_hash)) { await chybaPrihlasenia(env, login, ip); await udalost(env, login, 'zle-heslo', ip, popis(ua)); chyba(401, ZLE); }
    const vycisti = db(env).prepare('DELETE FROM pokusy WHERE kluc=?').bind('m:' + login);
    if (!u.totp_tajne) { await vycisti.run();   // prvé prihlásenie: nastaviť overovaciu appku
      // QR je pri každom pokuse ten istý (vytvorí sa raz), aby v mobile nevznikali ďalšie kontá – zmení sa až po potvrdení
      let tz = u.totp_nove; if (!tz) { tz = await zasifruj(env.JADRO_TAJNE, base32(nahodne(20))); await db(env).prepare('UPDATE pouzivatelia SET totp_nove=? WHERE login=? AND totp_nove IS NULL').bind(tz, login).run(); tz = (await db(env).prepare('SELECT totp_nove FROM pouzivatelia WHERE login=?').bind(login).first()).totp_nove; }
      const t32 = await desifruj(env.JADRO_TAJNE, tz); return {krok: 'totp-nastav', listok: await novyListok(env, 'totp', login, zar.id, JSON.stringify({t: tz, k: zar.kluc}), HRANICE.listokTotp), tajne: t32, uri: totpUri(t32, login)}; }
    return krokZariadenia(env, u, zar, b, ip, ua, kraj, false, zPred, [vycisti]);
  }

  if (cesta === '/jadro/totp-potvrd') {
    const L = await listok(env, b.listok, 'totp'); if (!L) chyba(400, 'Nastavenie vypršalo – prihlás sa znova');
    if (await zamknute(env, 'm:' + L.pouzivatel)) chyba(429, 'Priveľa pokusov – skús neskôr');
    const d = JSON.parse(L.data), t32 = await desifruj(env.JADRO_TAJNE, d.t), k = await totpOver(t32, b.kod, 0);
    if (!k) { await chybaPrihlasenia(env, L.pouzivatel, ip); const p = await totpPosun(t32, b.kod); chyba(401, p != null ? `Kód je z iného času – hodiny v mobile idú ${p > 0 ? 'napred' : 'pozadu'} asi o ${Math.abs(p)} min. Zapni v mobile automatický čas a skús znova.` : 'Kód nesedí – v appke použi položku LNStatik z tohto QR kódu (staré zmaž) a skús znova'); }
    await db(env).prepare('DELETE FROM listky WHERE token_hash=?').bind(L.token_hash).run();
    await db(env).prepare('UPDATE pouzivatelia SET totp_tajne=?, totp_posledny=?, totp_nove=NULL WHERE login=? AND totp_tajne IS NULL').bind(d.t, k, L.pouzivatel).run();
    const kody = Array.from({length: 10}, zaloznyKod); await db(env).prepare('DELETE FROM zalozne_kody WHERE pouzivatel=?').bind(L.pouzivatel).run();
    for (const c of kody) await db(env).prepare('INSERT INTO zalozne_kody (pouzivatel,kod_hash) VALUES (?,?)').bind(L.pouzivatel, await sha256(env.JADRO_TAJNE + '|zk|' + c)).run();
    await udalost(env, L.pouzivatel, 'totp-nastavene', ip, popis(ua));
    const u = await db(env).prepare('SELECT * FROM pouzivatelia WHERE login=?').bind(L.pouzivatel).first();
    const r = await krokZariadenia(env, u, {id: L.zariadenie, kluc: d.k}, b, ip, ua, kraj, true); return Object.assign(r, {zalozne: kody});
  }

  if (cesta === '/jadro/cakanie') {   // zariadenie sa pýta, či ho správca už schválil (musí sa preukázať podpisom)
    const L = await listok(env, b.listok, 'caka'); if (!L) chyba(400, 'Čakanie vypršalo – prihlás sa znova');
    const zar = await zariadenieZ(env, b); if (zar.id !== L.zariadenie) chyba(400, 'Iné zariadenie');
    const z = await db(env).prepare('SELECT stav FROM zariadenia WHERE pouzivatel=? AND id=?').bind(L.pouzivatel, zar.id).first();
    if (z && z.stav === 'povolene') { await db(env).prepare('DELETE FROM listky WHERE token_hash=?').bind(L.token_hash).run(); await udalost(env, L.pouzivatel, 'prihlasenie', ip, popis(ua)); return {krok: 'hotovo', token: await novaRelacia(env, L.pouzivatel, zar.id, ip)}; }
    if (!z || z.stav === 'zamietnute') { await db(env).prepare('DELETE FROM listky WHERE token_hash=?').bind(L.token_hash).run(); chyba(403, 'Správca zariadenie zamietol'); }
    return {krok: 'caka'};
  }

  // --- odtiaľto len s platnou reláciou ---
  const u = await overRelaciu(req, env); if (!u) chyba(401, 'Prihlásenie vypršalo');
  if (cesta === '/jadro/ja') return {login: u.login, meno: u.meno, rola: u.rola, zmenaHesla: u.zmenaHesla, caka: u.spravca ? (await db(env).prepare("SELECT COUNT(*) n FROM zariadenia WHERE stav='caka'").first()).n : 0};
  if (cesta === '/jadro/odhlasit') { await db(env).prepare('DELETE FROM relacie WHERE token_hash=?').bind(u.th).run(); await udalost(env, u.login, 'odhlasenie', ip); return {ok: true}; }
  if (cesta === '/jadro/heslo') {
    if (!hesloOk(b.nove) || b.nove.length < HRANICE.hesloMin) chyba(400, 'Nové heslo musí mať aspoň ' + HRANICE.hesloMin + ' znakov');
    const p = await db(env).prepare('SELECT heslo_hash, heslo_sol FROM pouzivatelia WHERE login=?').bind(u.login).first();
    if (!hesloOk(b.stare) || !rovnake(await hesloHash(env.JADRO_TAJNE, b.stare, p.heslo_sol), p.heslo_hash)) { await chybaPrihlasenia(env, u.login, ip); chyba(401, 'Súčasné heslo nesedí'); }
    if (b.stare === b.nove) chyba(400, 'Nové heslo musí byť iné');
    const sol = b64u(nahodne(16)); await db(env).prepare('UPDATE pouzivatelia SET heslo_hash=?, heslo_sol=?, zmena_hesla=0 WHERE login=?').bind(await hesloHash(env.JADRO_TAJNE, b.nove, sol), sol, u.login).run();
    await db(env).prepare('DELETE FROM relacie WHERE pouzivatel=? AND token_hash<>?').bind(u.login, u.th).run(); await udalost(env, u.login, 'zmena-hesla', ip); return {ok: true};
  }
  if (u.zmenaHesla) chyba(403, 'Najprv si zmeň heslo');

  // --- správa (len správca) ---
  if (cesta.startsWith('/jadro/sprava/')) {
    if (!u.spravca) chyba(403, 'Len pre správcu');
    if (cesta === '/jadro/sprava/zariadenia' && m === 'GET') { const rs = await db(env).prepare('SELECT pouzivatel,id,stav,popis,ip,krajina,vytvorene,rozhodnute,rozhodol,naposledy FROM zariadenia ORDER BY (stav=\'caka\') DESC, vytvorene DESC LIMIT 200').all(); return {zariadenia: rs.results.map(z => Object.assign(z, {toto: z.pouzivatel === u.login && z.id === u.zariadenie}))}; }
    if (cesta === '/jadro/sprava/udalosti' && m === 'GET') { const rs = await db(env).prepare('SELECT cas,pouzivatel,typ,ip,detail FROM udalosti ORDER BY id DESC LIMIT 100').all(); return {udalosti: rs.results}; }
    if (cesta === '/jadro/sprava/zariadenie' && m === 'POST') {
      const akcia = b.akcia; if (!['povolit', 'zamietnut', 'odobrat'].includes(akcia) || !loginOk(b.pouzivatel) || typeof b.id !== 'string' || b.id.length > 60) chyba(400, 'Zlá požiadavka');
      if (b.pouzivatel === u.login && b.id === u.zariadenie && akcia !== 'povolit') chyba(400, 'Zariadenie, na ktorom práve si, takto neodoberieš');
      const ja = await db(env).prepare('SELECT * FROM pouzivatelia WHERE login=?').bind(u.login).first();
      if (await zamknute(env, 'm:' + u.login)) chyba(429, 'Priveľa pokusov – skús neskôr');
      if (!(await kodSedi(env, ja, b.kod))) { await chybaPrihlasenia(env, u.login, ip); chyba(401, 'Kód z overovacej appky nesedí'); }   // každé rozhodnutie potvrdené kódom
      if (akcia === 'odobrat') await db(env).prepare('DELETE FROM zariadenia WHERE pouzivatel=? AND id=?').bind(b.pouzivatel, b.id).run();
      else await db(env).prepare('UPDATE zariadenia SET stav=?, rozhodnute=?, rozhodol=? WHERE pouzivatel=? AND id=?').bind(akcia === 'povolit' ? 'povolene' : 'zamietnute', now(), u.login, b.pouzivatel, b.id).run();
      if (akcia !== 'povolit') await db(env).prepare('DELETE FROM relacie WHERE pouzivatel=? AND zariadenie=?').bind(b.pouzivatel, b.id).run();
      await udalost(env, u.login, 'zariadenie-' + akcia, ip, b.pouzivatel + ' · ' + b.id.slice(0, 8)); return {ok: true};
    }
  }
  chyba(404, 'Neznáma požiadavka');
}
