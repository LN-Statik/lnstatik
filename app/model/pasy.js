// Pásy ako lomené čiary: hrana posunutá o výšku dreva (rohy po osi uhla) a orezanie dreva medzi dve lomené čiary.
// Vlastník: tento súbor (čistá geometria, body [s, z], s rastie); zvonka vyskaV(C, s), posunuta(C, h) → úseky, ciara(úseky), medzi(B, dole, hore) → obrys | [].
import {plocha} from './rovina.js';

const E = 1e-6;
const usek = (C, s) => { for (let i = 1; i < C.length; i++) if (s <= C[i][0]) return i; return C.length - 1; };
const priamka = (A, B) => { const k = (B[1] - A[1]) / (B[0] - A[0]); return [k, A[1] - k * A[0]]; };
export const vyskaV = (C, s) => { const i = usek(C, s), [k, q] = priamka(C[i - 1], C[i]); return k * s + q; };
// úseky hrany posunutej o h (číslo alebo výška každého úseku; + hore): [[začiatok, koniec]…]; v lome po osi uhla, rôzne vysoké kusy na jednej priamke zvislým skokom
export function posunuta(C, h) {
  const L = C.slice(1).map((B, i) => { const [k, q] = priamka(C[i], B); return [k, q + (Array.isArray(h) ? h[i] : h) * Math.hypot(1, k)]; }), na = (l, s) => [s, l[0] * s + l[1]];
  const U = L.map((l, i) => [na(l, C[i][0]), na(l, C[i + 1][0])]);
  for (let i = 1; i < L.length; i++) { const a = L[i - 1], b = L[i]; if (Math.abs(a[0] - b[0]) < 1e-9) continue; const s = (b[1] - a[1]) / (a[0] - b[0]);
    if (s > U[i - 1][0][0] + E && s < C[i + 1][0] - E) U[i - 1][1] = U[i][0] = na(a, s); }      // veľmi krátky úsek: rohy zvislo
  return U;
}
export const ciara = U => U.flat().filter((p, i, A) => !i || Math.hypot(p[0] - A[i - 1][0], p[1] - A[i - 1][1]) > 0.01);      // úseky ako jedna lomená čiara
// časť vypuklého obrysu B nad čiarou dole a pod čiarou hore (null = bez hranice; čiara platí len vo svojom rozsahu s). Pri viacerých kusoch najväčší.
export function medzi(B, dole, hore) {
  if (B.length < 3) return [];
  const H = B.map((P, i) => [P, B[(i + 1) % B.length]]).filter(([P, Q]) => Math.abs(P[0] - Q[0]) > E).map(([P, Q]) => P[0] < Q[0] ? [P, Q] : [Q, P]), od = Math.min(...B.map(p => p[0])), po = Math.max(...B.map(p => p[0]));
  const ciary = [dole, hore].filter(Boolean).flatMap(C => C.slice(1).map((Q, i) => [C[i], Q])).filter(([P, Q]) => Q[0] - P[0] > E), X = new Set([od, po]), daj = s => { if (s > od + E && s < po - E) X.add(s); };
  B.forEach(p => daj(p[0])); ciary.forEach(([P, Q]) => { daj(P[0]); daj(Q[0]); });
  const vsetky = H.concat(ciary).map(([P, Q]) => [P[0], Q[0], ...priamka(P, Q)]);
  for (let i = 0; i < vsetky.length; i++) for (let j = i + 1; j < vsetky.length; j++) { const a = vsetky[i], b = vsetky[j]; if (Math.abs(a[2] - b[2]) < 1e-9) continue; const s = (b[3] - a[3]) / (a[2] - b[2]); if (s > Math.max(a[0], b[0]) - E && s < Math.min(a[1], b[1]) + E) daj(s); }
  const S = [...X].sort((a, b) => a - b).filter((s, i, A) => !i || s - A[i - 1] > E), kusy = []; let K = null;
  const v = (C, m) => C && m > C[0][0] && m < C[C.length - 1][0] ? priamka(C[usek(C, m) - 1], C[usek(C, m)]) : null, na = (l, s) => l[0] * s + l[1];
  for (let i = 1; i < S.length; i++) { const a = S[i - 1], b = S[i], m = (a + b) / 2, L = H.filter(([P, Q]) => m > P[0] && m < Q[0]).map(([P, Q]) => priamka(P, Q)).sort((x, y) => na(x, m) - na(y, m)); if (L.length < 2) { K = null; continue; }
    let d = L[0], h = L[L.length - 1]; const g = v(dole, m), f = v(hore, m); if (g && na(g, m) > na(d, m)) d = g; if (f && na(f, m) < na(h, m)) h = f;
    if (na(h, m) - na(d, m) < E) { K = null; continue; } if (!K) kusy.push(K = {D: [], H: []}); K.D.push([a, na(d, a)], [b, na(d, b)]); K.H.push([a, na(h, a)], [b, na(h, b)]); }
  const cisty = P => { const R = P.filter((p, i) => { const q = P[(i + 1) % P.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 0.01; }); return R.filter((p, i) => { const a = R[(i - 1 + R.length) % R.length], b = R[(i + 1) % R.length]; return Math.abs((p[0] - a[0]) * (b[1] - p[1]) - (p[1] - a[1]) * (b[0] - p[0])) > 1e-3 * Math.hypot(b[0] - a[0], b[1] - a[1]); }); };
  return kusy.map(k => cisty([...k.D, ...k.H.reverse()])).filter(P => P.length >= 3).sort((a, b) => Math.abs(plocha(b)) - Math.abs(plocha(a)))[0] || [];
}
