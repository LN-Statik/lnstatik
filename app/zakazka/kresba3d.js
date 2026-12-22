// Kresba na ploche (čiary, kruhy, oblúky, šrafy, kóty, texty…): hrubé a prerušované čiary, vyplnené plochy (šípky) a texty, rovnako v 2D aj 3D. Hrúbka v mm na výkrese → px na obrazovke.
// Typ čiary: čiarky sa počítajú v modeli (useky – vzor × mierka typu čiary), kreslia sa ako plné úseky.
// Vlastník: tento súbor; zvonka objektyKresby(p, z, stav) → [THREE.Object3D] (stav: 'vyber' | 'nad' | null).
import * as THREE from '../vendor/three.module.min.js';
import {LineSegments2} from '../vendor/ciary/LineSegments2.js';
import {LineSegmentsGeometry} from '../vendor/ciary/LineSegmentsGeometry.js';
import {LineMaterial} from '../vendor/ciary/LineMaterial.js';
import {useky, obsahKresby} from '../model/kresba.js';
import {textNaPloche} from './text3d.js';

const M = 0.001, PX_NA_MM = 4, MAT = new Map(), FARBA_VYBER = '#C9D1DC', FARBA_NAD = '#FFFFFF', velkost = new THREE.Vector2();
const sirkaPx = mm => Math.max(1, mm * PX_NA_MM);

export function objektyKresby(p, z, stav) {
  const farba = stav === 'vyber' ? FARBA_VYBER : stav === 'nad' ? FARBA_NAD : p.farba, out = [], O = obsahKresby(p);
  const P = useky(p).flatMap(([a, b]) => [a[0] * M, a[1] * M, z * M, b[0] * M, b[1] * M, z * M]);
  if (P.length) { const px = sirkaPx(p.hrubka), k = farba + '|' + px;
    const m = MAT.get(k) || MAT.set(k, new LineMaterial({color: farba, linewidth: px, worldUnits: false, toneMapped: false})).get(k);      // materiály sa opakovane používajú
    const g = new LineSegmentsGeometry(); g.setPositions(P);
    const o = new LineSegments2(g, m); o.onBeforeRender = r => { r.getSize(velkost); o.material.resolution.copy(velkost); };      // hrúbka v px potrebuje veľkosť plátna
    o.renderOrder = 3; out.push(o); }
  for (const B of O.plochy) {      // šípky, trojuholník výškovej kóty, plná šrafa
    const V = B.map(q => new THREE.Vector2(q[0], q[1])), T = THREE.ShapeUtils.triangulateShape(V, []); if (!T.length) continue;
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(B.flatMap(q => [q[0] * M, q[1] * M, z * M]), 3)); g.setIndex(T.flat());
    out.push(Object.assign(new THREE.Mesh(g, new THREE.MeshBasicMaterial({color: farba, side: THREE.DoubleSide, transparent: true, depthWrite: false, toneMapped: false})), {renderOrder: 3})); }
  for (const t of O.texty) out.push(textNaPloche(t, z, farba));
  return out;
}
