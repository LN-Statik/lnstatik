/* 15. 12. používateľ: kreslenie prvkov ako v SCII (bez zadávania rovín – prichytávanie v 3D) a čistý nový projekt bez Pamiru.
   „Celý program musí byť postavený na rovnakom princípe“ – nakreslený prvok sa prevedie na zostavu v tvare IFC z Pamiru
   a prejde tou istou stavbou modelu (buildRoofIfc): typ, prvok, prúty, prierez, trieda – všetko ostatné v programe (statika, skupiny,
   knižnica prierezov, zaťažovacie panely, výkazy) mu rozumie rovnako ako prvkom z Pamiru.
   Uložené v spojoch zákazky: SP.drw = [{id, A: [x, y, z], B: [x, y, z], pre, mark, b, h, mat}] (mm, svetové súradnice). */

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], nrm = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); }, crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
import {office} from '../rozhranie/zadanie.js';
export const EMPTY_D = () => ({asm: [], walls: [], braces: [], roofs: [], proj: '', site: ''});

/* rám prúta: x pozdĺž prúta, z = x × Z (vodorovne), y = z × x (hore); pri stĺpe z = X sveta. Väzník zo šablóny: x vodorovne v smere A→B, y = Z hore */
export function drwFrame(A, B, tr) { const d = sub(B, A); if (tr) d[2] = 0; const ex = nrm(d), ez = Math.abs(ex[2]) > 0.97 ? [1, 0, 0] : nrm(crs(ex, [0, 0, 1])), ey = nrm(crs(ez, ex)); return {o: A, x: ex, y: ey, z: ez}; }

/* väzník zo šablóny (rozpätie = vodorovná vzdialenosť A–B, sklon d.deg): prúty v rovine väzníka [x, y] od podpery A; O = horný pás, U = spodný pás, D = výplň (ako v Pamire) */
export const DRW_TPL = [['W', 'W (Fink)'], ['M', 'M (stĺpik v strede)'], ['P', 'Pultový']];
export function tplBars(d) { const L = Math.hypot(d.B[0] - d.A[0], d.B[1] - d.A[1]), t = Math.tan((+d.deg || 30) * Math.PI / 180), H = d.tpl === 'P' ? L * t : L / 2 * t;
  if (d.tpl === 'P') return [['U1', 0, 0, L, 0], ['O1', 0, 0, L, H], ['D1', L, 0, L, H], ['D2', L / 3, 0, L / 3, H / 3], ['D3', L / 3, 0, 2 * L / 3, 2 * H / 3], ['D4', 2 * L / 3, 0, 2 * L / 3, 2 * H / 3], ['D5', 2 * L / 3, 0, L, H]];
  const B = [['U1', 0, 0, L, 0], ['O1', 0, 0, L / 2, H], ['O2', L / 2, H, L, 0]];
  if (d.tpl === 'M') return B.concat([['D1', L / 4, H / 2, L / 2, 0], ['D2', L / 2, H, L / 2, 0], ['D3', 3 * L / 4, H / 2, L / 2, 0]]);
  return B.concat([['D1', L / 4, H / 2, L / 3, 0], ['D2', L / 3, 0, L / 2, H], ['D3', L / 2, H, 2 * L / 3, 0], ['D4', 2 * L / 3, 0, 3 * L / 4, H / 2]]); }

/* nakreslený prvok → zostava ako z IFC: každý prút = hranol b × h okolo osi v rovine prvku */
export function drwAsm(d) { const tr = !!d.tpl, M = drwFrame(d.A, d.B, tr), W = (x, y, z) => [0, 1, 2].map(i => M.o[i] + x * M.x[i] + y * M.y[i] + z * M.z[i]);
  const bars = tr ? tplBars(d) : [['1', 0, 0, Math.hypot(...sub(d.B, d.A)), 0]];
  const members = bars.map(([n, x0, y0, x1, y1]) => { const fill = /^D/.test(n) && tr, b = +(fill ? d.bd || d.b : d.b) || 45, h = +(fill ? d.hd : d.h) || (fill ? 70 : 120), L = Math.hypot(x1 - x0, y1 - y0) || 1, tx = (x1 - x0) / L, ty = (y1 - y0) / L, px = -ty * h / 2, py = tx * h / 2;
    const C = [[x0 - px, y0 - py, -b / 2], [x1 - px, y1 - py, -b / 2], [x1 + px, y1 + py, -b / 2], [x0 + px, y0 + py, -b / 2], [x0 - px, y0 - py, b / 2], [x1 - px, y1 - py, b / 2], [x1 + px, y1 + py, b / 2], [x0 + px, y0 + py, b / 2]].map(v => W(...v));
    return {n, f: [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [2, 3, 7, 6], [0, 3, 7, 4], [1, 2, 6, 5]].map(F => F.map(i => C[i])), sec: [b, h], grade: d.mat || 'C24'}; });
  return {mark: d.mark, d: (tr ? 'Väzník ' + d.tpl : 'Kreslený prvok') + ' (' + d.mark + ')', M, members, plates: []}; }

/* model zákazky + nakreslené prvky: základ (Pamir alebo prázdny) sa nemení, nakreslené sa pridajú na koniec (čísla prvkov z Pamiru ostanú) */
export function drwMerge(R, list, buildRoofIfc) { if (!buildRoofIfc) buildRoofIfc = R && R._bld; if (!R || !buildRoofIfc) return R; R._bld = buildRoofIfc; if (!R._base) R._base = {sol: R.sol.slice(), types: R.types.slice(), frames: R.pmr.frames.slice(), byMark: Object.assign({}, R.byMark), walls: (R.pmr.layout.walls || []).slice()};
  R.pmr.layout.walls = R._base.walls.concat((list || []).filter(d => d && d.wall && d.A && d.B).map(wallOf).filter(Boolean));      /* nakreslená stena = stena ako z Pamiru (pomúrnica navrchu, podpery podľa pravidiel) */
  const B = R._base; R.sol = B.sol.slice(); R.types = B.types.slice(); R.pmr.frames = B.frames.slice(); R.byMark = Object.assign({}, B.byMark);
  (list || []).forEach(d => { if (!d || d.wall || !d.A || !d.B || Math.hypot(...sub(d.B, d.A)) < 20) return; let r1; try { r1 = buildRoofIfc(Object.assign(EMPTY_D(), {asm: [drwAsm(d)]}), null, {}); } catch (e) { console.warn('kreslený prvok', e); return; }
    const S = r1.sol[0]; if (!S) return; S.k = R.sol.length; S.drw = d.id; R.sol.push(S);
    const t = R.types.find(x => x.mark === d.mark); if (t && !t.drw) { console.warn('kreslený prvok: označenie ' + d.mark + ' už má prvok z Pamiru'); R.sol.pop(); return; } if (t) { t.count = (t.count || 0) + 1; t.count0 = t.count; } else { const t1 = r1.types[0]; if (t1) { t1.drw = true; R.types.push(t1); R.pmr.frames.push(t1.F); R.byMark[d.mark] = t1.F; } } });
  R.types.sort((a, b) => a.mark.localeCompare(b.mark, 'sk', {numeric: true}));
  ['_zpl', '_ceil'].forEach(k => { delete R[k]; }); R._drwV = (R._drwV || 0) + 1; return R; }

