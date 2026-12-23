// Ako ďaleko je najbližší prvok v okolí kurzora (približovanie kolieskom): presne podľa hrán prvkov na obraze – aj tenká diagonála sa nájde. Strešná rovina sa neráta (len pomôcka), ani čiary, značky a kovanie (kreslia sa opakovaním jedného tvaru, ktorý leží v počiatku).
// Vlastník: tento súbor; zvonka hlbkyVOkoli(vrstva, kamera, okruhy px, kurzor −1…1, šírka, výška, okrem) → najmenšia hĺbka (m) pre každý okruh, Infinity = nič.
import * as THREE from '../vendor/three.module.min.js';

const BLIZKO = 0.05;      // m pred kamerou
export function hlbkyVOkoli(vrstva, kamera, okruhy, kurzor, sirka, vyska, okrem = null) {
  const out = okruhy.map(() => Infinity), P = new THREE.Matrix4(), v = new THREE.Vector4(), max = okruhy[okruhy.length - 1], VP = new THREE.Matrix4().multiplyMatrices(kamera.projectionMatrix, kamera.matrixWorldInverse), B = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  const usecka = (a, b) => { if (a[2] < BLIZKO && b[2] < BLIZKO) return; let [ax, ay, ad] = a, [bx, by, bd] = b;      // orezať pred kamerou (súradnice sú pred delením hĺbkou)
    if (ad < BLIZKO || bd < BLIZKO) { const t = (BLIZKO - ad) / (bd - ad), x = ax + (bx - ax) * t, y = ay + (by - ay) * t; if (ad < BLIZKO) [ax, ay, ad] = [x, y, BLIZKO]; else [bx, by, bd] = [x, y, BLIZKO]; }
    const x0 = (ax / ad - kurzor.x) * sirka / 2, y0 = (ay / ad - kurzor.y) * vyska / 2, dx = (bx / bd - ax / ad) * sirka / 2, dy = (by / bd - ay / ad) * vyska / 2, L = dx * dx + dy * dy, t = L > 0 ? Math.max(0, Math.min(1, -(x0 * dx + y0 * dy) / L)) : 0, d = Math.hypot(x0 + dx * t, y0 + dy * t);
    if (d > max) return; const h = 1 / ((1 - t) / ad + t / bd); okruhy.forEach((R, i) => { if (d <= R && h < out[i]) out[i] = h; }); };
  vrstva.traverseVisible(o => { if (!o.isMesh || o === okrem || o.userData.strecha || o.isInstancedMesh || o.geometry.isInstancedBufferGeometry) return; const p = o.geometry.attributes.position, ix = o.geometry.index, n = ix ? ix.count : p.count; P.multiplyMatrices(VP, o.matrixWorld);
    for (let i = 0; i + 2 < n; i += 3) { for (let k = 0; k < 3; k++) { v.fromBufferAttribute(p, ix ? ix.getX(i + k) : i + k); v.w = 1; v.applyMatrix4(P); B[k][0] = v.x; B[k][1] = v.y; B[k][2] = v.w; } usecka(B[0], B[1]); usecka(B[1], B[2]); usecka(B[2], B[0]); } });
  return out;
}
