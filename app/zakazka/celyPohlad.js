// Celý pohľad: model čo najväčší a presne uprostred voľného miesta medzi lištami. Plocha ide pod lišty až po okraj okna, preto stred okna nie je stred toho, čo vidno (26. 12. – ako na ukážkach nového vzhľadu).
//   3D: roviny cez okraje voľného miesta musia nechať všetkých osem rohov modelu vnútri; ako ďaleko má byť kamera, vyjde z toho priamo, bez skúšania.
// Vlastník: tento súbor; zvonka celyPohlad(obal (m), pohlad '3d' | '2d', [p, h, z] (osi kamery: vpravo, hore, dozadu), {sirka, vyska (px), fov (°), volne: {l, p, h, d} (px pod lištami)}) → {ciel, vzd, mpp}.
import * as THREE from '../vendor/three.module.min.js';

const OKRAJ = {'3d': 0.06, '2d': 0.12}, NAJMENEJ = 1;      // koľko voľného miesta ostane okolo modelu (v 2D viac – kreslí sa aj okolo domu); menší kus ako 1 m sa neťahá na celé okno
export function celyPohlad(obal, pohlad, [p, h, z], {sirka, vyska, fov, volne: O}) {
  const B = obal.clone(), stred = B.getCenter(new THREE.Vector3()), r = B.getSize(new THREE.Vector3()).length() / 2; if (r < NAJMENEJ) B.expandByScalar(NAJMENEJ - r);
  const w = Math.max(80, sirka - O.l - O.p), v = Math.max(80, vyska - O.h - O.d), m = OKRAJ[pohlad] * Math.min(w, v), L = O.l + m, P = O.l + w - m, H = O.h + m, D = O.h + v - m;
  const mpp = Math.max((B.max.x - B.min.x) / (P - L), (B.max.y - B.min.y) / (D - H)); if (pohlad === '2d') return {ciel: new THREE.Vector3(stred.x + (sirka - L - P) / 2 * mpp, stred.y + (H + D - vyska) / 2 * mpp, 0), vzd: r * 4, mpp};
  const F = vyska / 2 / Math.tan(fov * Math.PI / 360), rohy = [B.min.x, B.max.x].flatMap(x => [B.min.y, B.max.y].flatMap(y => [B.min.z, B.max.z].map(q => new THREE.Vector3(x, y, q)))).map(q => ({x: q.dot(p), y: q.dot(h), d: -q.dot(z)}));
  const medze = (os, a1, a2) => { const od = Math.max(...rohy.map(q => q[os] - a2 * q.d)), po = Math.min(...rohy.map(q => q[os] - a1 * q.d)); return {d: (po - od) / (a2 - a1), stred: d => (od + a2 * d + po + a1 * d) / 2}; };      // kde smie byť kamera pozdĺž osi, keď je v hĺbke d
  const X = medze('x', (L - sirka / 2) / F, (P - sirka / 2) / F), Y = medze('y', (vyska / 2 - D) / F, (vyska / 2 - H) / F), d = Math.min(X.d, Y.d), vzd = -stred.dot(z) - d, oko = new THREE.Vector3().addScaledVector(p, X.stred(d)).addScaledVector(h, Y.stred(d)).addScaledVector(z, -d);
  return {ciel: oko.addScaledVector(z, -vzd), vzd, mpp};
}
