// ================================================================== STATIKA v2 – predbežné, KONTROLOVATEĽNÉ overenie (používateľ 30. 11.: „kontrolovateľnosť je priorita č. 1“)
// Postup (každý krok sa dá pozrieť v programe a v správe):
//  1. geometria: roviny strechy (pôdorys z Pamiru + rovina cez horné pásy), budova (rozmery, výška nad terénom)
//  2. zaťaženia: G vlastná tiaž (v sklone), Gc podhľad (na dolnom páse), S sneh EN 1991-1-3, W vietor EN 1991-1-4 – 4 smery, oblasti F…N, cpe,10, cpi
//  3. zaťažovacie šírky: polovica vzdialenosti k susedným rovnobežným väzníkom; na okraji vzdialenosť k okraju strechy
//  4. prútový model každého väzníka: osi prútov z Pamiru, pásy rámové (spojité), výplň kĺbová; podpery: prvá pomúrnica kĺb, ostatné posuvné;
//     zavesenie na nosnom väzníku = zvislá podpera, jej reakcia ide do nosného väzníka ako bremeno
//  5. reakcie po zaťažovacích stavoch → kombinácie EN 1990 (6.10, STR) → zdvih a tlak na každej podpere, porovnanie s únosnosťou spoja
import {contacts} from './spoje.js';
import {toWorld} from '../apps/vazniky/geom3d.js';

export const ST_DEF = {g: null, gc: 0, sk: 1.0, ce: 1, ct: 1, mu: null, vb: 26, cdir: 1, cseas: 1, tc: 'II', z: null, cpiS: 0.2, cpiP: -0.3, E: 11000, gG: 1.35, gGi: 1.0, gQ: 1.5, psiS: 0.5, psiW: 0.6, uLim: 300, Gl: null, Gcl: null};
// vrstvy vlastnej tiaže (nastavenia → Zaťaženie); hodnoty kN/m² – orientačné, prepíše používateľ
export const G_LAYERS = {l: [['Krytina (plech / ľahká)', 0.10], ['Latovanie + kontralaty', 0.06], ['Fólia', 0.01], ['Väzníky – vlastná tiaž', 0.18], ['Rezerva', 0.10]], t: [['Krytina (pálená / betónová)', 0.55], ['Latovanie + kontralaty', 0.06], ['Fólia', 0.01], ['Väzníky – vlastná tiaž', 0.18], ['Rezerva', 0.05]]};
export const GC_LAYERS = [['Sadrokartón + rošt', 0.15], ['Tepelná izolácia', 0.08], ['Parozábrana, inštalácie', 0.02]];
export const sumL = L => (L || []).reduce((a, x) => a + (+x[1] || 0), 0);
export const snowMu = (f, P) => P.mu != null ? P.mu : f.alpha <= 30 ? 0.8 : f.alpha < 60 ? 0.8 * (60 - f.alpha) / 30 : 0;
export const snowS = (f, P) => snowMu(f, P) * (P.ce || 1) * (P.ct || 1) * P.sk;      // na m² pôdorysu
export const TERR = {'0': [0.003, 1], 'I': [0.01, 1], 'II': [0.05, 2], 'III': [0.3, 5], 'IV': [1.0, 10]};
export const WDIRS = [['+x', 'vietor v smere +x', [1, 0]], ['−x', 'vietor v smere −x', [-1, 0]], ['+y', 'vietor v smere +y', [0, 1]], ['−y', 'vietor v smere −y', [0, -1]]];
// EN 1991-1-4 tab. 7.5 (valbová strecha), θ = 0°, cpe,10: [sanie, tlak] podľa sklonu – HODNOTY TREBA OVERIŤ V NORME (dajú sa prepísať v programe)
export const CPE_T = {
  F: {5: [-1.7, 0], 15: [-0.9, 0.2], 30: [-0.5, 0.5], 45: [0, 0.7], 60: [0, 0.7]}, G: {5: [-1.2, 0], 15: [-0.8, 0.2], 30: [-0.5, 0.7], 45: [0, 0.7], 60: [0, 0.7]},
  H: {5: [-0.6, 0], 15: [-0.3, 0.2], 30: [-0.2, 0.4], 45: [0, 0.6], 60: [0, 0.7]}, I: {5: [-0.3, 0], 15: [-0.5, 0], 30: [-0.4, 0], 45: [-0.3, 0], 60: [-0.3, 0]},
  J: {5: [-0.6, 0], 15: [-1.0, 0], 30: [-0.7, 0], 45: [-0.6, 0], 60: [-0.6, 0]}, L: {5: [-1.2, 0], 15: [-1.4, 0], 30: [-1.4, 0], 45: [-1.3, 0], 60: [-1.2, 0]},
  M: {5: [-0.6, 0], 15: [-0.6, 0], 30: [-0.8, 0], 45: [-0.8, 0], 60: [-0.4, 0]}, N: {5: [-0.4, 0], 15: [-0.3, 0], 30: [-0.2, 0], 45: [-0.2, 0], 60: [-0.2, 0]}};
export const ZONE_TXT = {F: 'návetrná – rohy pri odkvape', G: 'návetrná – pás pri odkvape', H: 'návetrná – stred', I: 'záveterná', J: 'záveterná – pás pri hrebeni',
  L: 'bočná – pás pri návetrnom okraji', M: 'bočná – stred', N: 'bočná – záveterná časť'};
