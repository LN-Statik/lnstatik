import * as THREE from 'three';
import {symSvgT} from './spkat.js';
import {toWorld} from '../3d/geom3d.js';
import {sub, norm, cross, add, mul, dot, rotAx} from './vec.js';
import {platesOf, MAT} from './spoje.js';
import {braceAxes, braceKind} from '../model/zavetrenie.js';
import {placeShape, pieceShape, typeShapes, ROD_KINDS, isKPL4, KPL4_HOLES} from './spgeo.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {esc} from './stav.js';
/* SPOJE – OBRÁZKY: symboly detailov (ikony), rám prvku (U V N), náhľady typov a prostriedkov (karta prostriedku, SVG kusu), obrázok detailu. Používa: stav.js (SPS), spkat.js, spgeo.js */
const SYMBB = new Map(), SYMWH = new Map();
function symBox(ty) { const k = ty.id + '|' + JSON.stringify(ty.sym || {}); if (SYMBB.has(k)) return SYMBB.get(k); let v = '-12 -12 24 24';
  try { const ns = 'http://www.w3.org/2000/svg', sv = document.createElementNS(ns, 'svg'); sv.setAttribute('width', '0'); sv.setAttribute('height', '0'); sv.style.cssText = 'position:absolute;left:-99px;visibility:hidden'; sv.innerHTML = '<g>' + symSvgT(ty, 0, 0, 7.5, null, true).replace(/<circle[^>]*fill-opacity="\.001"[^>]*\/>/g, '') + '</g>'; document.body.appendChild(sv);
    const b = sv.firstChild.getBBox(); sv.remove(); if (b.width > 0.5) { SYMWH.set(k, (b.width + b.height) / 4); const m = Math.max(b.width, b.height) / 2 * 1.16 + 0.6, cx = b.x + b.width / 2, cy = b.y + b.height / 2; v = `${(cx - m).toFixed(2)} ${(cy - m).toFixed(2)} ${(2 * m).toFixed(2)} ${(2 * m).toFixed(2)}`; } } catch (e) { /* nič */ }
  SYMBB.set(k, v); return v; }
// symbol v knižnici na tmavom podklade: na celú plochu, „biela“ výplň = prázdna (len obrys), tmavé farby čiar zosvetlené – plný vs. prázdny symbol je hneď vidno
const DARKC = {'#2F8F46': '#5DBB72', '#474C99': '#A9AEF5', '#A3A6CF': '#4F54A8', '#99329F': '#DE84E3', '#D59BDB': '#83378A', '#1C6FD8': '#5AA2FF'};
export const symIcoP = (ty, sz = 30) => `<svg width="${sz}" height="${sz}" viewBox="${symBox(ty)}">${symSvgT(ty, 0, 0, 7.5, null, true)}</svg>`;      // na papier: pôvodné farby, symbol na celú plochu
// polovičný rozmer symbolu pri r = 7.5 (bez okraja) – na zjednotenie veľkosti značiek na výkrese
      /* priemer šírky a výšky – úzky symbol (B03) nie je drobný */
