// ================================================================== PRÚT – rozmery prúta z telesa a konvexný obal (pre model z .ifc)
// Vybraté z model.js a mxsol.js (11. 12. 2026), aby program nenačítaval starý postup (.pmr, MXF, výrobné PDF) – ten je v archiv/.
const r1 = v => Math.round(v * 10) / 10;
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); };
// konvexný obal bodov → roviny [nx, ny, nz, d] (n · p ≤ d) pre polyhedron
export function hullPlanes(P) {
  const out = [], n0 = P.length;
  for (let i = 0; i < n0; i++) for (let j = i + 1; j < n0; j++) for (let k = j + 1; k < n0; k++) {
    let n = cross(sub(P[j], P[i]), sub(P[k], P[i])); const L = Math.hypot(...n); if (L < 1e-6) continue; n = n.map(x => x / L); let d = dot(n, P[i]), pos = 0, neg = 0;
    for (const q of P) { const s = dot(n, q) - d; if (s > 0.05) pos++; else if (s < -0.05) neg++; if (pos && neg) break; }
    if (pos && neg) continue; if (pos) { n = n.map(x => -x); d = -d; }
    if (!out.some(q => Math.abs(q[0] - n[0]) < 1e-4 && Math.abs(q[1] - n[1]) < 1e-4 && Math.abs(q[2] - n[2]) < 1e-4 && Math.abs(q[3] - d) < 0.05)) out.push([n[0], n[1], n[2], d]); }
  return out;
}

function axisDir(P, dep) { const E = P.map((a, i) => { const b = P[(i + 1) % P.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return {l, d: l ? [(b[0] - a[0]) / l, (b[1] - a[1]) / l] : [1, 0]}; }).sort((x, y) => y.l - x.l);
  const ext = d => { const t = P.map(p => -p[0] * d[1] + p[1] * d[0]); return Math.max(...t) - Math.min(...t); };
  const C = dep ? E.filter(e => e.l >= 0.5 * E[0].l && Math.abs(ext(e.d) - dep) < 1).sort((x, y) => Math.abs(ext(x.d) - dep) - Math.abs(ext(y.d) - dep) || y.l - x.l) : [];
  // krátky kus (stĺpik nižší než jeho prierez – 25ZK076 PN2 „1“: 72 mm pri výške 170) – os = hrana, ku ktorej je šírka = výška prierezu, aj keď je kratšia
  const C2 = dep && !C.length ? E.filter(e => e.l > 5 && Math.abs(ext(e.d) - dep) < 1) : [];
  let d = (C[0] || C2[0] || E[0]).d;
  if (d[0] < -1e-9 || (Math.abs(d[0]) < 1e-9 && d[1] < 0)) d = [-d[0], -d[1]]; return d; }
const hull2 = P => { P = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
  for (const p of P) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 1e-9) lo.pop(); lo.push(p); }
  for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 1e-9) up.pop(); up.push(p); }
  return lo.slice(0, -1).concat(up.slice(0, -1)); };

// rozmery prúta z jeho telesa (súradnice väzníka, mm): celková dĺžka, stredová dĺžka, úkosy
export function memberDims(m, dep) {
  const V = m.V, P2 = V.map(v => [v[0], v[1]]), H = hull2(P2), d = axisDir(H, dep), n = [-d[1], d[0]];
  const s = V.map(v => v[0] * d[0] + v[1] * d[1]), t = V.map(v => v[0] * n[0] + v[1] * n[1]), zz = V.map(v => v[2]);
  const s0 = Math.min(...s), s1 = Math.max(...s), tm = (Math.min(...t) + Math.max(...t)) / 2, zm = (Math.min(...zz) + Math.max(...zz)) / 2;
  // stredová dĺžka: priamka p(u) = d·u + n·tm + z·zm orezaná rovinami stien
  //   ÚKOS sa do stredovej dĺžky nepočíta (ako Pamir – overené 25ZK076: K1–K12, N5, NK2 o 24 mm): šikmá stena úkosu sa nahradí kolmým rezom cez jej vonkajšiu hranu (dlhšia strana)
  const flat0 = Math.max(...zz) - Math.min(...zz) > (dep || 0) + 1;
  let u0 = -1e9, u1 = 1e9; (m.F || []).forEach(f => { const L0 = Math.hypot(...f.n), nz0 = Math.abs(f.n[2]) / (L0 || 1), bv = !flat0 && nz0 > 0.02 && nz0 < 0.995, h2 = Math.hypot(f.n[0], f.n[1]) || 1;
    const nn = bv ? [f.n[0] / h2, f.n[1] / h2, 0] : f.n, q = bv ? f.idx.map(k => V[k]).reduce((a, v) => (v[0] * nn[0] + v[1] * nn[1] > a[0] * nn[0] + a[1] * nn[1] ? v : a)) : V[f.idx[0]];
    const dd = nn[0] * q[0] + nn[1] * q[1] + nn[2] * q[2], den = nn[0] * d[0] + nn[1] * d[1], c0 = nn[0] * n[0] * tm + nn[1] * n[1] * tm + nn[2] * zm;
    if (Math.abs(den) < 1e-12) return; const u = (dd - c0) / den; if (den > 0) u1 = Math.min(u1, u); else u0 = Math.max(u0, u); });
  const bev = []; (m.F || []).forEach(f => { const L = Math.hypot(...f.n), nz = Math.abs(f.n[2]) / (L || 1); if (nz > 0.02 && nz < 0.995) { const c = f.idx.reduce((a, k) => a + V[k][0] * d[0] + V[k][1] * d[1], 0) / f.idx.length;
    bev.push({ang: r1(Math.asin(nz) * 180 / Math.PI), end: c - s0 < (s1 - s0) / 2 ? 0 : 1, P: hull2(f.idx.map(k => [V[k][0], V[k][1]]))}); } });
  // uhly rezov v rovine väzníka: hrany obrysu nerovnobežné s osou – ostrý uhol hrany s osou (90 = pravouhlý rez)
  const ang = []; H.forEach((a, k) => { const b = H[(k + 1) % H.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 3) return; const c = Math.abs((b[0] - a[0]) * d[0] + (b[1] - a[1]) * d[1]) / l, g = Math.acos(Math.min(1, c)) * 180 / Math.PI;
    if (g > 0.3 && g < 89.7) ang.push({ang: r1(g), end: ((a[0] + b[0]) / 2 * d[0] + (a[1] + b[1]) / 2 * d[1]) - s0 < (s1 - s0) / 2 ? 0 : 1}); });
  return {len: s1 - s0, lenC: u1 > u0 ? u1 - u0 : null, d, n, s0, s1, out: H, thick: Math.max(...zz) - Math.min(...zz), bev, ang};
}
