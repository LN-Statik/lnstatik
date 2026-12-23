// Text na ploche (kóty, popisy, texty – 22. 12.): rovina s textúrou z plátna, leží v rovine podlažia.
// Text sa kreslí bielou, farbu dá materiál (výber / zvýraznenie menia len farbu).
// Ostrosť (22. 12. používateľ: „po priblížení je číslo rozmazané“): textúra má takú výšku písma, aká je práve na obrazovke (stupne po √2) –
// vymení sa pri kreslení, keď sa priblíženie zmení. Textúry sa opakovane používajú; najdlhšie nepoužité sa zahodia (MAX_BODOV spolu).
// Čísla kót v 3D (23. 12. používateľ: „tie čísla v 3D by si mohol urobiť čitateľnejším“): otočené k pohľadu, na obrazovke vždy rovnako veľké, pozdĺž svojej čiary a nad ňou, s tmavým obrysom písmen (bez podfarbenia); kam sa číslo nezmestí, tam sa zmenší a potom zmizne.
// Vlastník: tento súbor; zvonka textNaPloche({p, t, vp, u, zar}, z, farba) (leží v rovine podlažia), textKPohladu({p, t, u, usek?: [A, B] (čiara, nad ktorej stredom je)}, z, farba) → THREE.Mesh (súradnice v mm, scéna v m).
import * as THREE from '../vendor/three.module.min.js';
import {pismo, sirkaPisma} from '../spolocne/pismo.js';

const M = 0.001, OKRAJ = 0.12, MIN_PX = 12, MAX_PX = 1024, MAX_SIRKA = 4096, MAX_BODOV = 3e7, TEX = new Map(), geo = new THREE.PlaneGeometry(1, 1).translate(0.5, 0.5, 0); geo.userData.spolocna = true;      // jedna plocha pre všetky texty
let bodov = 0;
const stupen = px => Math.round(MIN_PX * 2 ** (Math.ceil(2 * Math.log2(Math.max(MIN_PX, Math.min(MAX_PX, px)) / MIN_PX) - 0.02) / 2));
function textura(t, px, obrys = 0) {      // obrys = hrúbka tmavého obrysu (násobok písma)
  const k = px + '|' + obrys + '|' + t, je = TEX.get(k); if (je) { TEX.delete(k); TEX.set(k, je); return je; }      // naposledy použitá na koniec
  const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = Math.ceil(sirkaPisma(t, px) + 2 * obrys * px); c.height = Math.ceil(px * (1 + 2 * OKRAJ));
  g.font = pismo(px); g.fillStyle = '#fff'; g.textBaseline = 'alphabetic'; const x0 = obrys * px, y0 = px * (1 + OKRAJ) - px * 0.18; if (obrys) { Object.assign(g, {strokeStyle: OBRYS_FARBA, lineWidth: 2 * obrys * px, lineJoin: 'round'}); g.strokeText(t, x0, y0); } g.fillText(t, x0, y0);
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
// čísla v 3D: PISMO3 = výška písma na obrazovke (px), NAJMENSIE = najviac sa smie zmenšiť, OBRYS = hrúbka obrysu (násobok písma), NAD = medzera nad čiarou (px), BLIZKO = m od kamery, bližšie sa nekreslí
const PISMO3 = 20, NAJMENSIE = 0.7, OBRYS = 0.14, NAD = 3, BLIZKO = 0.05, OBRYS_FARBA = 'rgba(10,11,13,0.92)', A = new THREE.Vector3(), B = new THREE.Vector3(), S = new THREE.Vector3(), X = new THREE.Vector3(), Y = new THREE.Vector3(), Z = new THREE.Vector3();
export function textKPohladu({p, t, u = 0, usek = null}, z, farba) {
  t = String(t); const [a, b] = (usek || [[p[0] - Math.cos(u) * 500, p[1] - Math.sin(u) * 500], [p[0] + Math.cos(u) * 500, p[1] + Math.sin(u) * 500]]).map(q => new THREE.Vector3(q[0] * M, q[1] * M, z * M)), stred = a.clone().lerp(b, 0.5), kus = b.clone().sub(a).multiplyScalar(0.001), sirka = sirkaPisma(t, 1) + 2 * OBRYS;
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({map: textura(t, stupen(24), OBRYS), color: farba, transparent: true, depthWrite: false, depthTest: false, side: THREE.DoubleSide, toneMapped: false}));
  Object.assign(m, {frustumCulled: false, raycast() {}, renderOrder: 4}); m.position.copy(stred); m.userData = {vlastny: true, nekonecna: true, text: t};      // nekonecna = nemení celý pohľad
  // miesto a veľkosť sa určia až pri kreslení, podľa kamery
  m.onBeforeRender = (r, sc, kamera) => {
    const {x: w, y: h} = r.getSize(velkost), hlbka = q => -S.copy(q).applyMatrix4(kamera.matrixWorldInverse).z, hl = hlbka(stred), smer = () => [(B.x - A.x) * w / 2, (B.y - A.y) * h / 2], naM = kamera.isOrthographicCamera ? h * kamera.zoom / (kamera.top - kamera.bottom) : h / (2 * Math.tan(kamera.fov * Math.PI / 360) * Math.max(0.01, hl));      // px na meter v hĺbke čísla
    let L = Infinity; if (usek && hlbka(a) > BLIZKO && hlbka(b) > BLIZKO) { A.copy(a).project(kamera); B.copy(b).project(kamera); L = Math.hypot(...smer()); }      // dĺžka čiary na obrazovke
    A.copy(stred).sub(kus).project(kamera); B.copy(stred).add(kus).project(kamera); let [dx, dy] = smer(); const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l; if (dx < -1e-3 || dx < 1e-3 && dy < 0) { dx = -dx; dy = -dy; }      // číta sa zľava alebo zdola
    const k = Math.min(1, L / (sirka * PISMO3)), px = hl < BLIZKO || k < NAJMENSIE ? 0 : PISMO3 * k, W = sirka * px / naM, H = px * (1 + 2 * OKRAJ) / naM;
    kamera.matrixWorld.extractBasis(X, Y, Z); S.copy(X); X.multiplyScalar(dx).addScaledVector(Y, dy); Y.multiplyScalar(dx).addScaledVector(S, -dy);
    S.copy(stred).addScaledVector(X, -W / 2).addScaledVector(Y, (usek ? NAD : 0) / naM - OKRAJ * px / naM); m.matrixWorld.makeBasis(X.multiplyScalar(W), Y.multiplyScalar(H), Z).setPosition(S); if (px) m.material.map = textura(t, stupen(px * r.getPixelRatio()), OBRYS);
  };
  return m;
}
