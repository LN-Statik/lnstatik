// ================================================================== modul Väzníky – vrstva do 3D (len zobrazenie, spoločný model nemení)
// rýchlosť: geometria väzníka sa vytvorí raz na typ, kusy rovnakého typu sa zlúčia do jedného telesa (1 vykreslenie na typ)
// vzhľad: 'pamir' = smrekové drevo (vlákna pozdĺž prúta) a pozinkované platne s tŕňmi, 'typ' = farba podľa typu
// prúty majú skutočný obrys z Pamiru (zrezania koncov, päta na dolnom páse)
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {vazOf, toModel, colOf, lookOf, WOOD_D, PLATE} from './data.js';
import {lookTex} from '../../3d/textures.js';
import polygonClipping from 'polygon-clipping';
import {solidsOf, toWorld} from './geom3d.js';
import {joints3d} from './joints3d.js';

const T_PLY = 0.045, T_PL = 0.0012;          // hrúbka dreva, plechu (m)
let cache = {key: null, group: null}, solCache = {t: null, pmr: null, sol: []};

// prút v lokálnych osiach (s = po osi, t = kolmo, z = hrúbka) → UV v metroch s vláknom v smere osi
function axisOf(P) { let bi = 0, bl = 0; P.forEach((p, i) => { const q = P[(i + 1) % P.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]); if (l > bl) { bl = l; bi = i; } }); const a = P[bi], b = P[(bi + 1) % P.length]; return [a[0], a[1], b[0], b[1]]; }
function memberGeo(m, seed) {
  const c = m.c || axisOf(m.poly), L = Math.hypot(c[2] - c[0], c[3] - c[1]) || 1, u = [(c[2] - c[0]) / L, (c[3] - c[1]) / L], n = [-u[1], u[0]], o = [c[0], c[1]];
  const sh = new THREE.Shape(m.poly.map(p => new THREE.Vector2(((p[0] - o[0]) * u[0] + (p[1] - o[1]) * u[1]) / 1000, ((p[0] - o[0]) * n[0] + (p[1] - o[1]) * n[1]) / 1000)));
  const g = new THREE.ExtrudeGeometry(sh, {depth: T_PLY, bevelEnabled: false}); g.translate(0, 0, -T_PLY / 2);
  const pos = g.attributes.position, nor = g.attributes.normal, uv = new Float32Array(pos.count * 2), off = (seed * 0.6180339) % 1 * 1.6, vo = (seed * 0.414) % 1 * 0.4;
  for (let i = 0; i < pos.count; i++) { const s = pos.getX(i), t = pos.getY(i), z = pos.getZ(i);
    if (Math.abs(nor.getZ(i)) > 0.7) { uv[2 * i] = s + off; uv[2 * i + 1] = t + vo; } else { uv[2 * i] = s + off; uv[2 * i + 1] = z * 2 + t + vo; } }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  const a = Math.atan2(u[1], u[0]); g.applyMatrix4(new THREE.Matrix4().makeRotationZ(a).setPosition(o[0] / 1000, o[1] / 1000, 0));
  return g;
}
// platňa: kvádrik l × w, UV v metroch (textúra tŕňov 100 mm)
function plateGeo(p, sd) {
  const b = new THREE.BoxGeometry(p.l / 1000, p.w / 1000, T_PL), uv = b.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * p.l / 1000, uv.getY(i) * p.w / 1000);
  b.translate(p.at[0] / 1000, p.at[1] / 1000, sd * (T_PLY / 2 + T_PL / 2 + 0.0002));
  return b;
}

// presná geometria (geom3d): mnohosten prúta → trojuholníky; lokálne súradnice väzníka (mm) → model (m)
// steny prúta sa delia na trojuholníky v rovine steny (aj nekonvexné), zdvojené a ležiace na priamke vrcholy sa vynechajú
function faceLoop(m, f) { const L = []; f.idx.forEach(k => { const v = m.V[k]; if (!L.length || Math.hypot(v[0] - m.V[L[L.length - 1]][0], v[1] - m.V[L[L.length - 1]][1], v[2] - m.V[L[L.length - 1]][2]) > 0.01) L.push(k); });
  while (L.length > 1 && Math.hypot(...[0, 1, 2].map(c => m.V[L[0]][c] - m.V[L[L.length - 1]][c])) <= 0.01) L.pop();
  for (let ch = true; ch && L.length > 3;) { ch = false; for (let i = 0; i < L.length; i++) { const a = m.V[L[(i + L.length - 1) % L.length]], b = m.V[L[i]], c = m.V[L[(i + 1) % L.length]];
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], w = [c[0] - b[0], c[1] - b[1], c[2] - b[2]], x = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
    if (Math.hypot(...x) < 1e-4 * (Math.hypot(...u) * Math.hypot(...w) + 1e-9)) { L.splice(i, 1); ch = true; break; } } }
  return L; }
