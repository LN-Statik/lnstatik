// Vypuklé telesá v priestore (mm) na hľadanie dotykov a osadenie kovania. Teleso = zoznam rovín [nx, ny, nz, d]: bod p je vnútri, keď n·p + d ≤ 0 pre všetky.
// Vlastník: tento súbor (čistá geometria); zvonka skal, vekt, plus3, jedn, vypukle(obrys) → vypuklé časti, rovinyDosky(drevo z dreva.js, obrys), rovinyHranola(obrys, z0, z1),
//   vrcholy(roviny, zväčšenie) → body, obal(body) → [[od, do] × 3], vedla(obal, obal, medzera), vnutri(roviny, bod, tolerancia), vystupuje(roviny, bod) → o koľko mm je bod von (záporné = vnútri), usecka(roviny, bod, smer) → [od, do] | null (časť priamky v telese), odstup(a, b) → {d (mm, záporné = zasahujú do seba), n (od b k a)}.
export const skal = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], vekt = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const jedn = a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
// bod + súčet násobkov vektorov: plus3(p, [v, k], [w, m]…)
export const plus3 = (p, ...L) => { const o = [p[0], p[1], p[2]]; for (const [v, k] of L) { o[0] += v[0] * k; o[1] += v[1] * k; o[2] += v[2] * k; } return o; };

const obsah2 = B => B.reduce((s, p, i) => { const q = B[(i + 1) % B.length]; return s + p[0] * q[1] - p[1] * q[0]; }, 0), otoc = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
const jeVypukly = B => B.every((p, i) => otoc(p, B[(i + 1) % B.length], B[(i + 2) % B.length]) > -1e-3);
// obrys (aj nevypuklý) → vypuklé časti proti smeru hodín: odrezávanie uší a spájanie susedov, kým ostanú vypuklé
export function vypukle(B0) {
  let B = B0.filter((p, i) => { const q = B0[(i + 1) % B0.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 0.05; }); if (B.length < 3) return []; if (obsah2(B) < 0) B = B.slice().reverse(); if (jeVypukly(B)) return [B];
  const T = [], I = B.map((_, i) => i);
  while (I.length > 3) { const n = I.length, i = I.findIndex((_, k) => { const a = B[I[(k + n - 1) % n]], b = B[I[k]], c = B[I[(k + 1) % n]]; return otoc(a, b, c) > 1e-6 && !I.some(j => { const p = B[j]; return p !== a && p !== b && p !== c && otoc(a, b, p) > -1e-9 && otoc(b, c, p) > -1e-9 && otoc(c, a, p) > -1e-9; }); }); if (i < 0) break; T.push([B[I[(i + n - 1) % n]], B[I[i]], B[I[(i + 1) % n]]]); I.splice(i, 1); }
  if (I.length === 3) T.push(I.map(i => B[i]));
  const spoj = (P, Q) => { for (let a = 0; a < P.length; a++) { const b = Q.indexOf(P[(a + 1) % P.length]); if (b < 0 || Q[(b + 1) % Q.length] !== P[a]) continue; const M = [...P.slice(a + 1), ...P.slice(0, a), ...Q.slice(b + 1), ...Q.slice(0, b)]; return jeVypukly(M) ? M : null; } return null; };
  for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) { const M = spoj(T[i], T[j]); if (M) { T[i] = M; T.splice(j, 1); i = -1; break; } }
  return T;
}
// drevo v tvare z dreva.js: obrys B v rovine (u, zvislica) alebo vo vlastnej rovine ram, hrúbka k0…k1; úkosy (rezy) sú zvislé roviny
export function rovinyDosky(d, B) {
  const [O, U, V, N] = d.ram ? [d.ram.P, d.ram.U, d.ram.V, d.ram.N] : [[d.P[0], d.P[1], 0], [d.u[0], d.u[1], 0], [0, 0, 1], [d.n[0], d.n[1], 0]], R = [];
  B.forEach((a, i) => { const b = B[(i + 1) % B.length], e = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(e[0], e[1]); if (l < 0.05) return; const n = jedn(plus3([0, 0, 0], [U, e[1] / l], [V, -e[0] / l])); R.push([...n, -skal(n, plus3(O, [U, a[0]], [V, a[1]]))]); });
  R.push([...N, -skal(N, plus3(O, [N, d.k1]))], [-N[0], -N[1], -N[2], skal(N, plus3(O, [N, d.k0]))]);
  if (!d.ram) for (const r of d.rezy || []) R.push([r.n[0], r.n[1], 0, -r.d]);
  return R;
}
export const rovinyHranola = (B, z0, z1) => B.map((a, i) => { const b = B[(i + 1) % B.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l, 0]; return [...n, -skal(n, [a[0], a[1], 0])]; }).concat([[0, 0, 1, -z1], [0, 0, -1, z0]]);

