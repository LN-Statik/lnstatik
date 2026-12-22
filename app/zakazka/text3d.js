// Text na ploche (kóty, popisy, texty – 22. 12.): rovina s textúrou z plátna, leží v rovine podlažia, rovnako v 2D aj 3D.
// Text sa kreslí bielou, farbu dá materiál (výber / zvýraznenie menia len farbu). Textúry sa opakovane používajú.
// Vlastník: tento súbor; zvonka textNaPloche({p, t, vp, u, zar}, z, farba) → THREE.Mesh (súradnice v mm, scéna v m).
import * as THREE from '../vendor/three.module.min.js';

const M = 0.001, PX = 64, OKRAJ = 0.12, TEX = new Map(), MAX_TEX = 400, geo = new THREE.PlaneGeometry(1, 1).translate(0.5, 0.5, 0);
function textura(t) {
  if (TEX.has(t)) return TEX.get(t);
  const c = document.createElement('canvas'), g = c.getContext('2d'), font = `500 ${PX}px Inter, system-ui, sans-serif`; g.font = font;
  const w = Math.ceil(g.measureText(t).width) + 4, h = Math.ceil(PX * (1 + 2 * OKRAJ)); c.width = w; c.height = h;
  g.font = font; g.fillStyle = '#fff'; g.textBaseline = 'alphabetic'; g.fillText(t, 2, PX * (1 + OKRAJ) - PX * 0.18);
  const x = new THREE.CanvasTexture(c); x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 4; x.userData.pomer = w / h;
  if (TEX.size >= MAX_TEX) { const [k, v] = TEX.entries().next().value; v.dispose(); TEX.delete(k); }
  TEX.set(t, x); return x;
}
export function textNaPloche({p, t, vp, u, zar}, z, farba) {
  const x = textura(String(t)), H = vp * (1 + 2 * OKRAJ), W = H * x.userData.pomer;
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({map: x, color: farba, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false}));
  m.scale.set(W * M, H * M, 1); m.rotation.z = u;
  const dx = zar === 'stred' ? -W / 2 : 0, dy = -vp * OKRAJ, c = Math.cos(u), s = Math.sin(u);
  m.position.set((p[0] + dx * c - dy * s) * M, (p[1] + dx * s + dy * c) * M, z * M + 0.0005); m.renderOrder = 4;
  return m;
}
