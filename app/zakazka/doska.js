// Drevo krovu a stien v scéne (mm → m): telesá z model/telesoDreva.js ako jedna geometria na prvok a čiary ich hrán.
//   Každý bod vie, kde v doske je (údaj drevo: po dĺžke, cez hrúbku, cez výšku od jej stredu, číslo dosky) – z toho je kresba dreva (povrchy.js).
// Vlastník: tento súbor; zvonka dosky(prvok, spoje?) → {plochy: geometria, ciary: súradnice hrán} (plochy lícom von; spoje = čiary styku kusov [[A, B] v rovine väzby]), osiDosky(drevo) → bod (mm) → [po dĺžke, cez hrúbku, cez výšku (m), číslo].
import * as THREE from '../vendor/three.module.min.js';
import {plus, vypukly} from '../model/rovina.js';
import {telesoDreva} from '../model/telesoDreva.js';
import {cislo} from './povrchy.js';

const M = 0.001;
export function osiDosky({B, k0, k1, P, u, n, ram}) {
  let naj = 0, [a, b] = [1, 0]; B.forEach((p, i) => { const q = B[(i + 1) % B.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]); if (l > naj) { naj = l; a = (q[0] - p[0]) / l; b = (q[1] - p[1]) / l; } });      // vlákna idú po najdlhšej hrane
  const os3 = ram ? [ram.P, ram.U, ram.V, ram.N] : [[P[0], P[1], 0], [u[0], u[1], 0], [0, 0, 1], [n[0], n[1], 0]], [O, U, V, N] = os3, D = U.map((v, i) => v * a + V[i] * b), W = U.map((v, i) => -v * b + V[i] * a), S = B.map(p => p[0] * a + p[1] * b), T = B.map(p => -p[0] * b + p[1] * a), s0 = Math.min(...S), t0 = (Math.min(...T) + Math.max(...T)) / 2, k = (k0 + k1) / 2, c = cislo(...[0, 1, 2].map(i => (O[i] + D[i] * s0 + W[i] * t0 + N[i] * k) * M));
  return q => { const r = [q[0] - O[0], q[1] - O[1], q[2] - O[2]], na = e => r[0] * e[0] + r[1] * e[1] + r[2] * e[2]; return [(na(D) - s0) * M, (na(N) - k) * M, (na(W) - t0) * M, c]; };
}
export function dosky(x, spoje = []) {
  const P = [], D = [], C = [], daj = (kam, q) => kam.push(q[0] * M, q[1] * M, q[2] * M);
  for (const d of x.dreva) { const {steny, ciary} = telesoDreva(d), vDoske = osiDosky(d); for (const [A, B] of ciary) { daj(C, A); daj(C, B); }
    for (const {V, T, otoc} of steny) for (const [i, j, k] of V.length === 3 ? [[0, 1, 2]] : V.length === 4 && vypukly(T) ? [[0, 1, 2], [0, 2, 3]] : THREE.ShapeUtils.triangulateShape(T.map(q => new THREE.Vector2(...q)), [])) for (const q of otoc ? [i, k, j] : [i, j, k]) { daj(P, V[q]); D.push(...vDoske(V[q])); } }
  for (const {A, B} of spoje) for (const k of [-x.sirka / 2, x.sirka / 2]) for (const [s, z] of [A, B]) { const q = plus(plus(x.p.a, x.u, s), x.n, k); daj(C, [q[0], q[1], z]); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('drevo', new THREE.Float32BufferAttribute(D, 4)); g.computeVertexNormals(); return {plochy: g, ciary: C};
}