export const symIcoL = (ty, sz = 30) => `<svg width="${sz}" height="${sz}" viewBox="${symBox(ty)}">${symSvgT(ty, 0, 0, 7.5, null, true).replace(/fill="#fff" fill-opacity="\.9"/g, 'fill="none"').replace(/fill="#fff"(?! fill-opacity="\.001")/g, 'fill="none"').replace(/#[0-9A-Fa-f]{6}/g, c => DARKC[c.toUpperCase()] || c)}</svg>`;
export const symIcoT = (ty, sz = 22) => `<svg width="${sz}" height="${sz}" viewBox="-12 -12 24 24">${symSvgT(ty, 0, 0, 7.5, null, sz < 30)}</svg>`;
export const itemsTxt = (ty, Lb) => (ty.it || []).map(q => q.n + '× ' + ((Lb.pr[q.pr] || {}).sk || q.pr)).join(' + ');
// ------------------------------------------------------------------ RÁM PRVKU (mm): O počiatok, U pozdĺž, V naprieč, N tretia os; B = rozsah [[u0,u1],[v0,v1],[n0,n1]]
const ELC = new WeakMap();
export function elFrame(R, el) {
  let M = ELC.get(R); if (!M) { M = {}; ELC.set(R, M); } const key = JSON.stringify(el); if (M[key] !== undefined) return M[key];
  let F = null;
  if (el.t === 'm') { const S = R.sol[el.k], m = S && S.members[el.mi]; if (m) { const Vw = m.V.map(v => toWorld(S, v));
    let A, B; if (m.axis) { A = toWorld(S, [m.axis[0], m.axis[1], 0]); B = toWorld(S, [m.axis[2], m.axis[3], 0]); } else { let bi = [0, 1], bl = 0; Vw.forEach((p, i) => Vw.forEach((q, j) => { const l = Math.hypot(...sub(q, p)); if (l > bl) { bl = l; bi = [i, j]; } })); A = Vw[bi[0]]; B = Vw[bi[1]]; }
    const N0 = S.lie ? S.lie.N : [S.n[0], S.n[1], 0]; const U = norm(sub(B, A)), V = norm(cross(N0, U)), N = norm(cross(U, V));
    F = {O: A, U, V, N, Vw, nm: `${S.tm} · prút ${m.label}`}; } }
  else if (el.t === 'p') { const p = platesOf(R).find(q => q.i === el.i); if (p) { const U = norm([p.B[0] - p.A[0], p.B[1] - p.A[1], 0]), N = [0, 0, 1], V = norm(cross(N, U)), L = Math.hypot(p.B[0] - p.A[0], p.B[1] - p.A[1]), O = [p.A[0], p.A[1], p.top - (p.ph || 45)];
    F = {O, U, V, N, Vw: [[0, -p.hw, 0], [L, p.hw, p.ph || 45]].map(([u, v, n]) => add(add(add(O, mul(U, u)), mul(V, v)), mul(N, n))), nm: 'pomúrnica'}; } }
  else if (el.t === 'b') { const q = (R.pmr.layout.braces || [])[el.i]; if (q && !q.del) { const A = braceAxes(q, braceKind(R, q)), L = Math.hypot(...sub(q.b, q.a));
    F = {O: q.a, U: A.X, V: A.H, N: A.T, Vw: [[0, -A.h / 2, -A.t / 2], [L, A.h / 2, A.t / 2]].map(([u, v, n]) => add(add(add(q.a, mul(A.X, u)), mul(A.H, v)), mul(A.T, n))), nm: 'zavetrenie'}; } }
  if (F) { const loc = p => { const d = sub(p, F.O); return [dot(d, F.U), dot(d, F.V), dot(d, F.N)]; }, L = F.Vw.map(loc); F.B = [0, 1, 2].map(i => [Math.min(...L.map(q => q[i])), Math.max(...L.map(q => q[i]))]); F.loc = loc; F.w = q => add(add(add(F.O, mul(F.U, q[0])), mul(F.V, q[1])), mul(F.N, q[2])); F.wd = q => add(add(mul(F.U, q[0]), mul(F.V, q[1])), mul(F.N, q[2])); }
  M[key] = F; return F;
}
export const AX = {U: 0, V: 1, N: 2}, FACE_AX = {U: ['V', 'N'], V: ['U', 'N'], N: ['U', 'V']};
export const axVec = (k, s = 1) => { const v = [0, 0, 0]; v[AX[k]] = s; return v; };
export const AXN = {U: 'pozdĺž', V: 'naprieč', N: 'hrúbka'};
export function pieceLocal(F, s) {
  const fa = s.f[0], sg = s.f[1] === '+' ? 1 : -1, [k1, k2] = FACE_AX[fa], nOut = axVec(fa, sg), e1 = axVec(k1), e2 = axVec(k2);
  const lev = sg > 0 ? F.B[AX[fa]][1] : F.B[AX[fa]][0], p = [0, 0, 0]; p[AX[fa]] = lev - sg * (s.e || 0); p[AX[k1]] = s.c1; p[AX[k2]] = s.c2;
  let d = mul(nOut, -1), r = s.rr ? mul(e2, s.rr) : e2; const a1 = (s.a1 || 0) * Math.PI / 180, a2 = (s.a2 || 0) * Math.PI / 180;
  if (a1) { d = rotAx(d, e2, a1); r = rotAx(r, e2, a1); } if (a2) { d = rotAx(d, e1, -a2); r = rotAx(r, e1, -a2); } if (s.rot) r = rotAx(r, d, s.rot * Math.PI / 180);
  return {p, d: norm(d), r: norm(r), nOut, e1, e2, k1, k2};
}
// kus → svet (mm): P, D, R
export function pieceWorld(R, s) { const F = elFrame(R, s.el); if (!F) return null; const q = pieceLocal(F, s); return {P: F.w(q.p), D: norm(F.wd(q.d)), R: norm(F.wd(q.r)), F, q}; }
export function pieceGeos(R, s, L, hi) { const pr = L.pr[s.pr], w = pr && pieceWorld(R, s); if (!w) return null; return placeShape(pieceShape(pr, hi ? Object.assign({}, s, {hi: 1}) : s, L), w.P, w.D, w.R); }

