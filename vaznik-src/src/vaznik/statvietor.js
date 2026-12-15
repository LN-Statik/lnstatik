// ================================================================== VIETOR – OBLASTI F, G, H, I, J, L, M, N NA STRECHE (14. 12. 2026, používateľ: „pre vietor chcem mať rozkreslené oblasti F, G, H…“)
// Prevzaté z archívnej statiky (archiv/src/vaznik/statika.js, 30. 11.): roviny strechy = pôdorys plôch z IFC (rfaces) + rovina preložená hornými pásmi.
// Rozdelenie podľa EN 1991-1-4 obr. 7.8 / 7.9 – ZJEDNODUŠENÉ, OVERIŤ: e = min(b, 2h); návetrná rovina F (rohy e/4 × e/10), G (pás e/10), H; záveterná I, J (pás e/10 pri hrebeni);
// bočná (nárožie / štít) L (e/10), M (do e/2), N. cpe,10 podľa tab. 7.4a / 7.5 (θ = 0°) – HODNOTY OVERIŤ V NORME.
import {toWorld} from '../apps/vazniky/geom3d.js';

export const WDIRS = [['+x', '+X', [1, 0]], ['-x', '−X', [-1, 0]], ['+y', '+Y', [0, 1]], ['-y', '−Y', [0, -1]]];
export const CPE_T = {
  F: {5: [-1.7, 0], 15: [-0.9, 0.2], 30: [-0.5, 0.5], 45: [0, 0.7], 60: [0, 0.7]}, G: {5: [-1.2, 0], 15: [-0.8, 0.2], 30: [-0.5, 0.7], 45: [0, 0.7], 60: [0, 0.7]},
  H: {5: [-0.6, 0], 15: [-0.3, 0.2], 30: [-0.2, 0.4], 45: [0, 0.6], 60: [0, 0.7]}, I: {5: [-0.3, 0], 15: [-0.5, 0], 30: [-0.4, 0], 45: [-0.3, 0], 60: [-0.3, 0]},
  J: {5: [-0.6, 0], 15: [-1.0, 0], 30: [-0.7, 0], 45: [-0.6, 0], 60: [-0.6, 0]}, L: {5: [-1.2, 0], 15: [-1.4, 0], 30: [-1.4, 0], 45: [-1.3, 0], 60: [-1.2, 0]},
  M: {5: [-0.6, 0], 15: [-0.6, 0], 30: [-0.8, 0], 45: [-0.8, 0], 60: [-0.4, 0]}, N: {5: [-0.4, 0], 15: [-0.3, 0], 30: [-0.2, 0], 45: [-0.2, 0], 60: [-0.2, 0]}};
export const ZONE_TXT = {F: 'návetrná – rohy pri odkvape', G: 'návetrná – pás pri odkvape', H: 'návetrná – stred', I: 'záveterná', J: 'záveterná – pás pri hrebeni', L: 'bočná – pás pri návetrnom okraji', M: 'bočná – stred', N: 'bočná – záveterná časť'};
/* farby oblastí – bez oranžovej (zásada UI): sanie pri okrajoch sýtejšie */
export const ZONE_COL = {F: 0xE0868C, G: 0xC99AD6, H: 0x93A9E6, I: 0x7CC4BC, J: 0x6AA9D4, L: 0xB3A1E6, M: 0x9CC8A4, N: 0x86BCD6};      /* 14. 12. používateľ: krajšie, pokojnejšie farby oblastí */
const lerpT = (T, a) => { const k = Object.keys(T).map(Number).sort((x, y) => x - y); if (a <= k[0]) return T[k[0]].slice(); for (let i = 1; i < k.length; i++) if (a <= k[i]) { const t = (a - k[i - 1]) / (k[i] - k[i - 1]); return T[k[i - 1]].map((v, j) => v + (T[k[i]][j] - v) * t); } return T[k[k.length - 1]].slice(); };
export const cpeOf = (zn, al) => lerpT(CPE_T[zn], al);
export const inP = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
/* ear-clipping trojuholníky pôdorysu (indexy vrcholov) */
const triangulate = P => { const n = P.length, ar = P.reduce((a, p, i) => { const q = P[(i + 1) % n]; return a + p[0] * q[1] - q[0] * p[1]; }, 0) > 0 ? 1 : -1, I = P.map((_, i) => i), T = []; let g = 0;
  while (I.length > 3 && g++ < 500) { let ok = false; for (let k = 0; k < I.length; k++) { const a = P[I[(k + I.length - 1) % I.length]], b = P[I[k]], c = P[I[(k + 1) % I.length]], cr = ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) * ar; if (cr <= 1e-6) continue;
      if (I.some(j => { const p = P[j]; if (p === a || p === b || p === c) return false; const s1 = ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) * ar, s2 = ((c[0] - b[0]) * (p[1] - b[1]) - (c[1] - b[1]) * (p[0] - b[0])) * ar, s3 = ((a[0] - c[0]) * (p[1] - c[1]) - (a[1] - c[1]) * (p[0] - c[0])) * ar; return s1 >= 0 && s2 >= 0 && s3 >= 0; })) continue;
      T.push([I[(k + I.length - 1) % I.length], I[k], I[(k + 1) % I.length]]); I.splice(k, 1); ok = true; break; } if (!ok) break; }
  if (I.length === 3) T.push(I.slice()); return T; };
