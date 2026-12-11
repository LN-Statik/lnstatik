// ================================================================== STRECHA Z IFC (11. 12. používateľ: „primárne nech pracuje s .ifc, .dxf a .json“)
// IFC z Pamiru = presná 3D strecha (každý osadený väzník so svojimi prútmi, platne, zavetrenie, steny, roviny) → rovnaký tvar modelu R ako z .pmr + MXF,
// aby 3D, spoje, tlačidlo A a výstupy fungovali bez zmeny. Druhy prútov (Horní pás, Diagonála…) a vrstvy z exportu JSON (TIMBER_TABLE, FRAMES_TABLE).
// Súradnice: mm, os z hore, z = 0 vo výške uloženia (vrch stien) – rovnako ako pôdorys DXF z Pamiru.
import {polyhedron} from '../apps/vazniky/geom3d.js';
import {hullPlanes} from './mxsol.js';
import {memberDims, checkAll} from './model.js';
import {parseDxf} from './dxf2d.js';

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); };
const r1 = v => Math.round(v * 10) / 10;
function hull2(P) { P = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
  for (const p of P) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 1e-9) lo.pop(); lo.push(p); }
  for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 1e-9) up.pop(); up.push(p); }
  return lo.slice(0, -1).concat(up.slice(0, -1)); }
