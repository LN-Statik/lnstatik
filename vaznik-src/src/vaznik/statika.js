// ================================================================== STATIKA – PREDBEŽNÉ OVERENIE (používateľ 30. 11.: „ak tam aj budú chyby nevadí, ale pre rýchle overenie“)
// Zaťaženia podľa EN 1991 (vlastná tiaž, sneh 1991-1-3, vietor 1991-1-4), kombinácie EN 1990 (6.10, STR). Reakcie väzníkov na pomúrnici
// zjednodušene: zaťažovacia šírka = polovica vzdialenosti k susedom, väzník = nosník na podporách (pomúrnice + zavesenie na nosnom väzníku),
// reakcia zaveseného väzníka ide ako bremeno do nosného väzníka. Výsledok treba overiť v Pamire – program len upozorní.
import {contacts} from './spoje.js';
import {toWorld} from '../apps/vazniky/geom3d.js';

export const ST_DEF = {g: null, gc: 0, sk: 1.0, vb: 26, tc: 'II', cpi: 0.2};      // g = vlastná tiaž strechy v sklone (null = podľa krytiny), gc = podhľad na dolnom páse
export const TERR = {'0': [0.003, 1], 'I': [0.01, 1], 'II': [0.05, 2], 'III': [0.3, 5], 'IV': [1.0, 10]};
const lerp = (T, a) => { const k = Object.keys(T).map(Number).sort((x, y) => x - y); if (a <= k[0]) return T[k[0]]; for (let i = 1; i < k.length; i++) if (a <= k[i]) { const t = (a - k[i - 1]) / (k[i] - k[i - 1]); return T[k[i - 1]].map((v, j) => v + (T[k[i]][j] - v) * t); } return T[k[k.length - 1]]; };
// EN 1991-1-4 tab. 7.4a (sedlová strecha) cpe,10: θ = 0° [F, G, H] sanie / tlak, θ = 90° [F, G, H, I]
const CP0 = {5: [-1.7, -1.2, -0.6], 15: [-0.9, -0.8, -0.3], 30: [-0.5, -0.5, -0.2], 45: [0, 0, 0], 60: [0, 0, 0]};
const CP0P = {5: [0, 0, 0], 15: [0.2, 0.2, 0.2], 30: [0.7, 0.7, 0.4], 45: [0.7, 0.7, 0.6], 60: [0.7, 0.7, 0.7]};
const CP90 = {5: [-1.6, -1.3, -0.7, -0.6], 15: [-1.3, -1.3, -0.6, -0.5], 30: [-1.1, -1.4, -0.8, -0.5], 45: [-1.1, -1.4, -0.9, -0.5], 60: [-1.1, -1.2, -0.8, -0.5]};

export function windQp(vb, z, tc) { const [z0, zmin] = TERR[tc] || TERR.II, ze = Math.max(z, zmin), kr = 0.19 * Math.pow(z0 / 0.05, 0.07), cr = kr * Math.log(ze / z0), Iv = 1 / Math.log(ze / z0), vm = cr * vb;
  return {qb: 0.5 * 1.25 * vb * vb / 1000, qp: (1 + 7 * Iv) * 0.5 * 1.25 * vm * vm / 1000, kr, cr, Iv, ce: (1 + 7 * Iv) * cr * cr}; }

const inP = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
const wOf = (S, v) => toWorld(S, v);