// ------------------------------------------------------------------ NÁHĽAD TYPU (obrázok detailu do palety): vzorové prvky podľa druhu miesta + kusy typu
const THC = new Map(); let THR = null;
function sampleOf(kd) {
  const c = {at: [0, 0, 0], X: [1, 0, 0], Y: [0, 1, 0], Z: [0, 0, 1], w2: 22.5, hB: 120, hw: 72.5, kd: kd === '*' ? 'ul' : kd};
  const W = [];      // drevo: [x0,x1,y0,y1,z0,z1] mm
  if (c.kd === 'vv') { c.hw = 22.5; c.zT = 300; c.hT = 120; W.push([0, 45, -260, 260, -80, 460], [-380, 0, -22.5, 22.5, 0, 120], [-380, 0, -22.5, 22.5, 300, 420]); }
  else if (c.kd === 'zv') { c.hB = 30; c.hw = 40; W.push([-300, 300, -22.5, 22.5, -60, 60], [-300, 300, -52.5, -22.5, -40, 40]); }
  else W.push([-72.5, 72.5, -280, 280, -45, 0], [-320, 320, -22.5, 22.5, 0, 120]);
  return {c, W};
}
// okolie pre odrazy na pozinku aj v obrázkoch detailov (rovnaký vzhľad ako v 3D)
const ENVT = new Map(); function envFor(sc, rr) { try { if (!rr) return; if (!ENVT.has(rr)) { const pm = new THREE.PMREMGenerator(rr); ENVT.set(rr, pm.fromScene(new RoomEnvironment(), 0.04).texture); pm.dispose(); } sc.environment = ENVT.get(rr); sc.environmentIntensity = 0.6; } catch (e) { /* bez okolia */ } }
// náhľady detailov sa kreslia až po zobrazení panela (po kúsku), aby klik do 3D nečakal (predtým aj 1–2 s)
const THQ = []; let THQt = 0;
export function thumbHtml(ty, L) { const key = ty.id + '|' + JSON.stringify(ty.pc || ty.it) + '|' + ty.kd; if (THC.has(key)) { const u = THC.get(key); return u ? `<img src="${u}" alt="">` : ''; }
  if (!THQ.some(q => q.key === key)) THQ.push({key, ty, L}); if (!THQt) THQt = setTimeout(thumbRun, 60); return `<img data-thk="${esc(key)}" alt="">`; }
function thumbRun() { THQt = 0; const t0 = performance.now(); while (THQ.length && performance.now() - t0 < 40) { const q = THQ.shift(), u = thumbOf(q.ty, q.L); document.querySelectorAll('img[data-thk]').forEach(im => { if (im.dataset.thk === q.key && u) { im.src = u; im.removeAttribute('data-thk'); } }); } if (THQ.length) THQt = setTimeout(thumbRun, 30); }
export function thumbOf(ty, L) {
  const key = ty.id + '|' + JSON.stringify(ty.pc || ty.it) + '|' + ty.kd; if (THC.has(key)) return THC.get(key);
  try {
    if (!THR) { THR = new THREE.WebGLRenderer({antialias: true, preserveDrawingBuffer: true, alpha: true}); THR.setPixelRatio(2); THR.setSize(150, 104, false); }
    const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight(0xffffff, 0x8f9aa6, 1.25)); const dl = new THREE.DirectionalLight(0xfff6e8, 1.4); dl.position.set(-2, -3, 4); sc.add(dl); envFor(sc, THR);
    const {c, W} = sampleOf(ty.kd), wm = new THREE.MeshStandardMaterial({color: 0xE2C690, roughness: 0.8, transparent: true, opacity: 0.55, depthWrite: false}), em = new THREE.LineBasicMaterial({color: 0x6B5A3A, transparent: true, opacity: 0.55});
    W.forEach(b => { const g = new THREE.BoxGeometry((b[1] - b[0]) / 1000, (b[3] - b[2]) / 1000, (b[5] - b[4]) / 1000); g.translate((b[0] + b[1]) / 2000, (b[2] + b[3]) / 2000, (b[4] + b[5]) / 2000);
      if (c.kd === 'zv' && b === W[1]) { g.rotateY(-0.5); } const me = new THREE.Mesh(g, wm); me.renderOrder = 2; sc.add(me); sc.add(new THREE.LineSegments(new THREE.EdgesGeometry(g), em)); });
    const mats = {}; typeShapes(ty, c, L, true).forEach(o => { if (/^mark/.test(o.m)) return; const m = mats[o.m] || (mats[o.m] = (MAT[o.m] || MAT.zinc)()); const me = new THREE.Mesh(o.g, m); me.renderOrder = 1; sc.add(me); });
    const cam = new THREE.PerspectiveCamera(30, 150 / 104, 0.01, 20); cam.up.set(0, 0, 1); cam.position.set(c.kd === 'vv' ? -0.55 : -0.33, -0.7, c.kd === 'vv' ? 0.6 : 0.34); cam.lookAt(c.kd === 'vv' ? -0.08 : 0, 0, c.kd === 'vv' ? 0.2 : 0.035);
    THR.setClearColor(0x000000, 0); THR.render(sc, cam); const url = THR.domElement.toDataURL('image/png');
    sc.traverse(o => { if (o.geometry) o.geometry.dispose(); }); Object.values(mats).forEach(m => m.dispose()); wm.dispose(); em.dispose();
    THC.set(key, url); return url;
  } catch (e) { THC.set(key, ''); return ''; }
}