const det3 = M => M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]);

/* geometria: roviny strechy (pôdorys plochy + rovina cez horné pásy v nej), budova (rozmery, výška od spodku stien) */
export function roofGeom(R, PTS) { if (R._rg) return R._rg;
  const seg = PTS ? PTS.slice() : []; if (!PTS) (R.sol || []).forEach(S => (S.members || []).forEach(m => { if (!/Horn/.test(m.kind || '') || !m.axis || m.axis.length !== 4) return; const a = toWorld(S, [m.axis[0], m.axis[1], 0]), b = toWorld(S, [m.axis[2], m.axis[3], 0]); for (let t = 0; t <= 1; t += 0.25) seg.push([0, 1, 2].map(i => a[i] + (b[i] - a[i]) * t)); }));
  const zTop = Math.max(...seg.map(p => p[2]), 0);
  const faces = ((R.pmr && R.pmr.layout && R.pmr.layout.rfaces) || []).map((F, fi) => { const dr = (R.roofDrw || []).find(f => f.plan === F);      /* 15. 12.: nakreslená strešná rovina – presná rovina, nie preložená cez horné pásy */
    if (dr) { const z = (x, y) => dr.a * x + dr.b * y + dr.c, gl = Math.hypot(dr.a, dr.b), zs = F.map(p => z(p[0], p[1])); return {fi, plan: F, a: dr.a, b: dr.b, c: dr.c, z, alpha: Math.atan(gl) * 180 / Math.PI, down: gl > 1e-6 ? [-dr.a / gl, -dr.b / gl] : [0, 0], zEave: Math.min(...zs), zRidge: Math.max(...zs), npts: 99}; }
    const pts = seg.filter(p => inP(F, p[0], p[1])); let a = 0, b = 0, c = zTop; const n = pts.length;
    if (n >= 3) { let sx = 0, sy = 0, sz = 0, sxx = 0, syy = 0, sxy = 0, sxz = 0, syz = 0; pts.forEach(([x, y, z]) => { sx += x; sy += y; sz += z; sxx += x * x; syy += y * y; sxy += x * y; sxz += x * z; syz += y * z; });
      const A = [[sxx, sxy, sx], [sxy, syy, sy], [sx, sy, n]], B = [sxz, syz, sz], D = det3(A); if (Math.abs(D) > 1e-9) { const rep = i => A.map((r, k) => r.map((v, j) => j === i ? B[k] : v)); a = det3(rep(0)) / D; b = det3(rep(1)) / D; c = det3(rep(2)) / D; } }
    const gl = Math.hypot(a, b), alpha = Math.atan(gl) * 180 / Math.PI, down = gl > 1e-6 ? [-a / gl, -b / gl] : [0, 0], z = (x, y) => a * x + b * y + c, zs = F.map(p => z(p[0], p[1]));
    return {fi, plan: F, a, b, c, z, alpha, down, zEave: Math.min(...zs), zRidge: Math.max(...zs), npts: n}; }).filter(f => f.npts >= 3);
  /* 14. 12. používateľ: „strešné roviny nie sú dobre pospájané… uvažuj ako so zaťažovacím panelom“ – vrcholy rovín, ktoré sú pri sebe (do 200 mm v pôdoryse),
     sa zlúčia do jedného bodu s priemernou výškou; plocha = trojuholníky cez tieto vrcholy → susedné roviny majú spoločné hrany, panel prechádza osami horných pásov */
  { const V = []; faces.forEach(f => f.plan.forEach((p, i) => V.push({f, i, x: p[0], y: p[1], z: f.z(p[0], p[1])}))); const used = new Set();
    V.forEach(v => { if (used.has(v)) return; const C = V.filter(u => !used.has(u) && Math.hypot(u.x - v.x, u.y - v.y) < 200); C.forEach(u => used.add(u)); const x = C.reduce((a, u) => a + u.x, 0) / C.length, y = C.reduce((a, u) => a + u.y, 0) / C.length, z = C.reduce((a, u) => a + u.z, 0) / C.length; C.forEach(u => { u.X = x; u.Y = y; u.Z = z; }); });
    faces.forEach(f => { const W3 = V.filter(u => u.f === f).sort((a, b) => a.i - b.i); f.plan = W3.map(u => [u.X, u.Y]); f.vz = W3.map(u => u.Z); const zp = f.z;
      let tri = []; try { tri = triangulate(f.plan); } catch (e) { tri = []; } f.tri = tri;
      f.z = (x, y) => { for (const t of tri) { const [A, B, C] = t.map(i => [f.plan[i][0], f.plan[i][1], f.vz[i]]), d = (B[1] - C[1]) * (A[0] - C[0]) + (C[0] - B[0]) * (A[1] - C[1]); if (Math.abs(d) < 1e-6) continue; const l1 = ((B[1] - C[1]) * (x - C[0]) + (C[0] - B[0]) * (y - C[1])) / d, l2 = ((C[1] - A[1]) * (x - C[0]) + (A[0] - C[0]) * (y - C[1])) / d, l3 = 1 - l1 - l2; if (l1 > -1e-3 && l2 > -1e-3 && l3 > -1e-3) return l1 * A[2] + l2 * B[2] + l3 * C[2]; } return zp(x, y); };
      const zs = f.vz; f.zEave = Math.min(...zs); f.zRidge = Math.max(...zs); }); }
  const WS = ((R.pmr && R.pmr.layout && R.pmr.layout.walls) || []).filter(w => w.poly), xs = WS.flatMap(w => w.poly.map(p => p[0])), ys = WS.flatMap(w => w.poly.map(p => p[1])), zb = WS.length ? Math.min(...WS.map(w => w.zb != null ? w.zb : 0)) : 0;
  const v = {zTop, faces, zb, bx: xs.length ? [Math.min(...xs), Math.max(...xs)] : [0, 1], by: ys.length ? [Math.min(...ys), Math.max(...ys)] : [0, 1], h: (zTop - zb) / 1000};
  try { Object.defineProperty(R, '_rg', {value: v, configurable: true}); } catch (e) { /* nič */ } return v; }

