// Kam sa okno alebo dvere na stenu zmestia a od čoho sa merajú: od rohu líca, od priečnej steny alebo od susedného otvoru – na tej strane steny, kde je kurzor.
//   Tá istá funkcia (osad) dáva miesto pri vkladaní aj pri ťahaní – čo vidno v náhľade, to sa uloží.
// Vlastník: tento súbor; zvonka stenaPod(steny, {o, d} lúč v mm, zPod(w), dosah) → {w, s (po stene od bodu a), strana (1 vľavo | −1 vpravo od smeru a → b; pri meraní 0 = po ráme steny)} | null,
//   miesto(prvky, typy, podlazia, w) → M (rozsah steny, okraje pre stojky a líca – pre ďalšie funkcie), osad(M, o, s, {krok, strana, stred}) → s | null (nezmestí sa), odstupy(M, o, strana) → {l, p} po {s (odkiaľ), d (vzdialenosť), co: 'roh' | 'stena' | 'otvor'}, potiahni(M, o, k, s, voľby) → {s, w} (ťahanie: k = 'stred' posun | 'l' | 'p' kraj bližšie k začiatku / koncu steny, s = kam príde), kotyOtvoru(M, o, strana) → [[a, b, poloha čiary]…], smery(w) → ['Vľavo', 'Vpravo'] | ['Dole', 'Hore'] (konce steny v pôdoryse).
import {odcitaj, jednotkovy, kolmy, plus, skalar, vektorovy, dlzka, orez} from './rovina.js';
import {telesaStien, rozsahRamu} from './steny.js';
import {ramy} from './drevostena.js';
import {jeDrevena} from './typSteny.js';
import {ramOtvoru} from './ramOtvoru.js';
import {podlaPolohy} from './otvory.js';

const E = 0.5, KOTA = 620, V_STREDE = 60;      // mm: kóty od líca; bližšie k stredu voľného miesta sa otvor chytí presne naň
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
  const M = {w, u, n, od: A.length ? Math.max(...A) : od, po: B.length ? Math.min(...B) : po, typ: x && x.typ, drevena: !!x}, vlavo = lic(M, 1, steny, T), vpravo = lic(M, -1, steny, T); M.priecne = [...vlavo.priecne, ...vpravo.priecne]; const [s0, s1] = x ? x.tvar.S : [od, po]; M.lic = {1: vlavo, '-1': vpravo, 0: {od: s0, po: s1, U: [[s0, s1]]}}; return M;
}
// voľné časti líca na strane zn: roh je tam, kde sa končí líce domu (pri styku na tupo aj cez hrúbku druhej steny), priečna steny ho prerušia
function lic({w, u, n}, zn, steny, T) {
  const K = zn * w.t / 2, lok = q => { const e = odcitaj(q, w.a); return [skalar(e, u), skalar(e, n)]; }, vlastne = T.get(w.id).stena.map(lok), S = vlastne.filter(q => Math.abs(q[1] - K) < 1).map(q => q[0]), ine = steny.filter(o => o !== w).map(o => ({o, B: T.get(o.id).stena.map(lok)}));
  const vPase = (B, a, b) => { const Q = orez(orez(B, 0, 1, -Math.max(a, b)), 0, -1, Math.min(a, b)), X = Q.map(q => q[0]); return Q.length > 2 && Math.max(...X) - Math.min(...X) > 1 ? [Math.min(...X), Math.max(...X)] : null; };
  let od = Math.min(...S), po = Math.max(...S); for (const {o, B} of ine) { if (Math.abs(vektorovy(smer(o), u)) < 0.02) continue; const r = vPase(B, K - zn * 2, K - zn * E); if (!r) continue; if (Math.abs(r[1] - od) < 1) od = r[0]; else if (Math.abs(r[0] - po) < 1) po = r[1]; }
  const priecne = ine.map(({B}) => vPase(B, K + zn * E, K + zn * 2)).filter(Boolean); return {od, po, U: priecne.reduce(bez, [[od, po]]), priecne};
}
// úseky U bez časti [p, q]
const bez = (U, [p, q]) => U.flatMap(([a, b]) => q <= a || p >= b ? [[a, b]] : [[a, p], [q, b]].filter(([c, d]) => d - c > 1));

