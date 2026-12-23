// Drevo krovu ako teleso v scéne (mm → m): doska s obrysom v rovine väzby a hrúbkou k0…k1; úkosy (ukosy.js) skosia jej konce, roviny skos (vazba.js) jej hornú hranu, drevo panelu (panel.js) má vlastnú rovinu ram, zárezy v líci (kusySteny.js) ho miestami stenčia.
// Vlastník: tento súbor; zvonka dosky(prvok, spoje?) → {plochy: geometria, ciary: súradnice hrán} (jedno teleso na prvok, plochy lícom von; spoje = čiary styku kusov [[A, B] v rovine väzby]).
import * as THREE from '../vendor/three.module.min.js';
import {plus, orez, plocha} from '../model/rovina.js';
import {lichobezniky} from '../model/kladenie.js';
import {castiPasu} from '../model/kusySteny.js';
import {vDreve} from '../model/ukosy.js';
import {kruh} from '../model/profily.js';

const M = 0.001, E = 1e-6;
const protiHod = B => { const V = B.map(q => new THREE.Vector2(...q)); if (THREE.ShapeUtils.area(V) < 0) V.reverse(); return V; };
const miesto = d => d.ram ? (([P, U, V, N]) => ([s, z], k) => [0, 1, 2].map(i => (P[i] + U[i] * s + V[i] * z + N[i] * k) * M))([d.ram.P, d.ram.U, d.ram.V, d.ram.N]) : ([s, z], k) => { const q = plus(plus(d.P, d.u, s), d.n, k); return [q[0] * M, q[1] * M, z * M]; };

// doska so skosenými koncami: od g(k) po f(k) – najtesnejšia z rovín úkosov v hĺbke k
function hranice(d) { const R = d.rezy.map(r => vDreve(r, d.P, d.u, d.n)).filter(r => Math.abs(r[0]) > E), od = R.filter(r => r[0] < 0), po = R.filter(r => r[0] > 0), na = (r, k) => (r[2] - r[1] * k) / r[0];
  const g = k => Math.max(-Infinity, ...od.map(r => na(r, k))), f = k => Math.min(Infinity, ...po.map(r => na(r, k))), K = [d.k0, d.k1];
  for (const L of [od, po]) for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const a = L[i], b = L[j], m = b[1] / b[0] - a[1] / a[0]; if (Math.abs(m) > E) { const k = (b[2] / b[0] - a[2] / a[0]) / m; if (k > d.k0 + 0.01 && k < d.k1 - 0.01) K.push(k); } }
  // rez, ktorý prejde len časťou hrúbky (výmena šikmo na nárožnej): plášť sa láme aj tam, kde rez minie roh obrysu
  const zlom = new Set(K); for (const r of R) for (const [s] of d.B) { const k = Math.abs(r[1]) > E ? (r[2] - r[0] * s) / r[1] : d.k0; if (k > d.k0 + 0.01 && k < d.k1 - 0.01 && !K.some(q => Math.abs(q - k) < 0.01)) K.push(k); }
  return {g, f, K: K.sort((a, b) => a - b), zlom}; }