// ------------------------------------------------------------------ KARTA PROSTRIEDKU (používateľ 30. 11.): presné prostriedky podľa výrobcu – obrázok, tvar v 3D a výkres
// z tých istých rozmerov (zhodné), a všeobecné (vlastné) – kreslené parametricky z rozmerov, ktoré zadáš
const PIC = new Map(); let PIR = null;
export function pieceImg(pr, L, w = 360, h = 260) { const k = JSON.stringify(pr) + '|' + w + 'x' + h, k0 = k; if (PIC.has(k)) return PIC.get(k);
  try { if (!PIR) { PIR = new THREE.WebGLRenderer({antialias: true, preserveDrawingBuffer: true, alpha: true}); PIR.setPixelRatio(2); } PIR.setSize(w, h, false);
    const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight(0xffffff, 0x8f9aa6, 1.25)); const dl = new THREE.DirectionalLight(0xfff6e8, 1.5); dl.position.set(-2, -3, 4); sc.add(dl); envFor(sc, PIR);
    const o = {hi: 1}; if (pr.k === 'uhol' || pr.k === 'spojka') o.kl = 0; const mats = {}, bb = new THREE.Box3();
    const rod = w <= 140 && ROD_KINDS.has(pr.k);      // malý náhľad tyčového kusu (skrutka, kotva…): naležato cez celú šírku, hlava natočená k divákovi – rozoznateľné aj v zozname
    pieceShape(pr, o, L).forEach(q => { if (/^mark|^edge/.test(q.m)) { if (q.m === 'edge') return; } const m = mats[q.m] || (mats[q.m] = (MAT[q.m] || MAT.zinc)()); const g = q.g.clone().scale(0.001, 0.001, 0.001); if (rod) { g.rotateY(Math.PI / 2); g.rotateY(-0.5); g.rotateZ(0.18); } const me = new THREE.Mesh(g, m); sc.add(me); g.computeBoundingBox(); bb.union(g.boundingBox); });
    if (rod) { const c = bb.getCenter(new THREE.Vector3()), S = bb.getSize(new THREE.Vector3()), k = Math.max(S.x / w, S.y / h) * 1.08, cam = new THREE.OrthographicCamera(-w / 2 * k, w / 2 * k, h / 2 * k, -h / 2 * k, -10, 10); cam.position.set(c.x, c.y, c.z + 2); cam.lookAt(c);
      PIR.setClearColor(0xffffff, 0); PIR.render(sc, cam); const url = PIR.domElement.toDataURL('image/png'); sc.traverse(x => { if (x.geometry) x.geometry.dispose(); }); Object.values(mats).forEach(m => m.dispose()); PIC.set(k0, url); return url; }
    const c = bb.getCenter(new THREE.Vector3()), R = Math.max(0.01, bb.getSize(new THREE.Vector3()).length() * 0.62), cam = new THREE.PerspectiveCamera(26, w / h, 0.0005, 5); cam.up.set(0, 1, 0);
    const d = R / Math.tan(13 * Math.PI / 180); cam.position.set(c.x + d * 0.55, c.y + d * 0.45, c.z - d * 0.7); cam.lookAt(c);
    PIR.setClearColor(0xffffff, 0); PIR.render(sc, cam); const url = PIR.domElement.toDataURL('image/png'); sc.traverse(x => { if (x.geometry) x.geometry.dispose(); }); Object.values(mats).forEach(m => m.dispose()); PIC.set(k, url); return url;
  } catch (e) { PIC.set(k, ''); return ''; } }