/* stena: os A–B v pôdoryse, hrúbka d.t, spodok d.A[2], vrch d.A[2] + d.hw (vrch = uloženie – pomúrnica) */
export function wallOf(d) { const L = Math.hypot(d.B[0] - d.A[0], d.B[1] - d.A[1]); if (L < 50) return null; const u = [(d.B[0] - d.A[0]) / L, (d.B[1] - d.A[1]) / L], n = [-u[1] * (d.t || 300) / 2, u[0] * (d.t || 300) / 2], r = v => Math.round(v * 10) / 10;
  return {poly: [[d.A[0] - n[0], d.A[1] - n[1]], [d.A[0] + n[0], d.A[1] + n[1]], [d.B[0] + n[0], d.B[1] + n[1]], [d.B[0] - n[0], d.B[1] - n[1]]].map(p => p.map(r)), pw: 145, zb: d.A[2], zt: d.A[2] + (d.hw || 2700), sup: true, name: 'S' + d.id, drw: d.id}; }

/* ďalšie voľné označenie pre predponu (K1, K2… – pokračuje za prvkami z Pamiru) */
export function drwMark(R, pre) { let n = 0; const re = new RegExp('^' + pre + '(\\d+)'); (R.types || []).forEach(t => { const m = String(t.mark).match(re); if (m) n = Math.max(n, +m[1]); }); return pre + (n + 1); }

/* druhy kreslených prvkov – predpona, názov, predvolený prierez (knižnica / Pamir) */
export const DRW_KIND = [['K', 'Krokva', 45, 120], ['P', 'Trám / prievlak', 140, 200], ['S', 'Stĺp', 140, 140], ['HK', 'Väznica / hrebeňová krokva', 45, 120], ['O', 'Okapová fošňa', 45, 120], ['PK', 'Pomocná krokva', 45, 70]];

/* ------------------------------------------------------------------ KRESLENIE V 3D (ako SCIA, bez zadávania rovín)
   Prichytenie: koniec prúta · roh steny · priesečník · stred · na osi · mriežka 100 mm; os X / Y / Z (červená / zelená / modrá), Shift = drž smer;
   rovina sa odvodí z prvého bodu (na väzníku = rovina väzníka, inak vodorovne; R = iná rovina); číslo + Enter = dĺžka, tri čísla = posun dx dy dz.
   Nástroje: Výber · Prút (reťaz, Esc ukončí) · Väzník zo šablóny · Kopírovať v rade · Zrkadliť · Presunúť; Rozdeliť, Predĺžiť k…, Delete, Ctrl+Z / Ctrl+Y. */
const TOOLS = [['vyber', 'Výber', 'M5 3l12 7-5 1.5L9.5 17z'], ['stena', 'Stena', 'M2 16h16M4 16V8h12v8M4 8l2-3h8l2 3'], ['prut', 'Prút', 'M4 16L16 4M3 17h3M14 3h3v3'], ['vaznik', 'Väzník', 'M2 15h16L10 5zM6 15l4-10 4 10M6 15l2-6M14 15l-2-6'], ['kopia', 'Kopírovať v rade', 'M3 14h3V4H3zM9 14h3V4H9zM15 14h3V4h-3z'], ['zrkadlo', 'Zrkadliť', 'M10 2v16M8 5L3 15h5zM12 5l5 10h-5z'], ['presun', 'Presunúť', 'M10 2v16M2 10h16M7 5l3-3 3 3M7 15l3 3 3-3']];
const AXC = {X: 0xff6b6b, Y: 0x63d47a, Z: 0x5aa8ff, '∥': 0xc79bff, '⟂': 0xc79bff};
const escH = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const add3 = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], mul3 = (a, k) => [a[0] * k, a[1] * k, a[2] * k], dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], dist3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const toW = (S, v) => { const {o, ex, ey, ez} = S.mx; return [0, 1, 2].map(i => o[i] + v[0] * ex[i] + v[1] * ey[i] + v[2] * ez[i]); };
/* najbližší bod priamky P + t·d k lúču O + s·D */
const rayLine = (P, d, O, D) => { const w = sub(P, O), a = dot3(d, d), b = dot3(d, D), c = dot3(D, D), e = dot3(d, w), f = dot3(D, w), den = a * c - b * b; if (Math.abs(den) < 1e-9) return null; return (b * f - c * e) / den; };