export const ZONE_COL = {F: '#B42318', G: '#E0532C', H: '#F29A5C', I: '#5B8DEF', J: '#3B5FC0', L: '#C2410C', M: '#F2B66D', N: '#8FB3F5'};
const lerpT = (T, a) => { const k = Object.keys(T).map(Number).sort((x, y) => x - y); if (a <= k[0]) return T[k[0]].slice(); for (let i = 1; i < k.length; i++) if (a <= k[i]) { const t = (a - k[i - 1]) / (k[i] - k[i - 1]); return T[k[i - 1]].map((v, j) => v + (T[k[i]][j] - v) * t); } return T[k[k.length - 1]].slice(); };
export function windQp(vb, z, tc) { const [z0, zmin] = TERR[tc] || TERR.II, ze = Math.max(z, zmin), kr = 0.19 * Math.pow(z0 / 0.05, 0.07), cr = kr * Math.log(ze / z0), Iv = 1 / Math.log(ze / z0), vm = cr * vb, qb = 0.5 * 1.25 * vb * vb / 1000;
  return {z0, zmin, ze, qb, kr, cr, Iv, vm, qp: (1 + 7 * Iv) * 0.5 * 1.25 * vm * vm / 1000, ce: (1 + 7 * Iv) * cr * cr}; }
export const inP = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
const f2s = v => (Math.round(v * 100) / 100).toLocaleString('sk-SK');
const det3 = M => M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]);