function faceTris(m, f, L) { if (L.length === 3) return [[L[0], L[1], L[2]]];
  const n = f.n, ax = Math.abs(n[0]) > Math.abs(n[1]) ? (Math.abs(n[0]) > Math.abs(n[2]) ? 0 : 2) : (Math.abs(n[1]) > Math.abs(n[2]) ? 1 : 2), i0 = (ax + 1) % 3, i1 = (ax + 2) % 3;
  const P = L.map(k => new THREE.Vector2(m.V[k][i0], m.V[k][i1])), T = THREE.ShapeUtils.triangulateShape(P, []);
  if (!T.length) return L.slice(1, -1).map((k, i) => [L[0], L[i + 1], L[i + 2]]);
  // orientácia ako pôvodná stena (normála von)
  const flip = THREE.ShapeUtils.isClockWise(P) !== (n[ax] < 0);
  return T.map(t => flip ? [L[t[0]], L[t[2]], L[t[1]]] : [L[t[0]], L[t[1]], L[t[2]]]); }
// prút aj platňa sú konvexné telesá: každý trojuholník otočiť normálou von od ťažiska (ležiaci rám má zrkadlené osi – inak by bolo vidieť vnútro prúta)
function outward(g) { const pos = g.attributes.position, idx = g.index, n = idx ? idx.count : pos.count; let cx = 0, cy = 0, cz = 0; for (let i = 0; i < pos.count; i++) { cx += pos.getX(i); cy += pos.getY(i); cz += pos.getZ(i); } cx /= pos.count; cy /= pos.count; cz /= pos.count;
  const v = k => [pos.getX(k), pos.getY(k), pos.getZ(k)];
  for (let t = 0; t < n; t += 3) { const k = idx ? [idx.getX(t), idx.getX(t + 1), idx.getX(t + 2)] : [t, t + 1, t + 2], A = v(k[0]), B = v(k[1]), C = v(k[2]);
    const u = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], w = [C[0] - A[0], C[1] - A[1], C[2] - A[2]], nn = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
    const d = nn[0] * ((A[0] + B[0] + C[0]) / 3 - cx) + nn[1] * ((A[1] + B[1] + C[1]) / 3 - cy) + nn[2] * ((A[2] + B[2] + C[2]) / 3 - cz); if (d >= 0) continue;
    if (idx) { idx.setX(t + 1, k[2]); idx.setX(t + 2, k[1]); }
    else for (const a of Object.values(g.attributes)) { const sz = a.itemSize; for (let c = 0; c < sz; c++) { const x = a.array[(t + 1) * sz + c]; a.array[(t + 1) * sz + c] = a.array[(t + 2) * sz + c]; a.array[(t + 2) * sz + c] = x; } } }
  return g; }
