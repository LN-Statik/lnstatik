// Veniec: betón, výstuž, výška a hmotnosť. V stene (stena.ven) aj v hrúbke stropu (sdoska.ven) má tie isté údaje {iz (izolácia pred ním zvonka), n, d (pozdĺžne prúty), ds, as (strmienky)}, v stene navyše {v (výška), c (betón)} a môže byť po častiach (castiPoStene.js). Dôvody a zdroje čísel: MUROVANY.md.
//   voľný veniec {id: 've1', typ: 'zven', pd, hl, a, b (os), s (šírka), z (vrch nad podlahou), v, c, n, d, ds, as} – bez steny, alebo odpojený od nej (23. 12. používateľ: „musím vedieť kresliť prvky aj ručne, ak by som mal veniec bez steny“)
// Vlastník: tento súbor (čistý výpočet); rozhranie prvku: prvky.js. Zvonka ZVEN, BETONY, PRUTY, VYSTUZ0, VENIEC0, KRYTIE (mm), platnaVystuz(v), platnyVeniec(v) (neplatné hodnoty = predvolené), spodokVenca(stena, od?, do?) → mm nad pätou steny (najnižší na tom úseku) | null, vrchMuriva(stena, L) → mm (priemerná výška muriva pod vencom),
//   kgNaMeter(ø), vahaVenca(v, dĺžka, šírka, výška) → {pozdlzna (m), strmienky (ks), kg} (bez presahov a kotvenia), osKusa(obrys, smer) → {a, b, t} (os a šírka rovného kusa so šikmými koncami).
import {casti, platneCasti} from './castiPoStene.js';
import {odcitaj, skalar, kolmy, plus, dlzka} from './rovina.js';

export const BETONY = ['C12/15', 'C16/20', 'C20/25', 'C25/30', 'C30/37'], PRUTY = [6, 8, 10, 12, 14, 16, 18, 20, 22, 25], KRYTIE = 25, VYSTUZ0 = {iz: 80, n: 4, d: 12, ds: 6, as: 200}, VENIEC0 = {v: 250, c: 'C20/25', ...VYSTUZ0};
const cislo = (v, a, b, z) => Number.isFinite(v) && v >= a && v <= b ? v : z, prut = (v, z) => PRUTY.includes(v) ? v : z, bod = q => Array.isArray(q) && q.length === 2 && q.every(Number.isFinite);
export const platnaVystuz = v => ({iz: cislo(v.iz, 0, 400, 0), n: Math.round(cislo(v.n, 2, 20, VYSTUZ0.n)), d: prut(v.d, VYSTUZ0.d), ds: prut(v.ds, VYSTUZ0.ds), as: cislo(v.as, 50, 600, VYSTUZ0.as)});
const jeden = v => ({v: cislo(v.v, 50, 2000, VENIEC0.v), c: BETONY.includes(v.c) ? v.c : VENIEC0.c, ...platnaVystuz(v)});
export const platnyVeniec = v => platneCasti(v, jeden);
export const spodokVenca = (w, od = -Infinity, po = Infinity) => w.ven ? Math.max(0, w.v - Math.max(...casti(w.ven).filter(c => c.do > od && c.od < po).map(c => c.q.v))) : null;
export const vrchMuriva = (w, L) => w.v - (w.ven ? casti(w.ven, L).reduce((s, c) => s + c.q.v * Math.max(0, c.do - c.od), 0) / L : 0);
export const kgNaMeter = d => Math.PI * d * d / 4 * 7850e-6;
// strmienok: obvod v krytí a dva háky po 10 ø
export function vahaVenca(v, L, b, h) { const pozdlzna = v.n * L / 1000, ks = Math.max(1, Math.floor(L / v.as)) + 1, s = (2 * (Math.max(40, b - 2 * KRYTIE) + Math.max(40, h - 2 * KRYTIE)) + 20 * v.ds) / 1000; return {pozdlzna, strmienky: ks, kg: pozdlzna * kgNaMeter(v.d) + ks * s * kgNaMeter(v.ds)}; }
export function osKusa(B, u) {
  const n = kolmy(u), S = B.map(q => skalar(q, u)), m = (Math.min(...S) + Math.max(...S)) / 2, N = B.map(q => skalar(q, n)), t = Math.max(...N) - Math.min(...N), kn = (Math.max(...N) + Math.min(...N)) / 2;
  const kon = f => { const K = S.filter(f), s = (Math.min(...K) + Math.max(...K)) / 2; return plus([u[0] * s, u[1] * s], n, kn); }; return {a: kon(s => s < m), b: kon(s => s >= m), t};
}
export const ZVEN = {
  typ: 'zven', pred: 've', meno: 'veniec', coho: 'venca', druhy: [],      // v zozname a v zobrazení je spolu s vencami stien (druh veniec)
  platny(p) { if (!bod(p.a) || !bod(p.b) || dlzka(odcitaj(p.b, p.a)) < 10) return false; const {iz, ...q} = jeden(p); Object.assign(p, q, {s: cislo(p.s, 50, 2000, 300), z: cislo(p.z, -2e4, 1e5, 2800)}); return true; },
  body: p => [p.a, p.b],
};
