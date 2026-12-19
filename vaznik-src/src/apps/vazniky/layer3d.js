// ================================================================== modul Väzníky – vrstva do 3D (len zobrazenie, spoločný model nemení)
// rýchlosť: geometria väzníka sa vytvorí raz na typ, kusy rovnakého typu sa zlúčia do jedného telesa (1 vykreslenie na typ)
// vzhľad: 'pamir' = smrekové drevo (vlákna pozdĺž prúta) a pozinkované platne s tŕňmi, 'typ' = farba podľa typu
// prúty majú skutočný obrys z Pamiru (zrezania koncov, päta na dolnom páse)
import * as THREE from 'three';







const T_PL = 0.0012;          // hrúbka dreva, plechu (m)


// prút v lokálnych osiach (s = po osi, t = kolmo, z = hrúbka) → UV v metroch s vláknom v smere osi


// platňa: kvádrik l × w, UV v metroch (textúra tŕňov 100 mm)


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

// v3: presné telesá podľa Pamiru (šikmé rezy, zrezania o prechádzajúce väzníky), natočené platne, steny s pomúrnicou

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

// strešné roviny: horné hrany prútov, nad ktorými v ráme nič nie je (horné pásy), zoskupené podľa roviny → konvexný obrys roviny, 2 mm nad prútmi

// farba: sýta fialovo-modrá ako v Pamire (bez tieňovania), dobre viditeľná

// stuženie z Pamiru (LayoutBrace): laty 30×80 medzi dvoma 3D bodmi; farby ako v Pamire – diagonály v rovine väzníkov červené, pozdĺžne na dolných pásoch modré, ostatné vodorovné oranžové



