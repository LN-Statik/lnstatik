// Pravý panel rezu: len nastavenia toho, čo je vybraté (22. 12. používateľ: „ak kliknem na spodný pás, vtedy sa otvorí nastavenie spodného pása“); bez výberu to, čo sa dá na väzbu pridať. Údaje a výpis kusov sú vľavo (info.js).
// Vlastník: tento súbor; zvonka riadkyRezu({S, x, D, uprav(m, x, úchop, s, z, chytit), styk(i, koniec, co, v), sumerne (zmeny aj zrkadlovo), vyber: {druh, prut, viac (kľúče viacerých kusov), usek, uchop, opora}, zmenVyplne(fn), zmaz, nastroj, rozmer, zmenRozmer, obnov() (nakresliť panel znova), naUdaj(úchop, údaj, číslo) → podarilo sa (presne.js), lenTento(bool) (zmeny platia len pre túto väzbu, alebo pre všetky s rovnakou značkou)}) → riadky ([] = nie je čo nastaviť).
import {cisloId} from '../model/cisloPrvku.js';
import {h} from '../spolocne/ui.js';
import {pole, dvojica, cast, hodnota, seg, spolocne, prepinac} from '../zakazka/polia.js';
import {castTypu, zmenaTypov, riadkyKusov} from '../zakazka/pravyKrov.js';
import {jePom, idyPom, rozlozId, rozmerPom} from '../model/pomurnica.js';
import {drzOdkvap} from '../model/odkvap.js';
import {spoluS, typyKusa, znackaVazby} from '../model/rovnakeKusy.js';
import {nastavPresah, presahKonca, typVModeli, bezVlastnych, vyskaKusu, zmenVyskuKusu, vybrateKusy, vyskaDreva, zmenVyskyKusov} from './druhy.js';
import {udajeBodu} from './presne.js';
import {TVARY, tvarPasu, nastavTvarPasu} from './tvarPasu.js';
import {platiPre, nastavPlatnost} from './podhladRezu.js';
import {naprotivok, naprotiKusom, osX} from './sumernost.js';
import {vratZmazane} from '../model/zmazaneKusy.js';
import {mm} from './kresba.js';

const KONCE = ['pa', 'pb', 'oa', 'ob', 'ba', 'bb'];      // čo si používateľ nastavil na koncoch prúta (pruty.js)
const PRIDAT = {vaznik: [], krov: ['hambálok', 'klieština', 'väzný trám', 'stĺpik', 'vzpera'], vaznica: ['stĺpik', 'pásik']};
const tl = (t, data, onclick, trieda = 'rp-zmaz') => h('button', {trieda, type: 'button', [data]: '', onclick}, t);
let lenTato = false;      // pomúrnice: meniť len vybratú alebo všetky na podlaží

