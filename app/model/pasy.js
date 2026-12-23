// Pásy ako lomené čiary: hrana posunutá o výšku dreva (rohy po osi uhla) a orezanie dreva medzi dve lomené čiary.
// Vlastník: tento súbor (čistá geometria, body [s, z], s rastie); zvonka vyskaV(C, s), posunuta(C, h) → úseky, ciara(úseky), medzi(B, dole, hore, pri?) → obrys | [], bezKratkych(C, najmenej, na konci, hore) → čiara bez krátkych úsekov, vyssie(B, C) → o koľko obrys B prevyšuje čiaru C (mm).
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
// krátky úsek (z neho by bol kúsok dreva a dva uzly tesne pri sebe) sa vynechá: susedné čiary sa predĺžia do priesečníka, na konci pokračuje sused; ostane len tam, kde by sa čiara predĺžením zdvihla o viac ako hore
export function bezKratkych(C, min, naKonci, hore) {
  for (let N = C; N; ) { C = N; N = null; const n = C.length - 1, na = (A, B, s) => [s, priamka(A, B)[0] * s + priamka(A, B)[1]], K = C.slice(1).map((p, i) => [i + 1, p[0] - C[i][0]]).filter(([i, d]) => n > 1 && d < (i === 1 || i === n ? naKonci : min)).sort((x, y) => x[1] - y[1]);      // od najkratšieho – nezáleží na smere kreslenia
    for (const [i] of K) { let kde; if (i === 1) kde = na(C[1], C[2], C[0][0]); else if (i === n) kde = na(C[n - 2], C[n - 1], C[n][0]);
      else { const [k, q] = priamka(C[i - 2], C[i - 1]), [l, r] = priamka(C[i], C[i + 1]), s = Math.abs(k - l) < 1e-9 ? NaN : (r - q) / (k - l), dnu = s > C[i - 2][0] + 1 && s < C[i + 1][0] - 1; kde = dnu ? [s, k * s + q] : C[i - 1][1] < C[i][1] ? C[i - 1] : C[i]; }
      if (kde[1] - vyskaV(C, kde[0]) <= hore) { N = C.slice(); N.splice(i - 1, 2, kde); break; } } }
  return C;
}
export function vyssie(B, C) { const [a, b] = [Math.max(C[0][0], Math.min(...B.map(p => p[0]))), Math.min(C[C.length - 1][0], Math.max(...B.map(p => p[0])))]; if (b <= a) return 0;
  const vrch = s => Math.max(...B.map((p, i) => { const q = B[(i + 1) % B.length], [c, d] = p[0] <= q[0] ? [p, q] : [q, p]; return s < c[0] - E || s > d[0] + E ? -Infinity : d[0] - c[0] < E ? Math.max(c[1], d[1]) : c[1] + (d[1] - c[1]) * (s - c[0]) / (d[0] - c[0]); }));
  return Math.max(...[a, b, ...B.map(p => p[0]), ...C.map(p => p[0])].filter(s => s >= a && s <= b).map(s => vrch(s) - vyskaV(C, s))); }
// časť vypuklého obrysu B nad čiarou dole a pod čiarou hore (null = bez hranice; čiara platí len vo svojom rozsahu s). Pri viacerých kusoch ten, v ktorom je poloha pri, inak najväčší.
export function medzi(B, dole, hore, pri = NaN) {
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
  const tam = P => pri >= Math.min(...P.map(p => p[0])) && pri <= Math.max(...P.map(p => p[0]));
  return kusy.map(k => cisty([...k.D, ...k.H.reverse()])).filter(P => P.length >= 3).sort((a, b) => tam(b) - tam(a) || Math.abs(plocha(b)) - Math.abs(plocha(a)))[0] || [];
}
