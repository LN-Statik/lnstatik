// Kresba na ploche (čiary, kruhy, oblúky, šrafy, kóty, texty…): hrubé a prerušované čiary, vyplnené plochy (šípky) a texty, rovnako v 2D aj 3D. Hrúbka v mm na výkrese → px na obrazovke.
// Typ čiary: čiarky sa počítajú v modeli (useky – vzor × mierka typu čiary), kreslia sa ako plné úseky.
// Vlastník: tento súbor; zvonka kresliKresbu(c) (kresba modelu – c dáva model3d.js), objektyKresby(p, z, stav, {pomocne, vrch}) → [THREE.Object3D] (stav: 'vyber' | 'nad' | null; pomocne = slabé čiary upravené podľa okolitých kót, inak vlastné; vrch = kresliť cez ostatné prvky).
import * as THREE from '../vendor/three.module.min.js';
import {farbaCiary, useckyNaPloche, skupinaVzoru, SIRKA} from './ciary.js';
import {useky, obsahKresby, vzorka, jeKresba, druhKresby, jePopis} from '../model/kresba.js';
import {pomocneKot} from '../model/koty.js';
import {textNaPloche} from './text3d.js';

const M = 0.001, PX_NA_MM = 4, SLABA = 0.25, BODKY = [0.02, 0.05], MAT = new Map(), FARBA_VYBER = '#C9D1DC', FARBA_NAD = '#FFFFFF';
const sirkaPx = mm => Math.max(SIRKA, mm * PX_NA_MM);

export function objektyKresby(p, z, stav, {pomocne = null, vrch = false} = {}) {
  const PORADIE = vrch ? 500 : 3, hlbka = vrch ? {depthTest: false, transparent: true} : {};      // navrchu (22. 12. používateľ: „popis má byť na vrchu“): cez steny, pod úchopmi
  const farba = stav === 'vyber' ? FARBA_VYBER : stav === 'nad' ? FARBA_NAD : p.farba, out = [], O = obsahKresby(p);
  const ciary = (L, px, slaba, kryt = 1) => { const P = L.flatMap(([a, b]) => [a[0] * M, a[1] * M, z * M, b[0] * M, b[1] * M, z * M]), k = [farba, px, slaba, vrch, kryt].join('|');
    const m = MAT.get(k) || MAT.set(k, farbaCiary({color: farba, px, toneMapped: false, transparent: slaba || kryt < 1, opacity: slaba ? SLABA : kryt, vzor: slaba ? BODKY : null, ...hlbka})).get(k);      // materiály sa opakovane používajú; slabá = bodkovaná pomocná čiara kóty (22. 12. používateľ)
    return useckyNaPloche(P, m, PORADIE); };
  const U = useky(p), S = pomocne || O.pomocne, px = sirkaPx(p.hrubka), V = vzorka(p);
  if (U.length) out.push(...(V ? skupinaVzoru(ciary(U, px, false), ciary(useky({...p, ciara: 'plna'}), px, false, V.podiel), V.perioda * M) : [ciary(U, px, false)]));
  if (S.length) out.push(ciary(S, SIRKA, true));
  for (const B of O.plochy) {      // šípky, trojuholník výškovej kóty, plná šrafa
    const V = B.map(q => new THREE.Vector2(q[0], q[1])), T = THREE.ShapeUtils.triangulateShape(V, []); if (!T.length) continue;
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(B.flatMap(q => [q[0] * M, q[1] * M, z * M]), 3)); g.setIndex(T.flat());
    out.push(Object.assign(new THREE.Mesh(g, new THREE.MeshBasicMaterial({color: farba, side: THREE.DoubleSide, transparent: true, depthWrite: false, toneMapped: false, ...hlbka})), {renderOrder: PORADIE, userData: {vlastny: true}})); }
  for (const t of O.texty) { const m = textNaPloche(t, z, farba); m.renderOrder = PORADIE + 1; Object.assign(m.material, hlbka); out.push(m); }
  return out;
}

// kresba modelu na ploche: výber a zvýraznenie menia len farbu; slabé čiary kót nejdú cez iné kóty
export function kresliKresbu(c) {
  const K = c.prvky.filter(p => jeKresba(p) && c.viditelny(p, druhKresby(p))); if (!K.length) return; const slabe = new Map(c.podlazia.flatMap(x => [...pomocneKot(K.filter(p => p.typ === 'kota' && c.pd(p.pd) === x))]));
  K.forEach((p, i) => { const stav = c.vyber(p.id) ? 'vyber' : p.id === c.nad ? 'nad' : null, z = c.z(p), pr = c.prieh(p), o = {pomocne: slabe.get(p.id), vrch: c.pohlad === '2d' && jePopis(p)};
    for (const q of c.daj('q' + JSON.stringify([p, stav, z, pr, o]), () => objektyKresby(p, z, stav, o).map(q => { Object.assign(q.userData, {id: p.id, nekonecna: p.typ === 'pomocna', poradie: q.renderOrder}); q.material = c.priesvitny(q.material, pr); return q; }))) { q.renderOrder = q.userData.poradie + i * 1e-4; c.objekt(q); } });      // čo je v modeli neskôr, je navrchu – aj keď sa jeho tvar práve vyrobil znova
}