function pridajSkosenu(d, P, C) {
  const V = protiHod(d.B), B = V.map(v => [v.x, v.y]), {g, f, K, zlom} = hranice(d), bod = miesto(d), tri = (a, b, c) => P.push(...bod(a.slice(0, 2), a[2]), ...bod(b.slice(0, 2), b[2]), ...bod(c.slice(0, 2), c[2])), hrana = (a, b) => C.push(...bod(a.slice(0, 2), a[2]), ...bod(b.slice(0, 2), b[2]));
  const rez = k => orez(orez(B, 1, 0, -Math.min(f(k), 1e9)), -1, 0, Math.max(g(k), -1e9));
  for (const [k, zn] of [[d.k0, 1], [d.k1, -1]]) { const Q = rez(k); if (Q.length < 3) continue; const W = protiHod(Q); for (const [i, j, l] of THREE.ShapeUtils.triangulateShape(W, [])) { const T = [W[i], W[j], W[l]].map(v => [v.x, v.y, k]); tri(...(zn > 0 ? T : [T[0], T[2], T[1]])); } Q.forEach((a, i) => hrana([...a, k], [...Q[(i + 1) % Q.length], k])); }
  for (let m = 1; m < K.length; m++) { const ka = K[m - 1], kb = K[m];
    // plášť: každá hrana obrysu ako pás v (s, k), orezaný úkosmi
    B.forEach((a, i) => { const b = B[(i + 1) % B.length], ds = b[0] - a[0], z = s => Math.abs(ds) < E ? null : a[1] + (b[1] - a[1]) * (s - a[0]) / ds;
      if (Math.abs(ds) < E) { const v = k => a[0] >= g(k) - 0.01 && a[0] <= f(k) + 0.01; if (!v((ka + kb) / 2)) return; tri([...a, ka], [...b, kb], [...b, ka]); tri([...a, ka], [...a, kb], [...b, kb]); return; }
      const [s0, s1] = ds > 0 ? [a[0], b[0]] : [b[0], a[0]], S = [[g(ka), g(kb)], [f(ka), f(kb)]].map(q => q.map(x => Math.max(s0, Math.min(s1, x)))); let Q = [[S[0][0], ka], [S[1][0], ka], [S[1][1], kb], [S[0][1], kb]]; if (Q[1][0] - Q[0][0] < E && Q[2][0] - Q[3][0] < E) return;
      const T = Q.map(([s, k]) => [s, z(s), k]); if (ds < 0) T.reverse(); tri(T[0], T[2], T[1]); tri(T[0], T[3], T[2]); });
    // čelá v rovine úkosu: pás medzi hĺbkami ka a kb
    for (const [h, zn] of [[g, -1], [f, 1]]) { if (!Number.isFinite(h(ka)) || !Number.isFinite(h(kb))) continue; const vys = s => { const Z = []; B.forEach((a, i) => { const b = B[(i + 1) % B.length]; if ((a[0] - s) * (b[0] - s) > 0 || Math.abs(a[0] - b[0]) < E) return; Z.push(a[1] + (b[1] - a[1]) * (s - a[0]) / (b[0] - a[0])); }); return Z.length > 1 ? [Math.min(...Z), Math.max(...Z)] : null; };
      const D = [ka, kb, ...B.map(q => (q[0] - h(ka)) / ((h(kb) - h(ka)) || 1) * (kb - ka) + ka).filter(k => k > ka + 0.01 && k < kb - 0.01)].sort((a, b) => a - b).map(k => [h(k), k, vys(h(k))]).filter(q => q[2]);
      for (let i = 1; i < D.length; i++) { const [sa, a, A] = D[i - 1], [sb, b, Bz] = D[i], T = [[sa, A[0], a], [sa, A[1], a], [sb, Bz[1], b], [sb, Bz[0], b]]; if (zn > 0) T.reverse(); tri(T[0], T[1], T[2]); tri(T[0], T[2], T[3]); }
      if (D.length) { hrana([D[0][0], D[0][2][0], D[0][1]], [D[D.length - 1][0], D[D.length - 1][2][0], D[D.length - 1][1]]); hrana([D[0][0], D[0][2][1], D[0][1]], [D[D.length - 1][0], D[D.length - 1][2][1], D[D.length - 1][1]]); if (m > 1 && zlom.has(ka)) hrana([D[0][0], D[0][2][0], D[0][1]], [D[0][0], D[0][2][1], D[0][1]]); } } }
  if (d.rozmer) B.forEach(b => { for (let m = 1; m < K.length; m++) { const k = (K[m - 1] + K[m]) / 2; if (b[0] > g(k) - 0.01 && b[0] < f(k) + 0.01) hrana([...b, K[m - 1]], [...b, K[m]]); } });      // drevo dlhé v smere hrúbky (výmena): pozdĺžne hrany až po šikmý rez
  else B.forEach(b => { if (b[0] > Math.max(g(d.k0), g(d.k1)) + 0.01 && b[0] < Math.min(f(d.k0), f(d.k1)) - 0.01) hrana([...b, d.k0], [...b, d.k1]); });
}
function pridajRovnu(d, P, C) {
  const t0 = d.k0, t = d.k1, bod = miesto(d), V = protiHod(d.B), B = V.map(v => [v.x, v.y]), opacne = !!d.ram, tri = (a, b, c) => opacne ? P.push(...a, ...c, ...b) : P.push(...a, ...b, ...c);      // vlastná rovina: N = U × V, vo väzbe je n opačne
  for (const [i, j, k] of THREE.ShapeUtils.triangulateShape(V, [])) { tri(bod(B[i], t0), bod(B[j], t0), bod(B[k], t0)); tri(bod(B[i], t), bod(B[k], t), bod(B[j], t)); }
  B.forEach((a, i) => { const b = B[(i + 1) % B.length]; tri(bod(a, t0), bod(b, t), bod(b, t0)); tri(bod(a, t0), bod(a, t), bod(b, t)); C.push(...bod(a, t0), ...bod(b, t0), ...bod(a, t), ...bod(b, t), ...bod(a, t0), ...bod(a, t)); });
}
// kus so zárezmi v líci (zapustená diagonála steny): rozdelí sa po ich hranách na hranoly rôznej hrúbky; steny a čiary len tam, kde sa hrúbka mení alebo kus končí
function pridajZarezanu(d, P, C) {
  const bod = miesto(d), tri = (a, b, c) => d.ram ? P.push(...a, ...c, ...b) : P.push(...a, ...b, ...c), blizko = (p, q) => Math.abs(p[0] - q[0]) < 0.1 && Math.abs(p[1] - q[1]) < 0.1, roh = p => d.B.some(q => blizko(p, q)); let T = (d.B.length > 4 ? lichobezniky(d.B) : [d.B]).map(B => ({B, k0: d.k0, k1: d.k1}));
  for (const z of d.zarezy) T = T.flatMap(q => { const [pod, v, nad] = castiPasu(q.B, z.pas); return [{...q, B: pod}, {...q, B: v, ...(Math.abs(z.k1 - d.k1) < 0.5 ? {k1: Math.min(q.k1, z.k0)} : {k0: Math.max(q.k0, z.k1)})}, {...q, B: nad}]; }).filter(q => q.B.length > 2 && Math.abs(plocha(q.B)) > 1);
  T = T.map(q => ({...q, V: protiHod(q.B)})).map(q => ({...q, B: q.V.map(v => [v.x, v.y])}));
  T.forEach((q, i) => { for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(q.V, [])) { tri(bod(q.B[a], q.k0), bod(q.B[b], q.k0), bod(q.B[c], q.k0)); tri(bod(q.B[a], q.k1), bod(q.B[c], q.k1), bod(q.B[b], q.k1)); }
    q.B.forEach((a, j) => { const b = q.B[(j + 1) % q.B.length], s = T.find((o, k) => k !== i && o.B.some((c, l) => blizko(c, b) && blizko(o.B[(l + 1) % o.B.length], a)));
      for (const [c, e] of (s ? [[q.k0, Math.min(q.k1, s.k0)], [Math.max(q.k0, s.k1), q.k1]] : [[q.k0, q.k1]]).filter(([c, e]) => e - c > 0.1)) { tri(bod(a, c), bod(b, e), bod(b, c)); tri(bod(a, c), bod(a, e), bod(b, e)); C.push(...bod(a, c), ...bod(b, c), ...bod(a, e), ...bod(b, e)); for (const p of s ? [a, b] : roh(a) ? [a] : []) C.push(...bod(p, c), ...bod(p, e)); } }); });
}
// okrúhly stĺp: zvislý valec, čiary len na podstavách
function pridajValec(d, P, C) {
  const Z = d.B.map(q => q[1]), z0 = Math.min(...Z), z1 = Math.max(...Z), bod = ([x, y], z) => { const q = plus(plus(d.P, d.u, x), d.n, y); return [q[0] * M, q[1] * M, z * M]; }, K = kruh(d.kruh), S = [0, 0];
  K.forEach((a, i) => { const b = K[(i + 1) % K.length]; P.push(...bod(a, z0), ...bod(b, z0), ...bod(b, z1), ...bod(a, z0), ...bod(b, z1), ...bod(a, z1), ...bod(S, z1), ...bod(a, z1), ...bod(b, z1), ...bod(S, z0), ...bod(b, z0), ...bod(a, z0)); C.push(...bod(a, z0), ...bod(b, z0), ...bod(a, z1), ...bod(b, z1)); });
}
const pridaj = (d, P, C) => (d.kruh ? pridajValec : d.zarezy ? pridajZarezanu : d.rezy && d.rezy.length ? pridajSkosenu : pridajRovnu)(d, P, C);
// nárožná krokva skosená po oboch rovinách strechy (d.skos): dve polovice po osi, čo je nad rovinou, klesne na ňu; čiary na osi ostanú len na vrchole
function pridajZrezanu(d, P, C) {
  const vrch = (x, y) => Math.min(...d.skos.map(r => (r[0] * x + r[1] * y) + r[2] * M)), naOsi = (x, y) => Math.abs((x / M - d.P[0]) * d.n[0] + (y / M - d.P[1]) * d.n[1]) < 0.5, dolu = ([x, y, z]) => [x, y, Math.min(z, vrch(x, y))];
  for (const [k0, k1] of [[d.k0, 0], [0, d.k1]]) { const p = [], c = []; pridaj({...d, k0, k1}, p, c); for (let i = 0; i < p.length; i += 3) P.push(...dolu(p.slice(i, i + 3)));
    for (let i = 0; i < c.length; i += 6) { const A = c.slice(i, i + 3), B = c.slice(i + 3, i + 6); if ([A, B].every(q => naOsi(q[0], q[1])) && [A, B].some(q => vrch(q[0], q[1]) - q[2] > 2 * M)) continue; C.push(...dolu(A), ...dolu(B)); } }
}
export function dosky(x, spoje = []) {
  const P = [], C = []; for (const d of x.dreva) (d.skos ? pridajZrezanu : pridaj)(d, P, C);
  if (spoje.length) { const bod = miesto({P: x.p.a, u: x.u, n: x.n}); for (const {A, B} of spoje) for (const k of [-x.sirka / 2, x.sirka / 2]) C.push(...bod(A, k), ...bod(B, k)); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); return {plochy: g, ciary: C};
}