// ---------------------------------------------------------------- 1. geometria
function geometry(R) {
  const seg = []; R.sol.forEach(S => (S.members || []).forEach(m => { if (!/Horný/.test(m.kind) || !m.axis) return; const a = toWorld(S, [m.axis[0], m.axis[1], 0]), b = toWorld(S, [m.axis[2], m.axis[3], 0]); for (let t = 0; t <= 1; t += 0.25) seg.push([0, 1, 2].map(i => a[i] + (b[i] - a[i]) * t)); }));
  const zTop = Math.max(...seg.map(p => p[2]), 0);
  const faces = ((R.pmr.layout && R.pmr.layout.rfaces) || []).map((F, fi) => { const pts = seg.filter(p => inP(F, p[0], p[1])); let a = 0, b = 0, c = zTop; const n = pts.length;
    if (n >= 3) { let sx = 0, sy = 0, sz = 0, sxx = 0, syy = 0, sxy = 0, sxz = 0, syz = 0; pts.forEach(([x, y, z]) => { sx += x; sy += y; sz += z; sxx += x * x; syy += y * y; sxy += x * y; sxz += x * z; syz += y * z; });
      const A = [[sxx, sxy, sx], [sxy, syy, sy], [sx, sy, n]], B = [sxz, syz, sz], D = det3(A); if (Math.abs(D) > 1e-9) { const rep = i => A.map((r, k) => r.map((v, j) => j === i ? B[k] : v)); a = det3(rep(0)) / D; b = det3(rep(1)) / D; c = det3(rep(2)) / D; } }
    const gl = Math.hypot(a, b), alpha = Math.atan(gl) * 180 / Math.PI, down = gl > 1e-6 ? [-a / gl, -b / gl] : [0, 0], z = (x, y) => a * x + b * y + c, zs = F.map(p => z(p[0], p[1]));
    return {fi, plan: F, a, b, c, z, alpha, down, zEave: Math.min(...zs), zRidge: Math.max(...zs), area: Math.abs(F.reduce((s, p, k) => { const q = F[(k + 1) % F.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2e6, npts: n}; });
  const WS = (R.pmr.layout.walls || []).filter(w => w.poly), xs = WS.flatMap(w => w.poly.map(p => p[0])), ys = WS.flatMap(w => w.poly.map(p => p[1])), zb = Math.min(...WS.map(w => w.zb != null ? w.zb : -3000), -3000);
  return {seg, zTop, faces, zb, bx: [Math.min(...xs), Math.max(...xs)], by: [Math.min(...ys), Math.max(...ys)], h: (zTop - zb) / 1000};
}
export const faceAt = (Gm, x, y) => Gm.faces.find(f => inP(f.plan, x, y)) || null;

// ---------------------------------------------------------------- 2. vietor – oblasti pre smer (zjednodušené rozdelenie podľa obr. 7.9 – over)
export function windZones(Gm, d, P) {
  const w = WDIRS[d][2], Bc = (Math.abs(w[0]) > 0.5 ? Gm.by[1] - Gm.by[0] : Gm.bx[1] - Gm.bx[0]) / 1000, e = Math.min(Bc, 2 * Gm.h) * 1000, over = (P && P.cpe) || {};
  const role = f => { const c = -(f.down[0] * w[0] + f.down[1] * w[1]); return f.alpha < 3 ? 'flat' : c > 0.5 ? 'win' : c < -0.5 ? 'lee' : 'side'; };
  const zoneAt = (f, x, y) => { const r = role(f), tan = Math.tan(f.alpha * Math.PI / 180) || 1e-6, sE = (f.z(x, y) - f.zEave) / tan, sR = (f.zRidge - f.z(x, y)) / tan;
    if (r === 'win') { if (sE < e / 10) { const tv = [-f.down[1], f.down[0]], ts = f.plan.map(p => p[0] * tv[0] + p[1] * tv[1]), t = x * tv[0] + y * tv[1]; return t - Math.min(...ts) < e / 4 || Math.max(...ts) - t < e / 4 ? 'F' : 'G'; } return 'H'; }
    if (r === 'lee') return sR < e / 10 ? 'J' : 'I';
    if (r === 'side') { const ss = f.plan.map(p => p[0] * w[0] + p[1] * w[1]), s = x * w[0] + y * w[1] - Math.min(...ss); return s < e / 10 ? 'L' : s < e / 2 ? 'M' : 'N'; }
    return 'H'; };
  const cpeOf = (zn, al) => { const o = over[zn]; return o && o.length === 2 && o.every(v => isFinite(v)) ? {v: o.slice(), own: true} : {v: lerpT(CPE_T[zn], al), own: false}; };
  // presné polygóny oblastí (orezanie roviny polrovinami) – na kreslenie bez „schodov“
  const clip = (P, A, B, Cc) => { const o = []; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length], vp = A * p[0] + B * p[1] + Cc, vq = A * q[0] + B * q[1] + Cc; if (vp >= 0) o.push(p); if ((vp >= 0) !== (vq >= 0)) { const t = vp / (vp - vq); o.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } } return o.length >= 3 ? o : null; };
  const polys = f => { const r = role(f), tan = Math.tan(f.alpha * Math.PI / 180) || 1e-6, out = [], add = (zn, P) => { if (P) out.push({zn, poly: P}); };
    const sE = k => [f.a / tan * k, f.b / tan * k, (f.c - f.zEave) / tan * k], sR = k => [-f.a / tan * k, -f.b / tan * k, (f.zRidge - f.c) / tan * k];      // sE(x,y) = (z − zEave)/tanα
    if (r === 'win') { const e10 = e / 10, [a1, b1, c1] = sE(1), strip = clip(f.plan, -a1, -b1, e10 - c1), rest = clip(f.plan, a1, b1, c1 - e10), tv = [-f.down[1], f.down[0]], ts = f.plan.map(p => p[0] * tv[0] + p[1] * tv[1]), t0 = Math.min(...ts), t1 = Math.max(...ts);
      if (strip) { add('F', clip(strip, -tv[0], -tv[1], t0 + e / 4)); add('F', clip(strip, tv[0], tv[1], -(t1 - e / 4))); const g1 = clip(strip, tv[0], tv[1], -(t0 + e / 4)); add('G', g1 && clip(g1, -tv[0], -tv[1], t1 - e / 4)); } add('H', rest); }
    else if (r === 'lee') { const [a1, b1, c1] = sR(1); add('J', clip(f.plan, -a1, -b1, e / 10 - c1)); add('I', clip(f.plan, a1, b1, c1 - e / 10)); }
    else if (r === 'side') { const ss = f.plan.map(p => p[0] * w[0] + p[1] * w[1]), s0 = Math.min(...ss); add('L', clip(f.plan, -w[0], -w[1], s0 + e / 10)); const m1 = clip(f.plan, w[0], w[1], -(s0 + e / 10)); add('M', m1 && clip(m1, -w[0], -w[1], s0 + e / 2)); add('N', clip(f.plan, w[0], w[1], -(s0 + e / 2))); }
    else add('H', f.plan.slice()); return out; };
  const at = (x, y) => { const f = faceAt(Gm, x, y); if (!f) return null; const zn = zoneAt(f, x, y), c = cpeOf(zn, f.alpha); return {f, zn, cpeS: c.v[0], cpeP: c.v[1], own: c.own}; };
  return {d, w, e, Bc, role, zoneAt, at, cpeOf, polys};
}

// ---------------------------------------------------------------- 4. prútový model (2D rám, priamy deformačný spôsob)
function solveLin(K, F) { const n = F.length, A = K.map((r, i) => r.concat([F[i]])); for (let c = 0; c < n; c++) { let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r; if (Math.abs(A[p][c]) < 1e-12) continue; [A[c], A[p]] = [A[p], A[c]];
    for (let r = 0; r < n; r++) { if (r === c) continue; const f = A[r][c] / A[c][c]; if (!f) continue; for (let k = c; k <= n; k++) A[r][k] -= f * A[c][k]; } } return A.map((r, i) => Math.abs(r[i]) < 1e-12 ? 0 : r[n] / r[i]); }
function trussModel(S, sups, E) {
  const nodes = [], tol = 25, nodeOf = (x, y) => { let i = nodes.findIndex(n => Math.hypot(n[0] - x, n[1] - y) < tol); if (i < 0) { nodes.push([x, y]); i = nodes.length - 1; } return i; };
  const M = (S.members || []).filter(m => m.axis && Math.hypot(m.axis[2] - m.axis[0], m.axis[3] - m.axis[1]) > 30).map(m => ({m, a: [m.axis[0], m.axis[1]], b: [m.axis[2], m.axis[3]], chord: /pás/.test(m.kind), top: /Horný/.test(m.kind)}));
  // konce prútov výplne a pätky pásov leží v Pamire na hrane pásu, nie na jeho osi → prichytiť na najbližšiu os pásu (do 0,75·h + 40 mm), aby bol model spojitý
  const CH = M.filter(q => q.chord), snap = (q, p) => { let best = null; CH.forEach(c => { if (c === q) return; const [x1, y1] = c.a, [x2, y2] = c.b, L2 = (x2 - x1) ** 2 + (y2 - y1) ** 2 || 1, t = ((p[0] - x1) * (x2 - x1) + (p[1] - y1) * (y2 - y1)) / L2; if (t < -0.03 || t > 1.03) return;
      const tt = Math.max(0, Math.min(1, t)), px = x1 + (x2 - x1) * tt, py = y1 + (y2 - y1) * tt, dd = Math.hypot(px - p[0], py - p[1]), lim = 0.75 * ((c.m.mxq && c.m.mxq.h) || c.m.depth || 120) + 40; if (dd < lim && (!best || dd < best.d)) best = {p: [px, py], d: dd}; });
    return best ? best.p : p; };
  M.forEach(q => { if (!q.chord) { q.a = snap(q, q.a); q.b = snap(q, q.b); } });
  // konce pásov (pätka, hrebeň, styk pásov): predĺžiť / skrátiť po vlastnej osi do priesečníka s osou susedného pásu (os pásu sa nemení)
  const xsec = (q, p) => { let best = null; const d1 = [q.b[0] - q.a[0], q.b[1] - q.a[1]]; CH.forEach(c => { if (c === q || c === q.self) return; const d2 = [c.b[0] - c.a[0], c.b[1] - c.a[1]], den = d1[0] * d2[1] - d1[1] * d2[0]; if (Math.abs(den) < 1e-6 * Math.hypot(...d1) * Math.hypot(...d2)) return;
      const w = [c.a[0] - q.a[0], c.a[1] - q.a[1]], t = (w[0] * d2[1] - w[1] * d2[0]) / den, u = (w[0] * d1[1] - w[1] * d1[0]) / den; if (u < -0.05 || u > 1.05) return; const P = [q.a[0] + d1[0] * t, q.a[1] + d1[1] * t], dd = Math.hypot(P[0] - p[0], P[1] - p[1]); if (dd < 200 && (!best || dd < best.d)) best = {p: P, d: dd}; });
    return best ? best.p : p; };
  M.forEach(q => { if (q.chord) { const a0 = q.a.slice(), b0 = q.b.slice(), na = xsec({a: a0, b: b0}, a0), nb = xsec({a: a0, b: b0}, b0); q.a = na; q.b = nb; } });
  M.forEach(q => { q.na = nodeOf(...q.a); q.nb = nodeOf(...q.b); });
  const bot = M.filter(q => /Doln/.test(q.m.kind));
  const onAxis = (x, y) => { let best = null; M.forEach(q => { const [x1, y1] = q.a, [x2, y2] = q.b, L2 = (x2 - x1) ** 2 + (y2 - y1) ** 2 || 1, t = Math.max(0, Math.min(1, ((x - x1) * (x2 - x1) + (y - y1) * (y2 - y1)) / L2)), px = x1 + (x2 - x1) * t, py = y1 + (y2 - y1) * t, dd = Math.hypot(px - x, py - y); if (!best || dd < best.d) best = {x: px, y: py, d: dd}; }); return best; };
  sups.forEach(s => { if (s.y != null) { const b = onAxis(s.x, s.y); if (b) { s.node = nodeOf(b.x, b.y); return; } } let best = null; bot.forEach(q => { const [x1, y1] = q.a, [x2, y2] = q.b, t = (s.x - x1) / ((x2 - x1) || 1e-9); if (t < -0.02 || t > 1.02) return; const y = y1 + (y2 - y1) * Math.max(0, Math.min(1, t)), dd = Math.abs(t - 0.5); if (!best || dd < best.d) best = {y, d: dd}; }); s.node = nodeOf(s.x, best ? best.y : Math.min(...nodes.map(n => n[1]))); });
  const els = []; M.forEach(q => { const A = nodes[q.na], B = nodes[q.nb], L = Math.hypot(B[0] - A[0], B[1] - A[1]), u = [(B[0] - A[0]) / L, (B[1] - A[1]) / L];
    const mid = nodes.map((n, i) => ({i, t: ((n[0] - A[0]) * u[0] + (n[1] - A[1]) * u[1]), d: Math.abs((n[0] - A[0]) * u[1] - (n[1] - A[1]) * u[0])})).filter(o => o.i !== q.na && o.i !== q.nb && o.d < 2 && o.t > 5 && o.t < L - 5).sort((p, r) => p.t - r.t);
    const chain = [q.na].concat(mid.map(o => o.i), [q.nb]); for (let k = 0; k + 1 < chain.length; k++) els.push({i: chain[k], j: chain[k + 1], m: q.m, chord: q.chord, top: q.top}); });
  els.forEach(e => { const x = e.m.mxq || {}, b = (x.b || 45) * (x.ply || 1), h = x.h || e.m.depth || 120, A = nodes[e.i], B = nodes[e.j]; e.b = b; e.h = h; e.A = b * h; e.I = b * h * h * h / 12; e.L = Math.hypot(B[0] - A[0], B[1] - A[1]); e.c = (B[0] - A[0]) / e.L; e.s = (B[1] - A[1]) / e.L; e.pin = !e.chord; });
  return {nodes, els, sups, E};
}
function kGlob(e, E) { const {L, A, I, c, s} = e, EA = E * A / L; let k;
  if (e.pin) k = [[EA, 0, 0, -EA, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [-EA, 0, 0, EA, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]];
  else { const a = 12 * E * I / L ** 3, b = 6 * E * I / L ** 2, d = 4 * E * I / L, f = 2 * E * I / L; k = [[EA, 0, 0, -EA, 0, 0], [0, a, b, 0, -a, b], [0, b, d, 0, -b, f], [-EA, 0, 0, EA, 0, 0], [0, -a, -b, 0, a, -b], [0, b, f, 0, -b, d]]; }
  const T = [[c, s, 0, 0, 0, 0], [-s, c, 0, 0, 0, 0], [0, 0, 1, 0, 0, 0], [0, 0, 0, c, s, 0], [0, 0, 0, -s, c, 0], [0, 0, 0, 0, 0, 1]];
  const KT = k.map(r => [0, 1, 2, 3, 4, 5].map(j => r.reduce((a2, v, m) => a2 + v * T[m][j], 0))); return {kl: k, T, kg: [0, 1, 2, 3, 4, 5].map(i => [0, 1, 2, 3, 4, 5].map(j => T.reduce((a2, row, m) => a2 + row[i] * KT[m][j], 0)))}; }
// loads[case] = {el: [{e, qx, qy}] (kN/m globálne, na dĺžku prúta), node: [{n, Fx, Fy}] (kN)}; jednotky: mm, kN → E v kN/mm², M v kNm
function solveTruss(TM, loads) {
  const {nodes, els, sups, E} = TM, N = nodes.length, nd = 3 * N, K = Array.from({length: nd}, () => new Array(nd).fill(0)), Ek = E / 1000;
  els.forEach(e => { e.K = kGlob(e, Ek); const id = [3 * e.i, 3 * e.i + 1, 3 * e.i + 2, 3 * e.j, 3 * e.j + 1, 3 * e.j + 2]; for (let a = 0; a < 6; a++) for (let b = 0; b < 6; b++) K[id[a]][id[b]] += e.K.kg[a][b]; });
  for (let i = 0; i < N; i++) K[3 * i + 2][3 * i + 2] += 1e-3;
  const fix = new Set(); sups.forEach(s => { fix.add(3 * s.node + 1); if (s.pinX) fix.add(3 * s.node); });
  const free = [...Array(nd).keys()].filter(i => !fix.has(i)), out = {};
  Object.entries(loads).forEach(([cs, Ld]) => { const F = new Array(nd).fill(0), FE = new Map();
    (Ld.el || []).forEach(({e, qx, qy}) => { const L = e.L, ql = (qx * e.c + qy * e.s) / 1000, qt = (-qx * e.s + qy * e.c) / 1000;      // kN/mm
      const fl = [ql * L / 2, qt * L / 2, qt * L * L / 12, ql * L / 2, qt * L / 2, -qt * L * L / 12], fe = FE.get(e) || [0, 0, 0, 0, 0, 0]; fl.forEach((v, k) => { fe[k] += e.pin && (k === 2 || k === 5) ? 0 : v; }); FE.set(e, fe); });
    FE.forEach((fe, e) => { const g = [0, 1, 2, 3, 4, 5].map(i => e.K.T.reduce((a2, row, m) => a2 + row[i] * fe[m], 0)), id = [3 * e.i, 3 * e.i + 1, 3 * e.i + 2, 3 * e.j, 3 * e.j + 1, 3 * e.j + 2]; id.forEach((dd, k) => { F[dd] += g[k]; }); });
    (Ld.node || []).forEach(({n, Fx, Fy}) => { F[3 * n] += Fx || 0; F[3 * n + 1] += Fy || 0; });
    const uf = solveLin(free.map(i => free.map(j => K[i][j])), free.map(i => F[i])), U = new Array(nd).fill(0); free.forEach((dd, k) => { U[dd] = uf[k]; });
    const RR = d0 => K[d0].reduce((a2, v, j) => a2 + v * U[j], 0) - F[d0], reac = sups.map(s => ({Rx: s.pinX ? RR(3 * s.node) : 0, Ry: RR(3 * s.node + 1)}));
    const ef = els.map(e => { const id = [3 * e.i, 3 * e.i + 1, 3 * e.i + 2, 3 * e.j, 3 * e.j + 1, 3 * e.j + 2], ul = e.K.T.map(row => row.reduce((a2, v, m) => a2 + v * U[id[m]], 0)), fe = FE.get(e) || [0, 0, 0, 0, 0, 0];
      const f = e.K.kl.map((row, i) => row.reduce((a2, v, m) => a2 + v * ul[m], 0) - fe[i]); return {N: -f[0], V: f[1], Mi: f[2] / 1000, Mj: -f[5] / 1000}; });
    const dmax = Math.max(...nodes.map((_, i) => Math.abs(U[3 * i + 1])));
    out[cs] = {U, reac, ef, dmax}; });
  return out;
}

// ---------------------------------------------------------------- celý výpočet
export const CO_TXT = {up: 'zdvih 1,0·(G+Gc) + 1,5·W sanie', dn: 'tlak 1,35·(G+Gc) + 1,5·S + 0,9·W tlak (resp. 1,5·W + 0,75·S)'};
export const __tm = (S, sups) => trussModel(S, sups, 11000);
export function statCompute(R, P0, kryt) {
  const P = Object.assign({}, ST_DEF, P0 || {}); Object.keys(ST_DEF).forEach(k => { if (P[k] === undefined || (typeof ST_DEF[k] === 'number' && !isFinite(P[k]))) P[k] = ST_DEF[k]; });
  if (P.Gl) P.g = sumL(P.Gl); if (P.Gcl) P.gc = sumL(P.Gcl); setCombos(P);
  const g0 = P.g != null ? P.g : sumL(G_LAYERS[kryt === 't' ? 't' : 'l']), Gm = geometry(R), W = windQp(P.vb * P.cdir * P.cseas, P.z || Gm.h, P.tc), Z = WDIRS.map((_, d) => windZones(Gm, d, P));
  const C = contacts(R), T = R.sol.map((S, k) => { if (S.lie || Math.hypot(S.u[0], S.u[1]) < 0.5 || !(S.members || []).length) return null; const pts = []; S.members.forEach(m => m.V.forEach(v => pts.push(toWorld(S, v))));
    const su = pts.map(p => (p[0] - S.P0[0]) * S.u[0] + (p[1] - S.P0[1]) * S.u[1]); return {k, S, tm: S.tm, u0: Math.min(...su), u1: Math.max(...su)}; }).filter(Boolean);
  T.forEach(t => { const n = [-t.S.u[1], t.S.u[0]], mid = (t.u0 + t.u1) / 2; t.n = n; t.M = [t.S.P0[0] + t.S.u[0] * mid, t.S.P0[1] + t.S.u[1] * mid]; });
  const supOf = t => { const L = C.filter(c => (c.kd === 'ul' || c.kd === 'vv') && c.k === t.k).map(c => { const r = [c.at[0] - t.S.P0[0], c.at[1] - t.S.P0[1]], s = r[0] * t.S.u[0] + r[1] * t.S.u[1]; return {c, s, x: s / (t.S.c || 1)}; }).sort((a, b) => a.s - b.s), G = [];
    WALL.forEach(w => { const d = [w.B[0] - w.A[0], w.B[1] - w.A[1]], Lw = Math.hypot(...d); if (Lw < 1) return; const e = [d[0] / Lw, d[1] / Lw], u = t.S.u, den = u[0] * e[1] - u[1] * e[0]; if (Math.abs(den) < 0.05) return;
      const wv = [w.A[0] - t.S.P0[0], w.A[1] - t.S.P0[1]], s = (wv[0] * e[1] - wv[1] * e[0]) / den, sw = (wv[0] * u[1] - wv[1] * u[0]) / den; if (sw < -w.hw || sw > Lw + w.hw || s < t.u0 - 60 || s > t.u1 + 60) return;
      if (L.some(y => Math.abs(y.s - s) < 450)) return; const x = s / (t.S.c || 1), bz = botZ(t.S, x); if (bz == null || bz < w.top - 150 || bz > w.top + w.ph + 150) return;
      L.push({c: {kd: 'st', key: 'st:' + t.k + ':' + w.i, at: [t.S.P0[0] + u[0] * s, t.S.P0[1] + u[1] * s, w.top], k: t.k}, s, x, wall: w}); }); L.sort((a, b) => a.s - b.s);      /* stena / nosník bez spoja „ul“ – tiež podpera */
    L.forEach(x => { const g = G[G.length - 1]; if (g && x.s - g.s1 < 400) { g.m.push(x); g.s1 = x.s; } else G.push({m: [x], s: x.s, s1: x.s, x: x.x, kd: x.c.kd}); }); G.forEach(g => { g.x = g.m.reduce((a, y) => a + y.x, 0) / g.m.length; if (g.m.some(y => y.c.kd === 'ul')) g.kd = 'ul'; else if (g.m.some(y => y.c.kd === 'st')) g.kd = 'st'; else g.y = g.m[0].c.at[2] - (t.S.z || 0); }); return G; };
  const WALL = (R.pmr.layout.walls || []).map((w, i) => { if (!w.poly || w.poly.length < 4) return null; const Pw = w.poly; return {i, A: [(Pw[0][0] + Pw[1][0]) / 2, (Pw[0][1] + Pw[1][1]) / 2], B: [(Pw[3][0] + Pw[2][0]) / 2, (Pw[3][1] + Pw[2][1]) / 2], hw: Math.max(50, (w.pl || w.pw || 145) / 2), top: (w.zt || 0) - (w.gap || 0), ph: w.pl > 1 ? (w.ph || 45) : 0, beam: (w.zb || -3000) > -1000}; }).filter(Boolean);
  const botZ = (S, x) => { let z = null; (S.members || []).forEach(m => { if (!/Doln/.test(m.kind) || !m.V) return; m.V.forEach(v => { if (Math.abs(v[0] - x) < 180) { const zz = (S.z || 0) + v[1]; if (z == null || zz < z) z = zz; } }); }); return z; };
  const CASES = ['G', 'Gc', 'S'].concat(WDIRS.flatMap((_, d) => ['Ws' + d, 'Wp' + d]));
  const byK = Object.fromEntries(T.map(t => [t.k, t])); T.forEach(t => { t.sups = supOf(t); t.hang = t.sups.some(g => g.kd === 'vv'); });
  // A. podpery a prútový model každého väzníka
  T.forEach(t => { const G = t.sups; const firstUl = G.findIndex(g => g.kd === 'ul' || g.kd === 'st'); G.forEach((g, i) => { g.pinX = i === (firstUl >= 0 ? firstUl : 0); });
    if (G.length < 2) { const far = G.length ? (Math.abs(G[0].s - t.u0) > Math.abs(G[0].s - t.u1) ? t.u0 : t.u1) : null; let best = null;      /* koniec bez podpery leží na inom väzníku, ktorý ho kríži (uloženie na páse nosného) */
      T.forEach(o => { if (o === t || Math.abs(o.S.u[0] * t.S.u[0] + o.S.u[1] * t.S.u[1]) > 0.97) return; const u = t.S.u, ou = o.S.u, den = u[0] * ou[1] - u[1] * ou[0]; if (Math.abs(den) < 1e-6) return;
        const w = [o.S.P0[0] - t.S.P0[0], o.S.P0[1] - t.S.P0[1]], st = (w[0] * ou[1] - w[1] * ou[0]) / den, so = (w[0] * u[1] - w[1] * u[0]) / den; if (st < t.u0 - 50 || st > t.u1 + 50 || so < o.u0 - 50 || so > o.u1 + 50) return;
        const dEnd = far == null ? Math.min(st - t.u0, t.u1 - st) : Math.abs(st - far); if (dEnd > 700 || (G.length && Math.abs(st - G[0].s) < 800)) return; if (!best || dEnd < best.d) best = {o, st, d: dEnd}; });
      if (best) { const x = best.st / (t.S.c || 1), bz = botZ(t.S, x), at = [t.S.P0[0] + t.S.u[0] * best.st, t.S.P0[1] + t.S.u[1] * best.st, bz != null ? bz : (t.S.z || 0)];
        G.push({m: [{c: {kd: 'vv', key: `vx:${t.k}:0:${best.o.k}`, at, k: t.k}, s: best.st, x}], s: best.st, s1: best.st, x, kd: 'vv', y: at[2] - (t.S.z || 0), cross: true}); G.sort((a, b) => a.x - b.x); t.hang = true; G.forEach((g, i) => { g.pinX = i === G.findIndex(q => q.kd === 'ul' || q.kd === 'st'); }); if (!G.some(g => g.pinX)) G[0].pinX = true; } }
    if (!G.length && (t.S.members || []).length) { const ax = t.S.members.filter(m => m.axis).flatMap(m => [[m.axis[0], m.axis[1]], [m.axis[2], m.axis[3]]]); if (ax.length) { ax.sort((a, b) => a[0] - b[0]); const a = ax[0], b = ax[ax.length - 1];      /* samostatný prvok (krokva, väznica…) – prostý nosník, podpery predpokladané */
        G.push({m: [], s: a[0], x: a[0], y: a[1], kd: 'pred', assumed: true, pinX: true}, {m: [], s: b[0], x: b[0], y: b[1], kd: 'pred', assumed: true}); t.assumed = true; t.single = true; } }
    if (G.length === 1) { const xs = (t.S.members || []).filter(m => /Doln/.test(m.kind) && m.axis).flatMap(m => [m.axis[0], m.axis[2]]); if (xs.length) { const lo = Math.min(...xs), hi = Math.max(...xs), far = Math.abs(G[0].x - lo) > Math.abs(G[0].x - hi) ? lo : hi; G.push({m: [], s: 0, x: far, kd: 'pred', assumed: true}); G.sort((a, b) => a.x - b.x); t.assumed = true; } }
    try { t.TM = trussModel(t.S, G, P.E); } catch (er) { t.err = String(er); } });
  // B. ZAŤAŽOVACIE PLOCHY (3.): strecha rozdelená na bunky 100 × 100 mm, každá patrí najbližšiemu prútu horného pásu (v pôdoryse) → plocha, vietor po oblastiach a sneh sa zrátajú presne pre každý prút
  const TOP = []; T.forEach((t, ti) => { if (!t.TM) return; t.A = 0; t.Al = 0; t.Ar = 0; t.TM.els.forEach(e => { if (!e.top) return; const A = t.TM.nodes[e.i], B = t.TM.nodes[e.j], a = toWorld(t.S, [A[0], A[1], 0]), b = toWorld(t.S, [B[0], B[1], 0]);
    e.acc = {A: 0, G: 0, S: 0, ws: [0, 0, 0, 0], wp: [0, 0, 0, 0], zn: [{}, {}, {}, {}]}; TOP.push({t, ti, e, a, b}); }); });
  const cell = 100, cells = [], ca2 = cell * cell / 1e6;
  Gm.faces.forEach(f => { const xs = f.plan.map(p => p[0]), ys = f.plan.map(p => p[1]), cosA = Math.cos(f.alpha * Math.PI / 180) || 1, sS = snowS(f, P);
    for (let x = Math.min(...xs) + cell / 2; x < Math.max(...xs); x += cell) for (let y = Math.min(...ys) + cell / 2; y < Math.max(...ys); y += cell) { if (!inP(f.plan, x, y)) continue; let best = null, bd = 2500;
      for (const q of TOP) { const dx = q.b[0] - q.a[0], dy = q.b[1] - q.a[1], L2 = dx * dx + dy * dy || 1, tt = Math.max(0, Math.min(1, ((x - q.a[0]) * dx + (y - q.a[1]) * dy) / L2)), dd = Math.hypot(q.a[0] + dx * tt - x, q.a[1] + dy * tt - y); if (dd < bd) { bd = dd; best = q; } }
      cells.push([x, y, best ? best.ti : -1, f.fi]); if (!best) continue; const ac = best.e.acc, As = ca2 / cosA;      // plocha bunky v pôdoryse / v sklone (m²)
      ac.A += ca2; ac.G += g0 * As; ac.S += sS * ca2; const t = best.t, lr = (x - best.a[0]) * t.n[0] + (y - best.a[1]) * t.n[1] >= 0;
      t.A += ca2; if (lr) t.Ar += ca2; else t.Al += ca2;
      Z.forEach((Zd, d) => { const zn = Zd.zoneAt(f, x, y), c = Zd.cpeOf(zn, f.alpha).v; ac.ws[d] += W.qp * (c[0] - P.cpiS) * As; ac.wp[d] += W.qp * (c[1] - P.cpiP) * As; ac.zn[d][zn] = (ac.zn[d][zn] || 0) + ca2; }); } });
  T.forEach(t => { if (!t.TM) return; const Lp = Math.max(1, t.u1 - t.u0) / 1000; t.bt = t.A / Lp * 1000; t.side = [{w: t.Al / Lp * 1000, how: f2s(t.Al) + ' m² ÷ ' + f2s(Lp) + ' m'}, {w: t.Ar / Lp * 1000, how: f2s(t.Ar) + ' m² ÷ ' + f2s(Lp) + ' m'}]; });
  const order = T.slice().sort((a, b) => (b.hang ? 1 : 0) - (a.hang ? 1 : 0)), sup = [];
  // C. zaťaženie prútov a riešenie (najprv zavesené, ich reakcie idú do nosných)
  order.forEach(t => { const G = t.sups, TM = t.TM; if (!G.length || !TM) return; const loads = Object.fromEntries(CASES.map(cs => [cs, {el: [], node: []}])), Lp = Math.max(1, t.u1 - t.u0) / 1000, btm = t.A / Lp;
    TM.els.forEach(e => { const Lm = e.L / 1000, ch = Math.abs(e.c);
      if (e.top) { const ac = e.acc, nx = -e.s * Math.sign(e.c || 1), ny = Math.abs(e.c); e.zn = ac.zn.map(z => Object.keys(z).sort((a, b) => z[b] - z[a])); e.Aplan = ac.A;
        loads.G.el.push({e, qx: 0, qy: -ac.G / Lm}); loads.S.el.push({e, qx: 0, qy: -ac.S / Lm});
        WDIRS.forEach((_, d) => { loads['Ws' + d].el.push({e, qx: -nx * ac.ws[d] / Lm, qy: -ny * ac.ws[d] / Lm}); loads['Wp' + d].el.push({e, qx: -nx * ac.wp[d] / Lm, qy: -ny * ac.wp[d] / Lm}); });      // tlak (+) do strechy, sanie (−) von – kolmo na prút
      } else if (/Doln/.test(e.m.kind)) loads.Gc.el.push({e, qx: 0, qy: -P.gc * btm * ch}); });
    (t.pl || []).forEach(pl => { let bn = 0, bd = 1e9; TM.nodes.forEach((nn, i) => { const dd = Math.abs(nn[0] - pl.x) + Math.abs(nn[1] - pl.y) * 0.3; if (dd < bd) { bd = dd; bn = i; } }); pl.node = bn; CASES.forEach(cs => loads[cs].node.push({n: bn, Fx: 0, Fy: -(pl.R[cs] || 0)})); });
    const res = solveTruss(TM, loads); t.res = res; t.loads = loads;
    G.forEach((g, i) => { const Rc = Object.fromEntries(CASES.map(cs => [cs, res[cs].reac[i].Ry])), Hc = Object.fromEntries(CASES.map(cs => [cs, res[cs].reac[i].Rx]));
      if (g.assumed) return;
      if (g.kd === 'vv') { const hk = +g.m[0].c.key.split(':')[3], host = byK[hk]; if (host) { const at = g.m[0].c.at, r = [at[0] - host.S.P0[0], at[1] - host.S.P0[1]], xs = (r[0] * host.S.u[0] + r[1] * host.S.u[1]) / (host.S.c || 1);
          (host.pl = host.pl || []).push({x: xs, y: at[2] - (host.S.z || 0), R: Rc, from: t.tm}); g.host = host.tm; } return; }
      const k = 1 / g.m.length; g.m.forEach(x => { const R1 = Object.fromEntries(CASES.map(cs => [cs, Rc[cs] * k])), H1 = Object.fromEntries(CASES.map(cs => [cs, Hc[cs] * k]));
        const Gk = R1.G + R1.Gc, co = {}; WDIRS.forEach((_, d) => { co['up' + d] = P.gGi * Gk + P.gQ * R1['Ws' + d]; co['dn' + d] = Math.max(P.gG * Gk + P.gQ * R1.S + P.gQ * P.psiW * R1['Wp' + d], P.gG * Gk + P.gQ * R1['Wp' + d] + P.gQ * P.psiS * R1.S); });
        const ups = WDIRS.map((_, d) => co['up' + d]), upMin = Math.min(...ups), dnMax = Math.max(P.gG * Gk + P.gQ * R1.S, ...WDIRS.map((_, d) => co['dn' + d]));
        sup.push({c: x.c, tm: t.tm, t, gi: i, pinX: g.pinX, R: R1, H: H1, co, up: Math.max(0, -upMin), upDir: ups.indexOf(upMin), dn: dnMax}); }); }); });
  T.forEach(t => { t.role = !t.TM ? 'none' : t.single ? 'single' : (t.pl || []).length ? 'nos' : t.hang ? 'hang' : 'wall'; });
  return {P, g0, Gm, W, Z, T, sup, CASES, byK, cells, cell};
}
// kombinácia výsledkov väzníka: lineárny súčet stavov (N, V, M, reakcie, posuny)
export let COMBOS = [];
export function setCombos(P) { const gG = P.gG, gi = P.gGi, gQ = P.gQ, pW = Math.round(gQ * P.psiW * 100) / 100;
  COMBOS = WDIRS.flatMap((w, d) => [['up' + d, 'Zdvih · vietor ' + w[0], {G: gi, Gc: gi, ['Ws' + d]: gQ}], ['dn' + d, 'Tlak · vietor ' + w[0], {G: gG, Gc: gG, S: gQ, ['Wp' + d]: pW}]]).concat([['sls', 'Tlak · bez vetra', {G: gG, Gc: gG, S: gQ}]]); }
setCombos(ST_DEF);
export function resOf(t, key) { const r = t.res; if (!r) return null; if (r[key]) return r[key]; const co = COMBOS.find(c => c[0] === key); if (!co) return null; const cf = co[2], cs = Object.keys(cf), r0 = r[cs[0]];
  return {ef: r0.ef.map((_, i) => ({N: cs.reduce((a, c) => a + cf[c] * r[c].ef[i].N, 0), V: cs.reduce((a, c) => a + cf[c] * r[c].ef[i].V, 0), Mi: cs.reduce((a, c) => a + cf[c] * r[c].ef[i].Mi, 0), Mj: cs.reduce((a, c) => a + cf[c] * r[c].ef[i].Mj, 0)})),
    reac: r0.reac.map((_, i) => ({Rx: cs.reduce((a, c) => a + cf[c] * r[c].reac[i].Rx, 0), Ry: cs.reduce((a, c) => a + cf[c] * r[c].reac[i].Ry, 0)})), U: r0.U.map((_, i) => cs.reduce((a, c) => a + cf[c] * r[c].U[i], 0))}; }
export const caseName = cs => cs === 'G' ? 'G – vlastná tiaž' : cs === 'Gc' ? 'Gc – podhľad' : cs === 'S' ? 'S – sneh' : cs[0] === 'W' ? (cs[1] === 's' ? 'W sanie, ' : 'W tlak, ') + WDIRS[+cs.slice(2)][1] : cs;
