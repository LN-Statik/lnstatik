// Test jadra prihlásenia proti lokálnemu serveru (wrangler dev --local). Spustenie: npm test (server spustí sám).
// Skúša aj útoky: zlé heslo, zámok, opakovaná výzva, opakovaný kód, cudzí pôvod, podvrhnutý token, veľké telo, zamietnuté zariadenie.
import {kodPre, krokTeraz} from '../src/jadro/totp.js';
import {spustiServer, API, ORIG, HESLO0, HESLO1} from './server.mjs';
const stop = await spustiServer();

let ok = 0, zle = 0; const chk = (n, c, d = '') => { if (c) ok++; else { zle++; console.log('ZLE:', n, d); } };
const b64u = b => Buffer.from(b).toString('base64url');
const req = async (cesta, telo, tok, o = {}) => { const h = {Origin: o.origin || ORIG}; if (telo) h['Content-Type'] = 'application/json'; if (tok) h.Authorization = 'Bearer ' + tok;
  const r = await fetch(API + cesta, {method: telo ? 'POST' : 'GET', headers: h, body: telo ? (typeof telo === 'string' ? telo : JSON.stringify(telo)) : undefined}); let j = {}; try { j = await r.json(); } catch (e) { /* nič */ } return {s: r.status, j}; };
const zariadenie = async () => { const k = await crypto.subtle.generateKey({name: 'ECDSA', namedCurve: 'P-256'}, false, ['sign', 'verify']); const j = await crypto.subtle.exportKey('jwk', k.publicKey);
  return {kluc: {kty: j.kty, crv: j.crv, x: j.x, y: j.y}, async podpis() { const v = (await req('/jadro/vyzva', {})).j.vyzva; return {vyzva: v, kluc: this.kluc, podpis: b64u(await crypto.subtle.sign({name: 'ECDSA', hash: 'SHA-256'}, k.privateKey, new TextEncoder().encode(v)))}; }}; };
const prihlas = async (z, meno, heslo, x = {}) => req('/jadro/prihlasit', Object.assign({meno, heslo}, await z.podpis(), x));
const caka30 = async () => { const k = krokTeraz(); while (krokTeraz() === k) await new Promise(r => setTimeout(r, 500)); };

