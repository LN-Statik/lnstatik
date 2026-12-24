// Úpravy vlastného detailu rohu a styku: pridať, posunúť, otočiť, zmeniť rozmer a zmazať kus. Kus si pamätá, od čoho sa meria – keď ho posuniem k hrane iného kusa alebo k druhej stene, meria sa odvtedy od nej a detail sedí aj na iných hrúbkach.
//   (24. 12. používateľ: „chcem si vedieť tvoriť vlastné.. upraviť existujúce.. vedieť, ako fungujú veci“)
// Vlastník: tento súbor (čistý výpočet, vstup nemení); zvonka – K = kusy detailu, D = {druh: 'roh' | 'styk', T: [typ steny 1, typ steny 2]}:
//   miesta(K, D, st, i?) → [{r, h?, s (mm na stene), zn (smer, kam ide kladné číslo), nazov}…] (od čoho sa dá merať), kdeJe(K, D, i) → {od, w, n} | null, merane(K, D, i) → [{co: 'od' | 'po' | 'str', m (zápis), M (miesto), X (kde je hrana kusa), d (mm)}…],
//   chyt(K, D, st, s0, w, dosah, i?) → {s0, co, m, nazov} | null (hrana kusa na dosah niektorého miesta), posun(K, D, i, s0, chytene?) → K, tahajKraj(K, D, i, 'l' | 'p', s, chytene?) → K, zmenMiesto(K, D, i, co, zápis | null) → K, pridaj(K, D, {st, co, …}, s0, chytene?) → {K, i}, otoc(K, i) → K, lezi(kus) → naležato?, zmaz(K, D, i) → K, uprav(K, i, zmeny (null = preč)) → K,
//   kopiaDetailu(druh, kľúč, typy, T) → K (hotový detail pripravený na úpravu).
import {zostav, presah, novyKus} from './detailSteny.js';
import {miery} from './podorysDetailu.js';
import {kusyDetailu} from './rohySteny.js';
import * as OS from './osKusa.js';

const E = 0.5, kop = q => JSON.parse(JSON.stringify(q)), M = (D, st) => st === 1 ? miery(D.T[0], D.T[1].h) : miery(D.T[1], D.T[0].h);
const NAZVY = {kraj: 'kraj steny', stena: 'druhá stena', os: 'os steny', lic1: 'ľavé líce', lic2: 'pravé líce'}, STRANY = ['od', 'po', 'str'], S_PRESAHOM = ['stena', 'lic1', 'lic2'];
export const lezi = k => k.v != null, cislo = (K, i) => K.findIndex(k => k.i === i) + 1;

