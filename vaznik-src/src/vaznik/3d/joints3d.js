// ================================================================== modul Väzníky – spojovacie prostriedky v 3D (uhoľníky, krokvové spojky, THT skrutky, klince, kotvy)
// spoje z findJoints (rovnaké ako vo výpise pre montáž); poloha a výška z presnej geometrie väzníkov (geom3d)
// režim: 1 = spoje, 2 = spoje + prieniky (drieky klincov a skrutiek viditeľné aj vnútri dreva)
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {toModel} from './data.js';
import {solidsOf, vSpan, toWorld} from './geom3d.js';
import {findJoints} from './spoje3d.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const sub2 = (a, b) => [a[0] - b[0], a[1] - b[1]], dot2 = (a, b) => a[0] * b[0] + a[1] * b[1];

// rozmery prostriedkov (mm)
const NAIL = {d: 4, l: 40, hd: 8, ht: 1.2}, THT6 = {d: 6, hd: 14, ht: 2.5}, THT8 = {d: 8, hd: 20, ht: 3}, ANG = {a: 70, b: 70, w: 55, t: 2}, STRAP = {a: 80, b: 80, w: 35, t: 2};

export function joints3d(V, mode, W0) {
  const pmr = V.pmr, SOL = solidsOf(pmr), byK = new Map(SOL.map(s => [s.k, s])), byMark = Object.fromEntries(pmr.frames.map(f => [f.mark, f]));
  const z0 = (V.place && V.place.z) || 0;
  const P3 = p => { const q = toModel(V, p); return V3(q[0], q[1], z0 + p[2] / 1000); };          // bod Pamiru (mm) → model (m)
  const D3 = d => { const a = toModel(V, [0, 0]), b = toModel(V, [d[0] * 1000, d[1] * 1000]); const v = V3(b[0] - a[0], b[1] - a[1], d[2]); return v.normalize(); };   // smer (zrkadlenie / otočenie osadenia)
  const G = {plate: [], shaft: [], head: [], anchor: [], nut: []};
  // ---------------------------------------------------------------- základné telesá
  const cyl = (A, dir, len, r, seg, out) => { const g = new THREE.CylinderGeometry(r, r, len, seg, 1); g.translate(0, len / 2, 0); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V3(0, 1, 0), dir)); g.translate(A.x, A.y, A.z); g.deleteAttribute('uv'); out.push(g); };
  const cone = (A, dir, len, r, out) => { const g = new THREE.ConeGeometry(r, len, 8, 1); g.rotateX(Math.PI); g.translate(0, len / 2, 0); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V3(0, 1, 0), dir)); g.translate(A.x, A.y, A.z); g.deleteAttribute('uv'); out.push(g); };
  // spojovací prostriedok: hlava na povrchu (bod A, mm Pamiru), driek smerom dir do dreva
  const FAST = [];      // {A, dir, F, len, two} – kreslí sa až po kontrole prieniku do dreva
  let curRule = ''; const fastener = (A, dir, F, len, two = F !== NAIL) => { FAST.push({A, dir, F, len, two, rule: curRule}); };
  const drawFast = (A, dir, F, len) => { const a = P3(A), d = D3(dir), m = 0.001;
    cyl(a.clone().addScaledVector(d, -F.ht * m), d, F.ht * m, F.hd / 2 * m, 16, G.head);
    const ls = len * m - F.d * 1.5 * m; cyl(a, d, ls, F.d / 2 * m, 8, G.shaft); cone(a.clone().addScaledVector(d, ls), d, F.d * 1.5 * m, F.d / 2 * m, G.shaft); };
  // plech (kvádrik) v rovine: roh C, smery e (dĺžka L), w (šírka W), hrúbka t smerom nOut
  const plate = (C, e, L, w, Wd, nOut, t) => { const c = P3(C), E = D3(e), Wv = D3(w), N = D3(nOut), m = 0.001;
    const g = new THREE.BoxGeometry(L * m, Wd * m, t * m); g.applyMatrix4(new THREE.Matrix4().makeBasis(E, Wv, N)); g.translate(c.x + (E.x * L + Wv.x * Wd + N.x * t) * m / 2, c.y + (E.y * L + Wv.y * Wd + N.y * t) * m / 2, c.z + (E.z * L + Wv.z * Wd + N.z * t) * m / 2); G.plate.push(g); };
  const inP = (P, q) => { let r = false; for (let a = 0, b = P.length - 1; a < P.length; b = a++) if ((P[a][1] > q[1]) !== (P[b][1] > q[1]) && q[0] < (P[b][0] - P[a][0]) * (q[1] - P[a][1]) / (P[b][1] - P[a][1]) + P[a][0]) r = !r; return r; };
  const add3 = (p, d, k) => [p[0] + d[0] * k, p[1] + d[1] * k, p[2] + d[2] * k], neg = d => [-d[0], -d[1], -d[2]];
  // uholník: roh C, ramená [{e, L, nIn}] (nIn = normála do dreva pod ramenom), šírka po w; klince 2×2 v každom ramene
  const angle = (C, w, Wd, legs, nails = 2, A = ANG) => { if (!legs.every(({e, L, nIn}) => woodAt(add3(add3(add3(C, e, L * 0.5), w, Wd * 0.5), nIn, 6)).size)) return;      // rameno musí doliehať na drevo
    legs.forEach(({e, L, nIn}) => { plate(C, e, L, w, Wd, neg(nIn), A.t);
    for (let i = 0; i < nails; i++) for (let j = 0; j < 2; j++) { const s = L * (0.35 + 0.4 * i), t = Wd * (0.28 + 0.44 * j); fastener(add3(add3(add3(C, e, s), w, t), nIn, -A.t), nIn, NAIL, NAIL.l); } }); };
  // ---------------------------------------------------------------- geometria rámu
  const XR = new Map(), xr = S2 => { let r = XR.get(S2); if (!r) { let lo = Infinity, hi = -Infinity; S2.members.forEach(m => m.V.forEach(v => { const x = v[0] * (S2.c || 1) - v[1] * (S2.s || 0); lo = Math.min(lo, x); hi = Math.max(hi, x); })); r = [lo, hi]; XR.set(S2, r); } return r; };
  // bod (mm Pamiru) vnútri dreva: množina rámov (k), v ktorých prúte leží – konvexné telesá prútov (roviny stien v súradniciach rámu)
  const PL = new Map(), BB = new Map();
  const planesOf = m => { let r = PL.get(m); if (!r) { r = m.F.map(f => { const v = m.V[f.idx[0]]; return [f.n[0], f.n[1], f.n[2], f.n[0] * v[0] + f.n[1] * v[1] + f.n[2] * v[2]]; }); PL.set(m, r); } return r; };
  const bbOf = S2 => { let b = BB.get(S2); if (!b) { b = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity]; S2.members.forEach(m => m.V.forEach(v => { const w = toWorld(S2, v); for (let i = 0; i < 3; i++) { b[i] = Math.min(b[i], w[i]); b[i + 3] = Math.max(b[i + 3], w[i]); } })); BB.set(S2, b); } return b; };
  const toLocal = (S2, p) => { const dx = p[0] - S2.P0[0], dy = p[1] - S2.P0[1];
    if (S2.lie) { const {X, Y, N} = S2.lie, d = [dx, dy, p[2] - S2.z]; return [X[0] * d[0] + X[1] * d[1] + X[2] * d[2], Y[0] * d[0] + Y[1] * d[1] + Y[2] * d[2], N[0] * d[0] + N[1] * d[1] + N[2] * d[2] + S2.w2]; }
    const a = dx * S2.u[0] + dy * S2.u[1], zz = dx * S2.n[0] + dy * S2.n[1], c = S2.c ?? 1, s2 = S2.s || 0, h = p[2] - (S2.z || 0); return [a * c + h * s2, -a * s2 + h * c, zz]; };
  const woodAt = (p, tol = 0.5) => { const out = new Set(); SOL.forEach(S2 => { const b = bbOf(S2); if (p[0] < b[0] - 1 || p[1] < b[1] - 1 || p[2] < b[2] - 1 || p[0] > b[3] + 1 || p[1] > b[4] + 1 || p[2] > b[5] + 1) return;
    const l = toLocal(S2, p); if (S2.members.some(m => planesOf(m).every(q => q[0] * l[0] + q[1] * l[1] + q[2] * l[2] <= q[3] + tol))) out.add(S2.k); });
    if (p[2] > -46 && p[2] < 1 && WSUP.some(w => inP(w.poly, p))) out.add('pom');      // pomúrnica (45 mm pod spodkom väzníkov)
    return out; };
  const WSUP = (pmr.layout.walls || []).filter(w => w.sup);
  const check = (A, dir, len, two) => { const l = Math.hypot(dir[0], dir[1], dir[2]) || 1, u3 = [dir[0] / l, dir[1] / l, dir[2] / l], n = 10; let inn = 0; const ks = new Set();
    for (let i = 1; i <= n; i++) { const w = woodAt(add3(A, u3, len * (i - 0.5) / n)); if (w.size) { inn++; w.forEach(k => ks.add(k)); } }
    return {ok: inn / n >= (two ? 0.6 : 0.7) && (!two || ks.size >= 2), inn: inn / n, ks: ks.size, u3}; };
  const pick = (C, F, len) => { for (const [A, d] of C) { if (check(A, d, len, true).ok) { fastener(A, d, F, len); return true; } } if (globalThis.__jdbg) { const D = globalThis.__jdbg.np = globalThis.__jdbg.np || {}; D[curRule] = (D[curRule] || 0) + 1; } return false; };
  const fr = k => { const S = byK.get(k); if (!S) return null; const F = byMark[S.tm]; return F ? {S, F} : null; };
  const locX = (R, q) => dot2(sub2(q, R.S.P0), R.S.u) / (R.S.c || 1);
  const span = (R, q) => { const x = locX(R, q), sp = vSpan(R.F.members, x); if (!sp) return null; const c = R.S.c || 1, s = R.S.s || 0; return [R.S.z + sp[0] * c + x * s, R.S.z + sp[1] * c + x * s]; };
  const chordH = R => { const H = R.F.members.filter(m => /pás/.test(m.kind || '')).map(m => m.depth || 0).filter(Boolean); return H.length ? Math.min(...H) : 120; };
  // ---------------------------------------------------------------- spoje
  const J = findJoints(V);
  J.forEach(j => {
    curRule = j.rule; let at = j.at; const f = j.fk != null ? fr(j.fk) : null, h = j.hk != null ? fr(j.hk) : null;
    if (j.rule === 'kotva') {        // kotva M12 cez pomúrnicu do venca: závit, podložka, matica – mimo väzníkov (posun po pomúrnici)
      const Wl = (pmr.layout.walls || []).find(w => w.sup && inP(w.poly, at));
      let wd = null;
      if (Wl) { let bi = 0, bl = 0; Wl.poly.forEach((p, i) => { const q = Wl.poly[(i + 1) % Wl.poly.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]); if (l > bl) { bl = l; bi = i; } });
        const a = Wl.poly[bi], b = Wl.poly[(bi + 1) % Wl.poly.length]; wd = [(b[0] - a[0]) / bl, (b[1] - a[1]) / bl]; }
      { const clash = q => SOL.some(S2 => { if (S2.lie) return false; const R2 = xr(S2), x = dot2(sub2(q, S2.P0), S2.u), y = dot2(sub2(q, S2.P0), S2.n); return x > R2[0] - 50 && x < R2[1] + 50 && Math.abs(y) < S2.w2 + 45; });
        const dirs = wd ? [wd] : [[1, 0], [0, 1]]; let done = false;
        for (const o of [0, 120, -120, 200, -200, 300, -300]) { for (const w of dirs) { const q = [at[0] + w[0] * o, at[1] + w[1] * o]; if (!clash(q)) { at = q; done = true; break; } } if (done) break; } }
      const a = P3([at[0], at[1], -220]); cyl(a, V3(0, 0, 1), 0.245, 0.006, 10, G.anchor);
      plate([at[0] - 25, at[1] - 25, 0], [1, 0, 0], 50, [0, 1, 0], 50, [0, 0, 1], 4);
      const nut = new THREE.CylinderGeometry(0.011, 0.011, 0.010, 6); nut.rotateX(Math.PI / 2); const c = P3([at[0], at[1], 9]); nut.translate(c.x, c.y, c.z); nut.deleteAttribute('uv'); G.nut.push(nut);
      return; }
    if (!f) return;
    const S = f.S, u = [S.u[0], S.u[1], 0], n = [S.n[0], S.n[1], 0], w2 = S.w2, up = [0, 0, 1];
    if (/_pom$/.test(j.rule)) {        // uloženie na pomúrnicu: uholník z oboch strán (viacnásobný väzník 2 z každej strany)
      const sp = span(f, at) || [0, 0], zb = sp[0], two = j.rule === 'vaz2_pom';
      // uholník vedľa styčníkovej platne (nie cez ňu): posun po ráme na voľné drevo
      const x0 = locX(f, at), yb = zb - S.z, PB = f.F.plates.filter(p => p.at).map(p => { const a = (p.a || 0) * Math.PI / 180, c = Math.abs(Math.cos(a)), s2 = Math.abs(Math.sin(a)), hx = (p.l * c + p.w * s2) / 2, hy = (p.l * s2 + p.w * c) / 2; return [p.at[0] - hx, p.at[1] - hy, p.at[0] + hx, p.at[1] + hy]; });
      const span2 = two ? 45 + ANG.w / 2 : ANG.w / 2, free = o => !PB.some(b => b[1] < yb + ANG.a && b[3] > yb && b[0] < x0 + o + span2 + 5 && b[2] > x0 + o - span2 - 5);
      let sh = 0; for (const o of [0, 30, -30, 60, -60, 90, -90, 120, -120, 160, -160, 200, -200]) if (free(o)) { sh = o; break; }
      at = [at[0] + S.u[0] * sh * (S.c || 1), at[1] + S.u[1] * sh * (S.c || 1)];
      [-1, 1].forEach(sd => (two ? [-45, 45] : [0]).forEach(o => { const N = [n[0] * sd, n[1] * sd, 0], C = [at[0] + N[0] * w2 + u[0] * (o - ANG.w / 2), at[1] + N[1] * w2 + u[1] * (o - ANG.w / 2), zb];
        angle(C, u, ANG.w, [{e: up, L: ANG.a, nIn: neg(N)}, {e: N, L: ANG.b, nIn: [0, 0, -1]}]); }));
      return; }
    if (!h) {
      if (j.rule === 'bezec' || j.rule === 'ciapka') return;
    }
    const H = h && h.S;
    if (['nam_vaz_sp', 'nam_vaz_hp', 'nam_nar_sp', 'nam_nar_hp', 'nar_vaz', 'krokva'].includes(j.rule) && H) {
      // koniec rámu f na boku hostiteľa h: smer do hostiteľa, líce hostiteľa
      const e0 = [S.P0[0] + S.u[0] * xr(S)[0], S.P0[1] + S.u[1] * xr(S)[0]], eEnd = [S.P0[0] + S.u[0] * xr(S)[1], S.P0[1] + S.u[1] * xr(S)[1]], toEnd = Math.hypot(at[0] - eEnd[0], at[1] - eEnd[1]) < Math.hypot(at[0] - e0[0], at[1] - e0[1]);
      const d = toEnd ? u : neg(u), sideH = Math.sign(dot2(sub2(toEnd ? e0 : eEnd, H.P0), H.n)) || 1, nh = [H.n[0] * sideH, H.n[1] * sideH, 0];      // nh = von z hostiteľa smerom k f
      const endP = toEnd ? eEnd : e0, offH = dot2(sub2(endP, H.P0), H.n) * sideH - H.w2;            // vzdialenosť konca od líca hostiteľa
      const kf = offH / Math.max(0.2, Math.abs(dot2(d, nh))); let face = [endP[0] + d[0] * kf, endP[1] + d[1] * kf]; if (Math.hypot(face[0] - at[0], face[1] - at[1]) > 400) face = at;      // nespoľahlivý priesečník (takmer rovnobežné rámy)      // bod osi f na líci hostiteľa
      const probe = [face[0] - d[0] * 60, face[1] - d[1] * 60], sp = span(f, probe) || [0, chordH(f)], ch = Math.min(chordH(f), (sp[1] - sp[0]) / 2);
      const lowZ = sp[0] + 10, topZ = sp[1] - 10;
      const hu = [H.u[0], H.u[1], 0];
      if (j.code === 'D02' || j.code === 'D03') {      // uholníky z oboch strán pri spodnom páse
        [-1, 1].forEach(sd => { const N = [n[0] * sd, n[1] * sd, 0], e2s = Math.sign(dot2(N, hu)) || 1, C = [face[0] + N[0] * w2, face[1] + N[1] * w2, lowZ];
          angle(C, up, Math.min(ANG.w, ch), [{e: neg(d), L: ANG.a, nIn: neg(N)}, {e: [hu[0] * e2s, hu[1] * e2s, 0], L: ANG.b, nIn: neg(nh)}]); });
        return; }
      if (j.code === 'E01' || j.code === 'E02') {      // krokvová spojka pri hornom páse (jedna strana)
        const N = n, e2s = Math.sign(dot2(N, hu)) || 1, C = [face[0] + N[0] * w2, face[1] + N[1] * w2, (j.code === 'E02' ? lowZ : topZ - STRAP.w)];
        angle(C, up, STRAP.w, [{e: neg(d), L: STRAP.a, nIn: neg(N)}, {e: [hu[0] * e2s, hu[1] * e2s, 0], L: STRAP.b, nIn: neg(nh)}], 2, STRAP);
        return; }
      // THT skrutky šikmo cez koniec rámu do hostiteľa (B01 / B02: 2 ks, B03: 4 ks – spodný aj horný pás)
      const zs = j.code === 'B03' ? [lowZ + ch / 2, topZ - ch / 2] : [j.code === 'B02' ? lowZ + ch / 2 : topZ - ch / 2];
      const L = j.code === 'B03' ? 120 : 100;
      const back = [probe[0] - d[0] * 100, probe[1] - d[1] * 100], sb = span(f, back) || sp;
      zs.forEach((z, zi) => { const top2 = j.code === 'B03' ? zi === 1 : j.code !== 'B02', k = top2 ? (sp[1] - sb[1]) / 100 : (sp[0] - sb[0]) / 100;      // sklon pásu (skrutka rovnobežne s pásom)
        [-1, 1].forEach(sd => { const N = [n[0] * sd, n[1] * sd, 0], C = [];
          for (const st of [55, 40, 75]) for (const lt of [0.34, 0.22, 0.5]) { const A = [face[0] - d[0] * st + N[0] * w2, face[1] - d[1] * st + N[1] * w2, z], al = Math.sqrt(1 - lt * lt); C.push([A, [d[0] * al - N[0] * lt, d[1] * al - N[1] * lt, k * al]]); }
          pick(C, THT6, L); }); });
      return; }
    if (!H) return;
    // ležiace rámy, čiapky, bežce, stužidlá: na hornom páse hostiteľa
    const top = (span(h, at) || [0, 0])[1];
    if (j.rule === 'ciapka') { const fb = (span(f, at) || [top, top + 100])[0]; [-1, 1].forEach(sd => { const N = [n[0] * sd, n[1] * sd, 0], C = [];
      for (const hz of [45, 30, 60]) for (const lt of [0.45, 0.3, 0.6]) { const A = [at[0] + N[0] * w2, at[1] + N[1] * w2, fb + hz]; C.push([A, [-N[0] * lt, -N[1] * lt, -Math.sqrt(1 - lt * lt)]]); }
      pick(C, THT8, 160); }); return; }
    if (j.rule === 'bezec') { const ht = (span(f, at) || [top, top + 45])[1], C = []; [0, 25, -25].forEach(o => C.push([[at[0] + u[0] * o, at[1] + u[1] * o, ht], [0, 0, -1]]));
      [-1, 1].forEach(s1 => { const C2 = C.map(([A, d]) => [add3(A, u, 15 * s1), d]); pick(C2, THT6, 120); }); return; }
    if (j.rule === 'stuz' || j.rule === 'stuz_l' || j.rule === 'rebrik') {
      // ležiaci rám: skrutka z horného líca rámu (kolmo na strechu, prípadne šikmo k väzníku) alebo z boku do väzníka – vyberie sa prvá, ktorá spája oba prúty
      const N = S.lie ? S.lie.N : [0, 0, 1], cnt = j.rule === 'stuz_l' ? Math.max(1, j.cnt || 1) : j.rule === 'rebrik' ? 3 : 1, st = ((V.sp && V.sp.stuzS) || 0.6) * 1000, hu = [H.u[0], H.u[1]], hn = [H.n[0], H.n[1], 0];
      const topAt = q => S.lie ? S.z - ((q[0] - S.P0[0]) * N[0] + (q[1] - S.P0[1]) * N[1]) / Math.max(0.2, N[2]) : (span(f, q) || [0, top + 45])[1];      // horné líce ležiaceho rámu nad bodom q
      const span0 = j.rule === 'rebrik' ? Math.max(600, (xr(H)[1] - xr(H)[0]) * 0.8) : (cnt - 1) * st;
      for (let i = 0; i < cnt; i++) { const o = cnt === 1 ? 0 : -span0 / 2 + span0 * i / (cnt - 1), q0 = [at[0] + hu[0] * o, at[1] + hu[1] * o], C = [];
        for (const lat of [0, H.w2 + 25, -(H.w2 + 25), H.w2 + 50, -(H.w2 + 50)]) { const q = [q0[0] + hn[0] * lat, q0[1] + hn[1] * lat], A = [q[0], q[1], topAt(q)], tw = lat ? [-hn[0] * Math.sign(lat), -hn[1] * Math.sign(lat), 0] : null;
          C.push([A, neg(N)]); if (tw) { C.push([A, [-N[0] * 0.75 + tw[0] * 0.66, -N[1] * 0.75 + tw[1] * 0.66, -N[2] * 0.75]]); const B = [q[0], q[1], topAt(q) - w2]; C.push([add3(B, tw, -10), tw]); } }
        pick(C, THT6, 120); }
      return; }
    if (j.rule === 'stuz_v') { const sp = span(h, at) || [0, 300], fu = u, C0 = [];
      for (let i = 0; i < 7; i++) { const z = sp[0] + 40 + (sp[1] - sp[0] - 80) * i / 6, C = [];
        for (const s1 of [1, -1]) for (const off of [0, H.w2 + 30, -(H.w2 + 30)]) { const p0 = [at[0] + fu[0] * off, at[1] + fu[1] * off, z];
          C.push([add3(p0, n, s1 * w2), [-n[0] * s1, -n[1] * s1, 0]]); C.push([add3(p0, fu, s1 * 70), [-fu[0] * s1, -fu[1] * s1, 0]]); }
        pick(C, THT6, 120); } void C0; }
  });
  // ---------------------------------------------------------------- kontrola: driek musí byť v dreve (klinec ≥ 70 %), skrutka musí spájať dva prúty – inak sa nekreslí (vo vzduchu / zbytočná)
  let drop = 0;
  FAST.forEach(q => { const d = q.dir, l = Math.hypot(d[0], d[1], d[2]) || 1, u3 = [d[0] / l, d[1] / l, d[2] / l], n = 10; let inn = 0; const ks = new Set();
    for (let i = 1; i <= n; i++) { const t = q.len * (i - 0.5) / n, w = woodAt(add3(q.A, u3, t)); if (w.size) { inn++; w.forEach(k => ks.add(k)); } }
    if (inn / n < (q.two ? 0.6 : 0.7) || (q.two && ks.size < 2)) { drop++; if (globalThis.__jdbg) { const D = globalThis.__jdbg.by = globalThis.__jdbg.by || {}; const k = q.rule + (inn / n < 0.6 ? ' vzduch' : ' 1 prút'); D[k] = (D[k] || 0) + 1; } return; }
    if (globalThis.__jdbg) { const D = globalThis.__jdbg.ok = globalThis.__jdbg.ok || {}; D[q.rule] = (D[q.rule] || 0) + 1; }
    drawFast(q.A, u3, q.F, q.len); });
  if (globalThis.__jdbg) globalThis.__jdbg.drop = drop;
  // ---------------------------------------------------------------- telesá
  const grp = new THREE.Group(); grp.userData.vazJoints = true;
  const mk = (L, mat, ord) => { if (!L.length) return null; const g = mergeGeometries(L, false); L.forEach(q => q.dispose()); if (!g) return null; g.computeVertexNormals(); const m = new THREE.Mesh(g, mat); m.castShadow = true; m.raycast = () => {}; if (ord) m.renderOrder = ord; grp.add(m); return m; };
  const galv = new THREE.MeshStandardMaterial({color: 0xBFC5CB, metalness: 0.55, roughness: 0.42, side: THREE.DoubleSide}), zinc = new THREE.MeshStandardMaterial({color: 0xD6BE6A, metalness: 0.6, roughness: 0.38}), dark = new THREE.MeshStandardMaterial({color: 0x8C9196, metalness: 0.5, roughness: 0.5});
  const shaftsForGhost = mode >= 2 ? G.shaft.map(q => q.clone()).concat(G.anchor.map(q => q.clone())) : [];
  mk(G.plate, galv); mk(G.head, zinc); mk(G.shaft, zinc); mk(G.anchor, dark); mk(G.nut, dark);
  if (shaftsForGhost.length) {      // prieniky: drieky v dreve viditeľné cez drevo (bez testu hĺbky, polopriesvitne)
    const gm = new THREE.MeshBasicMaterial({color: 0xE0442E, transparent: true, opacity: 0.6, depthTest: true, depthWrite: false, depthFunc: THREE.GreaterDepth});      // len časť skrytá v dreve
    const m = mk(shaftsForGhost, gm, 5); if (m) m.userData.vazGhost = true; }
  return grp;
}
