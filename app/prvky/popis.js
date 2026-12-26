// Popis na ploche (23. 12. používateľ: „vytvor automatické popisovanie podľa prvkov… ak kliknem na veniec, nech vie, že to je veniec, a dá mi k tomu príslušné označenie“): prvý klik na prvok = šípka a hneď vie, čo to je; druhý klik = miesto textu a je hotovo. Mimo prvkov sa text napíše rukou.
//   Tab prepína, čo sa popíše (stena → veniec → základ → skladba… → vlastný text). Text sa neprekryje s iným textom ani kótou – posunie sa na najbližšie voľné miesto. Texty: model/oznacenie.js.
// Vlastník: tento súbor; zvonka POPIS_UI (len nástroj, popis je prvok kresby).
import {noveId} from '../projekt/model.js';
import {seg, dole} from '../zakazka/polia.js';
import {castiPrvku, idPrvku, oznacovac, CASTI} from '../model/oznacenie.js';
import {prekazkyKresby, volneMiesto} from '../model/miestoPopisu.js';
import {jeKresba} from '../model/kresba.js';
import {jeCast, rozlozCast} from '../model/liatyBeton.js';

const VLASTNY = {id: null, c: null}, PRIESVITNE = new Set(['stena', 'sdoska']), ZAROVNAJ = 10;      // px: koleno sa zarovná s kolenom iného popisu
let K0 = null, posledna = null;      // kandidáti pod šípkou {kluc, L, i}; naposledy vybraná časť sa ponúkne prvá
// čo je pod kurzorom, v poradí: to, čo by klik vybral (veniec, ktorý vidno v priesvitnej stene, skôr ako stena), potom ostatné zhora nadol
function kandidati(c) {
  const prvy = c.teleso(), H = c.zasahy(), vaha = h => (h.id === prvy ? (PRIESVITNE.has(h.druh) ? 0.5 : 0) : h.strecha ? 3 : h.pod ? 2 : 1), L = []; for (const h of [...(prvy && !H.some(h => h.id === prvy) ? [{id: prvy, druh: null}] : []), ...H.map((h, i) => ({h, i})).sort((a, b) => vaha(a.h) - vaha(b.h) || a.i - b.i).map(x => x.h)]) {
    const id = idPrvku(h.id), i = jeCast(h.id) ? rozlozCast(h.id).i : 0; for (const cast of castiPrvku(c.m, id, h.druh)) { const q = cast === 'stena' && id.includes(':') ? id.split(':')[0] : id; if (!L.some(x => x.id === q && x.c === cast)) L.push({id: q, c: cast, ...(i && (cast === 'veniec' || cast === 'zaklad') ? {i} : {})}); } }
  return [...L, VLASTNY];
}
// v pôdoryse, kde stena zakrýva svoj veniec aj základ, ide prvá naposledy vybraná časť – popisujem všetky vence za sebou bez Tab
function poslednaPrva(L) { if (L[0].c === 'otvor' && posledna !== 'preklad') return L; const i = L.findIndex(x => x.c === posledna && x.id && x.id.split(':')[0] === L[0].id.split(':')[0]); return i > 0 ? [L[i], ...L.filter((_, j) => j !== i)] : L; }
// rozpracovaný popis: kým nie je šípka, kandidáti sa hľadajú pri každom pohybe; Tab ostáva, kým je pod kurzorom to isté
function navrh(c, body, K) {
  if (!body.length) { const L = kandidati(c), kluc = L.map(x => x.id + x.c).join(); if (!K0 || K0.kluc !== kluc) K0 = {kluc, L: c.pohlad === '2d' ? poslednaPrva(L) : L, i: 0}; const e = K0.L[K0.i], t = e.id && oznacovac(c.m)(e), h = c.pohlad === '3d' && e.id && c.zasahy()[0]; return {ids: [], nad: e.id, bod: (h ? h.bod : K).slice(0, 2).map(Math.round), popis: (t ? t.split('\n')[0] : 'vlastný text') + (L.length > 1 ? ' · Tab' : '')}; }
  const a = body[0], e = K0 ? K0.L[K0.i] : VLASTNY; if (!e.id) return {pisat: true, popis: 'vlastný text'};
  const o = {...c.K.moznosti.kresba}; delete o.vypln;      // výplň majú len uzavreté tvary
  const t = oznacovac(c.m)({...e, k: c.o.kratky}), P = c.m.prvky.filter(p => jeKresba(p) && p.pd === c.pd.id && c.Z.viditelny(p, 'text')), mm = c.naMm(ZAROVNAJ), X = K.slice(0, 2);
  for (const i of [0, 1]) { const q = P.filter(p => p.typ === 'popis').map(p => p.body[1][i]).filter(v => Math.abs(v - X[i]) < mm).sort((p, q) => Math.abs(p - X[i]) - Math.abs(q - X[i]))[0]; if (q != null) X[i] = q; }
  const k = volneMiesto({a, K: X, t, vp: o.vp, prekazky: prekazkyKresby(P)}).map(Math.round), id = noveId(c.m.prvky, 't');
  return {prvky: c.m.prvky.concat([{id, typ: 'popis', pd: c.pd.id, hl: c.hl.id, ur: c.Z.ur(), ...o, body: [a, k], t, e: {id: e.id, c: e.c, ...(e.i ? {i: e.i} : {}), ...(c.o.kratky ? {k: true} : {})}, ...(c.pohlad === '3d' ? {v3d: true} : {})}]), ids: [], nad: e.id, hotovo: true, popis: CASTI[e.c] + (K0.L.length > 1 ? ' · Tab' : '')};
}
export const POPIS_UI = {typ: 'popis', nazov: 'Popis', nastroje: {popis: {
  moznosti: {kratky: false}, volny: true, bezCiary: true, navrh, tab() { if (K0) { K0.i = (K0.i + 1) % K0.L.length; posledna = K0.L[K0.i].c; } },
  panel: c => [dole(seg('Znenie', c.o.kratky ? 'kratke' : 'cele', [['cele', 'Celé'], ['kratke', 'Krátke']], v => c.K.nastav(M => { M.popis.kratky = v === 'kratke'; }), 'data-oznacenie'))],
}}};
