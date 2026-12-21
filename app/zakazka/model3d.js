// Model projektu na ploche (jedna scéna pre 2D aj 3D): steny, pomúrnice, strešné roviny. Model v mm, scéna v m.
// Prestavia sa pri každej zmene modelu alebo zobrazenia (modely sú malé – jednoduché a bez chýb). Vzhľad (materiály, hrany) je v materialy.js.
// Vlastník: tento súbor; zvonka model3d(scena, stav, zobrazenie) → {objekty() (dajú sa vybrať), vyber(ids), pohlad(k), obal(), zrus()}.
import * as THREE from '../vendor/three.module.min.js';
import {telesaStien} from '../model/steny.js';
import {plochyStrechy} from '../model/strecha.js';
import {VZHLAD} from './materialy.js';

const M = 0.001;      // mm → m

// zvislý hranol: pôdorys B (mm, vypuklý), od z0 po z1 (mm); každá plocha samostatne = ostré hrany. UV v metroch: boky (pozdĺž hrany, výška), vrch a spodok pozdĺž smeru u.
function hranol(B, z0, z1, u) {
  const P = [], T = [], n = B.length, tri = (a, b, c) => { for (const [x, y, z, uu, vv] of [a, b, c]) { P.push(x * M, y * M, z * M); T.push(uu, vv); } };
  const vrch = (p, z) => [p[0], p[1], z, (p[0] * u[0] + p[1] * u[1]) * M, (-p[0] * u[1] + p[1] * u[0]) * M];
  for (let i = 1; i < n - 1; i++) { tri(vrch(B[0], z1), vrch(B[i], z1), vrch(B[i + 1], z1)); tri(vrch(B[0], z0), vrch(B[i + 1], z0), vrch(B[i], z0)); }
  for (let i = 0; i < n; i++) { const a = B[i], b = B[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, e = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], ua = (a[0] * e[0] + a[1] * e[1]) * M, ub = ua + L * M;
    const A0 = [a[0], a[1], z0, ua, z0 * M], B0 = [b[0], b[1], z0, ub, z0 * M], A1 = [a[0], a[1], z1, ua, z1 * M], B1 = [b[0], b[1], z1, ub, z1 * M];
    tri(A0, B0, B1); tri(A0, B1, A1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(T, 2));
  g.computeVertexNormals(); return g;      // bez zdieľaných bodov – normály plôch sú rovné, rohy ostré
}
// rovinný vypuklý mnohouholník v priestore (mm)
function plosa(B) {
  const P = B.flatMap(([x, y, z]) => [x * M, y * M, z * M]), I = []; for (let i = 1; i < B.length - 1; i++) I.push(0, i, i + 1);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}
const smer = w => { const dx = w.b[0] - w.a[0], dy = w.b[1] - w.a[1], L = Math.hypot(dx, dy) || 1; return [dx / L, dy / L]; };

export function model3d(SC, S, Z) {
  const skupina = new THREE.Group(); SC.vrstva.add(skupina);
  let vybrane = new Set(), vybratelne = [], obal = new THREE.Box3(), {MAT, HRANA} = VZHLAD['3d'];
  const pridaj = (g, material, hrana, id) => { const ms = new THREE.Mesh(g, material); ms.userData.id = id; ms.userData.strecha = material === MAT.strecha || material === MAT.vyberStrechy; skupina.add(ms); skupina.add(new THREE.LineSegments(new THREE.EdgesGeometry(g, 20), hrana)); return ms; };
  function prestav() {
    skupina.children.forEach(o => o.geometry && o.geometry.dispose()); skupina.clear(); vybratelne = []; obal = new THREE.Box3();
    const m = S.p.model, pd = id => m.podlazia.find(x => x.id === id) || m.podlazia[0];
    const steny = m.prvky.filter(p => p.typ === 'stena'), T = telesaStien(steny);
    for (const w of steny) {
      const z = pd(w.pd).z, t = T.get(w.id), vyb = vybrane.has(w.id), vrchMuriva = z + w.v - (w.pom ? w.pom.v : 0);
      if (Z.viditelny(w, 'stena')) { const ms = pridaj(hranol(t.stena, z, vrchMuriva, smer(w)), vyb ? MAT.vyber : MAT.stena, vyb ? HRANA.vyber : HRANA.stena, w.id); if (Z.vybratelny(w, 'stena')) vybratelne.push(ms); }
      if (w.pom && Z.viditelny(w, 'pom')) { const ms = pridaj(hranol(t.pom, vrchMuriva, z + w.v, smer(w)), vyb ? MAT.vyber : MAT.pom, vyb ? HRANA.vyber : HRANA.pom, w.id); if (Z.vybratelny(w, 'pom')) vybratelne.push(ms); }
    }
    for (const s of m.prvky.filter(p => p.typ === 'strecha')) {
      if (!Z.viditelny(s, 'strecha')) continue; const P = pd(s.pd), R = plochyStrechy(s, P.z + P.h + (s.dz || 0)); if (R.chyba) continue;
      const vyb = vybrane.has(s.id);
      for (const f of R.plochy) { const ms = pridaj(plosa(f.body), vyb ? MAT.vyberStrechy : MAT.strecha, vyb ? HRANA.vyber : HRANA.strecha, s.id); if (Z.vybratelny(s, 'strecha')) vybratelne.push(ms); }
    }
    obal.setFromObject(skupina); SC.kresli();
  }
  S.naZmenu(prestav); Z.naZmenu(prestav); prestav();
  return {
    objekty: () => vybratelne,
    vyber(ids) { vybrane = new Set(ids); prestav(); },
    pohlad(k) { ({MAT, HRANA} = VZHLAD[k]); prestav(); },      // 2D a 3D majú iný vzhľad (ako v starej appke)
    obal: () => obal.clone(),
    zrus() { skupina.children.forEach(o => o.geometry && o.geometry.dispose()); skupina.removeFromParent(); },
  };
}
