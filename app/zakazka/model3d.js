// Model projektu na ploche (jedna scéna pre 2D aj 3D): steny, pomúrnice, strešné roviny. Model v mm, scéna v m.
// Prestavia sa pri každej zmene modelu alebo zobrazenia (modely sú malé – jednoduché a bez chýb). Vybrané prvky sú modré.
// Vlastník: tento súbor; zvonka model3d(scena, stav, zobrazenie) → {objekty() (dajú sa vybrať), vyber(ids), obal(), prestav(), zrus()}.
import * as THREE from '../vendor/three.module.min.js';
import {telesaStien} from '../model/steny.js';
import {plochyStrechy} from '../model/strecha.js';

const M = 0.001;      // mm → m
const FARBA = {stena: 0xCFCBC4, pom: 0xC9A060, strecha: 0x7FA8F2, hranaSteny: 0x2A2D31, hranaStrechy: 0xA9C4F7, vyber: 0x3B82F6};
const mat = {
  stena: new THREE.MeshLambertMaterial({color: FARBA.stena}), pom: new THREE.MeshLambertMaterial({color: FARBA.pom}),
  strecha: new THREE.MeshLambertMaterial({color: FARBA.strecha, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false}),
  vyber: new THREE.MeshLambertMaterial({color: FARBA.vyber}), vyberStrechy: new THREE.MeshLambertMaterial({color: FARBA.vyber, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false}),
  hranaSteny: new THREE.LineBasicMaterial({color: FARBA.hranaSteny}), hranaStrechy: new THREE.LineBasicMaterial({color: FARBA.hranaStrechy}), hranaVyber: new THREE.LineBasicMaterial({color: 0xBFD7FF}),
};

// zvislý hranol: pôdorys (mm, vypuklý), od z0 po z1 (mm)
function hranol(B, z0, z1) {
  const n = B.length, P = [], I = [];
  B.forEach(([x, y]) => P.push(x * M, y * M, z0 * M)); B.forEach(([x, y]) => P.push(x * M, y * M, z1 * M));
  for (let i = 1; i < n - 1; i++) I.push(0, i + 1, i, n, n + i, n + i + 1);      // spodok, vrch
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; I.push(i, j, n + j, i, n + j, n + i); }      // boky
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}
// rovinný vypuklý mnohouholník v priestore (mm)
function plosa(B) {
  const P = B.flatMap(([x, y, z]) => [x * M, y * M, z * M]), I = []; for (let i = 1; i < B.length - 1; i++) I.push(0, i, i + 1);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}

export function model3d(SC, S, Z) {
  const skupina = new THREE.Group(); SC.vrstva.add(skupina);
  let vybrane = new Set(), vybratelne = [], obal = new THREE.Box3();
  const pridaj = (g, material, hrana, id) => { const ms = new THREE.Mesh(g, material); ms.userData.id = id; ms.userData.strecha = material === mat.strecha || material === mat.vyberStrechy; skupina.add(ms); skupina.add(new THREE.LineSegments(new THREE.EdgesGeometry(g, 20), hrana)); return ms; };
  function prestav() {
    skupina.children.forEach(o => o.geometry && o.geometry.dispose()); skupina.clear(); vybratelne = []; obal = new THREE.Box3();
    const m = S.p.model, pd = id => m.podlazia.find(x => x.id === id) || m.podlazia[0];
    const steny = m.prvky.filter(p => p.typ === 'stena'), T = telesaStien(steny);
    for (const w of steny) {
      const z = pd(w.pd).z, t = T.get(w.id), vyb = vybrane.has(w.id), vrchMuriva = z + w.v - (w.pom ? w.pom.v : 0);
      if (Z.viditelny(w, 'stena')) { const ms = pridaj(hranol(t.stena, z, vrchMuriva), vyb ? mat.vyber : mat.stena, vyb ? mat.hranaVyber : mat.hranaSteny, w.id); if (Z.vybratelny(w, 'stena')) vybratelne.push(ms); }
      if (w.pom && Z.viditelny(w, 'pom')) { const ms = pridaj(hranol(t.pom, vrchMuriva, z + w.v), vyb ? mat.vyber : mat.pom, vyb ? mat.hranaVyber : mat.hranaSteny, w.id); if (Z.vybratelny(w, 'pom')) vybratelne.push(ms); }
    }
    for (const s of m.prvky.filter(p => p.typ === 'strecha')) {
      if (!Z.viditelny(s, 'strecha')) continue; const P = pd(s.pd), R = plochyStrechy(s, P.z + P.h + (s.dz || 0)); if (R.chyba) continue;
      const vyb = vybrane.has(s.id);
      for (const f of R.plochy) { const ms = pridaj(plosa(f.body), vyb ? mat.vyberStrechy : mat.strecha, vyb ? mat.hranaVyber : mat.hranaStrechy, s.id); if (Z.vybratelny(s, 'strecha')) vybratelne.push(ms); }
    }
    obal.setFromObject(skupina); SC.kresli();
  }
  S.naZmenu(prestav); Z.naZmenu(prestav); prestav();
  return {
    objekty: () => vybratelne,
    vyber(ids) { vybrane = new Set(ids); prestav(); },
    obal: () => obal.clone(),
    zrus() { skupina.children.forEach(o => o.geometry && o.geometry.dispose()); skupina.removeFromParent(); },
  };
}
