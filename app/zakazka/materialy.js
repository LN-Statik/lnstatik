// Vzhľad prvkov v 3D (podľa starej appky 14. 12.): stena = pórobetónové tvárnice 600 × 250 mm (biele, tenké škáry, póry),
// pomúrnica = hobľovaný smrek (tmavší tón), strecha priesvitná, vybraté modro. Hrany prvkov vždy ostré a tmavé (21. 12. používateľ).
// Textúry sa kreslia raz (prvé otvorenie zákazky), UV prvkov sú v metroch. Vlastník: tento súbor; zvonka MAT (materiály), HRANA (čiary hrán).
import * as THREE from '../vendor/three.module.min.js';

const rnd0 = seed => { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; };
const textura = (cv, rx, ry) => { const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; return t; };

// pórobetón: 1 dlaždica = 2,4 × 1,0 m (4 tvárnice × 4 rady, väzba na polovicu)
function tvarnice() {
  const W = 1200, H = 500, sc = W / 2400, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const g = cv.getContext('2d'), im = g.createImageData(W, H), D = im.data, rnd = rnd0(77), BV = Array.from({length: 64}, rnd);
  for (let y = 0; y < H; y++) { const r = Math.floor(y / (250 * sc)), off = (r % 2) * 300 * sc, jy = y % (250 * sc) < 1.2;
    for (let x = 0; x < W; x++) { const bx = Math.floor((x + off) / (600 * sc)), jx = (x + off) % (600 * sc) < 1.2, k = 0.95 + (BV[(r * 8 + bx) & 63] - 0.5) * 0.03 + (rnd() - 0.5) * 0.06 - (jx || jy ? 0.08 : 0), o = (y * W + x) * 4;
      D[o] = 240 * k; D[o + 1] = 238 * k; D[o + 2] = 233 * k; D[o + 3] = 255; } }
  g.putImageData(im, 0, 0);
  for (let i = 0; i < W * H * 0.02; i++) { g.fillStyle = `rgba(118,116,110,${0.08 + rnd() * 0.22})`; g.beginPath(); g.arc(rnd() * W, rnd() * H, 0.4 + rnd() * 0.8, 0, 7); g.fill(); }      // póry
  return textura(cv, 1 / 2.4, 1 / 1.0);
}
// smrek: dlhé rovné vlákna, letokruhy, jemný šum; 1 dlaždica = 4,8 × 0,3 m
function drevo() {
  const W = 2048, H = 256, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const g = cv.getContext('2d'), im = g.createImageData(W, H), D = im.data, rnd = rnd0(12345), P = Float32Array.from({length: 4096}, rnd);
  const n1 = x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f), a = P[i & 4095], b = P[(i + 1) & 4095]; return a + (b - a) * u; };
  for (let y = 0; y < H; y++) { const a1 = n1(y * 0.008) * 3, a2 = 0.4 + n1(y * 0.02 + 1);
    for (let x = 0; x < W; x++) { const xf = x / W * 2, yy = y + (n1(xf * 3 + a1) - 0.5) * 20 * a2 + (n1(xf * 11 + y * 0.04) - 0.5) * 2;
      const ph = yy * 0.56 + n1(yy * 0.08) * 9 + n1(yy * 0.018 + 2) * 30, sn = Math.abs(Math.sin(ph)), ring = Math.pow(sn, 14), inten = 0.35 + 0.65 * n1(ph / Math.PI * 0.7 + 11);
      const k = 1 - ring * inten * 0.13 - sn * sn * sn * 0.02 + (n1(yy * 0.03 + 3) - 0.5) * 0.05 + (rnd() - 0.5) * 0.012, o = (y * W + x) * 4;
      D[o] = 226 * k; D[o + 1] = 196 * (k * 0.98 + 0.02); D[o + 2] = 146 * (k * 0.92 + 0.08); D[o + 3] = 255; } }
  g.putImageData(im, 0, 0); return textura(cv, 1 / 4.8, 1 / 0.3);
}

const odsad = {polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1};      // plochy kúsok dozadu – čiary hrán sa nebijú s plochou
export const MAT = {
  stena: new THREE.MeshStandardMaterial(Object.assign({color: 0xFFFFFF, map: tvarnice(), roughness: 0.97, metalness: 0, envMapIntensity: 0.25}, odsad)),
  pom: new THREE.MeshStandardMaterial(Object.assign({color: 0xA98568, map: drevo(), roughness: 0.85, metalness: 0, envMapIntensity: 0.5}, odsad)),
  strecha: new THREE.MeshLambertMaterial({color: 0x7FA8F2, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false}),
  vyber: new THREE.MeshLambertMaterial(Object.assign({color: 0x3B82F6}, odsad)),
  vyberStrechy: new THREE.MeshLambertMaterial({color: 0x3B82F6, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false}),
};
export const HRANA = {
  stena: new THREE.LineBasicMaterial({color: 0x5C636C}), pom: new THREE.LineBasicMaterial({color: 0x4E3A26}),
  strecha: new THREE.LineBasicMaterial({color: 0xA9C4F7}), vyber: new THREE.LineBasicMaterial({color: 0xBFD7FF}),
};
