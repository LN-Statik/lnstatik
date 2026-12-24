// Kam sa okno alebo dvere na stenu zmestia a od čoho sa merajú: od rohu líca, od priečnej steny alebo od susedného otvoru – na tej strane steny, kde je kurzor.
//   Tá istá funkcia (osad) dáva miesto pri vkladaní aj pri ťahaní – čo vidno v náhľade, to sa uloží.
// Vlastník: tento súbor; zvonka stenaPod(steny, {o, d} lúč v mm, zPod(w), dosah) → {w, s (po stene od bodu a), strana (1 vľavo | −1 vpravo od smeru a → b; pri meraní 0 = po ráme steny)} | null,
//   miesto(prvky, typy, podlazia, w) → M (rozsah steny, okraje pre stojky a líca – pre ďalšie funkcie), osad(M, o, s, {krok, strana, stred (mm, na ktoré sa chytí stredu; 0 = nechytá sa), useky}) → {s, pri (čoho sa chytil: 'v strede'…) | null} | null (nezmestí sa), usekyLica(M, s, strana, n) → [{s, co: 'stred' (úseku) | 'delenie'}…] (časť líca medzi rohmi a priečnymi stenami rozdelená na n rovnakých úsekov), odstupy(M, o, strana) → {l, p} po {s (odkiaľ), d (vzdialenosť), co: 'roh' | 'stena' | 'otvor'}, potiahni(M, o, k, s, {krok, strana, stred, presne}) → {s, w} (ťahanie: k = 'stred' posun | 'l' | 'p' kraj bližšie k začiatku / koncu steny, s = kam príde), kotyOtvoru(M, o, strana) → [[a, b, poloha čiary]…], smery(w) → ['Vľavo', 'Vpravo'] | ['Dole', 'Hore'] (konce steny v pôdoryse), volnaHrana(steny, A, B, s) → [od, po] (mm od A: časť líca A→B okolo miesta s po roh alebo po stenu, ktorá naň z druhej strany dosadá).
import {odcitaj, jednotkovy, kolmy, plus, skalar, vektorovy, dlzka, orez} from './rovina.js';
import {telesaStien, rozsahRamu} from './steny.js';
import {ramy} from './drevostena.js';
import {jeDrevena} from './typSteny.js';
import {vedlaOtvoru} from './ramOtvoru.js';
import {podlaPolohy} from './otvory.js';

const E = 0.5, KOTA = 620, V_STREDE = 60;      // mm: kóty od líca; bližšie k stredu sa otvor chytí presne naň (na obrazovke najmenej na dosah kurzora)
const smer = w => jednotkovy(odcitaj(w.b, w.a));

export function stenaPod(steny, {o, d}, zPod, dosah = 0) {
  let naj = null; for (const w of steny) { const u = smer(w), n = kolmy(u), L = dlzka(odcitaj(w.b, w.a)), e = odcitaj(o, w.a), kn = skalar(d, n), z0 = zPod(w);
    // pohľad zhora: vzdialenosť od osi v pôdoryse; v priestore priesečník lúča so zvislou rovinou steny
    if (Math.abs(kn) < 1e-6) { const k = skalar(e, n), s = skalar(e, u), v = Math.max(0, Math.abs(k) - w.t / 2, -s, s - L); if (v <= dosah && (!naj || v < naj.v)) naj = {v, w, s, strana: k >= 0 ? 1 : -1}; continue; }
    const t = -skalar(e, n) / kn, s = skalar(e, u) + t * skalar(d, u), z = o[2] + t * d[2]; if (t > 0 && s >= -E && s <= L + E && z >= z0 - E && z <= z0 + w.v + E && (!naj || t < naj.v)) naj = {v: t, w, s, strana: kn < 0 ? 1 : -1}; }
  return naj && {w: naj.w, s: naj.s, strana: naj.strana};
}

