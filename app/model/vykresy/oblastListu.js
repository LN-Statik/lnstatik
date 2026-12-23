// Čo na liste ohraničuje šrafu kreslenú klikom dovnútra: v pohľade viditeľné hrany kusov (hrany pod iným kusom sa nerátajú), otvory v stenách a kresba pohľadu; na papieri kresba na ňom.
// Vlastník: tento súbor (čistý výpočet); zvonka hraniceListu(G (geometria pohľadu | null = papier), v (pohľad), kresba (prvky listu v tej istej rovine), steny? (steny podlažia pôdorysu)) → [[P, Q]…] pre oblast.js.
import {ciaryKresby, jeKresba} from '../kresba.js';
import {poleOtvoru} from '../znackaOtvoru.js';
import {odcitaj, plus} from '../rovina.js';
import {vidno} from './pohlad.js';

const OHRANICI = new Set(['ciara', 'kruh', 'obluk', 'srafa']), BEZ = new Set(['otvor', 'sponky', 'znacky']), hrany = (B, zav = true) => B.slice(0, zav ? B.length : -1).map((a, i) => [a, B[(i + 1) % B.length]]);
const obal = B => { const X = B.map(q => q[0]), Y = B.map(q => q[1]); return [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)]; }, bije = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
// časti úsečky, ktoré neležia vnútri mnohouholníka (na jeho obvode ostanú)
function mimo([P, Q], B) {
  const e = odcitaj(Q, P), T = [0, 1]; B.forEach((a, i) => { const f = odcitaj(B[(i + 1) % B.length], a), d = e[0] * f[1] - e[1] * f[0]; if (Math.abs(d) < 1e-9) return; const g = odcitaj(a, P), t = (g[0] * f[1] - g[1] * f[0]) / d, s = (g[0] * e[1] - g[1] * e[0]) / d; if (t > 0 && t < 1 && s >= -1e-9 && s <= 1 + 1e-9) T.push(t); });
  T.sort((a, b) => a - b); const vnutri = q => { let je = false; for (let i = 0, j = B.length - 1; i < B.length; j = i++) { const a = B[i], b = B[j], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; if (Math.abs((b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0])) / L < 0.2) { const t = ((q[0] - a[0]) * (b[0] - a[0]) + (q[1] - a[1]) * (b[1] - a[1])) / L; if (t > -0.2 && t < L + 0.2) return false; } if ((a[1] > q[1]) !== (b[1] > q[1]) && q[0] < (b[0] - a[0]) * (q[1] - a[1]) / (b[1] - a[1]) + a[0]) je = !je; } return je; };
  const out = []; for (let i = 1; i < T.length; i++) { const [a, b] = [T[i - 1], T[i]]; if (b - a < 1e-9 || vnutri(plus(P, e, (a + b) / 2))) continue; const z = out[out.length - 1]; if (z && z[1] === a) z[1] = b; else out.push([a, b]); } return out.length === 1 && out[0][0] === 0 && out[0][1] === 1 ? [[P, Q]] : out.map(([a, b]) => [plus(P, e, a), plus(P, e, b)]);
}
export function hraniceListu(G, v, kresba, steny = []) {
  const H = []; if (G && !G.chyba) { const skry = new Set(v.skry), K = G.kusy.filter(k => vidno(k, v, skry) && !BEZ.has(k.druh) && !k.napis && !k.znacka && !k.kresba && k.tr !== 'bezDreva'), plne = K.map(k => k.vypln && !k.nad ? k.vypln.map(B => ({B, o: obal(B)})) : []);
    K.forEach((k, i) => { let L = k.hrany || k.vypln.flatMap(B => hrany(B)); for (let j = i + 1; j < K.length && L.length; j++) for (const {B, o} of plne[j]) L = L.flatMap(h => bije(obal(h), o) ? mimo(h, B) : [h]); H.push(...L); });
    for (const k of G.kusy) if (k.kresba && vidno(k, v, skry) && OHRANICI.has(k.kresba.typ)) for (const [B, zav] of ciaryKresby(k.kresba)) H.push(...hrany(B, zav)); for (const w of steny) for (const o of w.otvory || []) H.push(...hrany(poleOtvoru(w, o))); }
  for (const p of kresba) if (jeKresba(p) && OHRANICI.has(p.typ)) for (const [B, zav] of ciaryKresby(p)) H.push(...hrany(B, zav)); return H;
}