export function solidGeo(m, S, W, seed) {
  const P = [], UV = [], ax = m.axis ? [m.axis[2] - m.axis[0], m.axis[3] - m.axis[1]] : null, al = ax ? Math.hypot(ax[0], ax[1]) || 1 : 1, a = ax ? [ax[0] / al, ax[1] / al] : [1, 0], off = (seed * 0.6180339) % 1 * 1600, vo = (seed * 0.414) % 1 * 400;
  m.F.forEach(f => { const flat = Math.abs(f.n[2]) > 0.7, L = faceLoop(m, f); if (L.length < 3) return;
    faceTris(m, f, L).forEach(tr => tr.forEach(k => { const v = m.V[k]; P.push(...W(S, v));
      const s = v[0] * a[0] + v[1] * a[1], t = -v[0] * a[1] + v[1] * a[0]; UV.push((s + off) / 1000, (flat ? t : v[2] * 2 + t) / 1000 + vo / 1000); })); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2)); outward(g); g.computeVertexNormals();
  return g;
}
// obrys prúta: len skutočné hrany telesa (obvod stien), bez uhlopriečok trojuholníkov; hrana medzi dvoma stenami v jednej rovine sa nekreslí
export function solidEdges(m, S, W) {
  const E = new Map(); m.F.forEach(f => { const L = faceLoop(m, f); if (L.length < 3) return; L.forEach((k, i) => { const q = L[(i + 1) % L.length], key = k < q ? k + '_' + q : q + '_' + k; (E.get(key) || E.set(key, {a: k, b: q, n: []}).get(key)).n.push(f.n); }); });
  const P = []; E.forEach(e => { if (e.n.length === 2 && Math.abs(e.n[0][0] * e.n[1][0] + e.n[0][1] * e.n[1][1] + e.n[0][2] * e.n[1][2]) > 0.94) return; P.push(...W(S, m.V[e.a]), ...W(S, m.V[e.b])); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); return g;
}
export function plateGeoW(p, sd, S, W) {
  const b = new THREE.BoxGeometry(p.l, p.w, T_PL * 1000), uv = b.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * p.l / 1000, uv.getY(i) * p.w / 1000);
  b.rotateZ((p.a || 0) * Math.PI / 180); b.translate(p.at[0], p.at[1], sd * (S.w2 + T_PL * 500 + 0.2));
  const pos = b.attributes.position; for (let i = 0; i < pos.count; i++) { const w = W(S, [pos.getX(i), pos.getY(i), pos.getZ(i)]); pos.setXYZ(i, w[0], w[1], w[2]); }
  outward(b); b.computeVertexNormals(); return b;
}
// platňa na prúte otočenom naplocho (štítový rebrík 45×120): na bočnom líci prúta (výška prierezu ide do hrúbky rámu), dĺžka po prúte
export function plateGeoT(p, sd, S, W, half) {
  const b = new THREE.BoxGeometry(p.l, T_PL * 1000, Math.min(p.w, S.w2 * 2 - 4)), uv = b.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * p.l / 1000, uv.getY(i) * p.w / 1000);
  b.translate(0, sd * (half + T_PL * 500 + 0.2), 0); b.rotateZ((p.a || 0) * Math.PI / 180); b.translate(p.at[0], p.at[1], 0);
  const pos = b.attributes.position; for (let i = 0; i < pos.count; i++) { const w = W(S, [pos.getX(i), pos.getY(i), pos.getZ(i)]); pos.setXYZ(i, w[0], w[1], w[2]); }
  outward(b); b.computeVertexNormals(); return b;
}
export function vazLayer3d(M, sel, ghost, walls = false) {
  const V0 = vazOf(M); if (V0 && V0.pmr && V0.pmr.v >= 3 && V0.show !== false) return vazLayerExact(M, V0, sel, ghost, walls);
  return vazLayerOld(M, sel, ghost, walls);
}
// v3: presné telesá podľa Pamiru (šikmé rezy, zrezania o prechádzajúce väzníky), natočené platne, steny s pomúrnicou
function vazLayerExact(M, V, sel, ghost, walls) {
  const look = lookOf(V), pam = look === 'pamir';
  const sp3 = (V.sp && V.sp.d3) || 0, key = JSON.stringify(['x', V.src, V.place, sel, ghost, V.pmr.layout.frames.length, look, V.pmr.v, walls, V.roof !== false, sp3, sp3 ? JSON.stringify(V.sp) : '']);
  if (cache.key === key && cache.group) return cache.group;
  if (cache.group) cache.group.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material.dispose) o.material.dispose(); });
  const g = new THREE.Group(); g.userData.vaz = true; g.userData.fkey = 'vaz';
  const z0 = (V.place && V.place.z) || 0, byMark = Object.fromEntries(V.pmr.frames.map(f => [f.mark, f]));
  const W = (S, v) => { const w = toWorld(S, v), q = toModel(V, w); return [q[0], q[1], z0 + w[2] / 1000]; };
  const solCache = {sol: solidsOf(V.pmr)};        // geometria raz po načítaní (osadenie mení len transformáciu)
  const per = {}, perE = {}, perP = {};
  solCache.sol.forEach((S, si) => { const F = byMark[S.tm]; if (!F) return;
    S.members.forEach((m, i) => { const q = solidGeo(m, S, W, i + si * 3); (per[S.tm] = per[S.tm] || []).push(q); if (pam) (perE[S.tm] = perE[S.tm] || []).push(solidEdges(m, S, W)); });
    const tn = F.members.length && F.members.every(m => m.sd), hd = tn ? Math.max(...F.members.map(m => m.depth)) / 2 : 0;
    F.plates.forEach(p => { if (!p.at) return; [-1, 1].forEach(sd => (perP[S.tm] = perP[S.tm] || []).push(tn ? plateGeoT(p, sd, S, W, hd) : plateGeoW(p, sd, S, W))); }); });
  const wood = pam ? lookTex('truss') : null, steel = pam ? lookTex('nailplate') : null;
  let zTop = -Infinity;
  Object.entries(per).forEach(([mark, L]) => {
    const geo = mergeGeometries(L, false); L.forEach(q => q.dispose()); if (!geo) return;
    geo.computeBoundingBox(); zTop = Math.max(zTop, geo.boundingBox.max.z);
    const on = sel === mark, off = !!sel && !on, tr = off || ghost, op = off ? 0.62 : ghost ? 0.45 : 1;
    const mat = new THREE.MeshStandardMaterial(Object.assign({roughness: pam ? .72 : .78, emissive: on ? (pam ? 0x5a2400 : 0x5a3200) : 0x000000, transparent: tr, opacity: op, depthWrite: off || !tr, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1},
      wood ? {map: wood.map, normalMap: wood.normal, normalScale: new THREE.Vector2(0.25, 0.25), color: 0xffffff} : {color: colOf(V, mark)}));
    const mesh = new THREE.Mesh(geo, mat); mesh.castShadow = !off; mesh.receiveShadow = true; mesh.userData = {id: 'vz:' + mark, vaz: mark}; g.add(mesh);
    const E = perE[mark];
    if (E && E.length) { const eg = mergeGeometries(E, false); E.forEach(q => q.dispose()); if (eg) { const ls = new THREE.LineSegments(eg, new THREE.LineBasicMaterial({color: on ? 0x8A3A00 : WOOD_D, transparent: true, opacity: off ? 0.2 : 0.35})); ls.raycast = () => {}; g.add(ls); } }
    const P = perP[mark];
    if (P && P.length) { const pg = mergeGeometries(P, false); P.forEach(q => q.dispose()); if (pg) {
      const pm = new THREE.MeshStandardMaterial(Object.assign({roughness: .78, metalness: .12, envMapIntensity: .5, transparent: tr, opacity: op, depthWrite: off || !tr}, steel ? {map: steel.map, normalMap: steel.normal, normalScale: new THREE.Vector2(0.8, 0.8), color: 0xffffff} : {color: PLATE}));
      const pl = new THREE.Mesh(pg, pm); pl.castShadow = !off; pl.raycast = () => {}; g.add(pl); } }
  });
  if (walls) addWalls(g, M, V, z0, sel, pam, zTop);
  if (V.roof !== false) addRoof(g, V, solCache.sol, byMark, W, sel);
  addBraces(g, V, z0, sel);
  if (sp3) { try { g.add(joints3d(V, sp3)); } catch (e) { console.warn('spoje 3D', e); } }
  cache = {key, group: g};
  return g;
}
// steny z Pamiru: murivo po 45 mm pod spodok väzníkov, na nosných stenách pomúrnica (šírka z popisu steny, hrúbka 45, v strede steny) – ako MXF
// komín = malá uzavretá skupina tenkých stien (napr. 4 steny 100 mm okolo prieduchu) – vytiahne sa 500 mm nad najvyšší väzník
export function chimneysOf(WS) {
  const bb = w => { const xs = w.poly.map(p => p[0]), ys = w.poly.map(p => p[1]); return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; };
  const B = WS.map(bb), par = WS.map((_, i) => i), f = i => par[i] === i ? i : (par[i] = f(par[i]));
  const small = B.map(b => Math.max(b[2] - b[0], b[3] - b[1]) <= 1600 && Math.min(b[2] - b[0], b[3] - b[1]) <= 200);      // len krátke tenké steny (komín sa môže dotýkať dlhej steny – 25ZK041)
  for (let i = 0; i < WS.length; i++) for (let j = i + 1; j < WS.length; j++) { if (!small[i] || !small[j]) continue; const a = B[i], b = B[j]; if (a[0] <= b[2] + 5 && b[0] <= a[2] + 5 && a[1] <= b[3] + 5 && b[1] <= a[3] + 5) par[f(i)] = f(j); }
  const G = {}; WS.forEach((_, i) => (G[f(i)] = G[f(i)] || []).push(i));
  const out = new Set(); WS.forEach((w, i) => { if (w.zt > 0 && small[i] && !w.sup) out.add(i); });      // Pamir: stena s vrchom nad pomúrnicou (napr. +5000) = komín
  Object.values(G).forEach(L => { if (L.length < 3 || L.some(i => WS[i].sup || !small[i])) return;
    const x0 = Math.min(...L.map(i => B[i][0])), y0 = Math.min(...L.map(i => B[i][1])), x1 = Math.max(...L.map(i => B[i][2])), y1 = Math.max(...L.map(i => B[i][3]));
    if (x1 - x0 > 2000 || y1 - y0 > 2000) return;
    const c = [(x0 + x1) / 2, (y0 + y1) / 2], inP = (P, q) => { let r = false; for (let a = 0, b = P.length - 1; a < P.length; b = a++) if ((P[a][1] > q[1]) !== (P[b][1] > q[1]) && q[0] < (P[b][0] - P[a][0]) * (q[1] - P[a][1]) / (P[b][1] - P[a][1]) + P[a][0]) r = !r; return r; };
    if (L.some(i => inP(WS[i].poly, c))) return;      // dutý (prieduch v strede)
    L.forEach(i => out.add(i)); });
  return out;
}
function addWalls(g, M, V, z0, sel, pam, zTop = -Infinity) {
  const WS = V.pmr.layout.walls || []; if (!WS.length) return;
  const fl = (M.floors || []).filter(f => f.kind === 'np' || f.kind === 'pp').filter(f => f.level < z0 - 0.5).sort((a, b) => b.level - a.level)[0];
  const top = z0 - 0.045, H = fl && top - fl.level < 6 ? top - fl.level : 2.955, WG = [], NG = [], PG = [];
  const ext = (poly, z, h) => { const sh = new THREE.Shape(poly.map(p => { const q = toModel(V, p); return new THREE.Vector2(q[0], q[1]); })); const e = new THREE.ExtrudeGeometry(sh, {depth: h, bevelEnabled: false}); e.translate(0, 0, z); e.deleteAttribute('uv'); return e; };
  const CH = chimneysOf(WS), CG = [], zc = Number.isFinite(zTop) ? zTop + 0.5 : top + 1.5;
  const extUV = (poly, z, h) => { const sh = new THREE.Shape(poly.map(p => { const q = toModel(V, p); return new THREE.Vector2(q[0], q[1]); })); const e = new THREE.ExtrudeGeometry(sh, {depth: h, bevelEnabled: false}); e.translate(0, 0, z); return e; };
  const zbs = WS.map(w => w.zb).filter(v => v != null), zm = zbs.length ? zbs.sort((a, b) => zbs.filter(v => v === b).length - zbs.filter(v => v === a).length)[0] : null;
  const Hw = w => w.zb != null ? -w.zb / 1000 : zm != null ? -zm / 1000 : H;      // stena bez údaja: najčastejšia výška v projekte      // výška steny z Pamiru (spodok steny pod pomúrnicou, štandard 3,000 m)
  const own = (M.floors || []).some(f => f.kind === 'pom');      // steny sú v modeli (pomocné podlažie .pmr) – tu len pomúrnice a komíny
  WS.forEach((w, i) => { const h = Hw(w); if (CH.has(i)) { CG.push(extUV(w.poly, top - h, zc - (top - h))); return; }
    // vlastný vrch steny (zt voči ±0) a pomúrnica podľa vrstvy steny (pl šírka, ph výška, gap medzera) – 26ZK145; staršie súbory: nosná stena, 145 × 45 pod ±0
    const lay = w.pl != null || w.gap != null, ph = lay ? (w.ph || 0) / 1000 : 0.045, wt = z0 + ((w.zt || 0) - (lay ? (w.gap || 0) : 0)) / 1000, mt = wt - (lay ? ph : 0.045);
    if (!own) WG.push(ext(w.poly, top - h, Math.max(0.05, mt - (top - h)) - 0.001));      // každá stena plná; nenosná (bez prenosu zaťaženia z väzníkov) len nemá pomúrnicu
    if (lay ? (w.pl > 1 && !w.tp && ph > 0) : w.sup) { const P = w.poly, half = (lay ? w.pl : (w.pw || 145)) / 2, end = (a, b) => { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; return [[m[0] - d[0] * half, m[1] - d[1] * half], [m[0] + d[0] * half, m[1] + d[1] * half]]; };
      const A = end(P[0], P[1]), B = end(P[3], P[2]); PG.push(ext([A[0], A[1], B[1], B[0]], mt, lay ? ph : 0.045)); } });
  const mk = (G, col, rough, op = 1) => { if (!G.length) return; const geo = mergeGeometries(G, false); G.forEach(q => q.dispose()); if (!geo) return; const o = op,      // steny pri výbere väzníka ostávajú plné
    m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({color: col, roughness: rough, transparent: o < 1, opacity: o, depthWrite: o >= 1}));
    m.castShadow = true; m.receiveShadow = true; m.raycast = () => {}; g.add(m); const e = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 30), new THREE.LineBasicMaterial({color: 0x4A4F55, transparent: true, opacity: .45})); e.raycast = () => {}; g.add(e); };
  mk(WG, pam ? 0xC9C2B6 : 0xC9CDD2, .92); mk(NG, 0xBFD3E3, .9, 0.35);
  if (CG.length) { const geo = mergeGeometries(CG, false); CG.forEach(q => q.dispose()); if (geo) { const br = pam ? lookTex('brick') : null;      // komín murovaný (ako v Pamire)
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial(Object.assign({roughness: .9}, br ? {map: br.map, normalMap: br.normal, color: 0xffffff} : {color: 0xB55A3C}))); m.castShadow = true; m.receiveShadow = true; m.raycast = () => {}; m.userData = {vazChimney: true}; g.add(m);
    const e = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 30), new THREE.LineBasicMaterial({color: 0x5A3A2A, transparent: true, opacity: .6})); e.raycast = () => {}; g.add(e); } }
  if (PG.length) { const wood = pam ? lookTex('truss') : null; const geo = mergeGeometries(PG, false); PG.forEach(q => q.dispose());
    if (geo) { const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial(Object.assign({roughness: .75, transparent: false, opacity: 1}, wood ? {color: 0xD9B98A} : {color: 0xB98A55}))); m.castShadow = true; m.receiveShadow = true; m.raycast = () => {}; m.userData = {vazPlate: true}; g.add(m);
      const e = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 30), new THREE.LineBasicMaterial({color: 0x5A4630, transparent: true, opacity: .6})); e.raycast = () => {}; g.add(e); } }
}
// strešné roviny: horné hrany prútov, nad ktorými v ráme nič nie je (horné pásy), zoskupené podľa roviny → konvexný obrys roviny, 2 mm nad prútmi
export function roofPlanes(sol, byMark, W) {
  const inP = (P, x, yy) => { let r = false; for (let a = 0, b = P.length - 1; a < P.length; b = a++) if ((P[a][1] > yy) !== (P[b][1] > yy) && x < (P[b][0] - P[a][0]) * (yy - P[a][1]) / (P[b][1] - P[a][1]) + P[a][0]) r = !r; return r; };
  const C = [];
  sol.forEach(S => { const F = byMark[S.tm]; if (!F) return; const top = F.box[3];
    S.members.forEach(m => m.F.forEach(f => { const L = f.idx.map(k => m.V[k]);
      if (S.lie) { if (f.n[2] < 0.9) return; }      // len horné líce (spodné leží o hrúbku rámu nižšie)      // ležiaci rám (štítový rebrík, stužidlo): horné líce leží v rovine strechy (presah pri štíte)
      else { if (Math.abs(f.n[2]) > 0.3 || f.n[1] < 0.12) return;
        const c = L.reduce((t, v) => [t[0] + v[0] / L.length, t[1] + v[1] / L.length], [0, 0]);
        for (let yy = c[1] + 15; yy < top + 5; yy += 25) if (F.members.some(q => inP(q.poly, c[0], yy))) return; }      // nad hranou je iný prút → nie je to povrch strechy
      const P = L.map(v => W(S, v)); let n = [0, 0, 0]; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; n[0] += (a[1] - b[1]) * (a[2] + b[2]); n[1] += (a[2] - b[2]) * (a[0] + b[0]); n[2] += (a[0] - b[0]) * (a[1] + b[1]); }
      const l = Math.hypot(...n); if (l < 1e-6) return; n = n.map(v => v / l); if (n[2] < 0) n = n.map(v => -v); if (n[2] < 0.15 || n[2] > 0.995) return;
      const d = n[0] * P[0][0] + n[1] * P[0][1] + n[2] * P[0][2]; let g = C.find(q => q.n[0] * n[0] + q.n[1] * n[1] + q.n[2] * n[2] > 0.9995 && Math.abs(q.d - d) < 0.02);
      if (!g) C.push(g = {n, d, pts: [], k: new Set(), area: 0}); g.pts.push(...P); g.k.add(S.k); g.area += l / 2; })); });
  const out = C.filter(g => g.k.size >= 3 && g.area > 0.15).map(g => { const n = g.n, e1 = (() => { const v = [-n[1], n[0], 0], l = Math.hypot(...v) || 1; return v.map(x => x / l); })(), e2 = [n[1] * e1[2] - n[2] * e1[1], n[2] * e1[0] - n[0] * e1[2], n[0] * e1[1] - n[1] * e1[0]];
    const Q = g.pts.map(p => [p[0] * e1[0] + p[1] * e1[1] + p[2] * e1[2], p[0] * e2[0] + p[1] * e2[1] + p[2] * e2[2]]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = []; for (const p of Q) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
    for (let i = Q.length - 1; i >= 0; i--) { const p = Q[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
    const H = lo.slice(0, -1).concat(up.slice(0, -1)), o = g.d + 0.002;
    return {n, d: g.d, k: g.k.size, area: g.area, h2: H, poly: H.map(([a, b]) => [0, 1, 2].map(i => a * e1[i] + b * e2[i] + o * n[i]))}; });
  // rovnobežné roviny pod sebou (horné líce nižšie uložených prútov) – strecha je len najvyššia; nižšia sa zahodí, ak sa s vyššou prekrýva
  const A2 = H => { let a = 0; for (let i = 0; i < H.length; i++) { const p = H[i], q = H[(i + 1) % H.length]; a += p[0] * q[1] - q[0] * p[1]; } return Math.abs(a) / 2; };
  const ov = (P, Q) => { try { return polygonClipping.intersection([P.concat([P[0]])], [Q.concat([Q[0]])]).reduce((t, pg) => t + A2(pg[0].slice(0, -1)), 0); } catch (e) { return 0; } };
  return out.filter(p => !out.some(q => q !== p && q.n[0] * p.n[0] + q.n[1] * p.n[1] + q.n[2] * p.n[2] > 0.9995 && q.d > p.d + 0.01 && ov(p.h2, q.h2) > 0.2 * Math.min(A2(p.h2), A2(q.h2))));
}
// farba: sýta fialovo-modrá ako v Pamire (bez tieňovania), dobre viditeľná
function addRoof(g, V, sol, byMark, W, sel) {
  const R = roofPlanes(sol, byMark, W); if (!R.length) return;
  const P = [], E = []; R.forEach(r => { const H = r.poly; for (let i = 1; i < H.length - 1; i++) P.push(...H[0], ...H[i], ...H[i + 1]); H.forEach((a, i) => E.push(...a, ...H[(i + 1) % H.length])); });
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({color: 0x8484EC, transparent: true, opacity: sel ? .35 : .22, depthWrite: false, side: THREE.DoubleSide})); m.raycast = () => {}; m.userData = {vazRoof: true}; m.renderOrder = 2; g.add(m);
  const eg = new THREE.BufferGeometry(); eg.setAttribute('position', new THREE.Float32BufferAttribute(E, 3)); const ls = new THREE.LineSegments(eg, new THREE.LineBasicMaterial({color: 0x2323D6, transparent: true, opacity: .85})); ls.raycast = () => {}; g.add(ls);
}
// stuženie z Pamiru (LayoutBrace): laty 30×80 medzi dvoma 3D bodmi; farby ako v Pamire – diagonály v rovine väzníkov červené, pozdĺžne na dolných pásoch modré, ostatné vodorovné oranžové
function addBraces(g, V, z0, sel) {
  const B = V.pmr.layout.braces || []; if (!B.length) return;
  const G = {r: [], b: [], o: []}, rb = V.pmr.layout.rb, c0 = toModel(V, [(rb[0] + rb[2]) / 2, (rb[1] + rb[3]) / 2]), cen3 = new THREE.Vector3(c0[0], c0[1], 0);
  B.forEach(q => { const pa = toModel(V, q.a), pb = toModel(V, q.b), A = new THREE.Vector3(pa[0], pa[1], z0 + q.a[2] / 1000), Bv = new THREE.Vector3(pb[0], pb[1], z0 + q.b[2] / 1000);
    const d = Bv.clone().sub(A), L = d.length(); if (L < 0.1) return; const X = d.clone().normalize();
    const horiz = Math.abs(q.b[2] - q.a[2]) < 50, t = Math.min(q.w, q.h) / 1000, w = Math.max(q.w, q.h) / 1000;
    // natočenie prierezu z Pamiru (r, °): 0 = lata na hranu (šírka zvisle), ±90 = naplocho; medzi tým naklonená (pod horným pásom) – hrúbka smerom von zo strechy
    let Y = new THREE.Vector3(-X.y, X.x, 0); if (Y.lengthSq() < 1e-8) Y.set(1, 0, 0); Y.normalize(); const Zs = new THREE.Vector3().crossVectors(X, Y).normalize();
    const r = Math.abs(q.r || 0) * Math.PI / 180, mid = A.clone().add(Bv).multiplyScalar(0.5);
    if (r > 0.01 && r < Math.PI / 2 - 0.01) { const out = mid.clone().sub(cen3); out.z = 0; if (out.dot(Y) < 0) Y.negate(); }
    const Yr = Y.clone().multiplyScalar(Math.cos(r)).addScaledVector(Zs.z >= 0 ? Zs : Zs.clone().negate(), Math.sin(r)).normalize(), Zr = new THREE.Vector3().crossVectors(X, Yr).normalize();
    const geo = new THREE.BoxGeometry(L, t, w);
    const m4 = new THREE.Matrix4().makeBasis(X, Yr, Zr); m4.setPosition(mid); geo.applyMatrix4(m4);
    (horiz ? (Math.min(q.a[2], q.b[2]) < 300 ? G.b : G.o) : G.r).push(geo); });
  const col = {r: 0xC8322C, b: 0x2E45C8, o: 0xE08A1E};
  Object.entries(G).forEach(([k, L]) => { if (!L.length) return; const geo = mergeGeometries(L, false); L.forEach(q => q.dispose()); if (!geo) return;
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({color: col[k], roughness: .8, transparent: !!sel, opacity: sel ? 0.7 : 1, depthWrite: true})); m.castShadow = true; m.receiveShadow = true; m.raycast = () => {}; m.userData = {vazBrace: k}; g.add(m); });
}
function vazLayerOld(M, sel, ghost, walls = false) {
  const V = vazOf(M); if (!V || !V.pmr || V.show === false) return null;
  const look = lookOf(V), pam = look === 'pamir';
  const key = JSON.stringify([V.src, V.place, sel, ghost, V.pmr.layout.frames.length, look, V.pmr.v || 0, walls]);
  if (cache.key === key && cache.group) return cache.group;
  if (cache.group) cache.group.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material.dispose) o.material.dispose(); });
  const g = new THREE.Group(); g.userData.vaz = true; g.userData.fkey = 'vaz';      // fkey: view3d ju pri prestavbe neuvoľní (vlastná pamäť)
  const byMark = Object.fromEntries(V.pmr.frames.map(f => [f.mark, f])), base = {}, eBase = {}, pBase = {}, z0 = (V.place && V.place.z) || 0;
  const local = F => base[F.mark] || (base[F.mark] = F.members.map((m, i) => memberGeo(m, i + F.mark.length * 7)));
  const edges = F => eBase[F.mark] || (eBase[F.mark] = local(F).map(q => new THREE.EdgesGeometry(q, 25)));
  const platesOf = F => pBase[F.mark] || (pBase[F.mark] = F.plates.filter(p => p.at).flatMap(p => [plateGeo(p, -1), plateGeo(p, 1)]));
  const per = {}, perE = {}, perP = {};
  V.pmr.layout.frames.forEach(L => {
    const F = byMark[L.tm]; if (!F) return;
    const a = toModel(V, L.ends[0]), b = toModel(V, L.ends[1]), len = Math.hypot(b[0] - a[0], b[1] - a[1]); if (len < 0.01) return;
    const u = new THREE.Vector3((b[0] - a[0]) / len, (b[1] - a[1]) / len, 0), up = new THREE.Vector3(0, 0, 1), n = new THREE.Vector3().crossVectors(u, up);
    const T = new THREE.Matrix4().makeBasis(u, up, n).setPosition(a[0], a[1], z0);
    const put = (src, dst) => src.forEach(q => { const c = q.clone(); c.applyMatrix4(T); (dst[L.tm] = dst[L.tm] || []).push(c); });
    put(local(F), per); put(platesOf(F), perP); if (pam) put(edges(F), perE);
  });
  const wood = pam ? lookTex('truss') : null, steel = pam ? lookTex('nailplate') : null;
  Object.entries(per).forEach(([mark, L]) => {
    const geo = mergeGeometries(L, false); L.forEach(q => q.dispose()); if (!geo) return;
    const on = sel === mark, off = !!sel && !on, tr = off || ghost, op = off ? 0.62 : ghost ? 0.45 : 1;
    const mat = new THREE.MeshStandardMaterial(Object.assign({roughness: pam ? .72 : .78, emissive: on ? (pam ? 0x5a2400 : 0x5a3200) : 0x000000, transparent: tr, opacity: op, depthWrite: !tr, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1},
      wood ? {map: wood.map, normalMap: wood.normal, normalScale: new THREE.Vector2(0.25, 0.25), color: 0xffffff} : {color: colOf(V, mark)}));
    const mesh = new THREE.Mesh(geo, mat); mesh.castShadow = !off; mesh.receiveShadow = true; mesh.userData = {id: 'vz:' + mark, vaz: mark}; g.add(mesh);
    const E = perE[mark];
    if (E && E.length) { const eg = mergeGeometries(E, false); E.forEach(q => q.dispose()); if (eg) { const ls = new THREE.LineSegments(eg, new THREE.LineBasicMaterial({color: on ? 0x8A3A00 : WOOD_D, transparent: true, opacity: off ? 0.2 : 0.35})); ls.userData = {vazEdge: mark}; ls.raycast = () => {}; g.add(ls); } }
    const P = perP[mark];
    if (P && P.length) { const pg = mergeGeometries(P, false); P.forEach(q => q.dispose()); if (pg) {
      const pm = new THREE.MeshStandardMaterial(Object.assign({roughness: .78, metalness: .12, envMapIntensity: .5, transparent: tr, opacity: op, depthWrite: !tr},
        steel ? {map: steel.map, normalMap: steel.normal, normalScale: new THREE.Vector2(0.8, 0.8), color: 0xffffff} : {color: PLATE}));
      const pl = new THREE.Mesh(pg, pm); pl.castShadow = !off; pl.userData = {vazPlates: mark}; pl.raycast = () => {}; g.add(pl); } }
  });
  // steny z Pamiru (podpory väzníkov): od podlažia pod väzníkmi po spodok väzníkov
  const WS = walls ? (V.pmr.layout.walls || []) : [];
  if (WS.length) {
    const fl = (M.floors || []).filter(f => f.kind === 'np' || f.kind === 'pp').filter(f => f.level < z0 - 0.5).sort((a, b) => b.level - a.level)[0];
    const H = fl && z0 - fl.level < 6 ? z0 - fl.level : 2.6, WG = [];
    WS.forEach(w => { const sh = new THREE.Shape(w.poly.map(p => { const q = toModel(V, p); return new THREE.Vector2(q[0], q[1]); })); const g2 = new THREE.ExtrudeGeometry(sh, {depth: H - 0.002, bevelEnabled: false}); g2.translate(0, 0, z0 - H); g2.deleteAttribute('uv'); WG.push(g2); });
    const wg = mergeGeometries(WG, false); WG.forEach(q => q.dispose());
    if (wg) { const wm = new THREE.Mesh(wg, new THREE.MeshStandardMaterial({color: pam ? 0xC9C2B6 : 0xC9CDD2, roughness: .92, transparent: !!sel, opacity: sel ? 0.55 : 1, depthWrite: !sel}));
      wm.castShadow = true; wm.receiveShadow = true; wm.userData = {vazWalls: true}; wm.raycast = () => {}; g.add(wm);
      const we = new THREE.LineSegments(new THREE.EdgesGeometry(wg, 30), new THREE.LineBasicMaterial({color: 0x4A4F55, transparent: true, opacity: .45})); we.raycast = () => {}; g.add(we); }
  }
  Object.values(base).forEach(L => L.forEach(q => q.dispose())); Object.values(eBase).forEach(L => L.forEach(q => q.dispose())); Object.values(pBase).forEach(L => L.forEach(q => q.dispose()));
  cache = {key, group: g};
  return g;
}
export function vazLayerPts(M) {
  const V = vazOf(M); if (!V || !V.pmr || V.show === false) return [];
  const rb = V.pmr.layout.rb; return [[rb[0], rb[1]], [rb[2], rb[3]], [rb[0], rb[3]], [rb[2], rb[1]]].map(p => toModel(V, p));
}