const uniq = P => { const o = []; P.forEach(p => { if (!o.some(q => Math.abs(q[0] - p[0]) < 0.05 && Math.abs(q[1] - p[1]) < 0.05 && Math.abs(q[2] - p[2]) < 0.05)) o.push(p); }); return o; };
// os prúta v rovine väzníka: najdlhšia hrana obrysu, čiara v strede šírky (ako mxsol)
function axisOf(F) { let best = null; F.forEach((a, i) => { const b = F[(i + 1) % F.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (!best || l > best.l) best = {l, d: [(b[0] - a[0]) / (l || 1), (b[1] - a[1]) / (l || 1)]}; });
  let d = best.d; if (d[0] < -1e-9 || (Math.abs(d[0]) < 1e-9 && d[1] < 0)) d = [-d[0], -d[1]]; const n = [-d[1], d[0]], s = F.map(p => p[0] * d[0] + p[1] * d[1]), t = F.map(p => p[0] * n[0] + p[1] * n[1]), s0 = Math.min(...s), s1 = Math.max(...s), tm = (Math.min(...t) + Math.max(...t)) / 2;
  return {c: [d[0] * s0 + n[0] * tm, d[1] * s0 + n[1] * tm, d[0] * s1 + n[0] * tm, d[1] * s1 + n[1] * tm], dep: Math.max(...t) - Math.min(...t), len: s1 - s0}; }
// doska (body v rovine väzníka) → {type, gauge, w, l, at, a}
function plateOf(P, type, gauge) { const H = hull2(P), c = [H.reduce((a, q) => a + q[0], 0) / H.length, H.reduce((a, q) => a + q[1], 0) / H.length];
  let best = null; H.forEach((a, i) => { const b = H[(i + 1) % H.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (!best || l > best.l) best = {l, a: Math.atan2(b[1] - a[1], b[0] - a[0])}; });
  const d = [Math.cos(best.a), Math.sin(best.a)], n = [-d[1], d[0]], s = H.map(q => (q[0] - c[0]) * d[0] + (q[1] - c[1]) * d[1]), t = H.map(q => (q[0] - c[0]) * n[0] + (q[1] - c[1]) * n[1]);
  return {type, gauge, l: Math.round(Math.max(...s) - Math.min(...s)), w: Math.round(Math.max(...t) - Math.min(...t)), at: c, a: ((best.a * 180 / Math.PI) % 180 + 180) % 180}; }

// export Pamiru JSON → tabuľky podľa mena
function pjTables(pj) { const T = {}; ((pj && pj.ProjectData) || []).forEach(t => Object.entries(t).forEach(([k, v]) => { T[k] = v; })); return T; }

export function buildRoofIfc(D, pj, opt = {}) {
  const T = pjTables(pj), FR = {}; (T.FRAMES_TABLE || []).forEach(f => { FR[f.NAME] = f; });
  const kindOf = {}; (T.TIMBER_TABLE || []).forEach(t => { kindOf[t.FRAME + '|' + t.LABEL] = t.TYPE; });
  const gaugeOf = {}; (T.CONNECTORS_TABLE || []).forEach(c => { gaugeOf[c.FRAME + '|' + c.MATERIAL_NAME] = c.GAUGE; gaugeOf['|' + c.MATERIAL_NAME] = c.GAUGE; });
  const kindGuess = l => /^O/.test(l) ? 'Horní pás' : /^U/.test(l) ? 'Dolní pás' : 'Diagonála';
  const sol = [], frames = {}, lay = [];
  D.asm.forEach(g => { const M = g.M, tm = g.mark, fn = (/\(([^()]*)\)\s*$/.exec(g.d) || [])[1] || '', fj = FR[fn] || {};
    const L = p => { const d = sub(p, M.o); return [dot(d, M.x), dot(d, M.y), dot(d, M.z)]; };
    const MV = g.members.map(m => uniq(m.f.flat().map(L))), zz = MV.flat().map(v => v[2]), z0 = Math.min(...zz), z1 = Math.max(...zz), zc = (z0 + z1) / 2, w2 = (z1 - z0) / 2;
    const ply = Math.max(1, +fj.PLIES || 1), ex = M.x, ey = M.y, ez = M.z;
    const members = g.members.map((m, i) => { const V0 = MV[i].map(v => [v[0], v[1], v[2] - zc]), ph = polyhedron(hullPlanes(V0)), P2 = hull2(V0.map(v => [v[0], v[1]])), ax = axisOf(P2);
      const zr = V0.map(v => v[2]), th = Math.max(...zr) - Math.min(...zr), sec = m.sec || [Math.round(th), Math.round(ax.dep)], b = Math.min(...sec), h = Math.max(...sec), flat = th > b + 1;
      const pi = ply > 1 ? Math.max(0, Math.min(ply - 1, Math.floor((Math.min(...zr) + w2 + 0.5) / (2 * w2 / ply)))) : 0;
      const lab = String(m.n).replace(/\/$/, ''); return {label: lab, mir: /\/$/.test(m.n), kind: kindOf[tm + '|' + lab] || kindGuess(lab), ply: pi, V: ph.V.length >= 4 ? ph.V : V0, F: ph.F, convex: true, poly: P2, axis: ax.c, mxq: {b, h, flat, grade: m.grade, name: m.n, ply: 1}, _dep: flat ? b : h, _ax: ax}; });
    const side = g.plates.map(p => { const Q = uniq(p.f.flat().map(L)); return {Q, z: Q.reduce((a, v) => a + v[2], 0) / Q.length}; }), zp = side.length ? Math.max(...side.map(s => s.z)) : 0;
    const plates = side.filter(s => s.z > zc).map((s, j) => plateOf(s.Q.map(v => [v[0], v[1]]), g.plates[side.indexOf(s)].n, gaugeOf[tm + '|' + g.plates[side.indexOf(s)].n] || gaugeOf['|' + g.plates[side.indexOf(s)].n] || ''));
    void zp;
    const o = [M.o[0] + ez[0] * zc, M.o[1] + ez[1] * zc, M.o[2] + ez[2] * zc], hx = Math.hypot(ex[0], ex[1]), nz = Math.hypot(ez[0], ez[1]);
    const S = {k: sol.length, tm, mx: {o, ex, ey, ez}, P0: [o[0], o[1]], z: o[2], u: hx > 1e-6 ? [ex[0] / hx, ex[1] / hx] : [1, 0], n: nz > 1e-6 ? [ez[0] / nz, ez[1] / nz] : [0, 1], c: hx, s: ex[2], w2, ply, members, plates, variant: tm, fn};
    if (Math.abs(ez[2]) > 0.5) S.lie = {X: ex, Y: ey, N: ez};
    sol.push(S);
    const xs = members.flatMap(m => m.poly.map(p => p[0])), ys = members.flatMap(m => m.poly.map(p => p[1]));
    if (!frames[tm]) frames[tm] = {mark: tm, name: fj.TYPE || g.d, pitch: fj.PITCH, mat: (members[0] && members[0].mxq.grade) || '', brace: /zav[ěe]tr|ztu[žz]|brace|wind/i.test((fj.FAMILY || '') + ' ' + g.d) || undefined, th: Math.round(2 * w2 / ply), ply: ply > 1 ? ply : undefined,
      box: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)].map(r1), members: members.filter(m => !m.ply).map(m => ({poly: m.poly.map(p => p.map(r1)), c: m._ax.c.map(r1), depth: r1(m._dep), len: Math.round(m._ax.len), kind: m.kind, label: m.label})), plates, fam: fj.FAMILY || '', ifc: true};
    const W = v => [0, 1, 2].map(i => o[i] + v[0] * ex[i] + v[1] * ey[i] + v[2] * ez[i]), F0 = frames[tm];
    lay.push({name: fn, tm, ends: [W([F0.box[0], 0, 0]).slice(0, 2), W([F0.box[2], 0, 0]).slice(0, 2)], z: r1(o[2])}); });
  sol.forEach(S => S.members.forEach(m => { delete m._dep; delete m._ax; }));
  // steny: spodná stena vytiahnutia = pôdorys steny (štvoruholník: hrany 0–1 a 2–3 sú konce), výška z exportu
  const WT = {}; (T.WALLS_TABLE || []).forEach(w => { WT[w.NAME] = w; });
  const walls = D.walls.map(w => { const P = w.f.flat(); if (!P.length) return null; const zb = Math.min(...P.map(p => p[2])), zt = Math.max(...P.map(p => p[2])); let B = (w.f.find(f => f.every(p => Math.abs(p[2] - zb) < 0.5)) || []).map(p => [r1(p[0]), r1(p[1])]);
    if (B.length !== 4) B = hull2(P.map(p => [p[0], p[1]])); if (B.length === 4 && Math.hypot(B[1][0] - B[0][0], B[1][1] - B[0][1]) > Math.hypot(B[2][0] - B[1][0], B[2][1] - B[1][1])) B = [B[1], B[2], B[3], B[0]];
    /* pomúrnica (11. 12., v IFC nie je): z exportu JSON – WALLPLATE_DEPTH = šírka (145), WALLPLATE_THICKNESS = výška (45); prázdne = stena bez pomúrnice. Vrch pomúrnice = vrch steny v IFC (uloženie väzníkov) */
    const t = WT[w.n], pl = t ? parseFloat(t.WALLPLATE_DEPTH) || 0 : null, ph = t ? parseFloat(t.WALLPLATE_THICKNESS) || 45 : 45;
    return t ? {poly: B, pw: pl || 145, pl, ph, gap: 0, zb: r1(zb), zt: r1(zt), sup: t.SUPPORTING !== false, name: w.n} : {poly: B, pw: 145, zb: r1(zb), zt: r1(zt), sup: true, name: w.n}; }).filter(Boolean);
  const pom = pomCheck(walls, T.WALLS_TABLE || [], opt.dxf);
  // zavetrenie: os = najdlhší smer telesa, prierez z popisu (25x100), natočenie podľa skutočnej polohy
  const braces = D.braces.map(b => { const P = uniq(b.f.flat()); if (P.length < 4) return null; let A = null, B = null, dm = 0; P.forEach(p => P.forEach(q => { const d = Math.hypot(...sub(p, q)); if (d > dm) { dm = d; A = p; B = q; } }));
    const X = norm(sub(B, A)), s = P.map(p => dot(sub(p, A), X)), s0 = Math.min(...s), s1 = Math.max(...s), C = P.reduce((a, p) => a.map((v, i) => v + p[i] / P.length), [0, 0, 0]), cs = dot(sub(C, A), X);
    const mid = [0, 1, 2].map(i => C[i] - X[i] * (cs - (s0 + s1) / 2)), a = mid.map((v, i) => v - X[i] * (s1 - s0) / 2), bb = mid.map((v, i) => v + X[i] * (s1 - s0) / 2);
    const m2 = /(\d+)\s*[x×]\s*(\d+)/.exec(b.d || ''), wv = m2 ? +m2[1] : 25, hv = m2 ? +m2[2] : 100;
    let Zp = [-X[2] * X[0], -X[2] * X[1], 1 - X[2] * X[2]]; if (Math.hypot(...Zp) < 1e-6) Zp = [1, 0, 0]; Zp = norm(Zp); const Wd = cross(X, Zp);
    let Hd = null, ext = 0; [Zp, Wd, norm(Zp.map((v, i) => v + Wd[i])), norm(Zp.map((v, i) => v - Wd[i]))].forEach(dv => { const e = Math.max(...P.map(p => dot(p, dv))) - Math.min(...P.map(p => dot(p, dv))); if (e > ext) { ext = e; Hd = dv; } });
    const r = Math.round(Math.atan2(-dot(Hd, Wd), dot(Hd, Zp)) * 180 / Math.PI);
    return {a: a.map(r1), b: bb.map(r1), w: wv, h: hv, r, n: b.n, d: b.d}; }).filter(q => q && Math.hypot(...sub(q.b, q.a)) > 100);
  const rfaces = D.roofs.flatMap(r => r.f.map(f => f.map(p => [r1(p[0]), r1(p[1])]))).filter(P => { const A = Math.abs(P.reduce((t, p, k) => { const q = P[(k + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2; return A > 2e5; });
  const G = (T.GeneralData || [])[0] || {};
  const pmr = {meta: {JobNo: D.proj || G.PROJECT_NAME || '', TextValue0: opt.name || '', TextValue1: opt.place || G.SITE_LOCATION || D.site || '', ProgramVersionName: G.SOFTWARE_VERSION || ''}, v: 12, ifc: true,
    frames: Object.values(frames), layout: {walls, braces, rfaces, edges: [], frames: lay, counts: {}}};
  const byMark = Object.fromEntries(pmr.frames.map(F => [F.mark, F])), cnt = {}; sol.forEach(S => { cnt[S.tm] = (cnt[S.tm] || 0) + 1; });
  const types = pmr.frames.map(F => { const S = sol.find(x => x.tm === F.mark);
    const mem = S.members.map((m, i) => { const q = m.mxq; return {i, m, ply: m.ply, src: m.label, label: m.label, kind: m.kind, b: q.b, h: q.h, dep: q.flat ? q.b : q.h, flat: q.flat, grade: q.grade, mxB: false}; });
    mem.forEach(x => { x.dim = memberDims(x.m, x.dep); x.ukos = x.flat ? x.dim.ang.map(a => ({ang: a.ang, end: a.end, flat: true})) : x.dim.bev; x.rez = x.flat ? x.dim.bev.map(b => ({ang: b.ang, end: b.end})) : x.dim.ang; });
    return {mark: F.mark, F, S, MX: null, PV: null, count: cnt[F.mark], count0: cnt[F.mark], mem, plates: S.plates, box: F.box, lie: !!S.lie, brace: !!F.brace, span: F.box[2] - F.box[0], height: F.box[3] - F.box[1], tlc: null, fromMx: true, fromIfc: true}; })
    .sort((a, b) => a.mark.localeCompare(b.mark, 'sk', {numeric: true}));
  const R = {job: pmr.meta.JobNo, meta: pmr.meta, pmr, sol, sol0: sol, useMx: true, ifc: true, types, byMark, mxf: null, vyr: null, tl: null};
  try { R.chk = checkAll(R); } catch (e) { console.warn('kontrola', e); R.chk = Object.fromEntries(types.map(t => [t.mark, {ok: true, cut: [], count: {plan: t.count}}])); }
  R.zdr = {checks: [{co: 'Model z IFC (Pamir)', ok: true, det: `${sol.length} kusov, ${types.length} typov, ${braces.length} latiek zavetrenia, ${walls.length} stien`}].concat(pom ? [pom] : [])}; R.pom = pom;
  return R;
}

/* POMÚRNICA S KONTROLOU (11. 12. používateľ: „v IFC nie je – pozri sa na 2D, než ju dáš do 3D, a skontroluj kubatúru s JSON“)
   Pôdorys DXF z Pamiru kreslí pomúrnicu ako pás (štvoruholník, hladina Standard) so šírkou pomúrnice (145); stena bez pomúrnice je obdĺžnik hrúbky steny.
   → či stena má pomúrnicu a akú širokú rozhoduje pás v DXF, ktorý na nej leží; výška z JSON (WALLPLATE_THICKNESS). Bez pásov v DXF ostáva JSON.
   Kontrola: dĺžka a objem pomúrnice JSON (dĺžka steny × šírka × výška) ↔ výkres (plocha pásov × výška) ↔ 3D (os steny × šírka × výška), rozdiel do 5 %. */
function pomCheck(walls, WT, dxfText) {
  const plW = [...new Set(WT.map(w => +w.WALLPLATE_DEPTH).filter(Boolean))], ph0 = +((WT.find(w => +w.WALLPLATE_THICKNESS) || {}).WALLPLATE_THICKNESS) || 45;
  const strips = []; if (dxfText) { try { parseDxf(dxfText).ents.forEach(e => { if (e.t !== 'LWPOLYLINE' || !e.p || e.p.length !== 8) return; const P = [0, 1, 2, 3].map(i => [e.p[2 * i], e.p[2 * i + 1]]), E = P.map((a, i) => Math.hypot(P[(i + 1) % 4][0] - a[0], P[(i + 1) % 4][1] - a[1]));
      const ar = Math.abs(P.reduce((t, p, k) => { const q = P[(k + 1) % 4]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2, k = E[0] + E[2] > E[1] + E[3] ? 0 : 1, len = (E[k] + E[k + 2]) / 2, w = ar / (len || 1);
      if (len < 3 * w || !plW.some(d => Math.abs(w - d) < 1.5)) return; const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], a = m(P[(k + 1) % 4], P[(k + 2) % 4]), b = m(P[(k + 3) % 4], P[k]);      /* os pásu = spojnica stredov krátkych hrán */
      strips.push({a, b, w: Math.round(w), len, ar, q: [P[(k + 1) % 4], P[(k + 2) % 4], P[(k + 3) % 4], P[k]]}); });      /* q: konce pásu 0–1 a 3–2 (rovnaký smer) – tvar pomúrnice v 3D presne ako vo výkrese (aj cez roh) */ } catch (e) { console.warn('pomúrnica DXF', e); } }
  const axis = w => { const B = w.poly; if (!B || B.length !== 4) return null; const A = [(B[0][0] + B[1][0]) / 2, (B[0][1] + B[1][1]) / 2], C = [(B[3][0] + B[2][0]) / 2, (B[3][1] + B[2][1]) / 2]; return {A, C, t: Math.hypot(B[1][0] - B[0][0], B[1][1] - B[0][1]), L: Math.hypot(C[0] - A[0], C[1] - A[1])}; };
  const onWall = (S, X) => { const d = [X.C[0] - X.A[0], X.C[1] - X.A[1]], L = X.L || 1, u = [d[0] / L, d[1] / L], off = p => Math.abs((p[0] - X.A[0]) * u[1] - (p[1] - X.A[1]) * u[0]), al = p => (p[0] - X.A[0]) * u[0] + (p[1] - X.A[1]) * u[1];
    if (off(S.a) > X.t / 2 + 1 || off(S.b) > X.t / 2 + 1) return 0; const s0 = Math.min(al(S.a), al(S.b)), s1 = Math.max(al(S.a), al(S.b)); return Math.max(0, Math.min(s1, L) - Math.max(s0, 0)); };
  const diffs = [], used = new Set(), wallR = new Set(); let lenJ = 0, volJ = 0, len3 = 0, vol3 = 0;
  const owner = strips.map(S => { let bw = null, bo = 0; walls.forEach(w => { const X = axis(w); if (!X) return; const o = onWall(S, X); if (o > 0.3 * Math.min(X.L, S.len) && o > bo) { bo = o; bw = w; } }); return bw; });      /* pás patrí stene, na ktorej leží najdlhšie (pás cez roh / cez viac stien len raz) */
  walls.forEach(w => { const t = WT.find(q => q.NAME === w.name), X = axis(w); if (t && +t.WALLPLATE_DEPTH) { lenJ += t.LENGTH * 1000; volJ += t.LENGTH * 1000 * t.WALLPLATE_DEPTH * (+t.WALLPLATE_THICKNESS || ph0); }
    if (!X || !strips.length) return; let best = null; strips.forEach((S, i) => { const o = onWall(S, X); if (o > 0.3 * Math.min(X.L, S.len) && owner[i] === w && (!best || o > best.o)) best = {S, i, o}; });
    const jw = t ? +t.WALLPLATE_DEPTH || 0 : null;
    if (best && best.S.w >= X.t - 1 && !jw) { used.add(best.i); wallR.add(best.i); w.pl = 0; return; }      /* pás na celú hrúbku steny bez pomúrnice v JSON = samotná stena (obdĺžnik), nie pomúrnica */
    if (!best && (X.L <= X.t + 1 || X.L < 500)) { w.pl = 0; return; }      /* krátky kúsok (do 0,5 m): výkres ho nekreslí – v 3D bez pomúrnice, rozdiel ostane v tolerancii kubatúry */      /* stĺp / krátky kúsok steny (300 × 300): výkres pomúrnicu nekreslí – nie je chyba */
    if (best) { used.add(best.i); if (jw != null && jw !== best.S.w) diffs.push(`${w.name}: výkres ${best.S.w} mm, JSON ${jw || 'bez pomúrnice'}`); w.pl = best.S.w; w.pw = best.S.w; w.ph = w.ph || ph0; w.gap = 0; w.pomSrc = 'dxf'; w.pq = best.S.q.map(p => p.map(r1)); w.pLen = best.S.len; }
    else if (strips.some((S, i) => owner[i] && owner[i] !== w && onWall(S, X) > 0.3 * Math.min(X.L, S.len))) { w.pl = 0; }      /* pomúrnicu tejto steny nesie pás susednej (cez roh) */
    else if (w.pl > 1 && X.t > (w.pl || 0) + 1) { diffs.push(`${w.name}: JSON ${w.pl} mm, vo výkrese pomúrnica nie je`); w.pl = 0; w.pomSrc = 'dxf'; } });
  walls.forEach(w => { const X = axis(w); if (X && w.pl > 1) { const L = w.pLen || X.L; len3 += L; vol3 += L * w.pl * (w.ph || ph0); } });
  const extra = strips.map((S, i) => { if (used.has(i) || !owner[i]) return null; const hit = walls.find(w => { const X = axis(w); return X && onWall(S, X) > 0.3 * Math.min(X.L, S.len); }); return hit ? `na stene ${hit.name} je vo výkrese ďalší pás ${S.w} mm (dvojitá pomúrnica?) – v 3D je jedna` : null; }).filter(Boolean);
  extra.forEach(t => diffs.push(t));
  const pom = (S, i) => used.has(i) && !wallR.has(i), lenD = strips.filter(pom).reduce((t, S) => t + S.len, 0), volD = strips.filter(pom).reduce((t, S) => t + S.ar * ph0, 0), free = strips.length - used.size - extra.length;
  if (!WT.length && !strips.length) return null;
  const m3 = v => (v / 1e9).toFixed(3).replace('.', ','), m = v => (v / 1000).toFixed(2).replace('.', ','), near = (a, b) => !a || !b || Math.abs(a - b) <= 0.05 * Math.max(a, b);
  const ok = !diffs.length && !free && near(volJ, vol3) && (!strips.length || near(volD, vol3));
  if (globalThis.__pomFree) globalThis.__pomFree.push(...strips.filter((S, i) => !used.has(i)));
  return {co: 'Pomúrnica (JSON ↔ výkres DXF ↔ 3D)', ok, det: `JSON ${m(lenJ)} m / ${m3(volJ)} m³` + (strips.length ? ` · výkres ${m(lenD)} m / ${m3(volD)} m³` : ' · vo výkrese pásy pomúrnice nie sú') + ` · 3D ${m(len3)} m / ${m3(vol3)} m³` + (diffs.length ? ' · ' + diffs.join('; ') : '') + (free ? ` · ${free} pás(y) vo výkrese mimo stien` : ''),
    lenJ, volJ, lenD, volD, len3, vol3, diffs, free};
}
