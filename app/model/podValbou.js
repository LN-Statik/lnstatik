// Horný pás väzníka pod valbou: vodorovný pás leží nižšie o krokvičku, ktorá cezeň prejde, a šikmé pásy idú ponad jeho kraje až po nárožie (zmerané na výrobných výkresoch).
// Vlastník: tento súbor (čistá geometria v reze); zvonka znizena(U) → {C: lomená čiara hornej hrany, spicky: [{s, z (kde by sa stretli strechy), uzol: [s, z], vlavo (šikmý pás je vľavo), k, q}]} (U = [od, do, sklon, posun, o koľko nižšie]),
//   orezVyskou(C, z) (tá istá čiara, ak je celá nižšie), dlhsiPas(B, špička, výška pásu, vpravo, P, u, t, smer nárožia) → {B, rez}, obdlznikPasu(B) (celý vodorovný pás bez pokosov) a kratsiPas(B, špička, výška šikmého pásu).
import {plus, orez, vektorovy} from './rovina.js';
import {dlzkaUkosu, rovinaRezu} from './ukosy.js';

const ROVNAKO = 1;      // mm
export function znizena(U) {
  const z = (x, s) => x[2] * s + x[3] - x[4], C = [[U[0][0], z(U[0], U[0][0])]], spicky = [], po = U[U.length - 1];
  for (let i = 1; i < U.length; i++) { const a = U[i - 1], b = U[i], s = a[1]; let X = [s, Math.min(z(a, s), z(b, s))];
    if (Math.abs(a[4] - b[4]) > ROVNAKO && Math.abs(a[2] - b[2]) > 1e-6) { const x = (b[3] - b[4] - a[3] + a[4]) / (a[2] - b[2]); if (x > C[C.length - 1][0] + 1 && x < b[1] - 1) { X = [x, z(a, x)]; const vlavo = b[4] > a[4], m = vlavo ? a : b; spicky.push({s, z: z(m, s), uzol: X, vlavo, k: m[2], q: m[3] - m[4]}); } }
    C.push(X); }
  C.push([po[1], z(po, po[1])]); return {C, spicky};
}
export function orezVyskou(C, z) {
  if (Math.max(...C.map(p => p[1])) <= z + ROVNAKO) return C; const out = [];
  C.forEach((p, i) => { const a = C[i - 1]; if (a && (a[1] - z) * (p[1] - z) < 0) { const f = (z - a[1]) / (p[1] - a[1]); out.push([a[0] + (p[0] - a[0]) * f, z]); } if (p[1] <= z || !i || i === C.length - 1) out.push([p[0], Math.min(p[1], z)]); });
  return out.filter((p, i, A) => !i || p[0] - A[i - 1][0] > 1e-6);
}
export function dlhsiPas(B, {s, k, q}, v, vpravo, P, u, t, smer) {
  const zn = vpravo ? 1 : -1, sin = smer ? Math.abs(vektorovy(u, smer)) : 0, bok = sin > 0.2 ? s - zn * t / 2 / sin : s, S = sin > 0.2 ? bok + zn * dlzkaUkosu(t, u, smer) : s, h = v * Math.hypot(1, k), zac = vpravo ? Math.min(...B.map(p => p[0])) : Math.max(...B.map(p => p[0]));
  const na = [[zac, k * zac + q - h], [S, k * S + q - h], [S, k * S + q], [zac, k * zac + q]]; return {B: vpravo ? na : na.reverse(), rez: sin > 0.2 ? rovinaRezu(plus(P, u, bok), smer, plus(P, u, zac)) : null};
}
export const obdlznikPasu = B => { const x = B.map(p => p[0]), y = B.map(p => p[1]), [a, b, c, d] = [Math.min(...x), Math.max(...x), Math.min(...y), Math.max(...y)]; return [[a, c], [b, c], [b, d], [a, d]]; };
export const kratsiPas = (B, {k, q}, v) => orez(B, -k, 1, -(q - v * Math.hypot(1, k)));      // časť pod spodnou hranou šikmého pásu
