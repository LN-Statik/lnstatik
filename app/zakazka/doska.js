// Drevo krovu a stien v scéne (mm → m): telesá z model/telesoDreva.js ako jedna geometria na prvok a čiary ich hrán.
// Vlastník: tento súbor; zvonka dosky(prvok, spoje?) → {plochy: geometria, ciary: súradnice hrán} (plochy lícom von; spoje = čiary styku kusov [[A, B] v rovine väzby]).
import * as THREE from '../vendor/three.module.min.js';
import {plus, vypukly} from '../model/rovina.js';
import {telesoDreva} from '../model/telesoDreva.js';

const M = 0.001;
export function dosky(x, spoje = []) {
  const P = [], C = [], daj = (kam, q) => kam.push(q[0] * M, q[1] * M, q[2] * M);
  for (const d of x.dreva) { const {steny, ciary} = telesoDreva(d); for (const [A, B] of ciary) { daj(C, A); daj(C, B); }
    for (const {V, T, otoc} of steny) for (const [i, j, k] of V.length === 3 ? [[0, 1, 2]] : V.length === 4 && vypukly(T) ? [[0, 1, 2], [0, 2, 3]] : THREE.ShapeUtils.triangulateShape(T.map(q => new THREE.Vector2(...q)), [])) for (const q of otoc ? [i, k, j] : [i, j, k]) daj(P, V[q]); }
  for (const {A, B} of spoje) for (const k of [-x.sirka / 2, x.sirka / 2]) for (const [s, z] of [A, B]) { const q = plus(plus(x.p.a, x.u, s), x.n, k); daj(C, [q[0], q[1], z]); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); return {plochy: g, ciary: C};
}