/* oblasti pre smer vetra d (0..3): pre každú rovinu polygóny oblastí v pôdoryse */
export function windZones(Gm, d) {
  const w = WDIRS[d][2], b = (Math.abs(w[0]) > 0.5 ? Gm.by[1] - Gm.by[0] : Gm.bx[1] - Gm.bx[0]) / 1000, e = Math.min(b, 2 * Gm.h) * 1000;
  const role = f => { const c = -(f.down[0] * w[0] + f.down[1] * w[1]); return f.alpha < 3 ? 'flat' : c > 0.5 ? 'win' : c < -0.5 ? 'lee' : 'side'; };
  const clip = (P, A, B, Cc) => { if (!P) return null; const o = []; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length], vp = A * p[0] + B * p[1] + Cc, vq = A * q[0] + B * q[1] + Cc; if (vp >= 0) o.push(p); if ((vp >= 0) !== (vq >= 0)) { const t = vp / (vp - vq); o.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } } return o.length >= 3 ? o : null; };
  const polys = f => { const r = role(f), tan = Math.tan(f.alpha * Math.PI / 180) || 1e-6, out = [], add = (zn, P) => { if (P) out.push({zn, poly: P}); };
    const sE = () => [f.a / tan, f.b / tan, (f.c - f.zEave) / tan], sR = () => [-f.a / tan, -f.b / tan, (f.zRidge - f.c) / tan];
    if (r === 'win') { const e10 = e / 10, [a1, b1, c1] = sE(), strip = clip(f.plan, -a1, -b1, e10 - c1), rest = clip(f.plan, a1, b1, c1 - e10), tv = [-f.down[1], f.down[0]], ts = f.plan.map(p => p[0] * tv[0] + p[1] * tv[1]), t0 = Math.min(...ts), t1 = Math.max(...ts);
      if (strip) { add('F', clip(strip, -tv[0], -tv[1], t0 + e / 4)); add('F', clip(strip, tv[0], tv[1], -(t1 - e / 4))); const g1 = clip(strip, tv[0], tv[1], -(t0 + e / 4)); add('G', clip(g1, -tv[0], -tv[1], t1 - e / 4)); } add('H', rest); }
    else if (r === 'lee') { const [a1, b1, c1] = sR(); add('J', clip(f.plan, -a1, -b1, e / 10 - c1)); add('I', clip(f.plan, a1, b1, c1 - e / 10)); }
    else if (r === 'side') { const ss = f.plan.map(p => p[0] * w[0] + p[1] * w[1]), s0 = Math.min(...ss); add('L', clip(f.plan, -w[0], -w[1], s0 + e / 10)); const m1 = clip(f.plan, w[0], w[1], -(s0 + e / 10)); add('M', clip(m1, -w[0], -w[1], s0 + e / 2)); add('N', clip(f.plan, w[0], w[1], -(s0 + e / 2))); }
    else add('H', f.plan.slice()); return out; };
  return {d, w, e, b, role, polys};
}
