// Kresba na ploche (čiary, kruhy, oblúky, šrafy, kóty, texty…): hrubé a prerušované čiary, vyplnené plochy (šípky) a texty, rovnako v 2D aj 3D. Hrúbka v mm na výkrese → px na obrazovke.
// Typ čiary aj šrafa sa počítajú v modeli (kresbaPrvku – vzor × mierka), kreslia sa ako plné úseky; pri oddialení, keď je vzor príliš drobný, plná slabšia čiara alebo podfarbená plocha.
// Vlastník: tento súbor; zvonka kresliKresbu(c) (kresba modelu – c dáva model3d.js), objektyKresby(p, z, stav, {pomocne, vrch, k3d}) → [THREE.Object3D] (stav: 'vyber' | 'nad' | null; pomocne = slabé čiary upravené podľa okolitých kót, inak vlastné; vrch = kresliť cez ostatné prvky; k3d = čísla kót otočené k pohľadu – v 3D).
import * as THREE from '../vendor/three.module.min.js';
import {farbaCiary, useckyNaPloche, skupinaVzoru, SIRKA} from './ciary.js';
import {kresbaPrvku, vzorka, jeKresba, druhKresby, jePopis, vyplnKresby} from '../model/kresba.js';
import {pomocneKot, sCislami} from '../model/koty.js';
import {textNaPloche, textKPohladu} from './text3d.js';
import {naPlochu} from './farbyPlochy.js';

const M = 0.001, PX_NA_MM = 4, SLABA = 0.25, BODKY = [0.02, 0.05], MAT = new Map(), KOTY = new Set(['kota', 'kotaU', 'kotaR']), FARBA_VYBER = '#C9D1DC', FARBA_NAD = '#FFFFFF';
const sirkaPx = mm => Math.max(SIRKA, mm * PX_NA_MM);

// vyplnené plochy [[slučky]…] (prvá slučka obrys, ďalšie diery) ako jeden objekt
function vypln(L, z, material) {
  const P = [], I = []; for (const S of L) { const V = S.map(B => { const v = B.map(q => new THREE.Vector2(q[0], q[1])); return v; }), n = P.length / 3; if (THREE.ShapeUtils.isClockWise(V[0])) V[0].reverse(); V.slice(1).forEach(d => { if (!THREE.ShapeUtils.isClockWise(d)) d.reverse(); });
    for (const f of THREE.ShapeUtils.triangulateShape(V[0], V.slice(1))) I.push(f[0] + n, f[1] + n, f[2] + n); V.flat().forEach(q => P.push(q.x * M, q.y * M, z * M)); }
  if (!I.length) return null; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); return Object.assign(new THREE.Mesh(g, material), {userData: {vlastny: true}});
}
export function objektyKresby(p, z, stav, {pomocne = null, vrch = false, k3d = false} = {}) {
  const PORADIE = vrch ? 500 : p.typ === 'srafa' ? 2.5 : 3, hlbka = vrch ? {depthTest: false, transparent: true} : {};      // navrchu (22. 12. používateľ: „popis má byť na vrchu“): cez steny, pod úchopmi; šrafa pod čiarami
  const farba0 = stav === 'vyber' ? FARBA_VYBER : stav === 'nad' ? FARBA_NAD : p.farba, farba = naPlochu(farba0), out = [], O = kresbaPrvku(p), spodok = vyplnKresby(p); if (spodok) out.push(...objektyKresby(spodok, z, null));      // výplň uzavretej čiary; výber mení len jej obrys
  const ciary = (L, px, slaba, kryt = 1) => { const P = L.flatMap(([a, b]) => [a[0] * M, a[1] * M, z * M, b[0] * M, b[1] * M, z * M]), k = [farba, px, slaba, vrch, kryt].join('|');
    const m = MAT.get(k) || MAT.set(k, farbaCiary({color: farba, px, toneMapped: false, transparent: slaba || kryt < 1, opacity: slaba ? SLABA : kryt, vzor: slaba ? BODKY : null, ...hlbka})).get(k);      // materiály sa opakovane používajú; slabá = bodkovaná pomocná čiara kóty (22. 12. používateľ)
    return useckyNaPloche(P, m, PORADIE); };
  const plocha = (L, k = 1) => { const m = vypln(L, z, new THREE.MeshBasicMaterial({color: farba, side: THREE.DoubleSide, transparent: true, opacity: k, depthWrite: false, toneMapped: false, ...hlbka})); if (m) m.renderOrder = PORADIE; return m; };
  const U = O.useky, S = pomocne || O.pomocne, px = p.typ === 'srafa' ? Math.max(1, p.hrubka * PX_NA_MM) : sirkaPx(p.hrubka), V = vzorka(p);
  if (U.length) { const c = ciary(U, px, false), nahrada = !V ? null : p.typ === 'srafa' ? plocha([[p.body, ...(p.diery || [])]], V.podiel) : ciary(kresbaPrvku({...p, ciara: 'plna'}).useky, px, false, V.podiel); out.push(...(nahrada ? skupinaVzoru(c, nahrada, V.perioda * M) : [c])); }
  if (O.vypln) out.push(plocha([O.vypln.S], O.vypln.k)); if (S.length) out.push(ciary(S, SIRKA, true));
  if (O.plochy.length) out.push(plocha(O.plochy.map(B => [B])));      // šípky, trojuholník výškovej kóty, bloky izolácie
  for (const t of O.texty) { const m = k3d && KOTY.has(p.typ) ? textKPohladu(t, z, farba0) : textNaPloche(t, z, farba); m.renderOrder = PORADIE + 1; Object.assign(m.material, hlbka); out.push(m); }
  return out.filter(Boolean);
}

// kresba modelu na ploche: výber a zvýraznenie menia len farbu; slabé čiary kót nejdú cez iné kóty a čísla cez seba
export function kresliKresbu(c) {
  const K = c.prvky.filter(p => jeKresba(p) && c.viditelny(p, druhKresby(p))); if (!K.length) return; const koty = c.podlazia.map(x => sCislami(K.filter(p => p.typ === 'kota' && c.pd(p.pd) === x))), poId = new Map(koty.flat().map(p => [p.id, p])), slabe = new Map(koty.flatMap(L => [...pomocneKot(L)]));
  K.map(p => poId.get(p.id) || p).forEach((p, i) => { const stav = c.vyber(p.id) ? 'vyber' : c.nad(p.id) ? 'nad' : null, z = c.z(p), pr = c.prieh(p), o = {pomocne: slabe.get(p.id), vrch: c.pohlad === '2d' && jePopis(p), k3d: c.pohlad === '3d'};
    for (const q of c.daj('q' + JSON.stringify([p, stav, z, pr, o]), () => objektyKresby(p, z, stav, o).map(q => { Object.assign(q.userData, {id: p.id, nekonecna: p.typ === 'pomocna' || !!q.userData.nekonecna, poradie: q.renderOrder}); q.material = c.priesvitny(q.material, pr); return q; }))) { q.renderOrder = q.userData.poradie + i * 1e-4; c.objekt(q); } });      // čo je v modeli neskôr, je navrchu – aj keď sa jeho tvar práve vyrobil znova
}
