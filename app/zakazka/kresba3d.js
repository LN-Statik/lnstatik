// Kresba na ploche (čiary, kruhy, oblúky, šrafy, kóty, texty…): hrubé a prerušované čiary, vyplnené plochy (šípky) a texty, rovnako v 2D aj 3D. Hrúbka v mm na výkrese → px na obrazovke.
// Typ čiary: čiarky sa počítajú v modeli (useky – vzor × mierka typu čiary), kreslia sa ako plné úseky.
// Vlastník: tento súbor; zvonka objektyKresby(p, z, stav, {pomocne, vrch}) → [THREE.Object3D] (stav: 'vyber' | 'nad' | null; pomocne = slabé čiary upravené podľa okolitých kót, inak vlastné; vrch = kresliť cez ostatné prvky).
import * as THREE from '../vendor/three.module.min.js';
import {farbaCiary, useckyNaPloche, SIRKA} from './ciary.js';
import {useky, obsahKresby} from '../model/kresba.js';
import {textNaPloche} from './text3d.js';

const M = 0.001, PX_NA_MM = 4, SLABA = 0.6, BODKY = [2, 4], MAT = new Map(), FARBA_VYBER = '#C9D1DC', FARBA_NAD = '#FFFFFF';
const sirkaPx = mm => Math.max(SIRKA, mm * PX_NA_MM);

export function objektyKresby(p, z, stav, {pomocne = null, vrch = false} = {}) {
  const PORADIE = vrch ? 500 : 3, hlbka = vrch ? {depthTest: false, transparent: true} : {};      // navrchu (22. 12. používateľ: „popis má byť na vrchu“): cez steny, pod úchopmi
  const farba = stav === 'vyber' ? FARBA_VYBER : stav === 'nad' ? FARBA_NAD : p.farba, out = [], O = obsahKresby(p);
  const ciary = (L, px, slaba) => { if (!L.length) return; const P = L.flatMap(([a, b]) => [a[0] * M, a[1] * M, z * M, b[0] * M, b[1] * M, z * M]), k = [farba, px, slaba, vrch].join('|');
    const m = MAT.get(k) || MAT.set(k, farbaCiary({color: farba, px, toneMapped: false, transparent: slaba, opacity: slaba ? SLABA : 1, bodky: slaba ? BODKY : null, ...hlbka})).get(k);      // materiály sa opakovane používajú; slabá = bodkovaná pomocná čiara kóty (22. 12. používateľ)
    out.push(useckyNaPloche(P, m, PORADIE)); };
  ciary(useky(p), sirkaPx(p.hrubka), false); ciary(pomocne || O.pomocne, SIRKA, true);
  for (const B of O.plochy) {      // šípky, trojuholník výškovej kóty, plná šrafa
    const V = B.map(q => new THREE.Vector2(q[0], q[1])), T = THREE.ShapeUtils.triangulateShape(V, []); if (!T.length) continue;
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(B.flatMap(q => [q[0] * M, q[1] * M, z * M]), 3)); g.setIndex(T.flat());
    out.push(Object.assign(new THREE.Mesh(g, new THREE.MeshBasicMaterial({color: farba, side: THREE.DoubleSide, transparent: true, depthWrite: false, toneMapped: false, ...hlbka})), {renderOrder: PORADIE})); }
  for (const t of O.texty) { const m = textNaPloche(t, z, farba); m.renderOrder = PORADIE + 1; Object.assign(m.material, hlbka); out.push(m); }
  return out;
}
