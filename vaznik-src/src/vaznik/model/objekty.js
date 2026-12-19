/* OBJEKTY MODELU (13. 12. používateľ): steny a väzníky sú objekty – 2D aj 3D kreslia ten istý objekt (tvar z IFC / Pamiru),
   klik ukáže údaje a každý spoj vie, ku ktorému väzníku a stene patrí. Id: stena = 'S:' + názov, väzník = 'V:' + poradie v R.sol. */
import {toWorld} from '../3d/geom3d.js';
import {SPP} from '../spoje/spravidla.js';
import {stenyRohy} from '../2d/steny2d.js';

const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], dot = (a, b) => a[0] * b[0] + a[1] * b[1];
export const segDist = (p, a, b) => segD(p, a, b);
const segD = (p, a, b) => { const ab = sub(b, a), l2 = dot(ab, ab) || 1, t = Math.max(0, Math.min(1, dot(sub(p, a), ab) / l2)); return Math.hypot(p[0] - a[0] - ab[0] * t, p[1] - a[1] - ab[1] * t); };
export const inPoly = (p, P) => { let c = false; for (let a = 0, b = P.length - 1; a < P.length; b = a++) { const q = P[a], r = P[b]; if ((q[1] > p[1]) !== (r[1] > p[1]) && p[0] < (r[0] - q[0]) * (p[1] - q[1]) / (r[1] - q[1]) + q[0]) c = !c; } return c; };
export const polyD = (p, P) => inPoly(p, P) ? 0 : Math.min(...P.map((a, i) => segD(p, a, P[(i + 1) % P.length])));
const kom = w => /kom[ií]n|chimney/i.test((w.typ || '') + ' ' + (w.name || ''));

let CK = null, CV = null;
/* steny: obrys, spodok/vrch, prievlak = stena so zvýšeným spodkom (Pamir zb −300), komín */
export function stenyObj(R) { const WS = (R && R.pmr && R.pmr.layout && R.pmr.layout.walls) || []; if (CK && CK.WS === WS) return CK.L;
  const zbs = WS.map(w => w.zb).filter(v => v != null), zm = zbs.length ? zbs.slice().sort((a, b) => zbs.filter(v => v === b).length - zbs.filter(v => v === a).length)[0] : -3000;
  const L = WS.map((w, i) => { if (!w.poly || w.poly.length < 3) return null; const zb = w.zb != null ? w.zb : zm, P = w.poly.map(p => [p[0], p[1]]);
    let b = null; P.forEach((a, k) => { const c = P[(k + 1) % P.length], l = Math.hypot(c[0] - a[0], c[1] - a[1]); if (!b || l > b.l) b = {l, a, d: [(c[0] - a[0]) / (l || 1), (c[1] - a[1]) / (l || 1)]}; });
    const n = [-b.d[1], b.d[0]], hr = P.map(p => dot(sub(p, b.a), n)), ln = P.map(p => dot(sub(p, b.a), b.d));
    return {id: 'S:' + (w.name || i), i, name: w.name || 'Stena ' + (i + 1), typ: w.typ || '', poly: P, zb, zt: w.zt || 0, h: (w.zt || 0) - zb, hr: Math.round(Math.max(...hr) - Math.min(...hr)), L: Math.round(Math.max(...ln) - Math.min(...ln)),
      pri: zb > -1000, kom: kom(w), pom: w.pl != null && w.pl > 1 ? {w: w.pl, h: w.ph} : null, w}; }).filter(Boolean);
  /* 13. 12. používateľ: chýbajúci štvorec v rohu dvoch stien (doplnený v 3D) je aj v 2D plná stena – patrí k stene A */
  try { stenyRohy(WS.filter(w => !kom(w)), zm).forEach(r => { const A = L.find(s => s.w === r.A); if (A) L.push(Object.assign({}, A, {poly: r.poly0 || r.poly, roh: true})); }); } catch (e) { /* bez rohov */ }
  CK = {WS, L}; return L; }

/* väzníky: os v pôdoryse (priemet všetkých prútov na smer väzníka), šírka = hrúbka × počet vrstiev */
export function vaznikyObj(R) { const SOL = (R && R.sol) || []; if (CV && CV.SOL === SOL) return CV.L;
  const L = SOL.map((S, k) => { const V = []; (S.members || []).forEach(m => (m.V || []).forEach(v => V.push(toWorld(S, v)))); if (!V.length || !S.u) return null;
    const u = S.u, P0 = [S.P0[0], S.P0[1]], t = V.map(p => (p[0] - P0[0]) * u[0] + (p[1] - P0[1]) * u[1]), t0 = Math.min(...t), t1 = Math.max(...t);
    const nn = [-u[1], u[0]], o = V.map(p => (p[0] - P0[0]) * nn[0] + (p[1] - P0[1]) * nn[1]), om = (Math.min(...o) + Math.max(...o)) / 2, F = R.byMark && R.byMark[S.tm];
    const A = [P0[0] + u[0] * t0 + nn[0] * om, P0[1] + u[1] * t0 + nn[1] * om], B = [P0[0] + u[0] * t1 + nn[0] * om, P0[1] + u[1] * t1 + nn[1] * om];
    return {id: 'V:' + k, k, mark: S.tm, name: (F && F.name) || '', A, B, u: [u[0], u[1]], L: Math.round(t1 - t0), w: Math.round(Math.max(...o) - Math.min(...o)), ply: S.ply || 1,
      zt: Math.round(Math.max(...V.map(p => p[2]))), zb: Math.round(Math.min(...V.map(p => p[2]))), pitch: F && F.pitch, mat: F && F.mat, th: F && F.th}; }).filter(Boolean);
  CV = {SOL, L}; return L; }