export function miesto(prvky, typy, podlazia, w) {
  const steny = prvky.filter(p => p.typ === 'stena' && p.pd === w.pd), T = telesaStien(steny), u = smer(w), n = kolmy(u), x = jeDrevena(w) ? ramy(prvky, typy, podlazia).find(q => q.p.id === w.id) : null, [od, po] = rozsahRamu(w, T.get(w.id).stena);
  // drevená stena: pri konci ostane koncová stojka, medzi otvormi aspoň jedna priebežná a krátke stojky oboch
  const roh = r => x ? x.dreva.filter(y => r.test(y.kluc)).flatMap(y => y.B.map(p => p[0])) : [], A = roh(/^ka(\d*)$/), B = roh(/^kb(\d*)$/);      // celá zostava rohu
  const M = {w, u, n, od: A.length ? Math.max(...A) : od, po: B.length ? Math.min(...B) : po, typ: x && x.typ, typy, von: x && x.von, drevena: !!x}, vlavo = lic(M, 1, steny, T), vpravo = lic(M, -1, steny, T); M.priecne = [...vlavo.priecne, ...vpravo.priecne]; const [s0, s1] = x ? x.tvar.S : [od, po]; M.lic = {1: vlavo, '-1': vpravo, 0: {od: s0, po: s1, U: [[s0, s1]]}}; return M;
}
// časť obrysu B (súradnice po stene a kolmo na ňu) v páse medzi a a b
const vPase = (B, a, b) => { const Q = orez(orez(B, 0, 1, -Math.max(a, b)), 0, -1, Math.min(a, b)), X = Q.map(q => q[0]); return Q.length > 2 && Math.max(...X) - Math.min(...X) > 1 ? [Math.min(...X), Math.max(...X)] : null; };
// voľné časti líca na strane zn: roh je tam, kde sa končí líce domu (pri styku na tupo aj cez hrúbku druhej steny), priečna steny ho prerušia
function lic({w, u, n}, zn, steny, T) {
  const K = zn * w.t / 2, lok = q => { const e = odcitaj(q, w.a); return [skalar(e, u), skalar(e, n)]; }, vlastne = T.get(w.id).stena.map(lok), S = vlastne.filter(q => Math.abs(q[1] - K) < 1).map(q => q[0]), ine = steny.filter(o => o !== w).map(o => ({o, B: T.get(o.id).stena.map(lok)}));
  let od = Math.min(...S), po = Math.max(...S); for (const {o, B} of ine) { if (Math.abs(vektorovy(smer(o), u)) < 0.02) continue; const r = vPase(B, K - zn * 2, K - zn * E); if (!r) continue; if (Math.abs(r[1] - od) < 1) od = r[0]; else if (Math.abs(r[0] - po) < 1) po = r[1]; }
  const priecne = ine.map(({B}) => vPase(B, K + zn * E, K + zn * 2)).filter(Boolean); return {od, po, U: priecne.reduce(bez, [[od, po]]), priecne};
}
// úseky U bez časti [p, q]
const bez = (U, [p, q]) => U.flatMap(([a, b]) => q <= a || p >= b ? [[a, b]] : [[a, p], [q, b]].filter(([c, d]) => d - c > 1));
export function volnaHrana(steny, A, B, s) {
  const e = odcitaj(B, A), L = dlzka(e), u = jednotkovy(e), n = kolmy(u), T = telesaStien(steny), O = steny.map(o => T.get(o.id).stena.map(q => { const d = odcitaj(q, A); return [skalar(d, u), skalar(d, n)]; })), pasy = zn => O.map(B => vPase(B, zn * E, zn * 2)).filter(Boolean);
  const [P, M] = [pasy(1), pasy(-1)], vlastna = P.some(([a, b]) => s > a && s < b); return (vlastna ? M : P).reduce(bez, [[0, L]]).find(([a, b]) => s >= a && s <= b) || [0, L];      // na jednej strane hrany je stena sama, na druhej tie, čo na ňu dosadajú
}

