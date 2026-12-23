// Značky detailov: jeden zdroj tvaru pre ľavý stĺpec, pôdorys, výkres aj výpis. Tvar = čím sa spája, farba = skupina, výplň = výška (obrys hore · plná dole · spodná polovica dole aj hore).
//   Kreslí sa v štvorci 20 × 20 (stred 10, 10; y dole); v pôdoryse sa hore značky otočí po smere svojho dreva. Dva použité detaily s rovnakou značkou rozlíši malé číslo: na ikone v jej rohu, v pôdoryse vedľa nej na jednom z miest okolo (ktoré je voľné, nájde polohy.js).
// Vlastník: tento súbor (čisté údaje a výpočty, bez stránky); zvonka CISLO_FARBA, CISLO_SIRKA, znacka(detail, číslo?, miesto čísla okolo?) → {farba, plochy: [[bod…]…] (výplň), kryt (jej nepriehľadnosť), obrysy: [[bod…]…] (uzavreté), ciary: [[bod…]…], sirka, cislo?: [[bod…]…]}, cesty(z) → [{d, fill, kryt, stroke, w}] pre SVG, rozlis(detaily) → Map(kod → číslo | ''), dosahZnacky(detail) → polomer značky od stredu, rozmerCisla(číslo) → [šírka, výška], MIEST a stredCisla(miesto, [w, h], polomer) → stred čísla od stredu značky (y hore) – všetko v tej istej miere.
import {orez} from '../model/rovina.js';

export const CISLO_FARBA = '#E8EEF5', CISLO_SIRKA = 1.2;
const FARBY = {A: '#5BC88A', B: '#E5707E', C: '#5B9BF0', D: '#A98BF5', E: '#D78BE0', F: '#E9B949', G: '#3CC0B0', H: '#C9D1DC', I: '#9FB0BF'};
const kruh = (r, n = 32, x = 10, y = 10) => Array.from({length: n}, (_, i) => [x + r * Math.cos(i * 2 * Math.PI / n), y + r * Math.sin(i * 2 * Math.PI / n)]), nuholnik = (r, n, od = -Math.PI / 2) => Array.from({length: n}, (_, i) => [10 + r * Math.cos(od + i * 2 * Math.PI / n), 10 + r * Math.sin(od + i * 2 * Math.PI / n)]);
// tvar: o = obrysy (dajú sa vyplniť), c = čiary, w = hrúbka, b = vždy plné bodky
const TVARY = {
  kotva: {o: [], c: [[[4, 4], [16, 16]], [[16, 4], [4, 16]]], w: 2}, skrutka1: {o: [kruh(5.4)], c: [], b: [kruh(1.7, 14)]}, skrutka2: {o: [[[10, 4], [16, 15], [4, 15]]], c: []}, skrutka4: {o: [[[10, 3], [14, 10], [10, 17], [6, 10]]], c: []}, skrutka5: {o: [nuholnik(6.8, 6)], c: []},
  pas: {o: [], c: [[[4, 5], [9, 10], [4, 15]], [[10, 5], [15, 10], [10, 15]]]}, uholnik2: {o: [kruh(6)], c: [[[10, 4], [10, 16]], [[4, 10], [16, 10]]]}, uholnik1: {o: [[[4.5, 4.5], [15.5, 4.5], [15.5, 15.5], [4.5, 15.5]]], c: []}, uholnik4: {o: [kruh(6.6)], c: [[[10, 3.4], [10, 16.6]], [[3.4, 10], [16.6, 10]], [[5.3, 5.3], [14.7, 14.7]], [[14.7, 5.3], [5.3, 14.7]]]},
  spojka: {o: [], c: [[[8, 3], [8, 16], [12, 16]], [[8, 7], [11, 7]]], w: 2}, strmen: {o: [], c: [[[5, 4], [5, 15.5], [15, 15.5], [15, 4]], [[3, 4], [7, 4]], [[13, 4], [17, 4]]], w: 2}, patka: {o: [], c: [[[3.5, 16], [16.5, 16]], [[7, 16], [7, 5.5], [13, 5.5], [13, 16]]], w: 2}, svornik: {o: [nuholnik(6, 6, 0)], c: [], b: [kruh(1.9, 14)]},
  zavetrenie: {o: [[[3, 10], [10, 5.5], [17, 10], [10, 14.5]]], c: []}, ciapka: {o: [nuholnik(7, 3), nuholnik(7, 3, Math.PI / 2)], c: []},
};
function tvar(d) {
  const k = (d.kov || [])[0] || {}, r = d.kod[0]; if (r === 'F') return 'zavetrenie'; if (r === 'G') return 'ciapka';
  if (k.t === 'skrutka') return k.n === 1 ? 'skrutka1' : k.n <= 2 ? 'skrutka2' : k.n <= 4 ? 'skrutka4' : 'skrutka5'; if (k.t === 'uholnik') return k.n === 1 ? 'uholnik1' : k.n <= 2 ? 'uholnik2' : 'uholnik4'; return TVARY[k.t] ? k.t : 'skrutka1';
}
// číslice z čiarok v štvorci 1 × 1 (y dole): malé číslo vpravo dole, keď dva detaily vyzerajú rovnako
const CISLICE = {0: [[[0, 0], [1, 0], [1, 1], [0, 1], [0, 0]]], 1: [[[0.1, 0.25], [0.6, 0], [0.6, 1]]], 2: [[[0, 0], [1, 0], [1, 0.5], [0, 0.5], [0, 1], [1, 1]]], 3: [[[0, 0], [1, 0], [1, 1], [0, 1]], [[0.3, 0.5], [1, 0.5]]], 4: [[[0, 0], [0, 0.55], [1, 0.55]], [[1, 0], [1, 1]]], 5: [[[1, 0], [0, 0], [0, 0.5], [1, 0.5], [1, 1], [0, 1]]],
  6: [[[1, 0], [0, 0], [0, 1], [1, 1], [1, 0.5], [0, 0.5]]], 7: [[[0, 0], [1, 0], [0.4, 1]]], 8: [[[0, 0], [1, 0], [1, 1], [0, 1], [0, 0]], [[0, 0.5], [1, 0.5]]], 9: [[[1, 0.5], [0, 0.5], [0, 0], [1, 0], [1, 1], [0, 1]]]};