// technický výkres prostriedku (SVG, mm) – rovnaké rozmery ako 3D
export function pieceSvg(pr) { const fm = v => (Math.round(v * 10) / 10).toLocaleString('sk-SK'), L = [], T = [], ink = '#1F2328', dimc = '#1F5FA8', fs = 3.2;
  const dimH = (x1, x2, y, t) => `<g stroke="${dimc}" stroke-width="0.25"><line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/><line x1="${x1}" y1="${y - 1.5}" x2="${x1}" y2="${y + 1.5}"/><line x1="${x2}" y1="${y - 1.5}" x2="${x2}" y2="${y + 1.5}"/></g><text x="${(x1 + x2) / 2}" y="${y - 1}" font-size="${fs}" fill="${dimc}" text-anchor="middle">${t}</text>`;
  const dimV = (y1, y2, x, t) => `<g stroke="${dimc}" stroke-width="0.25"><line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}"/><line x1="${x - 1.5}" y1="${y1}" x2="${x + 1.5}" y2="${y1}"/><line x1="${x - 1.5}" y1="${y2}" x2="${x + 1.5}" y2="${y2}"/></g><text x="${x - 1.2}" y="${(y1 + y2) / 2}" font-size="${fs}" fill="${dimc}" text-anchor="middle" transform="rotate(-90 ${x - 1.2} ${(y1 + y2) / 2})">${t}</text>`;
  let W0 = 120, H0 = 90;
  if (pr.k === 'uhol') { const a = pr.a || 70, b = pr.b || 70, w = pr.w || 55, t = pr.t || 2, kp = isKPL4(pr), H = kp ? KPL4_HOLES : [[-w * 0.3, a * 0.7, 5], [w * 0.3, a * 0.7, 5], [-w * 0.3, a * 0.4, 5], [w * 0.3, a * 0.4, 5]], c5 = kp ? 5 : 0;
    // pohľad na rameno (šírka w × výška a) s otvormi + bočný profil L
    const ox = 14, oy = 12, P = [[-w / 2, 0], [w / 2, 0], [w / 2, a - c5], [w / 2 - c5, a], [-w / 2 + c5, a], [-w / 2, a - c5]].map(([x, y]) => `${ox + w / 2 + x},${oy + a - y}`).join(' ');
    L.push(`<polygon points="${P}" fill="#F1F3F5" stroke="${ink}" stroke-width="0.4"/>`); H.forEach(([x, y, d]) => L.push(`<circle cx="${ox + w / 2 + x}" cy="${oy + a - y}" r="${d / 2}" fill="#fff" stroke="${ink}" stroke-width="0.3"/>`));
    if (kp) L.push(`<path d="M${ox + w / 2 - 10},${oy + a} Q${ox + w / 2},${oy + a - 26} ${ox + w / 2 + 10},${oy + a}" fill="none" stroke="${ink}" stroke-width="0.25" stroke-dasharray="1 0.8"/>`);
    L.push(dimH(ox, ox + w, oy + a + 7, fm(w)), dimV(oy, oy + a, ox - 5, fm(a)));
    const px = ox + w + 22, py = oy, R = 2; L.push(`<path d="M${px},${py} L${px},${py + a - R - t} Q${px},${py + a} ${px + R + t},${py + a} L${px + b},${py + a} L${px + b},${py + a - t} L${px + R + t},${py + a - t} Q${px + t},${py + a - t} ${px + t},${py + a - R - t} L${px + t},${py} Z" fill="#F1F3F5" stroke="${ink}" stroke-width="0.4"/>`);
    L.push(dimH(px, px + b, py + a + 7, fm(b)), `<text x="${px + t + 2}" y="${py + 6}" font-size="${fs}" fill="${dimc}">t = ${fm(t)}</text>`);
    T.push(['a × b × w × t', `${fm(a)} × ${fm(b)} × ${fm(w)} × ${fm(t)}`]); if (kp) T.push(['otvory / rameno', '10× Ø5 + 1× Ø11'], ['klince (ETA)', 'ANCHOR Ø4 × 50, 8 / rameno']); W0 = px + b + 10; H0 = oy + a + 14; }
  else if (['kotva', 'tht', 'skr', 'klin', 'tyc'].includes(pr.k)) { const d = pr.d || 8, l = pr.l || 100, s = Math.min(1, 150 / l), ox = 10, oy = 22, r = d / 2 * s * 1.6;
    const Lg = pr.k === 'kotva' && pr.pbk ? Math.min(l - ({6: 25, 8: 38, 10: 55, 12: 67, 16: 85}[d] || 6.4 * d - 10), 100) : pr.k === 'tht' ? Math.min(l * 0.6, Math.max(50, l * 0.45)) : pr.k === 'klin' ? l * 0.55 : l;
    const X = v => ox + v * s; L.push(`<rect x="${X(0)}" y="${oy - r}" width="${l * s}" height="${2 * r}" fill="#F1F3F5" stroke="${ink}" stroke-width="0.4"/>`);
    for (let x = 0; x < Lg; x += Math.max(1.2, d * 0.18) / s * s * 2.2) L.push(`<line x1="${X(x)}" y1="${oy - r}" x2="${X(x) + 1}" y2="${oy + r}" stroke="${ink}" stroke-width="0.15"/>`);
    if (pr.k === 'tht') L.push(`<rect x="${X(0) - 2}" y="${oy - r * 2.4}" width="2" height="${r * 4.8}" fill="#F1F3F5" stroke="${ink}" stroke-width="0.4"/>`);
    if (pr.k === 'klin') L.push(`<rect x="${X(0) - 1}" y="${oy - r * 2.1}" width="1" height="${r * 4.2}" fill="#F1F3F5" stroke="${ink}" stroke-width="0.4"/>`);
    if (pr.k === 'kotva' && pr.pbk) L.push(`<rect x="${X(l) - 1.95 * d * s}" y="${oy - r - 0.6}" width="${1.9 * d * s}" height="${2 * r + 1.2}" fill="none" stroke="${ink}" stroke-width="0.3" stroke-dasharray="1 0.6"/>`);
    L.push(dimH(X(0), X(l), oy + r + 9, 'L = ' + fm(l)), Lg < l ? dimH(X(0), X(Lg), oy - r - 6, 'Lg = ' + fm(Lg)) : '', `<text x="${X(l) + 3}" y="${oy + 1}" font-size="${fs}" fill="${dimc}">Ø${fm(d)}</text>`);
    T.push(['Ø × L', `${fm(d)} × ${fm(l)}`]); if (pr.k === 'kotva' && pr.pbk) T.push(['hĺbka v betóne (ETA)', `${({6: 35, 8: 48, 10: 65, 12: 77, 16: 95}[d] || '')} mm`], ['vrták', `Ø${d}`], ['uťahovací moment', `${({6: 7.5, 8: 15, 10: 30, 12: 50, 16: 100}[d] || '')} Nm`]); W0 = X(l) + 20; H0 = oy + r + 16; }
  else if (pr.k === 'pod') { const D = pr.w || (pr.d || 12) * 3, d = (pr.d || 12) + 1.5, t = pr.t || 2, cx = 10 + D / 2, cy = 10 + D / 2;
    L.push(`<circle cx="${cx}" cy="${cy}" r="${D / 2}" fill="#F1F3F5" stroke="${ink}" stroke-width="0.4"/><circle cx="${cx}" cy="${cy}" r="${d / 2}" fill="#fff" stroke="${ink}" stroke-width="0.3"/>`, dimH(10, 10 + D, 10 + D + 7, 'Ø' + fm(D)), `<rect x="${20 + D}" y="${cy - D / 2}" width="${t}" height="${D}" fill="#F1F3F5" stroke="${ink}" stroke-width="0.4"/>`, `<text x="${24 + D + t}" y="${cy}" font-size="${fs}" fill="${dimc}">t = ${fm(t)}</text>`);
    T.push(['Ø D / d / t', `${fm(D)} / ${fm(d)} / ${fm(t)}`]); W0 = 40 + D + t; H0 = 22 + D; }
  else T.push(['rozmery', ['d', 'l', 'a', 'b', 'w', 'h', 't'].filter(k => pr[k] != null).map(k => k + ' ' + fm(+pr[k])).join(', ') || '–']);
  return {svg: L.length ? `<svg viewBox="0 0 ${W0.toFixed(0)} ${H0.toFixed(0)}" xmlns="http://www.w3.org/2000/svg" font-family="Geist,Arial,sans-serif">${L.join('')}</svg>` : '', rows: T}; }
