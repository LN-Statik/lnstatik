// Text na ploche (kóty, popisy, texty – 22. 12.): rovina s textúrou z plátna, leží v rovine podlažia.
// Text sa kreslí bielou, farbu dá materiál (výber / zvýraznenie menia len farbu).
// Ostrosť (22. 12. používateľ: „po priblížení je číslo rozmazané“): textúra má takú výšku písma, aká je práve na obrazovke (stupne po √2) –
// vymení sa pri kreslení, keď sa priblíženie zmení. Textúry sa opakovane používajú; najdlhšie nepoužité sa zahodia (MAX_BODOV spolu).
// Vlastník: tento súbor; zvonka textNaPloche({p, t, vp, u, zar}, z, farba) → THREE.Mesh (súradnice v mm, scéna v m).
import * as THREE from '../vendor/three.module.min.js';
import {pismo, sirkaPisma} from '../spolocne/pismo.js';

const M = 0.001, OKRAJ = 0.12, MIN_PX = 12, MAX_PX = 1024, MAX_SIRKA = 4096, MAX_BODOV = 3e7, TEX = new Map(), geo = new THREE.PlaneGeometry(1, 1).translate(0.5, 0.5, 0); geo.userData.spolocna = true;      // jedna plocha pre všetky texty
let bodov = 0;
const stupen = px => Math.round(MIN_PX * 2 ** (Math.ceil(2 * Math.log2(Math.max(MIN_PX, Math.min(MAX_PX, px)) / MIN_PX) - 0.02) / 2));
function textura(t, px) {
  const k = px + '|' + t, je = TEX.get(k); if (je) { TEX.delete(k); TEX.set(k, je); return je; }      // naposledy použitá na koniec
  const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = Math.ceil(sirkaPisma(t, px)) ; c.height = Math.ceil(px * (1 + 2 * OKRAJ));
  g.font = pismo(px); g.fillStyle = '#fff'; g.textBaseline = 'alphabetic'; g.fillText(t, 0, px * (1 + OKRAJ) - px * 0.18);
  const x = new THREE.CanvasTexture(c); Object.assign(x, {colorSpace: THREE.SRGBColorSpace, generateMipmaps: false, minFilter: THREE.LinearFilter}); x.userData = {bodov: c.width * c.height};
  TEX.set(k, x); bodov += x.userData.bodov;
  for (const [k1, v] of TEX) { if (bodov <= MAX_BODOV || k1 === k) break; v.dispose(); bodov -= v.userData.bodov; TEX.delete(k1); }
  return x;
}
const velkost = new THREE.Vector2(), miesto = new THREE.Vector3();
// koľko bodov plátna má vp (m) na obrazovke
function naObraze(vp, r, kamera, m) {
  const v = r.getDrawingBufferSize(velkost).y; if (kamera.isOrthographicCamera) return vp * v / (kamera.top - kamera.bottom);
  return vp * v / (2 * Math.tan(kamera.fov * Math.PI / 360) * Math.max(0.01, m.getWorldPosition(miesto).distanceTo(kamera.position)));
}
export function textNaPloche({p, t, vp, u, zar}, z, farba) {
  t = String(t); const H = vp * (1 + 2 * OKRAJ), pomer = sirkaPisma(t, 1), W = vp * pomer;
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({map: textura(t, stupen(24)), color: farba, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false}));
  m.scale.set(W * M, H * M, 1); m.rotation.z = u;
  const dx = zar === 'stred' ? -W / 2 : 0, dy = -vp * OKRAJ, c = Math.cos(u), s = Math.sin(u);
  m.position.set((p[0] + dx * c - dy * s) * M, (p[1] + dx * s + dy * c) * M, z * M + 0.0005); m.renderOrder = 4; m.userData.vlastny = true;      // materiál má každý text svoj
  m.onBeforeRender = (r, sc, kamera) => { m.material.map = textura(t, stupen(Math.min(naObraze(vp * M, r, kamera, m), MAX_SIRKA / Math.max(1, pomer)))); };
  return m;
}