const CISLO = {s: 3.2, v: 5.4, medzera: 1.5, x: 19.6, y: 14.2};      // šírka, výška, medzera; pravý okraj a vrch čísla
export const rozmerCisla = t => [t.length * CISLO.s + (t.length - 1) * CISLO.medzera, CISLO.v];
const cislice = (t, [x0, y0]) => [...t].flatMap((c, i) => CISLICE[c].map(B => B.map(([x, y]) => [x0 + i * (CISLO.s + CISLO.medzera) + x * CISLO.s, y0 + y * CISLO.v])));
// miesta čísla okolo značky (°): najprv vpravo dole, potom ostatné rohy, strany a medzi nimi; číslo sa značky dotýka
const OKOLO = [-45, 45, -135, 135, 0, 180, -90, 90, -22.5, 22.5, -157.5, 157.5, -67.5, 67.5, -112.5, 112.5]; export const MIEST = OKOLO.length;
export function stredCisla(kam, [w, h], r) {
  const f = OKOLO[kam] * Math.PI / 180, c = Math.cos(f), s = Math.sin(f); let od = 0, po = r + w + h; for (let i = 0; i < 24; i++) { const t = (od + po) / 2; if (Math.hypot(Math.max(0, Math.abs(t * c) - w / 2), Math.max(0, Math.abs(t * s) - h / 2)) < r) od = t; else po = t; } return [po * c, po * s];
}
export function dosahZnacky(d) { const t = TVARY[tvar(d)]; return Math.max(...[...t.o, ...t.c, ...(t.b || [])].flat().map(([x, y]) => Math.hypot(x - 10, y - 10))) + (t.w || 1.8) / 2; }
export function znacka(d, cislo = '', kam = null) {
  const t = TVARY[tvar(d)], v = d.v || '', plne = v === 'd' ? t.o : v === 'hd' ? t.o.map(B => orez(B, 0, -1, 10)).filter(B => B.length > 2) : [];
  return {farba: FARBY[d.kod[0]] || FARBY.I, plochy: [...plne, ...(t.b || [])], kryt: d.kod[0] === 'D' ? 0.45 : 1, obrysy: t.o, ciary: t.c, sirka: t.w || (t.c.length ? 1.5 : 1.8), ...(cislo ? {cislo: cislice(cislo, rohCisla(d, cislo, kam))} : {})};
}
function rohCisla(d, cislo, kam) { const [w, h] = rozmerCisla(cislo); if (kam == null) return [CISLO.x - w, CISLO.y]; const [x, y] = stredCisla(kam, [w, h], dosahZnacky(d)); return [10 + x - w / 2, 10 - y - h / 2]; }      // ľavý horný roh čísla (y dole)
const cesta = (B, z) => B.map((p, i) => (i ? 'L' : 'M') + p.map(v => +v.toFixed(2)).join(' ')).join('') + (z ? 'z' : '');
export function cesty(z) { const out = []; if (z.plochy.length) out.push({d: z.plochy.map(B => cesta(B, true)).join(''), fill: z.farba, kryt: z.kryt, stroke: 'none', w: 0}); if (z.obrysy.length) out.push({d: z.obrysy.map(B => cesta(B, true)).join(''), fill: 'none', kryt: 1, stroke: z.farba, w: 1.8}); if (z.ciary.length) out.push({d: z.ciary.map(B => cesta(B, false)).join(''), fill: 'none', kryt: 1, stroke: z.farba, w: z.sirka}); if (z.cislo) out.push({d: z.cislo.map(B => cesta(B, false)).join(''), fill: 'none', kryt: 1, stroke: CISLO_FARBA, w: CISLO_SIRKA}); return out; }
// použité detaily s rovnakým vzhľadom: prvý bez čísla, ďalšie s číslom svojho kódu
export function rozlis(detaily) { const V = new Map(), out = new Map(); for (const d of detaily) { const k = JSON.stringify(znacka(d)), je = V.has(k); V.set(k, true); out.set(d.kod, je ? String(+d.kod.slice(1)) : ''); } return out; }