const PTQ = []; let PTQt = 0;
const VEC_K = new Set(['tht', 'klin', 'skr', 'kotva', 'tyc', 'hmoz']);
function vecThumb(p, L) {      /* spojovací prostriedok ako vektor v jednej mierke pre celý druh – dĺžka a hrúbka sa dajú porovnať na prvý pohľad */
  const G = Object.values(L.pr || {}).filter(q => q.k === p.k), lm = Math.max(1, ...G.map(q => +q.l || 0)), dm = Math.max(1, ...G.map(q => +q.d || 0)), d = +p.d || dm * 0.6, l = +p.l || lm * 0.6;
  const x0 = 12, len = Math.max(10, 78 * l / lm), th = 1.5 + 6 * Math.pow(d / dm, 2), cy = 20, col = p.k === 'tht' ? '#E7C76B' : p.k === 'klin' ? '#C9CED6' : p.k === 'hmoz' ? '#9AA3AD' : '#B9C0C8', dk = p.k === 'tht' ? '#9C7F2E' : '#6E7680';
  let o = '', head = '', thr = 0, tip = p.k === 'tht' || p.k === 'klin';
  if (p.k === 'tht') { head = `<rect x="${x0 - 2.6}" y="${cy - th * 1.25}" width="3" height="${th * 2.5}" rx="1.2" fill="${col}" stroke="${dk}" stroke-width=".7"/>`; thr = 0.55; }
  else if (p.k === 'klin') head = `<rect x="${x0 - 1.8}" y="${cy - th * 1.1}" width="2" height="${th * 2.2}" rx=".8" fill="${col}" stroke="${dk}" stroke-width=".6"/>`;
  else if (p.k === 'skr') { head = `<rect x="${x0 - th * 0.9}" y="${cy - th * 0.95}" width="${th * 0.9}" height="${th * 1.9}" rx=".6" fill="${col}" stroke="${dk}" stroke-width=".7"/>`; thr = 0.35; }
  else if (p.k === 'kotva') { head = `<rect x="${x0 - th * 0.8}" y="${cy - th * 0.9}" width="${th * 0.8}" height="${th * 1.8}" rx=".6" fill="${col}" stroke="${dk}" stroke-width=".7"/><rect x="${x0 + len * 0.35}" y="${cy - th * 0.68}" width="${len * 0.6}" height="${th * 1.36}" rx="1" fill="#8E969F" stroke="${dk}" stroke-width=".6"/>`; thr = 0.3; }
  else if (p.k === 'tyc') thr = 1;
  o += `<rect x="${x0}" y="${cy - th / 2}" width="${len - (tip ? th * 0.9 : 0)}" height="${th}" fill="${col}" stroke="${dk}" stroke-width=".7"/>`;
  if (tip) o += `<path d="M${x0 + len - th * 0.9 - 0.3} ${cy - th / 2}L${x0 + len} ${cy}L${x0 + len - th * 0.9 - 0.3} ${cy + th / 2}z" fill="${col}" stroke="${dk}" stroke-width=".7" stroke-linejoin="round"/>`;
  if (thr) { const a = x0 + len * (1 - thr), b = x0 + len - (tip ? th : 0), st = Math.max(1.6, th * 0.45); for (let x = a; x < b; x += st) o += `<path d="M${x.toFixed(1)} ${(cy + th / 2).toFixed(1)}l${(st * 0.7).toFixed(1)} ${(-th).toFixed(1)}" stroke="${dk}" stroke-width=".55"/>`; }
  return `<svg class="pth vec" viewBox="0 0 96 40" width="96" height="40">${o}${head}</svg>`; }
