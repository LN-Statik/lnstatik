// ================================================================== STRECHA PODĽA MXF (výrobné dáta Pamiru) – používateľ 11. 11. 2026: „prejdi si chyby kontroly, prečo vznikajú a ako ich odstrániť“
// Zistenie (25ZK046, 25ZK076, 25ZK085): uložený .pmr nemusí byť posledný stav – výroba (MXF, výrobný výkres) vznikla po ďalších úpravách (iný počet kusov V2 3× ↔ 1×,
// konce väzníkov skrátené o 55 mm, krokvy o 24 mm…), a Pamir vo výrobe delí väzník na varianty N1.1 / N1.2 (každý osadený kus má vlastné orezanie, zrkadlové prúty „O1/“).
// Preto: keď je v 06_Výroba MXF, väzníky (tvary prútov, dosky, počty a osadenie v budove) sa berú z MXF – presne ako sa vyrobia. Steny, pomúrnice a zavetrenie ostávajú z .pmr.
// Kus S má navyše S.mx = {o, ex, ey, ez} (bod väzníka [x, y, z] → budova = o + x·ex + y·ey + z·ez, z od stredu hrúbky) – toWorld (geom3d) ho uprednostní.
import {polyhedron} from '../apps/vazniky/geom3d.js';
import {mxfVerts, mxfWorld} from './mxf.js';
import {baseMk} from './vyroba.js';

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
// os prúta v rovine väzníka: najdlhšia hrana prednej steny, čiara v strede šírky
function axisOf(F) { let best = null; F.forEach((a, i) => { const b = F[(i + 1) % F.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (!best || l > best.l) best = {l, d: [(b[0] - a[0]) / (l || 1), (b[1] - a[1]) / (l || 1)]}; });
  const d = best.d, n = [-d[1], d[0]], s = F.map(p => p[0] * d[0] + p[1] * d[1]), t = F.map(p => p[0] * n[0] + p[1] * n[1]), s0 = Math.min(...s), s1 = Math.max(...s), tm = (Math.min(...t) + Math.max(...t)) / 2;
  return [d[0] * s0 + n[0] * tm, d[1] * s0 + n[1] * tm, d[0] * s1 + n[0] * tm, d[1] * s1 + n[1] * tm]; }
// doska MXF (obrys v rovine väzníka) → {type, gauge, w, l, at, a}
function plateOf(p) { const P = p.P; if (!P || P.length < 3) return null; const c = [P.reduce((a, q) => a + q[0], 0) / P.length, P.reduce((a, q) => a + q[1], 0) / P.length];
  let best = null; P.forEach((a, i) => { const b = P[(i + 1) % P.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (!best || l > best.l) best = {l, a: Math.atan2(b[1] - a[1], b[0] - a[0])}; });
  const d = [Math.cos(best.a), Math.sin(best.a)], n = [-d[1], d[0]], s = P.map(q => (q[0] - c[0]) * d[0] + (q[1] - c[1]) * d[1]), t = P.map(q => (q[0] - c[0]) * n[0] + (q[1] - c[1]) * n[1]);
  const pt = p.pt || {}; return {type: pt.name || '', gauge: pt.gauge || '', l: Math.round(Math.max(...s) - Math.min(...s)), w: Math.round(Math.max(...t) - Math.min(...t)), at: c, a: ((best.a * 180 / Math.PI) % 180 + 180) % 180}; }

// kusy strechy z MXF; sol0 = kusy z .pmr (na posun výšky a priradenie)
export function mxSolids(mxf, sol0, byMark = {}, zBear = null) {      // zBear: výška uloženia v súradniciach MXF (steny z MXF – .pmr je iný návrh)
  const zm = Math.min(...mxf.inst.flatMap(I => (mxf.frames[I.name] || {members: []}).members.flatMap(q => mxfVerts(q).map(v => mxfWorld(I, v, v[2])[2]))));
  const zo = Math.min(...sol0.flatMap(S => S.members.flatMap(m => m.V.map(v => worldOf(S, v)[2])))), dz = zBear != null ? zBear : isFinite(zm) && isFinite(zo) ? zm - zo : 0;
  const memC = {};      // tvary prútov raz na rám
  const out = [];
  mxf.inst.forEach((I, k) => { const fr = mxf.frames[I.name]; if (!fr || !fr.members.length) return; const tm = baseMk(I.name);
    const zz = fr.members.flatMap(q => [q.z0, q.z1]), z0 = Math.min(...zz), z1 = Math.max(...zz), zc = (z0 + z1) / 2, w2 = (z1 - z0) / 2;
    // sústava MXF je ľavotočivá (ez = −ex × ey) → z otočiť, inak sú steny telies naruby (raycast, kladenie spojov)
    const cr = cross(I.ex, I.ey), sg = dot(cr, I.ez) < 0 ? -1 : 1, ez = I.ez.map(v => v * sg), ck = fr.name + '|' + sg;
    let M = memC[ck]; if (!M) { M = memC[ck] = fr.members.map(q => { const V = mxfVerts(q).map(v => [v[0], v[1], sg * (v[2] - zc)]), ph = polyhedron(hullPlanes(V));
      return {label: String(q.name || '').replace(/\/$/, ''), mir: /\/$/.test(q.name || ''), kind: q.kind, ply: 0, V: ph.V.length >= 4 ? ph.V : V, F: ph.F, convex: true, poly: q.F, axis: axisOf(q.F), mxq: {b: q.b, h: q.h, flat: q.flat, grade: q.grade, name: q.name, ply: q.ply || 1}}; }); }
    const o = [I.o[0] + I.ez[0] * zc, I.o[1] + I.ez[1] * zc, I.o[2] + I.ez[2] * zc - dz], hx = Math.hypot(I.ex[0], I.ex[1]), nz = Math.hypot(I.ez[0], I.ez[1]);
    const S = {k: out.length, tm, mx: {o, ex: I.ex, ey: I.ey, ez}, P0: [o[0], o[1]], z: o[2], u: hx > 1e-6 ? [I.ex[0] / hx, I.ex[1] / hx] : [1, 0], n: nz > 1e-6 ? [ez[0] / nz, ez[1] / nz] : [0, 1], c: hx, s: I.ex[2], w2, ply: fr.ply || 1, members: M, plates: platesFor(fr, byMark[tm]), variant: I.name};
    if (Math.abs(ez[2]) > 0.5) S.lie = {X: I.ex, Y: I.ey, N: ez};      // väzník ležiaci v rovine strechy (štítový rebrík, stužidlo)
    out.push(S); void k; });
  // výška: najnižšie body celej strechy sa nemusia zhodovať (presah horného pásu v .pmr ide nižšie, vo výrobe je inak zrezaný – 25ZK046 / 076 o 120 / 75 mm vyššie)
  //   → posun = medián rozdielov najnižšieho bodu dvojíc kusov (rovnaké označenie, najbližšie v pôdoryse)
  const mz = S => { let z = Infinity, x = 0, y = 0, n = 0; S.members.forEach(m => m.V.forEach(v => { const w = worldOf(S, v); if (w[2] < z) z = w[2]; x += w[0]; y += w[1]; n++; })); return {z, x: x / (n || 1), y: y / (n || 1)}; };
  const A0 = sol0.map(S => ({tm: S.tm, ...mz(S)})), D = [];
  out.forEach(S => { const a = mz(S); let best = null; A0.forEach(b => { if (b.tm !== S.tm) return; const d = Math.hypot(b.x - a.x, b.y - a.y); if (!best || d < best.d) best = {d, b}; }); if (best && best.d < 1500) D.push(best.b.z - a.z); });
  if (D.length) { D.sort((a, b) => a - b); const sh = D[D.length >> 1]; if (Math.abs(sh) > 0.5) out.forEach(S => { S.mx.o[2] += sh; S.z = S.mx.o[2]; }); }
  return {sol: out, dz};
}
// bod kusu → budova (rovnaké ako geom3d.toWorld, tu bez závislosti)
function worldOf(S, v) { if (S.mx) { const {o, ex, ey, ez} = S.mx; return [0, 1, 2].map(i => o[i] + v[0] * ex[i] + v[1] * ey[i] + v[2] * ez[i]); }
  if (S.lie) { const {X, Y, N} = S.lie, t = v[2] - S.w2; return [0, 1, 2].map(i => (i < 2 ? S.P0[i] : S.z) + v[0] * X[i] + v[1] * Y[i] + t * N[i]); }
  const c = S.c ?? 1, s = S.s || 0, a = v[0] * c - v[1] * s; return [S.P0[0] + a * S.u[0] + v[2] * S.n[0], S.P0[1] + a * S.u[1] + v[2] * S.n[1], (S.z || 0) + v[0] * s + v[1] * c]; }
// dosky: poloha a rozmer z MXF (typ dosky PlateType: skutočné w × l); meno ako na výkrese (.pmr / výkaz píše 813, MXF 0812) – z dosky .pmr s rovnakou hrúbkou a rozmerom, inak meno MXF
const PC = new WeakMap();
function platesFor(fr, F) { let c = PC.get(fr); if (c) return c; const P0 = ((F && F.plates) || []);
  c = fr.plates.map(p => { const o = plateOf(p); if (!o) return null; const pt = p.pt || {}; if (pt.w && pt.l) { o.w = Math.round(Math.min(pt.w, pt.l)); o.l = Math.round(Math.max(pt.w, pt.l)); }
    const q = P0.find(q => q.gauge === o.gauge && Math.abs(Math.min(q.w, q.l) - o.w) < 3 && Math.abs(Math.max(q.w, q.l) - o.l) < 3); if (q) o.type = q.type; return o; }).filter(Boolean); PC.set(fr, c); return c; }