/* objekt pod bodom pôdorysu: v stene vyhráva stena (väzník len keď klik padne priamo do jeho šírky), inak väzník do tol od osi */
export function objAt(R, p, tol = 60) { let b = null; vaznikyObj(R).forEach(v => { const d = segD(p, v.A, v.B) - v.w / 2; if (d < tol && (!b || d < b.d)) b = {o: v, d}; });
  const S = stenyObj(R).filter(s => inPoly(p, s.poly)), s = S.find(x => !x.pri) || S[0] || null; if (s && (!b || b.d > 0)) return s; return b ? b.o : null; }

/* odkaz spoja na objekty: väzník a stena najbližšie k bodu (mm v pôdoryse) – ukladá sa so symbolom / spojom */
export function objRef(R, p) { const C = SPP.obj || {}, tv = C.vaznik || 120, ts = C.stena || 150; let v = null, s = null;
  vaznikyObj(R).forEach(o => { const d = segD(p, o.A, o.B) - o.w / 2; if (d < tv && (!v || d < v.d)) v = {o, d}; });
  stenyObj(R).forEach(o => { if (o.kom) return; const d = polyD(p, o.poly); if (d < ts && (!s || d < s.d || (d === s.d && s.o.pri && !o.pri))) s = {o, d}; });
  const r = {}; if (v) { r.v = v.o.id; r.vm = v.o.mark; } if (s) { r.s = s.o.id; r.sn = s.o.name; } return r; }

const f0 = v => Math.round(v).toLocaleString('sk-SK');
export function objInfo(o) { if (!o) return ''; if (o.id[0] === 'S') return [o.name, o.pri ? 'prievlak' : o.kom ? 'komín' : null, 'dĺžka ' + f0(o.L) + ' mm', 'hrúbka ' + f0(o.hr) + ' mm', 'výška ' + f0(o.h) + ' mm', o.pom ? 'pomúrnica ' + f0(o.pom.w) + (o.pom.h ? ' × ' + f0(o.pom.h) : '') : null].filter(Boolean).join(' · ');
  return [o.mark + (o.name ? ' ' + o.name : ''), 'rozpätie ' + f0(o.L) + ' mm', 'výška ' + f0(o.zt - o.zb) + ' mm', o.ply > 1 ? o.ply + '× ' + f0(o.th || 0) + ' mm' : (o.th ? f0(o.th) + ' mm' : null), o.pitch ? Math.round(o.pitch * 10) / 10 + '°' : null, o.mat].filter(Boolean).join(' · '); }

/* obrys stien v pôdoryse: hrany, ktoré nie sú vnútri inej steny (zjednotený obrys – L, T aj malé medzery sa spoja); prievlak čiarkovane */
export function stenyObrys(R) { const S = stenyObj(R), tol = Math.max(((SPP.steny || {}).tol || 2) + 1, 3), out = [];
  S.forEach(s => { const oth = S.filter(o => o !== s && (s.pri ? true : !o.pri)); s.poly.forEach((a, k) => { const b = s.poly[(k + 1) % s.poly.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 0.5) return;
    const d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], cx = s.poly.reduce((q, p) => q + p[0], 0) / s.poly.length, cy = s.poly.reduce((q, p) => q + p[1], 0) / s.poly.length;
    let n = [-d[1], d[0]]; const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (dot(n, [cx - m[0], cy - m[1]]) > 0) n = [-n[0], -n[1]];      /* normála von zo steny */
    if (s.pri) { const mm = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (S.some(o => !o.pri && o !== s && polyD(mm, o.poly) <= tol)) return; }      /* hrana prievlaku na líci plnej steny – kreslí ju stena */
    const o0 = [a[0] + n[0] * tol, a[1] + n[1] * tol], e = [b[0] - a[0], b[1] - a[1]], T = [0, 1];      /* hranica: kde posunutá hrana prechádza hranami iných stien */
    oth.forEach(o => o.poly.forEach((c, i) => { const f = o.poly[(i + 1) % o.poly.length], g = [f[0] - c[0], f[1] - c[1]], den = e[0] * g[1] - e[1] * g[0]; if (Math.abs(den) < 1e-9) return;
      const w = [c[0] - o0[0], c[1] - o0[1]], tt = (w[0] * g[1] - w[1] * g[0]) / den, ss = (w[0] * e[1] - w[1] * e[0]) / den; if (tt > 0 && tt < 1 && ss >= 0 && ss <= 1) T.push(tt); }));
    T.sort((x, y) => x - y); let run = null; const at = tt => [a[0] + e[0] * tt, a[1] + e[1] * tt];
    for (let j = 0; j < T.length - 1; j++) { const t0 = T[j], t1 = T[j + 1]; if (t1 - t0 < 1e-6) continue; const tm = (t0 + t1) / 2, q = [o0[0] + e[0] * tm, o0[1] + e[1] * tm], k2 = !oth.some(o => inPoly(q, o.poly));
      if (k2) { if (run) run[1] = t1; else run = [t0, t1]; } else if (run) { out.push({a: at(run[0]), b: at(run[1]), pri: s.pri, kom: s.kom, id: s.id}); run = null; } }
    if (run && (run[1] - run[0]) * L > 1) out.push({a: at(run[0]), b: at(run[1]), pri: s.pri, kom: s.kom, id: s.id}); }); });
  return out; }