try {
  chk('zdravie', (await req('/zdravie')).s === 200);
  chk('cudzí pôvod zamietnutý', (await req('/zdravie', null, null, {origin: 'https://zly.example'})).s === 403);
  chk('veľké telo', (await req('/jadro/vyzva', 'x'.repeat(9000))).s >= 400);
  const Z1 = await zariadenie(), Z2 = await zariadenie(), Z3 = await zariadenie();
  // zlé heslo + zámok mena
  chk('zlé heslo', (await prihlas(Z1, 'l.nagy', 'zle-heslo')).s === 401);
  for (let i = 0; i < 5; i++) await prihlas(Z1, 'nikto', 'x');
  chk('zámok po 5 chybách', (await prihlas(Z1, 'nikto', 'x')).s === 429);
  // opakovaná výzva
  { const p = await Z1.podpis(); await req('/jadro/prihlasit', Object.assign({meno: 'l.nagy', heslo: HESLO0}, p)); chk('výzva sa nedá použiť dvakrát', (await req('/jadro/prihlasit', Object.assign({meno: 'l.nagy', heslo: HESLO0}, p))).s === 400); }
  // cudzí podpis
  { const p = await Z1.podpis(); p.kluc = Z2.kluc; chk('podpis iným kľúčom', (await req('/jadro/prihlasit', Object.assign({meno: 'l.nagy', heslo: HESLO0}, p))).s === 400); }
  // prvé prihlásenie → nastavenie appky
  let r = await prihlas(Z1, 'l.nagy', HESLO0); chk('prvé prihlásenie pýta appku', r.j.krok === 'totp-nastav' && /^[A-Z2-7]{32}$/.test(r.j.tajne), JSON.stringify(r.j));
  const T = r.j.tajne, L = r.j.listok;
  { const r2 = await prihlas(Z2, 'l.nagy', HESLO0); chk('QR sa pri ďalšom pokuse nemení', r2.j.krok === 'totp-nastav' && r2.j.tajne === T, r2.j.tajne); }
  chk('zlý kód appky', (await req('/jadro/totp-potvrd', {listok: L, kod: '000000'})).s === 401);
  { const r3 = await req('/jadro/totp-potvrd', {listok: L, kod: await kodPre(T, krokTeraz() - 10)}); chk('kód z posunutého času sa neprijme, ale ohlási posun', r3.s === 401 && /pozadu asi o 5 min/.test(r3.j.chyba), r3.j.chyba); }
  r = await req('/jadro/totp-potvrd', {listok: L, kod: await kodPre(T, krokTeraz())});
  chk('appka nastavená, prvé zariadenie povolené', r.j.krok === 'hotovo' && r.j.token && r.j.zalozne && r.j.zalozne.length === 10, JSON.stringify(r.j));
  let tok1 = r.j.token; const ZAL = r.j.zalozne;
  chk('lístok sa nedá použiť znova', (await req('/jadro/totp-potvrd', {listok: L, kod: await kodPre(T, krokTeraz())})).s === 400);
  r = await req('/jadro/ja', null, tok1); chk('ja + nútená zmena hesla', r.j.login === 'l.nagy' && r.j.zmenaHesla === true, JSON.stringify(r.j));
  chk('projekty zablokované pred zmenou hesla', (await req('/projekty', null, tok1)).s === 403);
  chk('krátke nové heslo', (await req('/jadro/heslo', {stare: HESLO0, nove: 'kratke'}, tok1)).s === 400);
  chk('zmena hesla', (await req('/jadro/heslo', {stare: HESLO0, nove: HESLO1}, tok1)).s === 200);
  r = await req('/projekty', null, tok1); chk('projekty', r.s === 200 && r.j.projekty.length === 2 && r.j.projekty[1].cislo === '26ZK001', JSON.stringify(r.j));
  chk('podvrhnutý token', (await req('/projekty', null, 'A'.repeat(43))).s === 401);
  chk('staré heslo už neplatí', (await prihlas(Z1, 'l.nagy', HESLO0)).s === 401);
  r = await prihlas(Z1, 'l.nagy', HESLO1); chk('známe zariadenie → hneď prihlásený', r.j.krok === 'hotovo', JSON.stringify(r.j)); tok1 = r.j.token;
  // nové zariadenie → kód → čaká na schválenie
  r = await prihlas(Z2, 'l.nagy', HESLO1); chk('nové zariadenie pýta kód', r.j.krok === 'kod', JSON.stringify(r.j));
  chk('nové zariadenie: zlý kód', (await prihlas(Z2, 'l.nagy', HESLO1, {kod: '123456'})).s === 401);
  r = await prihlas(Z2, 'l.nagy', HESLO1, {kod: await kodPre(T, krokTeraz() + 1)}); chk('nové zariadenie čaká', r.j.krok === 'caka' && r.j.listok, JSON.stringify(r.j)); const LC = r.j.listok;
  chk('čakanie – ešte nie', (await req('/jadro/cakanie', Object.assign({listok: LC}, await Z2.podpis()))).j.krok === 'caka');
  chk('čakanie cudzím zariadením', (await req('/jadro/cakanie', Object.assign({listok: LC}, await Z3.podpis()))).s === 400);
  r = await req('/jadro/ja', null, tok1); chk('správca vidí ohlásenie (1 čaká)', r.j.caka === 1, JSON.stringify(r.j));
  r = await req('/jadro/sprava/zariadenia', null, tok1); const z2 = r.j.zariadenia.find(z => z.stav === 'caka'); chk('zoznam zariadení', !!z2 && r.j.zariadenia.some(z => z.toto), JSON.stringify(r.j));
  chk('schválenie bez kódu nejde', (await req('/jadro/sprava/zariadenie', {akcia: 'povolit', pouzivatel: 'l.nagy', id: z2.id, kod: ''}, tok1)).s === 401);
  await caka30();
  { const kod = await kodPre(T, krokTeraz() + 1); chk('schválenie s kódom', (await req('/jadro/sprava/zariadenie', {akcia: 'povolit', pouzivatel: 'l.nagy', id: z2.id, kod}, tok1)).s === 200);
    chk('ten istý kód druhýkrát nejde', (await req('/jadro/sprava/zariadenie', {akcia: 'povolit', pouzivatel: 'l.nagy', id: z2.id, kod}, tok1)).s === 401); }
  r = await req('/jadro/cakanie', Object.assign({listok: LC}, await Z2.podpis())); chk('po schválení prihlásený', r.j.krok === 'hotovo' && r.j.token, JSON.stringify(r.j)); const tok2 = r.j.token;
  // záložný kód: správca si povolí tretie zariadenie hneď
  r = await prihlas(Z3, 'l.nagy', HESLO1, {zalozny: ZAL[0]}); chk('záložný kód povolí zariadenie správcu', r.j.krok === 'hotovo', JSON.stringify(r.j)); const tok3 = r.j.token;
  const Z4 = await zariadenie(); chk('záložný kód druhýkrát nejde', (await prihlas(Z4, 'l.nagy', HESLO1, {zalozny: ZAL[0]})).s === 401);
  // zamietnutie → relácia zariadenia končí
  await caka30(); r = await req('/jadro/sprava/zariadenia', null, tok1); const z3 = r.j.zariadenia.find(z => z.rozhodol === 'zalozny-kod');
  chk('zamietnutie zariadenia', (await req('/jadro/sprava/zariadenie', {akcia: 'zamietnut', pouzivatel: 'l.nagy', id: z3.id, kod: await kodPre(T, krokTeraz() + 1)}, tok1)).s === 200);
  chk('relácia zamietnutého zariadenia neplatí', (await req('/jadro/ja', null, tok3)).s === 401);
  chk('zamietnuté zariadenie sa neprihlási', (await prihlas(Z3, 'l.nagy', HESLO1)).s === 403);
  chk('vlastné zariadenie neodoberie', (await req('/jadro/sprava/zariadenie', {akcia: 'odobrat', pouzivatel: 'l.nagy', id: r.j.zariadenia.find(z => z.toto).id, kod: '000000'}, tok1)).s === 400);
  r = await req('/jadro/sprava/udalosti', null, tok1); chk('záznam udalostí', r.j.udalosti.some(u => u.typ === 'nove-zariadenie') && r.j.udalosti.some(u => u.typ === 'zle-heslo'));
  chk('odhlásenie', (await req('/jadro/odhlasit', {}, tok2)).s === 200 && (await req('/jadro/ja', null, tok2)).s === 401);
  chk('GET na prihlásenie nejde', (await req('/jadro/prihlasit')).s === 405);
} catch (e) { zle++; console.log('CHYBA TESTU', e); }
finally { stop(); }
console.log(`JADRO: OK ${ok} · ZLE ${zle}`); process.exit(zle ? 1 : 0);