export function pieceThumb(p, L) { if (VEC_K.has(p.k) && (p.d || p.l)) return vecThumb(p, L); const k = JSON.stringify(p) + '|96x56'; if (PIC.has(k)) { const u = PIC.get(k); return u ? `<img class="pth" src="${u}" alt="">` : '<i class="pth"></i>'; } if (!PTQ.some(q => q.k === k)) PTQ.push({k, p, L}); if (!PTQt) PTQt = setTimeout(ptRun, 60); return `<img class="pth" data-ptk="${esc(k)}" alt="">`; }
function ptRun() { PTQt = 0; const t0 = performance.now(); while (PTQ.length && performance.now() - t0 < 40) { const q = PTQ.shift(), u = pieceImg(q.p, q.L, 96, 56); document.querySelectorAll('img[data-ptk]').forEach(im => { if (im.dataset.ptk === q.k && u) { im.src = u; im.removeAttribute('data-ptk'); } }); } if (PTQ.length) PTQt = setTimeout(ptRun, 30); }
export const prVyr = p => p && (p.vyr || (isKPL4(p) || p.pbk ? 'DOMAX' : '')) || '';

// výkres detailu (A4): veľký obrázok detailu na vzorovom uzle – 3D, bok, čelo, zhora; drevo priesvitné, prostriedky plné
let DIR = null;
export function detailImg(ty, L, kd, view, w, h, jpg) {
  try {
    if (!DIR) { DIR = new THREE.WebGLRenderer({antialias: true, preserveDrawingBuffer: true, alpha: true}); }
    DIR.setPixelRatio(jpg ? 1.25 : 2); DIR.setSize(w, h, false);      /* montáž: 700 px na šírku stačí na tlač karty */
    const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight(0xffffff, 0x8f9aa6, 1.25)); const dl = new THREE.DirectionalLight(0xfff6e8, 1.4); dl.position.set(-2, -3, 4); sc.add(dl); envFor(sc, DIR);
    const {c, W} = sampleOf(kd || ty.kd), wm = new THREE.MeshStandardMaterial({color: 0xE2C690, roughness: 0.8, transparent: true, opacity: 0.42, depthWrite: false}), em = new THREE.LineBasicMaterial({color: 0x5A4A2E, transparent: true, opacity: 0.8});
    const bb = new THREE.Box3();
    W.forEach(b => { const g = new THREE.BoxGeometry((b[1] - b[0]) / 1000, (b[3] - b[2]) / 1000, (b[5] - b[4]) / 1000); g.translate((b[0] + b[1]) / 2000, (b[2] + b[3]) / 2000, (b[4] + b[5]) / 2000);
      if (c.kd === 'zv' && b === W[1]) { g.rotateY(-0.5); } const me = new THREE.Mesh(g, wm); me.renderOrder = 2; sc.add(me); sc.add(new THREE.LineSegments(new THREE.EdgesGeometry(g), em)); g.computeBoundingBox(); bb.union(g.boundingBox); });
    const mats = {}, pb = new THREE.Box3(); typeShapes(ty, c, L, true).forEach(o => { if (/^mark/.test(o.m)) return; const m = mats[o.m] || (mats[o.m] = (MAT[o.m] || MAT.zinc)()); const me = new THREE.Mesh(o.g, m); me.renderOrder = 1; sc.add(me); o.g.computeBoundingBox(); pb.union(o.g.boundingBox); });
    const ctr = (pb.isEmpty() ? bb : pb).getCenter(new THREE.Vector3()), R0 = Math.max(0.18, (pb.isEmpty() ? bb : pb).getSize(new THREE.Vector3()).length() * 0.9);
    let cam;
    if (view === '3d') { cam = new THREE.PerspectiveCamera(28, w / h, 0.01, 20); cam.up.set(0, 0, 1); const d = R0 * 2.6; cam.position.set(ctr.x - d * 0.55, ctr.y - d * 0.75, ctr.z + d * 0.5); cam.lookAt(ctr); }
    else { const a = w / h, s = R0 * 0.75; cam = new THREE.OrthographicCamera(-s * a, s * a, s, -s, 0.01, 20); const dir = view === 'bok' ? [0, -1, 0] : view === 'celo' ? [-1, 0, 0] : [0, 0, 1]; cam.up.set(...(view === 'zhora' ? [0, 1, 0] : [0, 0, 1])); cam.position.set(ctr.x + dir[0] * 3, ctr.y + dir[1] * 3, ctr.z + dir[2] * 3); cam.lookAt(ctr); }
    DIR.setClearColor(0xffffff, jpg ? 1 : 0); DIR.render(sc, cam); const url = jpg ? DIR.domElement.toDataURL('image/jpeg', 0.9) : DIR.domElement.toDataURL('image/png');      /* JPEG na bielom: niekoľkonásobne rýchlejšie ako PNG (montáž) */
    sc.traverse(o => { if (o.geometry) o.geometry.dispose(); }); Object.values(mats).forEach(m => m.dispose()); wm.dispose(); em.dispose();
    return url;
  } catch (e) { return ''; }
}