export function kdeJe(K, D, i) { const k = K.find(q => q.i === i); if (!k) return null; const Q = zostav(K, k.st, M(D, k.st)).filter(q => q.i === i); return Q.length ? {od: Math.min(...Q.map(q => q.od)), w: Q.reduce((s, q) => s + q.w, 0), n: Q.length} : null; }
// meria sa kus j (aj cez iné kusy) od kusa i?
const zavisi = (K, j, i, prejdene = new Set()) => { if (j === i) return true; if (prejdene.has(j)) return false; prejdene.add(j); const k = K.find(q => q.i === j); return !!k && STRANY.some(m => k[m] && typeof k[m].r === 'number' && zavisi(K, k[m].r, i, prejdene)); };
export function miesta(K, D, st, i = null) {
  const m = M(D, st), pevne = st === 2 ? [['kraj', 0, 1]] : D.druh === 'roh' ? [['kraj', 0, 1], ['stena', m.t2, 1]] : [['lic1', -m.t2 / 2, -1], ['os', 0, 1], ['lic2', m.t2 / 2, 1]];
  return [...pevne.map(([r, s, zn]) => ({r, s, zn, nazov: NAZVY[r]})), ...K.filter(k => k.st === st && k.co !== 'rozpery' && (i == null || !zavisi(K, k.i, i))).flatMap(k => { const q = kdeJe(K, D, k.i); return q ? [{r: k.i, h: 'l', s: q.od, zn: -1, nazov: 'kus ' + cislo(K, k.i)}, {r: k.i, h: 'p', s: q.od + q.w, zn: 1, nazov: 'kus ' + cislo(K, k.i)}] : []; })];
}
// os steny pre kus i (osKusa.js); drevo pre dosku má presah vedľa druhej steny – aj tam sa kus chytí
function os(K, D, st, i = null) {
  const m = M(D, st), L = miesta(K, D, st, i), k = i == null ? null : K.find(q => q.i === i), v = k && (typeof k.w === 'string' ? m[k.w] : k.w), p = presah(m.b);
  return {strany: STRANY, w: 'w', L, ine: L.filter(N => S_PRESAHOM.includes(N.r)).map(N => ({N, o: 'presah', s: N.s + N.zn * p, nazov: N.nazov + ' + ' + p})), q: k && kdeJe(K, D, i), w1: v * (k && k.n === 'typ' ? m.tn : k && typeof k.n === 'number' ? k.n : 1), zaklad: m.b};
}
const osKusa = (K, D, i) => os(K, D, K.find(k => k.i === i).st, i), zmen = (K, i, fn) => K.map(k => k.i === i ? fn(k) : kop(k));
export const merane = (K, D, i) => OS.merane(K.find(k => k.i === i), osKusa(K, D, i));
export const chyt = (K, D, st, s0, w, dosah, i = null, strany = undefined) => OS.chyt(os(K, D, st, i), s0, w, dosah, strany);
export const posun = (K, D, i, s0, chytene = null) => kdeJe(K, D, i) ? zmen(K, i, k => OS.posun(k, osKusa(K, D, i), s0, chytene)) : K;
export const tahajKraj = (K, D, i, strana, s, chytene = null) => kdeJe(K, D, i) ? zmen(K, i, k => OS.tahajKraj(k, osKusa(K, D, i), strana === 'l' ? 0 : 1, s, chytene)) : K;
export const zmenMiesto = (K, D, i, co, m) => zmen(K, i, k => OS.zmenMiesto(k, osKusa(K, D, i), co, m));
export function pridaj(K, D, udaje, s0, chytene = null) {
  const k = novyKus(K, {w: 'b', ...udaje}), N = miesta(K, D, k.st).filter(a => typeof a.r === 'string').sort((a, b) => Math.abs(a.s - s0) - Math.abs(b.s - s0))[0]; if (chytene) k[chytene.co] = chytene.m; else if (!k.od && !k.po) k.od = OS.zapis(N, (s0 - N.s) * N.zn); return {K: kop(K).concat([k]), i: k.i};
}
// na výšku (šírka stĺpika po stene, celá hrúbka) ↔ naležato (hĺbka stĺpika po stene, pri vnútornom líci)
export const otoc = (K, i) => zmen(K, i, k0 => { const k = kop(k0); if (lezi(k)) { delete k.v; delete k.l; delete k.lo; if (k.w === 'h') k.w = 'b'; } else { k.v = 'b'; k.l = k.l || 'dnu'; if (k.w === 'b') k.w = 'h'; } return k; });
export const uprav = (K, i, zmeny) => zmen(K, i, k0 => { const k = kop(k0); for (const [c, v] of Object.entries(zmeny)) if (v == null || v === '') delete k[c]; else k[c] = v; if (k.w == null && !(k.od && k.po)) k.w = 'b'; return k; });
// zmazaný kus: čo sa meralo od neho, ostane na mieste a meria sa od najbližšieho pevného miesta
export const zmaz = (K, D, i) => { const L = K.filter(k => k.i !== i); return L.map(k => OS.premeraj(k, osKusa(K, D, k.i), i, miesta(L, D, k.st).filter(a => typeof a.r === 'string'))); };

// hotový detail ako vlastný: kusy ostanú tie isté; pri hranole sú stĺpiky, ktoré k nemu pridáva pripojená stena, zapísané rovno v detaile
export function kopiaDetailu(druh, kluc, typy, T) {
  const K = kop(kusyDetailu(druh, kluc, typy)); if (druh !== 'roh' || kluc !== 'hranol') return K; const [A] = T, chyba = A.tn - Math.max(1, Math.floor((A.roh + E) / A.b)); return chyba > 0 ? [K[0], {i: 2, st: 1, co: 'stlpik', od: {r: 1, h: 'p'}, w: 'b', ...(chyba > 1 ? {n: chyba} : {})}, ...K.slice(1)] : K;
}