export function statCompute(R, P0, kryt) {
  const P = Object.assign({}, ST_DEF, P0 || {}), g0 = P.g != null ? P.g : kryt === 't' ? 0.85 : 0.45;
  // roviny strechy: pôdorys z Pamiru, rovina preložená hornými pásmi väzníkov
  const seg = []; R.sol.forEach(S => (S.members || []).forEach(m => { if (!/Horný/.test(m.kind) || !m.axis) return; const a = wOf(S, [m.axis[0], m.axis[1], 0]), b = wOf(S, [m.axis[2], m.axis[3], 0]); seg.push(a, b, a.map((v, i) => (v + b[i]) / 2)); }));
  const zTop = Math.max(...seg.map(p => p[2]), 0);
  const faces = ((R.pmr.layout && R.pmr.layout.rfaces) || []).map(F => { const pts = seg.filter(p => inP(F, p[0], p[1]) || F.some(q => Math.hypot(q[0] - p[0], q[1] - p[1]) < 200));
      let a = 0, b = 0, c = zTop; if (pts.length >= 3) { let sx = 0, sy = 0, sz = 0, sxx = 0, syy = 0, sxy = 0, sxz = 0, syz = 0, n = pts.length; pts.forEach(([x, y, z]) => { sx += x; sy += y; sz += z; sxx += x * x; syy += y * y; sxy += x * y; sxz += x * z; syz += y * z; });
        const A = [[sxx, sxy, sx], [sxy, syy, sy], [sx, sy, n]], B = [sxz, syz, sz], det = M => M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]), D = det(A);
        if (Math.abs(D) > 1e-6) { const rep = (i) => A.map((r, k) => r.map((v, j) => j === i ? B[k] : v)); a = det(rep(0)) / D; b = det(rep(1)) / D; c = det(rep(2)) / D; } }
      const alpha = Math.atan(Math.hypot(a, b)) * 180 / Math.PI, area = Math.abs(F.reduce((s, p, k) => { const q = F[(k + 1) % F.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2e6;
      return {plan: F, z: (x, y) => a * x + b * y + c, alpha, area}; });
  const faceAt = (x, y) => faces.find(f => inP(f.plan, x, y)) || faces.reduce((best, f) => { const cx = f.plan.reduce((s, p) => s + p[0], 0) / f.plan.length, cy = f.plan.reduce((s, p) => s + p[1], 0) / f.plan.length, d = Math.hypot(cx - x, cy - y); return !best || d < best.d ? {f, d} : best; }, null)?.f;
  // budova: rozmery z múrov, výška nad terénom
  const WS = (R.pmr.layout.walls || []).filter(w => w.poly), xs = WS.flatMap(w => w.poly.map(p => p[0])), ys = WS.flatMap(w => w.poly.map(p => p[1])), zb = Math.min(...WS.map(w => w.zb != null ? w.zb : -3000), -3000);
  const bx = [Math.min(...xs), Math.max(...xs)], by = [Math.min(...ys), Math.max(...ys)], h = (zTop - zb) / 1000, Bx = (bx[1] - bx[0]) / 1000, By = (by[1] - by[0]) / 1000;
  const W = windQp(P.vb, h, P.tc), e = Math.min(Math.min(Bx, By), 2 * h) * 1000;      // e pre okrajové pásy (mm)
  const qOf = (x, y) => { const f = faceAt(x, y), al = f ? f.alpha : 25, ca = Math.cos(al * Math.PI / 180), edge = Math.min(x - bx[0], bx[1] - x, y - by[0], by[1] - y) < e / 10;
    const c0 = lerp(CP0, al), c90 = lerp(CP90, al), cpU = edge ? Math.min(c0[0], c0[1], c90[0], c90[1]) : Math.min(c0[2], c90[2], c90[3]), cpP = lerp(CP0P, al)[2];
    const mu = al <= 30 ? 0.8 : al < 60 ? 0.8 * (60 - al) / 30 : 0;
    return {al, edge, g: g0 / ca, s: mu * P.sk, mu, wU: W.qp * (cpU - P.cpi), wP: W.qp * (cpP + 0.3), cpU, cpP}; };      // všetko na m² pôdorysu; wU < 0 = sanie (hore), cpi +0,2 pri saní, −0,3 pri tlaku
  // väzníky: poloha v pôdoryse, dĺžka, zaťažovacia šírka
  const C = contacts(R), T = R.sol.map((S, k) => { if (S.lie || Math.hypot(S.u[0], S.u[1]) < 0.5) return null; const pts = []; (S.members || []).forEach(m => m.V.forEach(v => pts.push(wOf(S, v))));
    if (!pts.length) return null; const su = pts.map(p => (p[0] - S.P0[0]) * S.u[0] + (p[1] - S.P0[1]) * S.u[1]); return {k, S, u0: Math.min(...su), u1: Math.max(...su)}; }).filter(Boolean);
  T.forEach(t => { const n = [-t.S.u[1], t.S.u[0]], mid = (t.u0 + t.u1) / 2, M = [t.S.P0[0] + t.S.u[0] * mid, t.S.P0[1] + t.S.u[1] * mid]; let lo = 1e9, hi = 1e9;
    T.forEach(o => { if (o === t || Math.abs(o.S.u[0] * t.S.u[0] + o.S.u[1] * t.S.u[1]) < 0.95) return; const d = (o.S.P0[0] - M[0]) * n[0] + (o.S.P0[1] - M[1]) * n[1]; const om = (o.u0 + o.u1) / 2, Mo = [o.S.P0[0] + o.S.u[0] * om, o.S.P0[1] + o.S.u[1] * om];
      if (Math.abs((Mo[0] - M[0]) * t.S.u[0] + (Mo[1] - M[1]) * t.S.u[1]) > (t.u1 - t.u0) / 2 + 1500) return; if (d > 30) hi = Math.min(hi, d); else if (d < -30) lo = Math.min(lo, -d); });
    if (lo > 2500) lo = Math.min(hi, 1250); if (hi > 2500) hi = Math.min(lo, 1250); t.bt = Math.max(150, (lo + hi) / 2); t.M = M; t.q = qOf(M[0], M[1]); t.pl = []; });
  const byK = Object.fromEntries(T.map(t => [t.k, t])), sup = [], CASES = ['g', 's', 'wU', 'wP'];
  // podpery väzníka; podpery bližšie ako 400 mm (dve pomúrnice, roh) = jedna podpera, reakcia sa rozdelí rovným dielom
  const supOf = t => { const L = C.filter(c => (c.kd === 'ul' || c.kd === 'vv') && c.k === t.k).map(c => ({c, s: (c.at[0] - t.S.P0[0]) * t.S.u[0] + (c.at[1] - t.S.P0[1]) * t.S.u[1]})).sort((a, b) => a.s - b.s), G = [];
    L.forEach(x => { const g = G[G.length - 1]; if (g && x.s - g.s1 < 400) { g.m.push(x); g.s1 = x.s; g.s = g.m.reduce((a, y) => a + y.s, 0) / g.m.length; } else G.push({m: [x], s: x.s, s1: x.s, c: x.c}); }); return G; };
  // poradie: najprv zavesené (majú vv), potom nosné – reakcie zavesených sa pridajú nosným ako bremená
  const order = T.slice().sort((a, b) => (supOf(b).some(x => x.c.kd === 'vv') ? 1 : 0) - (supOf(a).some(x => x.c.kd === 'vv') ? 1 : 0));
  order.forEach(t => { const Sp = supOf(t); if (!Sp.length) return; const L = (t.u1 - t.u0) / 1000, bt = t.bt / 1000, res = Sp.map(() => ({}));
    CASES.forEach(cs => { const qv = t.q[cs] * bt, Wt = qv * L, uc = (t.u0 + t.u1) / 2, loads = [{F: Wt, u: uc, dist: true}].concat(t.pl.map(p => ({F: p[cs] || 0, u: p.u})));
      const add = (i, F) => { res[i][cs] = (res[i][cs] || 0) + F; };
      if (Sp.length === 1) loads.forEach(l => add(0, l.F)); else if (Sp.length === 2) { const s1 = Sp[0].s, s2 = Sp[1].s, d = Math.max(1, s2 - s1); loads.forEach(l => { const r2 = l.F * (l.u - s1) / d; add(1, r2); add(0, l.F - r2); }); }
      else { const mids = Sp.slice(1).map((x, i) => (Sp[i].s + x.s) / 2); loads.forEach(l => { if (!l.dist) { let i = mids.findIndex(m => l.u < m); add(i < 0 ? Sp.length - 1 : i, l.F); return; }
          const bnd = [t.u0].concat(mids, [t.u1]); Sp.forEach((_, i) => add(i, qv * Math.max(0, (Math.min(bnd[i + 1], t.u1) - Math.max(bnd[i], t.u0)) / 1000))); }); } });
    Sp.forEach((g, i) => g.m.forEach(x => { const r = Object.fromEntries(Object.entries(res[i]).map(([k, v]) => [k, v / g.m.length])); if (x.c.kd === 'vv') { const host = byK[+x.c.key.split(':')[3]]; if (host) host.pl.push(Object.assign({u: (x.c.at[0] - host.S.P0[0]) * host.S.u[0] + (x.c.at[1] - host.S.P0[1]) * host.S.u[1]}, r)); return; }
      const G = r.g || 0, S = r.s || 0, WU = r.wU || 0, WP = r.wP || 0, gc = P.gc * bt * L / Sp.length / g.m.length;
      const co1 = 1.0 * (G + gc) + 1.5 * WU, co2 = 1.35 * (G + gc) + 1.5 * S + 1.5 * 0.6 * WP, co3 = 1.35 * (G + gc) + 1.5 * WP + 1.5 * 0.5 * S;
      sup.push({c: x.c, tm: t.S.tm, G: G + gc, S, WU, WP, co1, co2: Math.max(co2, co3), up: Math.max(0, -co1), edge: t.q.edge, bt, L}); })); });
  return {P, g0, faces, sup, W, h, e, B: [Bx, By], zTop, bx, by, qOf};
}