// koľko miesta zaberú krátke stojky z jednej strany otvoru
const okolo = (M, o) => M.typ ? ramOtvoru(M.typ, o).n * M.typ.b : 0;
// susedia otvoru: v drevenej stene každý, v murovanej len tí, ktorí sú v rovnakej výške
const susedia = (M, o) => podlaPolohy(M.w).filter(q => q.id !== o.id && (M.drevena || (q.p < o.p + o.h && o.p < q.p + q.h)));
export function odstupy(M, o, strana) {
  const {od, po, U} = M.lic[strana], stred = o.s + o.w / 2, usek = U.find(([a, b]) => stred > a && stred < b) || [od, po], I = susedia(M, o), l = I.filter(q => q.s + q.w / 2 <= stred).map(q => q.s + q.w).filter(s => s > usek[0]), p = I.filter(q => q.s + q.w / 2 > stred).map(q => q.s).filter(s => s < usek[1]);
  const kraj = (S, k, roh, vyber, zn) => { const s = S.length ? vyber(...S) : k; return {s, d: zn * ((zn > 0 ? o.s : o.s + o.w) - s), co: S.length ? 'otvor' : Math.abs(k - roh) < 1 ? 'roh' : 'stena'}; };
  return {l: kraj(l, usek[0], od, Math.max, 1), p: kraj(p, usek[1], po, Math.min, -1)};
}
export function osad(M, o, s, {krok = 1, strana = 1, stred = true} = {}) {
  // voľné miesta: mimo iných otvorov a mimo pripojenej priečnej steny (v drevenej aj s krátkymi stojkami)
  const k = okolo(M, o), P = [...susedia(M, o).map(q => { const m = M.typ ? okolo(M, q) + k + M.typ.b : 0; return [q.s - m, q.s + q.w + m]; }), ...M.priecne.map(([a, b]) => [a - k, b + k])].reduce(bez, [[M.od + k, M.po - k]]).filter(([a, b]) => b - a >= o.w - E).map(([a, b]) => [a, Math.max(a, b - o.w)]); if (!P.length) return null;
  const do_ = q => P.map(([a, b]) => Math.max(a, Math.min(b, q))).reduce((a, b) => Math.abs(b - q) < Math.abs(a - q) ? b : a), r = do_(s); if (!(krok > 0)) return Math.round(r);
  const {l, p} = odstupy(M, {...o, s: r}, strana); if (stred && Math.abs(l.d - p.d) <= 2 * V_STREDE) return Math.round(do_(r + (p.d - l.d) / 2));
  return Math.round(do_(l.d <= p.d ? l.s + Math.round(l.d / krok) * krok : p.s - Math.round(p.d / krok) * krok - o.w));
}
// kraj: druhý ostane na mieste, šírka ide po kroku a najviac po voľné miesto; presne = napísané číslo (bez kroku a chytania)
export function potiahni(M, o, k, s, {krok = 1, strana = 1, presne = false} = {}) {
  if (k === 'stred') { const n = osad(M, o, s - o.w / 2, {krok: presne ? 0 : krok, strana, stred: !presne}); return {s: n == null ? o.s : n, w: o.w}; }
  const v = k === 'p' ? 1 : -1, pevny = v > 0 ? o.s : o.s + o.w, chce = (s - pevny) * v, w = Math.max(100, Math.min(najsirsi(M, o, v), presne ? Math.round(chce) : Math.round(chce / krok) * krok)); return {s: v > 0 ? pevny : pevny - w, w};
}
function najsirsi(M, o, v) { let a = 0, b = 2e4; for (let i = 0; i < 20; i++) { const w = (a + b) / 2, s = v > 0 ? o.s : o.s + o.w - w, n = osad(M, {...o, w, s}, s, {krok: 0, stred: false}); if (n != null && Math.abs(n - s) <= 1) a = w; else b = w; } return Math.max(Math.floor(a), o.w); }
export function kotyOtvoru(M, o, strana) {
  const {l, p} = odstupy(M, o, strana), k = strana * M.w.t / 2, bod = (s, q) => plus(plus(M.w.a, M.u, s), M.n, q), c = bod(o.s, k + strana * KOTA); return [[l.s, o.s], [o.s, o.s + o.w], [o.s + o.w, p.s]].filter(([a, b]) => b - a > 1).map(([a, b]) => [bod(a, k), bod(b, k), c]);
}
// konce steny tak, ako ich vidno v pôdoryse: [začiatok, koniec] od bodu a
export function smery(w) { const [x, y] = smer(w), v = Math.abs(x) >= Math.abs(y); return v ? (x > 0 ? ['Vľavo', 'Vpravo'] : ['Vpravo', 'Vľavo']) : y > 0 ? ['Dole', 'Hore'] : ['Hore', 'Dole']; }