const DALEKO = 1e7;      // mm – štvorec, z ktorého sa vyreže stena telesa (dom môže byť nakreslený ďaleko od nuly)
// vrcholy telesa zväčšeného o e (každá stena zvlášť, vrcholy sa opakujú); prázdne = teleso neexistuje
export function vrcholy(R, e = 0) {
  const out = [];
  for (let i = 0; i < R.length; i++) {
    const r = R[i], n = [r[0], r[1], r[2]], k = e - r[3], p = [n[0] * k, n[1] * k, n[2] * k], a = jedn(vekt(n, Math.abs(n[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0])), b = vekt(n, a);
    let Q = [[-DALEKO, -DALEKO], [DALEKO, -DALEKO], [DALEKO, DALEKO], [-DALEKO, DALEKO]].map(([s, t]) => plus3(p, [a, s], [b, t]));
    for (let j = 0; j < R.length && Q.length > 2; j++) { if (i === j) continue; const f = R[j], O = [], m = Q.length; let x = f[0] * Q[0][0] + f[1] * Q[0][1] + f[2] * Q[0][2] + f[3] - e; const x0 = x;
      for (let h = 0; h < m; h++) { const q = Q[h], w = Q[(h + 1) % m], y = h === m - 1 ? x0 : f[0] * w[0] + f[1] * w[1] + f[2] * w[2] + f[3] - e; if (x <= 1e-6) O.push(q); if (x * y < 0 && Math.abs(x) > 1e-6 && Math.abs(y) > 1e-6) { const t = x / (x - y); O.push([q[0] + (w[0] - q[0]) * t, q[1] + (w[1] - q[1]) * t, q[2] + (w[2] - q[2]) * t]); } x = y; }
      Q = O; }
    if (Q.length > 2) out.push(...Q);
  }
  return out;
}
export const obal = P => { const o = [[Infinity, -Infinity], [Infinity, -Infinity], [Infinity, -Infinity]]; for (const q of P) for (let i = 0; i < 3; i++) { if (q[i] < o[i][0]) o[i][0] = q[i]; if (q[i] > o[i][1]) o[i][1] = q[i]; } return o; };
export const vedla = (a, b, m = 0) => a[0][0] > b[0][1] + m || b[0][0] > a[0][1] + m || a[1][0] > b[1][1] + m || b[1][0] > a[1][1] + m || a[2][0] > b[2][1] + m || b[2][0] > a[2][1] + m;
export const vystupuje = (R, p) => { let m = -Infinity; for (const r of R) { const x = r[0] * p[0] + r[1] * p[1] + r[2] * p[2] + r[3]; if (x > m) m = x; } return m; };
export const vnutri = (R, p, tol = 0) => vystupuje(R, p) <= tol;
// časť priamky p + v·t vnútri telesa: [od, do] alebo null
export function usecka(R, p, v) { let a = -Infinity, b = Infinity; for (const r of R) { const k = r[0] * v[0] + r[1] * v[1] + r[2] * v[2], x = -(r[0] * p[0] + r[1] * p[1] + r[2] * p[2] + r[3]); if (Math.abs(k) < 1e-9) { if (x < 0) return null; } else if (k > 0) b = Math.min(b, x / k); else a = Math.max(a, x / k); } return b > a ? [a, b] : null; }
// najväčšia medzera medzi telesami podľa ich stien; body = ich vrcholy
export function odstup(Ra, Pa, Rb, Pb) {
  let d = -Infinity, n = null; const skus = (R, P, zn) => { for (const r of R) { let m = Infinity; for (const p of P) { const x = r[0] * p[0] + r[1] * p[1] + r[2] * p[2] + r[3]; if (x < m) { m = x; if (m <= d) break; } } if (m > d) { d = m; n = [r[0] * zn, r[1] * zn, r[2] * zn]; } } };
  skus(Rb, Pa, 1); skus(Ra, Pb, -1); return {d, n};
}