// koľko miesta zaberú stojky pri otvore, ktoré nejdú po celej výške: [pri začiatku steny, pri jej konci]
const okolo = (M, o) => { if (!M.typ) return [0, 0]; const [l, p] = vedlaOtvoru(M.typ, o, M.typy); return M.von > 0 ? [p, l] : [l, p]; };
// susedia otvoru: v drevenej stene každý, v murovanej len tí, ktorí sú v rovnakej výške
const susedia = (M, o) => podlaPolohy(M.w).filter(q => q.id !== o.id && (M.drevena || (q.p < o.p + o.h && o.p < q.p + q.h)));
export function odstupy(M, o, strana) {
  const {od, po, U} = M.lic[strana], stred = o.s + o.w / 2, usek = U.find(([a, b]) => stred > a && stred < b) || [od, po], I = susedia(M, o), l = I.filter(q => q.s + q.w / 2 <= stred).map(q => q.s + q.w).filter(s => s > usek[0]), p = I.filter(q => q.s + q.w / 2 > stred).map(q => q.s).filter(s => s < usek[1]);
  const kraj = (S, k, roh, vyber, zn) => { const s = S.length ? vyber(...S) : k; return {s, d: zn * ((zn > 0 ? o.s : o.s + o.w) - s), co: S.length ? 'otvor' : Math.abs(k - roh) < 1 ? 'roh' : 'stena'}; };
  return {l: kraj(l, usek[0], od, Math.max, 1), p: kraj(p, usek[1], po, Math.min, -1)};
}
// kam sa dá stred otvoru chytiť (24. 12. používateľ: „okná či dvere by som vedel dať ľahko do stredu.. rozdeliť na nejaké úseky“)
export function usekyLica(M, s, strana, n) { const {od, po, U} = M.lic[strana], [a, b] = U.find(([a, b]) => s >= a && s <= b) || [od, po]; return Array.from({length: 2 * n - 1}, (_, i) => ({s: a + (b - a) * (i + 1) / 2 / n, co: i % 2 ? 'delenie' : 'stred'})); }
export function osad(M, o, s, {krok = 1, strana = 1, stred = V_STREDE, useky = 0} = {}) {
  // voľné miesta: mimo iných otvorov a mimo pripojenej priečnej steny (v drevenej aj s krátkymi stojkami)
  const [k0, k1] = okolo(M, o), P = [...susedia(M, o).map(q => { const [q0, q1] = okolo(M, q), b = M.typ ? M.typ.b : 0; return [q.s - q0 - b - k1, q.s + q.w + q1 + b + k0]; }), ...M.priecne.map(([a, b]) => [a - k1, b + k0])].reduce(bez, [[M.od + k0, M.po - k1]]).filter(([a, b]) => b - a >= o.w - E).map(([a, b]) => [a, Math.max(a, b - o.w)]); if (!P.length) return null;
  const do_ = q => P.map(([a, b]) => Math.max(a, Math.min(b, q))).reduce((a, b) => Math.abs(b - q) < Math.abs(a - q) ? b : a), r = do_(s), presne = (q, pri = null) => ({s: Math.round(q), pri}); if (!(krok > 0)) return presne(r);
  const {l, p} = odstupy(M, {...o, s: r}, strana), c = r + o.w / 2, dosah = stred && Math.max(V_STREDE, stred);
  const C = !dosah ? [] : [{s: (l.s + p.s) / 2, pri: 'v strede'}, ...usekyLica(M, c, strana, Math.max(1, useky)).map(q => ({s: q.s, pri: useky > 1 ? q.co === 'stred' ? 'v strede úseku' : 'na delení' : 'v strede steny'}))].map(q => ({...q, d: Math.abs(q.s - c)})).filter(q => q.d <= dosah && Math.abs(do_(q.s - o.w / 2) - q.s + o.w / 2) < 1).sort((a, b) => a.d - b.d);
  return C.length ? presne(C[0].s - o.w / 2, C[0].pri) : presne(do_(l.d <= p.d ? l.s + Math.round(l.d / krok) * krok : p.s - Math.round(p.d / krok) * krok - o.w));
}
// kraj: druhý ostane na mieste, šírka ide po kroku a najviac po voľné miesto; presne = napísané číslo (bez kroku a chytania)
export function potiahni(M, o, k, s, {krok = 1, strana = 1, stred = V_STREDE, presne = false} = {}) {
  if (k === 'stred') { const n = osad(M, o, s - o.w / 2, {krok: presne ? 0 : krok, strana, stred: presne ? 0 : stred}); return {s: n ? n.s : o.s, w: o.w}; }
  const v = k === 'p' ? 1 : -1, pevny = v > 0 ? o.s : o.s + o.w, chce = (s - pevny) * v, w = Math.max(100, Math.min(najsirsi(M, o, v), presne ? Math.round(chce) : Math.round(chce / krok) * krok)); return {s: v > 0 ? pevny : pevny - w, w};
}
function najsirsi(M, o, v) { let a = 0, b = 2e4; for (let i = 0; i < 20; i++) { const w = (a + b) / 2, s = v > 0 ? o.s : o.s + o.w - w, n = osad(M, {...o, w, s}, s, {krok: 0}); if (n && Math.abs(n.s - s) <= 1) a = w; else b = w; } return Math.max(Math.floor(a), o.w); }
export function kotyOtvoru(M, o, strana) {
  const {l, p} = odstupy(M, o, strana), k = strana * M.w.t / 2, bod = (s, q) => plus(plus(M.w.a, M.u, s), M.n, q), c = bod(o.s, k + strana * KOTA); return [[l.s, o.s], [o.s, o.s + o.w], [o.s + o.w, p.s]].filter(([a, b]) => b - a > 1).map(([a, b]) => [bod(a, k), bod(b, k), c]);
}
// konce steny tak, ako ich vidno v pôdoryse: [začiatok, koniec] od bodu a
export function smery(w) { const [x, y] = smer(w), v = Math.abs(x) >= Math.abs(y); return v ? (x > 0 ? ['Vľavo', 'Vpravo'] : ['Vpravo', 'Vľavo']) : y > 0 ? ['Dole', 'Hore'] : ['Hore', 'Dole']; }