export function riadkyRezu({S, x, D, uprav, styk, sumerne, vyber, zmenVyplne, zmaz, nastroj, rozmer, zmenRozmer, obnov, naUdaj, lenTento}) {
  const m = S.p.model, vaznik = x.p.typ === 'vaznik', znacka = znackaVazby(x), kusov = spoluS(m, {...x, lenTento: false}).length, typ = znacka + ' · ' + (x.lenTento && kusov > 1 ? '1 z ' : '') + kusov + ' ks', out = [], nastav = druh => castTypu([x.typ], zmenaTypov(S, M => [typVModeli(M, x)]), druh);
  if (kusov > 1) out.push(seg('', x.lenTento ? 'tento' : 'vsetky', [['vsetky', 'Všetky ' + znacka, 'všetky kusy s rovnakou značkou'], ['tento', 'Len tento', 'ostatné rovnaké ostanú, ako sú']], v => lenTento(v === 'tento'), 'data-rozsah-zmeny'));
  const NOVY = {dp: 'Nový kus spodného pásu', hp: 'Nový kus horného pásu', di: 'Nová diagonála', kr: 'Nová krokva', kl: 'Nová klieština 2 ×', prut: 'Nový prút'}[nastroj];
  if (NOVY) return [cast(NOVY), vaznik ? pole('Štandardná výška', rozmer.v, 'mm', v => zmenRozmer({v})) : dvojica('Štandardný rozmer', [['šírka', rozmer.s, s => zmenRozmer({s})], ['výška', rozmer.v, v => zmenRozmer({v})]])];
  const {druh, prut, viac, usek, uchop, opora} = vyber, d = prut != null && x.dreva.find(q => q.i === prut), q = D.uchopy(x, vyber).find(u => u.kluc === (uchop || (druh === 'vaz' ? opora : null))), vaz = druh === 'vaz' && x.tvar.vaznice.find(v => !opora || v.x.p.id === opora);
  if (druh === 'pom') return riadkyPom(S, x, x.tvar.opory, opora, obnov).filter(Boolean);
  if (d) { const p = (x.typ.pruty || [])[prut], daj = k => v => zmenVyplne(P => { const j = sumerne ? naprotivok(P, prut) : -1; P[prut][k] = v; if (j >= 0) P[j][k] = v; }), vyska = p ? p.v : x.typ.di;
    out.push(cast(({hp: 'Horný pás – kus · ', dp: 'Dolný pás – kus · ', di: 'Diagonála · ', krokva: 'Krokva – kus · ', 'klieština': 'Klieština · '}[druh] || 'Prút · ') + typ), vaznik ? pole('Výška', vyska, 'mm', daj('v')) : dvojica('Šírka × výška', [['šírka prúta', (p && p.s) || (druh === 'klieština' ? x.typ.kls : x.typ.ks), daj('s')], ['výška prúta', vyska, daj('v')]])); }
  else if (viac) { const L = vybrateKusy(x, D, vyber), K = sumerne ? [...L, ...naprotiKusom(x, L, osX(x))] : L, vRade = L.every(k => k.i != null), v = spolocne(L, k => vyskaDreva(x, k)), daj = v => S.zmen(M => zmenVyskyKusov(M, x, K, v)); out.push(cast((druh ? D.skupiny.find(s => s[0] === druh)[1] : 'Vybraté kusy') + ' (' + L.length + ') · ' + typ));
    if (vaznik) out.push(pole('Výška', v, 'mm', daj)); else if (vRade) out.push(dvojica('Šírka × výška', [['šírka prútov', spolocne(L, k => (x.typ.pruty[k.i] || {}).s || x.typ.ks), s => zmenVyplne(P => { for (const k of K) P[k.i].s = s; })], ['výška prútov', v, daj]])); }
  else if (druh === 'di') { const jeDi = p => !p.d, P = x.typ.pruty && x.typ.pruty.filter(jeDi); out.push(cast('Diagonály · ' + typ), pole('Výška', P && P.length ? spolocne(P, p => p.v) : x.typ.di, 'mm', v => S.zmen(M => { const t = typVModeli(M, x); t.di = v; if (t.pruty) t.pruty.filter(jeDi).forEach(p => { p.v = v; }); })), ...nastav('vypln')); }
  else if (vaz) out.push(cast('Väznica · ' + vaz.x.typ.id), ...castTypu([vaz.x.typ], zmenaTypov(S, M => typyKusa(M, vaz.x)), 'väznica'));
  else if (druh === 'prút') { const P = (x.typ.pruty || []).filter(p => !p.d), vsetky = fn => zmenVyplne(L => L.filter(p => !p.d).forEach(fn)); if (P.length) out.push(cast('Prúty · ' + typ), dvojica('Šírka × výška', [['šírka prútov', spolocne(P, p => p.s || x.typ.ks), v => vsetky(p => { p.s = v; })], ['výška prútov', spolocne(P, p => p.v), v => vsetky(p => { p.v = v; })]])); }
  else if ((druh === 'hp' || druh === 'dp') && usek != null && x.tvar.vysky[druh].length > 1) out.push(cast((druh === 'hp' ? 'Horný pás' : 'Dolný pás') + ' – kus · ' + typ), pole('Výška kusu', vyskaKusu(x, druh, usek), 'mm', v => S.zmen(M => { zmenVyskuKusu(M, x, druh, usek, v); if (sumerne) zmenVyskuKusu(M, x, druh, x.tvar.vysky[druh].length - 1 - usek, v); })));
  else if (druh) out.push(cast(D.skupiny.find(s => s[0] === druh)[1] + ' · ' + typ), ...nastav(druh));
  else { const R = PRIDAT[x.p.typ].flatMap(k => nastav(k)); if (R.length) out.push(cast(typ), ...R); }
  // tvar celého pásu
  if ((druh === 'dp' || druh === 'hp') && !d) { const T = tvarPasu(x, druh), daj = z => S.zmen(M => nastavTvarPasu(M, x, druh, z)); if (T) { out.push(cast('Tvar pásu'), seg('Tvar', T.tvar, TVARY[druh], v => daj({tvar: v}), 'data-tvar-pasu'));
    if (T.tvar && T.tvar !== 'rovny') out.push(pole('Zdvih', T.zdvih, 'mm', v => daj({zdvih: v}), {min: 1})); if (T.tvar === 'rovina') out.push(pole('Šírka roviny', T.sirka, 'mm', v => daj({sirka: v}), {min: 100})); if (T.tvar === 'obluk') out.push(pole('Počet kusov', T.kusy, '', v => daj({kusy: v}), {min: 4, max: 24})); } }
  if (druh === 'dp' && !d) { const P = platiPre(m, x); if (P) out.push(seg('Platí pre', P.teraz, [['typ', 'Len ' + znacka], ['strecha', 'Celú strechu', P.chyba || 'všetky väzníky, nárožné aj námetky majú spodný pás v jednom tvare – aj v rohu valby']], v => { if (v !== P.teraz && !(v === 'strecha' && P.chyba)) S.zmen(M => nastavPlatnost(M, x, v), true); }, 'data-plati-pre')); }
  if ((druh === 'dp' || druh === 'hp') && !d) out.push(...riadkyKusov(S, x, druh));
  const presne = q ? udajeBodu({x, x0: x, q, kde: [q.s, q.z], os: sumerne ? osX(x) : null}).map(u => pole(u.n, u.v, u.j, v => naUdaj(q, u.k, v), {min: u.min, des: u.j ? 1 : 0})) : [];      // tie isté čísla ako pri bode v ruke
  if (q && q.spoj) return out.concat([cast(q.nazov), ...presne]).filter(Boolean);
  // konce pásov (presah od obrysu stien; prázdne = podľa uloženia strechy)
  if ((druh === 'hp' || druh === 'dp') && !d && x.tvar.presah) { const k = druh[0]; out.push(...[['v', 'Presah vľavo', 0], ['p', 'Presah vpravo', 1]].map(([s, n, i]) => { const vl = presahKonca(x, druh, i); return pole(n, vl == null ? null : vl, 'mm', v => S.zmen(M => { for (const j of sumerne ? [0, 1] : [i]) nastavPresah(M, x, druh, j, v); }), {prazdne: true, min: -1e5, placeholder: mm(x.tvar.presah[k][i])}); })); }
  if (q && !q.vlastnost) { const zmen = (s, z) => S.zmen(M => { uprav(M, x, q, s, z, 0); }), od = x.tvar.W ? x.tvar.W.S0 : x.tvar.S[0]; if (q.kon != null && q.pas !== druh) { const vl = presahKonca(x, q.pas, q.kon); out.push(cast(q.nazov), pole('Presah', vl == null ? null : vl, 'mm', v => S.zmen(M => { for (const j of sumerne ? [0, 1] : [q.kon]) nastavPresah(M, x, q.pas, j, v); }), {prazdne: true, min: -1e5, placeholder: mm(q.presah || 0)})); }
    if (q.kon != null) out.push(presne[1]); else out.push(cast(q.nazov), q.naLome != null || q.cely ? null : pole('Od začiatku', q.s - od, 'mm', v => zmen(od + v, q.z), {min: -1e5}), ...presne);
    if (q.prut) out.push(pole('Nad uložením', q.z - x.tvar.W.z0, 'mm', v => zmen(q.s, x.tvar.W.z0 + v), {min: -1e4})); }
  // pripojenie koncov v uzloch (tie isté voľby ako šípky na prúte)
  if (d && d.styk) { const p = x.typ.pruty && x.typ.pruty[prut], vlastne = p && KONCE.some(k => p[k]); for (const [j, kon] of [[0, 'a'], [1, 'b']]) { const Q = d.styk[kon]; if (!Q) continue; out.push(cast(d.uz[j][1] >= d.uz[1 - j][1] ? 'Horný koniec' : 'Dolný koniec'));
    if (Q.pocet > 1) out.push(seg('Dosadnutie', Q.plny ? 'c' : 'z', [['c', 'Celý', 'celý – dosadne na pás po celej šírke'], ['z', 'Zarezaný', 'zarezaný – ide po boku suseda']], v => styk(prut, kon, 'p', v === 'c'), 'data-styk-' + kon));
    out.push(seg('Uzlom ide', Q.poloha, [['l', 'Hrana', 'ľavá hrana prúta'], ['s', 'Os', 'os prúta'], ['p', 'Hrana', 'pravá hrana prúta']], v => styk(prut, kon, 'o', v), 'data-poloha-' + kon)); if (Q.zarez) out.push(prepinac('Zárez v páse', Q.zarez.je, v => styk(prut, kon, 'z', v))); }
    if (vlastne) out.push(tl('Konce automaticky', 'data-styk-auto', () => { zmenVyplne(P => { const L = [prut, sumerne ? naprotivok(P, prut) : -1].filter(i => i >= 0); for (const i of L) for (const k of KONCE) delete P[i][k]; }); }, 'rp-zmaz rp-naviaz')); }
  if (d || viac) out.push(tl(d ? 'Zmazať prút' : 'Zmazať vybraté (' + viac.length + ')', 'data-zmaz-prut', zmaz)); else if ((druh === 'di' || druh === 'prút') && usek == null) out.push(tl('Zmazať všetky', 'data-zmaz-druh', zmaz)); else if (q && q.vlastny) out.push(tl('Zmazať lom', 'data-zmaz-lom', zmaz));
  if (['hp', 'dp'].includes(druh) && !d) { const k = {hp: ['hl', 'hk', 'hpv', 'hpp', 'hzv', 'hzp'], dp: [...(x.tvar.podhlad ? [] : ['dl', 'vd']), 'dk', 'dpv', 'dpp']}[druh]; if (k.some(z => x.typ[z] != null || x.p[z] != null) || (x.typ.bez || []).some(z => z[0] === druh)) out.push(tl('Pás znova podľa strechy', 'data-pas-auto', () => S.zmen(M => { const t = typVModeli(M, x); k.forEach(z => { delete t[z]; }); bezVlastnych(M, x, k); vratZmazane(t, druh); }), 'rp-zmaz rp-naviaz')); }
  if (x.typ.bez && !druh && !q) out.push(cast('Zmazané kusy · ' + typ), tl('Vrátiť všetky (' + x.typ.bez.length + ')', 'data-vrat-zmazane', () => S.zmen(M => { vratZmazane(typVModeli(M, x)); }), 'rp-zmaz rp-naviaz'));
  const R = out.filter(Boolean); return R.length > (kusov > 1 ? 1 : 0) ? R : [];      // samotný prepínač bez nastavení netreba
}
// pomúrnica pod väzbou: rozmer (len táto / všetky na podlaží) a posun od osi steny; strechy s uložením idú s ňou
function riadkyPom(S, x, O, opora, obnov) {
  const m = S.p.model, P = O.filter(o => o.pom), ids = opora ? [opora] : P.map(o => o.id), pd = x.p.pd, vsetky = M => M.prvky.filter(p => p.typ === 'stena' && p.pd === pd && p.pom).flatMap(idyPom); if (!ids.length) return [hodnota('Pomúrnica', 'nie je')];
  const kus = id => { const {stena, i} = rozlozId(id), w = m.prvky.find(p => p.id === stena); return w && w.pom ? (w.pom.kusy ? w.pom.kusy[i] : w.pom) : null; }, K = ids.filter(jePom).map(kus).filter(Boolean);
  const daj = k => v => S.zmen(M => drzOdkvap(M, () => rozmerPom(M.prvky, lenTato ? ids : vsetky(M), k, v))), w = opora && m.prvky.find(p => p.id === rozlozId(opora).stena), rozsah = v => { lenTato = v === 'tato'; obnov(); };
  return [cast('Pomúrnica' + (opora ? ' ' + cisloId(m.prvky, opora) : '')), seg('', lenTato ? 'tato' : 'vsetky', [['vsetky', 'Všetky', 'všetky na podlaží'], ['tato', ids.length > 1 ? 'Tieto' : 'Táto', 'len vybraté']], rozsah, 'data-rozsah'),
    dvojica('Šírka × výška', [['šírka pomúrnice', spolocne(K, k => k.s), daj('s')], ['výška pomúrnice', spolocne(K, k => k.v), daj('v')]]),
    w && w.pom && !w.pom.kusy ? pole('Posun od osi', w.pom.e || 0, 'mm', v => S.zmen(M => { const p = M.prvky.find(q => q.id === w.id).pom; if (v) p.e = v; else delete p.e; }), {min: -1e4, max: 1e4}) : null];
}