export function drwTool(o) {
  const {THREE} = o, T = {on: false}; let OV = null, bar = null, tip = null, G = null, GP = null, list = [], undo = [], redo = [], tool = 'prut', A = null, cur = null, tb = '', sel = new Set(), lockDir = null, plane = null, changed = false, CAND = null, mv = null, lastZ = null, kind = 'K', sec = null, mat = 'C24', shift = false;
  const opt = {n: 4, tpl: 'W', deg: 30, hd: 70, t: 300, hw: 2700, ov: 0}; let wz = null, refD = null, drag = false;
  const R = () => o.R(), SP = () => o.SP() || {};
  const save = () => { o.onChange(list.map(d => Object.assign({}, d))); changed = true; CAND = null; drawAll(); };
  const snap0 = () => { undo.push(JSON.stringify(list)); if (undo.length > 60) undo.shift(); redo.length = 0; };
  /* predvolený prierez: knižnica prierezov (priradenie predpone) → najčastejší prierez tej predpony v modeli → predvolený druh */
  const secFor = pre => { const L = SP().secLib, a = L && (L.asg || []).find(q => q.pre === pre && (q.rl === '*' || q.rl === 'h' || q.rl === 'v')); if (a) return {b: a.b, h: a.h, mat: a.mat || 'C24', src: 'knižnica'};
    const cnt = {}; (R().sol || []).forEach(S => { if (S.drw || (S.tm.match(/^\d*x?([A-Za-z]+)/) || [, ''])[1].toUpperCase() !== pre || S.members.length !== 1) return; const q = S.members[0].mxq; const k = q.b + '×' + q.h + '|' + (q.grade || ''); cnt[k] = (cnt[k] || 0) + 1; });
    const best = Object.entries(cnt).sort((x, y) => y[1] - x[1])[0]; if (best) { const [bh, g] = best[0].split('|'), [b, h] = bh.split('×').map(Number); return {b, h, mat: g || 'C24', src: 'model'}; }
    const K = DRW_KIND.find(k => k[0] === pre) || DRW_KIND[0]; return {b: K[2], h: K[3], mat: 'C24', src: 'predvolené'}; };
  const setKind = k => { kind = k; const s = secFor(k === 'VZ' ? 'V' : k); sec = {b: s.b, h: s.h}; mat = s.mat; };
  /* označenie: rovnaký druh, prierez a dĺžka (±2 mm) = rovnaké označenie ako v Pamire; inak ďalšie voľné */
  const markFor = d => { const L = Math.round(Math.hypot(...sub(d.B, d.A)) / 4), same = list.find(x => x.pre === d.pre && x.b === d.b && x.h === d.h && (x.tpl || '') === (d.tpl || '') && (x.deg || 0) === (d.deg || 0) && Math.round(Math.hypot(...sub(x.B, x.A)) / 4) === L); if (same) return same.mark;
    let n = 0; const re = new RegExp('^' + d.pre + '(\\d+)$'); (R().types || []).concat(list.map(x => ({mark: x.mark}))).forEach(t => { const m = String(t.mark).match(re); if (m) n = Math.max(n, +m[1]); }); return d.pre + (n + 1); };
  const newId = () => Math.max(0, ...list.map(d => d.id || 0)) + 1;
  const mk = (Aa, Bb, extra) => { const d = Object.assign({id: newId(), A: Aa.map(Math.round), B: Bb.map(Math.round), pre: kind === 'VZ' ? 'V' : kind, b: sec.b, h: sec.h, mat}, extra || {}); d.mark = markFor(d); return d; };

  /* body a osi na prichytenie (raz po každej zmene) */
  function cands() { if (CAND) return CAND; const pts = [], segs = [], Rr = R(); if (!Rr) return (CAND = {pts, segs});
    (Rr.sol || []).forEach(S => { if (!S || !S.mx) return; (S.members || []).forEach((m, mi) => { if (!m.axis) return; const a = toW(S, [m.axis[0], m.axis[1], 0]), b = toW(S, [m.axis[2], m.axis[3], 0]); segs.push({a, b, S, mi, id: S.drw});
      pts.push({p: a, t: 'koniec prúta', r: 0, S}, {p: b, t: 'koniec prúta', r: 0, S}, {p: mul3(add3(a, b), 0.5), t: 'stred prúta', r: 3, S}); }); });
    ((Rr.pmr && Rr.pmr.layout && Rr.pmr.layout.walls) || []).forEach(w => { if (!w.poly || w.poly.length < 3) return; const P = w.poly.map(p => [p[0], p[1], w.zt]); P.forEach((p, i) => { pts.push({p, t: 'roh steny', r: 1}); segs.push({a: p, b: P[(i + 1) % P.length], wall: 1, id: w.drw ? 'W' + w.drw : null}); }); if (P.length === 4) { const m = (i, j) => [(P[i][0] + P[j][0]) / 2, (P[i][1] + P[j][1]) / 2, w.zt]; segs.push({a: m(0, 1), b: m(2, 3), pom: 1}); }      /* os pomúrnice navrchu steny – uloženie krokvy / väzníka */ });
    list.filter(d => d.wall).forEach(d => { const h = d.hw || 2700; [d.A, d.B].forEach(p => { pts.push({p: [p[0], p[1], p[2] + h], t: 'os steny – vrch', r: 0}, {p, t: 'os steny – spodok', r: 0, base: 1}); }); });
    return (CAND = {pts, segs}); }
  const wzOf = () => wz != null ? wz : 0;
  const zDef = () => { if (lastZ != null) return lastZ; const W = ((R().pmr || {}).layout || {}).walls || []; return W.length ? Math.max(...W.map(w => w.zt || 0)) : 0; };

  /* lúč a obrazovka */
  let W0 = 1, H0 = 1, RC = null; const V = new THREE.Vector3();
  const scr = p => { V.set(p[0] / 1000, p[1] / 1000, p[2] / 1000).project(o.cam); return V.z < 1 && V.z > -1 ? [(V.x + 1) / 2 * W0, (1 - V.y) / 2 * H0] : null; };
  const rayOf = ev => { const r = o.dom.getBoundingClientRect(); W0 = r.width; H0 = r.height; const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2((ev.clientX - r.left) / r.width * 2 - 1, -(ev.clientY - r.top) / r.height * 2 + 1), o.cam); RC = rc;
    return {O: rc.ray.origin.toArray().map(v => v * 1000), D: rc.ray.direction.toArray(), x: ev.clientX - r.left, y: ev.clientY - r.top}; };
  const onPlane = (ry, pl) => { const dn = dot3(ry.D, pl.n); if (Math.abs(dn) < 1e-6) return null; const t = dot3(sub(pl.p, ry.O), pl.n) / dn; return t > 0 ? add3(ry.O, mul3(ry.D, t)) : null; };
  const grid = (p, pl) => { if (Math.abs(pl.n[2]) > 0.99) return [Math.round(p[0] / 100) * 100, Math.round(p[1] / 100) * 100, p[2]];
    const u = Math.abs(pl.n[2]) < 0.01 ? nrm(crs([0, 0, 1], pl.n)) : nrm(crs(pl.n, [0, 0, 1])), v = nrm(crs(pl.n, u)), q = sub(p, pl.p), a = Math.round(dot3(q, u) / 100) * 100, b = Math.round(dot3(q, v) / 100) * 100; return add3(pl.p, add3(mul3(u, a), mul3(v, b))); };

  /* hľadanie bodu pod kurzorom */
  function find(ev) { const ry = rayOf(ev), C = cands(), mx = [ry.x, ry.y], d2 = q => q ? Math.hypot(q[0] - mx[0], q[1] - mx[1]) : 1e9;
    if (tool === 'vyber' || tool === 'predlz') { let best = null; list.forEach(d => { if (tool === 'vyber' && sel.size === 1 && sel.has(d.id)) ['A', 'B'].forEach(e => { const dd = d2(scr(d.wall ? [d[e][0], d[e][1], d[e][2] + (d.hw || 2700)] : d[e])); if (dd < 10 && (!best || dd < best.dd)) best = {dd, end: {id: d.id, e}, p: d[e]}; }); });
      if (best) return {p: best.p, t: 'koniec – presunúť', end: best.end};
      C.segs.forEach(s => { if (s.wall && !s.id) return; const a = scr(s.a), b = scr(s.b); if (!a || !b) return; const L2 = (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2 || 1, t = Math.max(0, Math.min(1, ((mx[0] - a[0]) * (b[0] - a[0]) + (mx[1] - a[1]) * (b[1] - a[1])) / L2)), dd = Math.hypot(a[0] + t * (b[0] - a[0]) - mx[0], a[1] + t * (b[1] - a[1]) - mx[1]);
        if (dd < 8 && (!best || dd < best.dd)) best = {dd, s}; });
      if (!best) return null; const sid = best.s.id, dd = sid != null && list.find(d => (d.wall ? 'W' + d.id : d.id) === sid); return {p: null, seg: best.s, id: dd ? dd.id : null, t: dd ? (dd.wall ? 'stena' : dd.mark) : best.s.S ? best.s.S.tm + ' (Pamir)' : 'stena (Pamir)'}; }
    let hit = null;
    /* 1. body */ C.pts.forEach(q => { const dd = d2(scr(q.p)); if (dd < 12) { const sc = dd + q.r * 3; if (!hit || sc < hit.sc) hit = {p: q.p, t: q.t, S: q.S, sc, base: q.base}; } });
    /* 2. priesečník dvoch osí pri kurzore */ if (!hit) { const near = []; C.segs.forEach(s => { const a = scr(s.a), b = scr(s.b); if (!a || !b) return; const L2 = (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2 || 1, t = Math.max(0, Math.min(1, ((mx[0] - a[0]) * (b[0] - a[0]) + (mx[1] - a[1]) * (b[1] - a[1])) / L2)); const dd = Math.hypot(a[0] + t * (b[0] - a[0]) - mx[0], a[1] + t * (b[1] - a[1]) - mx[1]); if (dd < 14) near.push({s, dd}); });
      near.sort((x, y) => x.dd - y.dd); const N = near.slice(0, 10);
      for (let i = 0; i < N.length && !hit; i++) for (let j = i + 1; j < N.length && !hit; j++) { const s1 = N[i].s, s2 = N[j].s, d1 = sub(s1.b, s1.a), e2 = sub(s2.b, s2.a), t = rayLine(s1.a, d1, s2.a, nrm(e2)); if (t == null || t < -0.001 || t > 1.001) continue; const P = add3(s1.a, mul3(d1, t)), u = dot3(sub(P, s2.a), e2) / dot3(e2, e2); if (u < -0.001 || u > 1.001) continue; const Q = add3(s2.a, mul3(e2, u)); if (dist3(P, Q) > 3) continue; if (d2(scr(P)) < 12) hit = {p: P, t: 'priesečník'}; }
      if (!hit && N.length && N[0].dd < 8 && !A) { const s = N[0].s, d = sub(s.b, s.a), t = rayLine(s.a, d, ry.O, ry.D); if (t != null) hit = {p: add3(s.a, mul3(d, Math.max(0, Math.min(1, t)))), t: s.wall ? 'na hrane steny' : s.pom ? 'na osi pomúrnice' : 'na osi', S: s.S, sg: s}; }
      if (!hit && N.length && N[0].dd < 8 && A && !lockDir) { const s = N[0].s, d = sub(s.b, s.a), t = rayLine(s.a, d, ry.O, ry.D); if (t != null) hit = {p: add3(s.a, mul3(d, Math.max(0, Math.min(1, t)))), t: s.wall ? 'na hrane steny' : s.pom ? 'na osi pomúrnice' : 'na osi', S: s.S, sg: s}; } }
    if (hit && hit.sg) { const d = sub(hit.sg.b, hit.sg.a), hl = Math.hypot(d[0], d[1]); if (hl > 100) refD = [d[0] / hl, d[1] / hl, 0]; }      /* naposledy prejdená os / hrana = smer pre rovnobežne a kolmo (ako v SCII) */
    if (hit) { hit.p = hit.p.map(v => Math.round(v * 10) / 10); if (tool === 'stena') hit.p[2] = A ? A[2] : hit.base ? hit.p[2] : wzOf(); return hit; }
    /* 3. zámok smeru (Shift) alebo os X / Y / Z */
    if (A) { const a = scr(A); let dir = lockDir, ax = lockDir ? 'drž smer' : null;
      if (!dir && a) { const v = [mx[0] - a[0], mx[1] - a[1]], vl = Math.hypot(...v); if (vl > 18) { let bst = null; [['X', [1, 0, 0]], ['Y', [0, 1, 0]], ['Z', [0, 0, 1]]].concat(refD ? [['∥', refD], ['⟂', [-refD[1], refD[0], 0]]] : []).forEach(([n, u]) => { const b = scr(add3(A, mul3(u, 1000))); if (!b) return; const w = [b[0] - a[0], b[1] - a[1]], wl = Math.hypot(...w); if (wl < 4) return; const c = Math.abs((v[0] * w[0] + v[1] * w[1]) / vl / wl); if (c > Math.cos(6 * Math.PI / 180) && (!bst || c > bst.c)) bst = {c, n, u}; }); if (bst) { dir = bst.u; ax = bst.n; } } }
      if (dir) { const t = rayLine(A, dir, ry.O, ry.D); if (t != null) { const L = Math.round(t / 10) * 10; return {p: add3(A, mul3(dir, L)), t: ax === 'drž smer' ? 'drž smer' : ax === '∥' ? 'rovnobežne' : ax === '⟂' ? 'kolmo' : 'os ' + ax, ax, dir}; } } }
    /* 4. rovina */ const pl = A ? plane : {n: [0, 0, 1], p: [0, 0, tool === 'stena' ? wzOf() : zDef()], nm: tool === 'stena' ? 'podlaha' : 'vodorovne'}; const P = pl && onPlane(ry, pl); if (!P) return null; return {p: grid(P, pl), t: 'mriežka · ' + pl.nm}; }

  /* vzhľad */
  const matW = new THREE.MeshStandardMaterial({color: 0xd9bc8c, roughness: 0.85}), matWl = new THREE.MeshStandardMaterial({color: 0xc9c4bb, roughness: 0.95, side: THREE.DoubleSide}), matS = new THREE.MeshStandardMaterial({color: 0x5aa8ff, roughness: 0.6, emissive: 0x10304f});
  function geoOf(d) { if (d.wall) { const w = wallOf(d), P = []; if (!w) return new THREE.BufferGeometry(); const Q = w.poly, C = [...Q.map(p => [p[0], p[1], w.zb]), ...Q.map(p => [p[0], p[1], w.zt])];
      [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]].forEach(F => { const q = F.map(i => C[i]); P.push(...q[0], ...q[1], ...q[2], ...q[0], ...q[2], ...q[3]); });
      const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.Float32BufferAttribute(P.map(v => v / 1000), 3)); ge.computeVertexNormals(); return ge; }
    const g = drwAsm(d), P = []; g.members.forEach(m => { const F = m.f; F.forEach(q => { P.push(...q[0], ...q[1], ...q[2], ...q[0], ...q[2], ...q[3]); }); }); const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.Float32BufferAttribute(P.map(v => v / 1000), 3)); ge.computeVertexNormals(); return ge; }
  const inPg = (P, q) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { if ((P[i][1] > q[1]) !== (P[j][1] > q[1]) && q[0] < (P[j][0] - P[i][0]) * (q[1] - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; } return c; };
  function freeEnds() { const C = cands(), out = [], WL = ((R().pmr || {}).layout || {}).walls || []; list.forEach(d => { if (d.tpl || d.wall) return; ['A', 'B'].forEach(e => { const p = d[e]; if (WL.some(w => w.poly && Math.abs(p[2] - w.zt) < 80 && inPg(w.poly, p))) return; const ok = C.segs.some(s => { if (s.wall || (s.S && s.S.drw === d.id)) return false; const dd = sub(s.b, s.a), L2 = dot3(dd, dd) || 1, t = Math.max(0, Math.min(1, dot3(sub(p, s.a), dd) / L2)); return dist3(p, add3(s.a, mul3(dd, t))) < 30; }); if (!ok) out.push(p); }); }); return out; }
  function drawAll() { if (!G) return; G.children.slice().forEach(c => { G.remove(c); if (c.geometry) c.geometry.dispose(); });
    list.forEach(d => { const me = new THREE.Mesh(geoOf(d), sel.has(d.id) ? matS : d.wall ? matWl : matW); me.userData.drw = d.id; G.add(me); const ed = new THREE.LineSegments(new THREE.EdgesGeometry(me.geometry, 30), new THREE.LineBasicMaterial({color: 0x3a2e1f, transparent: true, opacity: 0.55})); G.add(ed); });
    const fe = freeEnds(); if (fe.length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(fe.flat().map(v => v / 1000), 3)); const pp = new THREE.Points(g, new THREE.PointsMaterial({color: 0xff5050, size: 11, sizeAttenuation: false, depthTest: false})); pp.renderOrder = 20; G.add(pp); }
    overlay(); if (bar) { const w = bar.querySelector('.dw-warn'), Wn = warns(); if (fe.length) Wn.unshift(fe.length + (fe.length === 1 ? ' voľný koniec' : fe.length < 5 ? ' voľné konce' : ' voľných koncov')); if (w) { w.textContent = Wn.length ? Wn[0] + (Wn.length > 1 ? ' · +' + (Wn.length - 1) : '') : ''; w.title = Wn.join('\n'); } } o.need(); }
  /* živé kontroly: väzník bez uloženia (labilný – nemá na čom stáť), prút dlhší ako najdlhší kus toho prierezu v Sklade */
  function warns() { const out = [], WL = ((R().pmr || {}).layout || {}).walls || [], C = cands();
    const held = p => WL.some(w => w.poly && Math.abs(p[2] - w.zt) < 80 && inPg(w.poly, p)) || C.segs.some(s => { if (s.wall) return false; const dd = sub(s.b, s.a), L2 = dot3(dd, dd) || 1, t = Math.max(0, Math.min(1, dot3(sub(p, s.a), dd) / L2)); return dist3(p, add3(s.a, mul3(dd, t))) < 30 && !(s.S && s.S.drw && list.some(d => d.id === s.S.drw && d.tpl && (dist3(d.A, p) < 1 || dist3(d.B, p) < 1))); });
    const bad = new Set(); list.forEach(d => { if (d.tpl && !held(d.A) && !held(d.B)) bad.add(d.mark); }); if (bad.size) out.push([...bad].join(', ') + ' bez uloženia');
    const SK = skMax(); if (SK) { const long = new Set(); list.forEach(d => { if (d.wall || d.tpl) return; const m = SK[Math.min(d.b, d.h) + '×' + Math.max(d.b, d.h)]; if (m && dist3(d.A, d.B) > m) long.add(d.mark + ' > ' + m + ' mm'); }); if (long.size) out.push('dlhšie ako v Sklade: ' + [...long].join(', ')); }
    return out; }
  const skMax = () => { let L; try { L = (((office() || {}).spj || {}).rezSk) || []; } catch (e) { return null; } const M = {}; L.forEach(r => { const m = String(r.prz || '').match(/(\d+)\D+(\d+)/), l = parseFloat(r.l); if (!m || !(l > 0)) return; const k = Math.min(+m[1], +m[2]) + '×' + Math.max(+m[1], +m[2]); M[k] = Math.max(M[k] || 0, l); }); return Object.keys(M).length ? M : null; };
  /* presnosť ako v CAD (používateľ: „nech to nevyzerá ako detská hračka“): ostrý kríž namiesto kurzora, značka prichytenia podľa druhu (□ koniec, △ stred, ✕ priesečník, ○ na osi, ◇ roh steny),
     pri zámku osi prerušovaná vodiaca čiara cez celú plochu, údaje s presnosťou na mm: dĺžka, uhol v pôdoryse, sklon, súradnice */
  function overlay() { if (!OV) return; const r = o.dom.getBoundingClientRect(); W0 = r.width; H0 = r.height; let h = '';
    const P = cur && cur.p ? scr(cur.p) : null, M = LE ? [LE.clientX - r.left, LE.clientY - r.top] : null, c = P || M;
    if (A) { const a = scr(A); if (a && c) { const col = cur && cur.ax ? '#' + AXC[cur.ax].toString(16).padStart(6, '0') : '#E8ECF0';
        if (cur && cur.dir) { const b = scr(add3(A, mul3(cur.dir, 1000))); if (b) { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, k = 4000 / l; h += `<line x1="${a[0] - dx * k}" y1="${a[1] - dy * k}" x2="${a[0] + dx * k}" y2="${a[1] + dy * k}" stroke="${col}" stroke-width="1" stroke-dasharray="6 5" opacity=".75"/>`; } }
        h += `<line x1="${a[0]}" y1="${a[1]}" x2="${c[0]}" y2="${c[1]}" stroke="${col}" stroke-width="1.4"/><rect x="${a[0] - 3}" y="${a[1] - 3}" width="6" height="6" fill="${col}"/>`; } }
    if (M) h += `<g stroke="#F4F6F8" stroke-width="1" opacity=".9"><line x1="${M[0] - 14}" y1="${M[1]}" x2="${M[0] - 4}" y2="${M[1]}"/><line x1="${M[0] + 4}" y1="${M[1]}" x2="${M[0] + 14}" y2="${M[1]}"/><line x1="${M[0]}" y1="${M[1] - 14}" x2="${M[0]}" y2="${M[1] - 4}"/><line x1="${M[0]}" y1="${M[1] + 4}" x2="${M[0]}" y2="${M[1] + 14}"/></g>`;
    if (P && cur.t) { const t = cur.t, x = P[0], y = P[1], st = 'fill="none" stroke="#FFD25A" stroke-width="1.6"';
      h += /koniec|os steny/.test(t) ? `<rect x="${x - 6}" y="${y - 6}" width="12" height="12" ${st}/>` : /stred/.test(t) ? `<path d="M${x} ${y - 7}L${x + 7} ${y + 5}H${x - 7}z" ${st}/>` : /priesečník/.test(t) ? `<path d="M${x - 6} ${y - 6}L${x + 6} ${y + 6}M${x + 6} ${y - 6}L${x - 6} ${y + 6}" ${st}/>`
        : /roh/.test(t) ? `<path d="M${x} ${y - 7}L${x + 7} ${y}L${x} ${y + 7}L${x - 7} ${y}z" ${st}/>` : /na osi|hrane/.test(t) ? `<circle cx="${x}" cy="${y}" r="6" ${st}/>` : `<circle cx="${x}" cy="${y}" r="2" fill="#C8CED6"/>`; }
    if (tool === 'vyber' && sel.size === 1) { const d = list.find(x => sel.has(x.id)); if (d) [d.A, d.B].forEach(p => { const q = scr(d.wall ? [p[0], p[1], p[2] + (d.hw || 2700)] : p); if (q) h += `<rect x="${q[0] - 4.5}" y="${q[1] - 4.5}" width="9" height="9" fill="#0E1A28" stroke="#9CCBFF" stroke-width="1.5"/>`; }); }      /* úchopy koncov – ťahať myšou */
    OV.innerHTML = h; }
  function preview() { if (!GP) return; GP.children.slice().forEach(c => { GP.remove(c); if (c.geometry) c.geometry.dispose(); if (c.material) c.material.dispose(); });
    if (A && cur && cur.p) { const B = cur.p, col = cur.ax && AXC[cur.ax] ? AXC[cur.ax] : 0xffffff;
      if (tool === 'stena') GP.add(new THREE.Mesh(geoOf({wall: 1, A, B: [B[0], B[1], A[2]], t: opt.t, hw: opt.hw}), new THREE.MeshBasicMaterial({color: col, transparent: true, opacity: 0.25, depthWrite: false})));
      if (tool === 'prut' && sec) { const me = new THREE.Mesh(geoOf({A, B, b: sec.b, h: sec.h}), new THREE.MeshBasicMaterial({color: col, transparent: true, opacity: 0.28, depthWrite: false})); GP.add(me); }
      if (tool === 'vaznik' && Math.hypot(B[0] - A[0], B[1] - A[1]) > 500) { const me = new THREE.Mesh(geoOf({A, B: [B[0], B[1], A[2]], tpl: opt.tpl, deg: opt.deg, b: sec.b, h: sec.h, hd: opt.hd}), new THREE.MeshBasicMaterial({color: 0xffffff, transparent: true, opacity: 0.3, depthWrite: false})); GP.add(me); }
      if (/kopia|presun/.test(tool)) { const dv = sub(B, A), n = tool === 'kopia' ? opt.n : 1; list.filter(d => sel.has(d.id)).forEach(d => { for (let i = 1; i <= n; i++) { const me = new THREE.Mesh(geoOf(Object.assign({}, d, {A: add3(d.A, mul3(dv, i)), B: add3(d.B, mul3(dv, i))})), new THREE.MeshBasicMaterial({color: 0xffffff, transparent: true, opacity: 0.25, depthWrite: false})); GP.add(me); } }); }
      if (tool === 'zrkadlo') { list.filter(d => sel.has(d.id)).forEach(d => { const m2 = mirr(d, A, B); if (m2) GP.add(new THREE.Mesh(geoOf(m2), new THREE.MeshBasicMaterial({color: 0xffffff, transparent: true, opacity: 0.25, depthWrite: false}))); }); }
    }
    overlay(); o.need(); }
  const mirr = (d, P, Q) => { const u = nrm([Q[0] - P[0], Q[1] - P[1], 0]); if (!isFinite(u[0]) || Math.hypot(Q[0] - P[0], Q[1] - P[1]) < 1) return null; const n = [-u[1], u[0], 0], f = X => { const s = dot3(sub(X, P), n); return sub(X, mul3(n, 2 * s)); }; return Object.assign({}, d, d.tpl ? {A: f(d.B), B: f(d.A)} : {A: f(d.A), B: f(d.B)}); };
  function showTip(ev) { if (!tip) return; if (!ev || (!cur && !tb)) { tip.style.display = 'none'; return; } const r = o.box.getBoundingClientRect();
    const L = A && cur && cur.p ? Math.round(dist3(A, cur.p)) : null, hint = {stena: A ? 'ďalší roh steny (Esc ukončí)' : 'začiatok steny (os)', prut: A ? '' : 'začiatok prútu', vaznik: A ? 'druhá podpera' : 'prvá podpera', kopia: A ? 'smer a rozteč' : 'základný bod', zrkadlo: A ? 'druhý bod osi' : 'prvý bod osi zrkadlenia', presun: A ? 'kam' : 'odkiaľ', vyber: '', predlz: 'klikni prút, ku ktorému predĺžiť'}[tool] || '';
    const f0 = v => Math.round(v).toLocaleString('sk-SK'), f1 = v => v.toFixed(1).replace('.', ','), P = cur && cur.p; let geo = '';
    if (A && P) { const d = sub(P, A), hz = Math.hypot(d[0], d[1]); geo = `<span>L ${f0(L)}</span>` + (hz > 1 ? `<span>${f1((Math.atan2(d[1], d[0]) * 180 / Math.PI + 360) % 360)}°</span>` : '') + (Math.abs(d[2]) > 1 ? `<span>sklon ${f1(Math.atan2(d[2], hz) * 180 / Math.PI)}°</span>` : '') + `<span class="dw-d">Δ ${f0(d[0])} · ${f0(d[1])} · ${f0(d[2])}</span>`; }
    else if (P) geo = `<span class="dw-d">X ${f0(P[0])} · Y ${f0(P[1])} · Z ${f0(P[2])}</span>`;
    tip.innerHTML = `<div class="dw-t1">${cur && cur.t ? `<b>${escH(cur.t)}</b>` : ''}${geo}</div>${tb ? `<div class="dw-in">${A ? (tb.trim().split(/[\s;]+/).length === 3 ? 'Δ' : 'L =') : 'X Y Z ='} <u>${escH(tb)}</u><i></i> ↵</div>` : ''}${hint ? `<small>${escH(hint)}</small>` : ''}`;
    tip.style.display = 'block'; tip.style.left = (ev.clientX - r.left + 16) + 'px'; tip.style.top = (ev.clientY - r.top + 14) + 'px'; }

  /* operácie */
  function finish(B) { if (!A) return; const dv = sub(B, A);
    if (tool === 'stena') { if (Math.hypot(B[0] - A[0], B[1] - A[1]) < 100) return; snap0(); list.push({id: newId(), wall: 1, A: A.map(Math.round), B: [Math.round(B[0]), Math.round(B[1]), Math.round(A[2])], t: opt.t, hw: opt.hw}); wz = A[2]; save(); A = [B[0], B[1], A[2]]; plane = {n: [0, 0, 1], p: A, nm: 'podlaha'}; return 'ret'; }
    if (tool === 'prut') { if (dist3(A, B) < 20) return; snap0(); let A1 = A, B1 = B; if (opt.ov > 0) { const u = nrm(sub(B, A)); if (B[2] < A[2] - 1) B1 = add3(B, mul3(u, opt.ov)); else A1 = sub(A, mul3(u, opt.ov)); }      /* presah (krokva cez pomúrnicu) na nižšom konci */ list.push(mk(A1, B1)); save(); A = B.slice(); lastZ = B[2]; plane = plane ? Object.assign({}, plane, {p: A}) : plane; return 'ret'; }
    if (tool === 'vaznik') { if (Math.hypot(B[0] - A[0], B[1] - A[1]) < 500) return; snap0(); const s = secFor('V'); list.push(mk(A, [B[0], B[1], A[2]], {pre: 'V', tpl: opt.tpl, deg: +opt.deg, b: s.b, h: s.h, hd: +opt.hd || 70, mat: s.mat})); save(); A = null; return; }
    if (tool === 'kopia' || tool === 'presun') { if (!sel.size || dist3(A, B) < 1) { A = null; return; } snap0(); const S0 = list.filter(d => sel.has(d.id)), nw = new Set();
      if (tool === 'presun') S0.forEach(d => { d.A = add3(d.A, dv).map(Math.round); d.B = add3(d.B, dv).map(Math.round); });
      else for (let i = 1; i <= opt.n; i++) S0.forEach(d => { const c = Object.assign({}, d, {id: newId(), A: add3(d.A, mul3(dv, i)).map(Math.round), B: add3(d.B, mul3(dv, i)).map(Math.round)}); list.push(c); nw.add(c.id); });
      save(); A = null; return; }
    if (tool === 'zrkadlo') { if (!sel.size) { A = null; return; } snap0(); list.filter(d => sel.has(d.id)).forEach(d => { const m2 = mirr(d, A, B); if (m2) { m2.id = newId(); m2.A = m2.A.map(Math.round); m2.B = m2.B.map(Math.round); list.push(m2); } }); save(); A = null; return; } }
  function click(ev) { cur = find(ev); shift = ev.shiftKey;
    if (tool === 'vyber') { if (cur && cur.end) { tool = 'koniec'; mv = cur.end; const d = list.find(x => x.id === mv.id); A = d[mv.e === 'A' ? 'B' : 'A'].slice(); plane = {n: [0, 0, 1], p: d[mv.e], nm: 'vodorovne'}; barUpd(); return true; }
      const id = cur && cur.id; if (!ev.shiftKey) sel.clear(); if (id) { if (sel.has(id) && ev.shiftKey) sel.delete(id); else sel.add(id); } drawAll(); barUpd(); return true; }
    if (tool === 'predlz') { const s = cur && cur.seg; if (s) { snap0(); const d1 = sub(s.b, s.a); list.filter(d => sel.has(d.id) && !d.tpl).forEach(d => { const dd = sub(d.B, d.A), t = rayLine(s.a, d1, d.A, nrm(dd)); if (t == null) return; const X = add3(s.a, mul3(d1, t)), e = dist3(X, d.A) < dist3(X, d.B) ? 'A' : 'B'; d[e] = X.map(Math.round); }); save(); } tool = 'vyber'; barUpd(); return true; }
    if (tool === 'koniec') { if (cur && cur.p) { snap0(); const d = list.find(x => x.id === mv.id); if (d) { d[mv.e] = cur.p.map(Math.round); if (d.wall) { const o2 = d[mv.e === 'A' ? 'B' : 'A']; d[mv.e][2] = o2[2]; } else d.mark = markFor(Object.assign({}, d, {mark: null})); } save(); } tool = 'vyber'; A = null; mv = null; barUpd(); preview(); return true; }
    if (!cur || !cur.p) return true; tb = '';
    if (!A) { if (/kopia|zrkadlo|presun/.test(tool) && !sel.size) { flash('Najprv vyber prvky (nástroj Výber).'); return true; } A = cur.p.slice(); lastZ = A[2];
      const S = cur.S; plane = S && S.mx && S.members.length > 1 && Math.abs(S.mx.ez[2]) < 0.5 ? {n: S.mx.ez.slice(), p: A, nm: 'rovina väzníka ' + S.tm} : {n: [0, 0, 1], p: A, nm: 'vodorovne'}; preview(); return true; }
    if (finish(cur.p) === 'ret') { preview(); return true; } A = null; preview(); return true; }
  function typed() { const nums = tb.replace(/,/g, '.').split(/[\s;]+/).filter(Boolean).map(Number); tb = ''; if (nums.some(v => !isFinite(v)) || !nums.length) return;
    if (nums.length === 3) { const P = A ? add3(A, nums) : nums; if (!A) { A = P; lastZ = A[2]; plane = {n: [0, 0, 1], p: A, nm: 'vodorovne'}; } else finish(P); preview(); return; }
    if (!A || !cur || !cur.p) return; const dir = cur.dir || nrm(sub(cur.p, A)); if (!isFinite(dir[0])) return; finish(add3(A, mul3(dir, nums[0]))); preview(); }
  function key(ev) { if (!T.on) return false; const k = ev.key;
    if ((ev.ctrlKey || ev.metaKey) && /^[zZ]$/.test(k)) { if (ev.shiftKey) doRedo(); else doUndo(); return true; } if ((ev.ctrlKey || ev.metaKey) && /^[yY]$/.test(k)) { doRedo(); return true; }
    if (/^[0-9.,\- ;]$/.test(k) && !ev.ctrlKey && !ev.metaKey && (A || tb || k !== ' ')) { tb += k; showTip(LE); return true; }
    if (k === 'Backspace' && tb) { tb = tb.slice(0, -1); showTip(LE); return true; }
    if (k === 'Enter') { if (tb) typed(); showTip(LE); return true; }
    if (k === 'Shift' && A && cur && cur.p && !lockDir) { const d = nrm(sub(cur.p, A)); if (isFinite(d[0])) lockDir = d; return true; }
    if ((k === 'r' || k === 'R') && A) { const P = [plane && plane.nm.startsWith('rovina väzníka') ? plane : null, {n: [0, 0, 1], nm: 'vodorovne'}, {n: [0, 1, 0], nm: 'zvislá v osi X'}, {n: [1, 0, 0], nm: 'zvislá v osi Y'}].filter(Boolean); const i = P.findIndex(q => plane && q.nm === plane.nm); plane = Object.assign({}, P[(i + 1) % P.length], {p: A}); flash('Rovina: ' + plane.nm); return true; }
    if (k === 'Escape') { if (tb) tb = ''; else if (A) { A = null; lockDir = null; if (tool === 'koniec') tool = 'vyber'; } else if (tool !== 'vyber') { tool = 'vyber'; barUpd(); } else { sel.clear(); drawAll(); barUpd(); } preview(); showTip(null); return true; }      /* Esc nikdy neukončí kreslenie – len tlačidlo Hotovo */
    if (k === 'Delete' || (k === 'Backspace' && !tb)) { if (sel.size) { snap0(); list = list.filter(d => !sel.has(d.id)); sel.clear(); save(); barUpd(); } return true; }
    return false; }
  function keyUp(ev) { if (ev.key === 'Shift') lockDir = null; }
  function doUndo() { if (!undo.length) return; redo.push(JSON.stringify(list)); list = JSON.parse(undo.pop()); sel.clear(); save(); barUpd(); }
  function doRedo() { if (!redo.length) return; undo.push(JSON.stringify(list)); list = JSON.parse(redo.pop()); sel.clear(); save(); barUpd(); }
  function split() { const S0 = list.filter(d => sel.has(d.id) && !d.tpl); if (!S0.length) return; snap0(); S0.forEach(d => { const M = mul3(add3(d.A, d.B), 0.5).map(Math.round), d2 = Object.assign({}, d, {id: newId(), A: M}); d.B = M; list.push(d2); }); list.forEach(d => { if (!d.wall && (sel.has(d.id) || !d.mark)) d.mark = markFor(Object.assign({}, d, {id: -1})); }); sel.clear(); save(); barUpd(); }
  let flT = 0; function flash(t) { const f = bar && bar.querySelector('.dw-fl'); if (!f) return; f.textContent = t; f.style.opacity = 1; clearTimeout(flT); flT = setTimeout(() => { f.style.opacity = 0; }, 2200); }

  /* lišta */
  function barUpd() { if (!bar) return; const ic = d => `<svg viewBox="0 0 20 20" width="17" height="17"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    const ctx = tool === 'stena' ? `<label>Hrúbka<input data-wt value="${opt.t}" inputmode="numeric">mm</label><label>Výška<input data-whw value="${opt.hw}" inputmode="numeric">mm</label><span class="dw-h">na stene je pomúrnica – podpery podľa pravidiel</span>`
      : tool === 'prut' ? `<label>Druh<select data-k>${DRW_KIND.map(k => `<option value="${k[0]}"${kind === k[0] ? ' selected' : ''}>${escH(k[1])}</option>`).join('')}</select></label><label>Prierez<input data-b value="${sec.b}" inputmode="numeric">×<input data-h value="${sec.h}" inputmode="numeric"></label><label title="predĺženie prúta za nižší bod (napr. krokva cez pomúrnicu)">Presah<input data-ov value="${opt.ov}" inputmode="numeric">mm</label><label>Trieda<select data-mat>${['C16', 'C24', 'C30', 'GL24h', 'GL28h'].map(m => `<option${m === mat ? ' selected' : ''}>${m}</option>`).join('')}</select></label>`
      : tool === 'vaznik' ? `<label>Tvar<select data-tpl>${DRW_TPL.map(t => `<option value="${t[0]}"${opt.tpl === t[0] ? ' selected' : ''}>${escH(t[1])}</option>`).join('')}</select></label><label>Sklon<input data-deg value="${opt.deg}" inputmode="decimal">°</label><label>Výplň výška<input data-hd value="${opt.hd}" inputmode="numeric">mm</label>`
      : tool === 'kopia' ? `<label>Počet kópií<input data-n value="${opt.n}" inputmode="numeric"></label><span class="dw-h">${sel.size ? 'klikni základný bod a bod v rozteči (alebo zadaj rozteč + Enter)' : 'najprv vyber prvky'}</span>`
      : /zrkadlo|presun/.test(tool) ? `<span class="dw-h">${sel.size ? (tool === 'zrkadlo' ? 'dva body osi zrkadlenia (v pôdoryse)' : 'odkiaľ → kam') : 'najprv vyber prvky'}</span>`
      : `<span class="dw-h">${sel.size ? sel.size + ' vybrané' : 'klikni prvok · Shift pridá'}</span>${sel.size ? '<button data-split title="rozdeliť v strede">Rozdeliť</button><button data-ext title="predĺžiť / skrátiť ku klinutému prútu">Predĺžiť k…</button><button data-del title="zmazať (Delete)">Zmazať</button>' : ''}`;
    bar.innerHTML = `<div class="dw-tools">${TOOLS.map(([k, n, d]) => `<button data-t="${k}" class="${tool === k || (tool === 'koniec' && k === 'vyber') ? 'on' : ''}" title="${escH(n)}">${ic(d)}</button>`).join('')}</div><i class="dw-sep"></i><div class="dw-ctx">${ctx}</div><i class="dw-sep"></i><span class="dw-warn"></span><button data-un title="späť (Ctrl+Z)"${undo.length ? '' : ' disabled'}>${ic('M7 5L3 9l4 4M3 9h9a5 5 0 0 1 0 10h-2')}</button><button data-done class="dw-done">Hotovo</button><span class="dw-fl"></span>`;
    bar.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { tool = b.dataset.t; A = null; tb = ''; lockDir = null; if (tool === 'prut' && !sec) setKind(kind); barUpd(); preview(); });
    const q = s => bar.querySelector(s), num = (el, f) => { if (el) el.onchange = () => { const v = parseFloat(String(el.value).replace(',', '.')); if (isFinite(v) && v > 0) f(v); barUpd(); }; };
    if (q('[data-k]')) q('[data-k]').onchange = e => { setKind(e.target.value); barUpd(); };
    num(q('[data-b]'), v => { sec.b = Math.round(v); }); num(q('[data-h]'), v => { sec.h = Math.round(v); }); if (q('[data-mat]')) q('[data-mat]').onchange = e => { mat = e.target.value; };
    if (q('[data-tpl]')) q('[data-tpl]').onchange = e => { opt.tpl = e.target.value; }; num(q('[data-deg]'), v => { opt.deg = Math.min(75, v); }); num(q('[data-hd]'), v => { opt.hd = Math.round(v); }); num(q('[data-n]'), v => { opt.n = Math.max(1, Math.min(200, Math.round(v))); }); num(q('[data-wt]'), v => { opt.t = Math.round(v); }); if (q('[data-ov]')) q('[data-ov]').onchange = e => { const v = parseFloat(String(e.target.value).replace(',', '.')); opt.ov = isFinite(v) && v >= 0 ? Math.round(v) : 0; barUpd(); }; num(q('[data-whw]'), v => { opt.hw = Math.round(v); });
    if (q('[data-split]')) q('[data-split]').onclick = split; if (q('[data-del]')) q('[data-del]').onclick = () => key({key: 'Delete'}); if (q('[data-ext]')) q('[data-ext]').onclick = () => { tool = 'predlz'; barUpd(); };
    q('[data-un]').onclick = doUndo; q('[data-done]').onclick = () => T.close();
    bar.querySelectorAll('input,select').forEach(el => el.addEventListener('keydown', ev => ev.stopPropagation())); drawAll(); }

  let LE = null;
  Object.assign(T, {
    open() { if (T.on) return; T.on = true; list = JSON.parse(JSON.stringify(SP().drw || [])); undo = []; redo = []; changed = false; CAND = null; sel.clear(); A = null; tb = ''; tool = list.length ? 'vyber' : (((R().pmr || {}).layout || {}).walls || []).length ? 'prut' : 'stena'; setKind(kind);
      G = new THREE.Group(); GP = new THREE.Group(); o.scene.add(G, GP);
      { const z = zDef() / 1000, gr = new THREE.GridHelper(40, 40, 0x8a94a0, 0x8a94a0); gr.rotation.x = Math.PI / 2; gr.position.set(10, 10, z); gr.material.transparent = true; gr.material.opacity = 0.22; gr.material.depthWrite = false; gr.userData.grid = 1; GP.parent.add(gr); T._grid = gr; }      /* pomocná mriežka 1 m vo výške uloženia (orientácia v prázdnom priestore) */ o.hide(new Set(list.map(d => d.wall ? 'W' + d.id : d.mark)), true);
      bar = document.createElement('div'); bar.className = 'dw-bar'; o.box.appendChild(bar); bar.addEventListener('pointerdown', ev => ev.stopPropagation());
      tip = document.createElement('div'); tip.className = 'dw-tip'; o.box.appendChild(tip); OV = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); OV.setAttribute('class', 'dw-ov'); o.box.appendChild(OV); window.addEventListener('keyup', keyUp); barUpd(); o.dom.style.cursor = 'none'; },
    close() { if (!T.on) return; T.on = false; if (T._grid) { o.scene.remove(T._grid); T._grid.geometry.dispose(); T._grid = null; } [G, GP].forEach(g => { o.scene.remove(g); g.traverse(c => { if (c.geometry) c.geometry.dispose(); }); }); G = GP = null; if (bar) bar.remove(); if (tip) tip.remove(); if (OV) OV.remove(); bar = tip = OV = null; window.removeEventListener('keyup', keyUp); o.dom.style.cursor = '';
      o.hide(null, false); o.onExit(changed); },
    move(ev) { if (!T.on) return; LE = ev; cur = find(ev); showTip(ev); preview(); },
    click(ev) { if (!T.on) return false; return click(ev); },
    grab(ev) { if (!T.on || tool !== 'vyber' || sel.size !== 1) return false; const f = find(ev); if (!f || !f.end) return false; tool = 'koniec'; mv = f.end; const d = list.find(x => x.id === mv.id); A = d[mv.e === 'A' ? 'B' : 'A'].slice(); plane = {n: [0, 0, 1], p: d[mv.e], nm: 'vodorovne'}; drag = true; barUpd(); return true; },
    drop(ev) { drag = false; LE = ev; click(ev); showTip(null); },
        key, list: () => list, sel: () => sel, setTool: t => { tool = t; barUpd(); }, _find: find, _cands: cands});
  Object.defineProperty(T, 'drag', {get: () => drag}); return T; }
