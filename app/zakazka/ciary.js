// Čiary na ploche (22. 12. používateľ: „daj pekné ostré plné čiary“): všetky čiary (hrany prvkov, líce, vodiace, kresba) majú hrúbku v px a hladké okraje.
// Obyčajné čiary grafickej karty (1 bod) vyzerali šikmo ako bodkované – preto sa nepoužívajú.
// Čiary nesmú behať (22. 12. používateľ): vzor čiarok je pevný v modeli (m), pri priblížení sa po čiare nehýbe. Keď je pri oddialení opakovanie menšie ako
// PRAH px (blikalo by), kreslí sa plná a slabšia – pri vzore v materiáli medzera 0, pri vzore z úsekov náhradný plný objekt (skupinaVzoru).
// Vlastník: tento súbor; zvonka SIRKA, farbaCiary({color, px, vzor: [čiarka, medzera] (m), …}) → materiál, skupinaVzoru(čiarky, plné, perioda), tvarCiar(pole súradníc) → geometria, useckyNaPloche(pole súradníc | geometria, materiál, poradie), lomena(body Vector3, materiál, poradie, zavreta).
import * as THREE from '../vendor/three.module.min.js';
import {LineSegments2} from '../vendor/ciary/LineSegments2.js';
import {LineSegmentsGeometry} from '../vendor/ciary/LineSegmentsGeometry.js';
import {LineMaterial} from '../vendor/ciary/LineMaterial.js';

export const SIRKA = 1.2;      // px obrazovky – tenká čiara
const velkost = new THREE.Vector2();
const PRAH = 4;
export const farbaCiary = ({px = SIRKA, vzor = null, ...o}) => { const m = new LineMaterial({linewidth: px, worldUnits: false, ...(o.transparent ? {depthWrite: false} : {}), ...o});      // priesvitné čiary do hĺbky nezapisujú – dve na sebe by blikali
  if (vzor) { m.dashed = true; [m.dashSize, m.gapSize] = vzor; m.userData.vzor = vzor; } return m; };
const pxNaMeter = (k, o) => velkost.y / (k.isOrthographicCamera ? k.top - k.bottom : 2 * Math.tan(k.fov * Math.PI / 360) * Math.max(0.01, k.position.distanceTo(o.geometry.boundingSphere.center)));
export const vzorViditelny = (perioda, naMeter) => perioda * naMeter >= PRAH;
// čiarky (úseky) a náhrada toho istého prvku (plná čiara, pri šrafe podfarbená plocha): podľa priblíženia sa kreslí jedno z nich; perioda = opakovanie vzoru (m)
export function skupinaVzoru(ciarky, plne, perioda) {
  for (const [o, prevzorok] of [[ciarky, true], [plne, false]]) { const pred = o.onBeforeRender, g = o.geometry, n = g.instanceCount; if (!g.boundingSphere) g.computeBoundingSphere();
    o.onBeforeRender = (r, sc, kamera) => { pred(r, sc, kamera); const je = vzorViditelny(perioda, pxNaMeter(kamera, o)) === prevzorok; if (n == null) g.setDrawRange(0, je ? Infinity : 0); else g.instanceCount = je ? n : 0; }; }
  return [ciarky, plne];
}
export const tvarCiar = pole => { const g = new LineSegmentsGeometry(); g.setPositions(pole); return g; };
// pole = [x, y, z, x, y, z…] po dvoch bodoch (m) alebo hotová geometria (tvarCiar)
export function useckyNaPloche(pole, material, poradie = 0) {
  const g = pole.isBufferGeometry ? pole : tvarCiar(pole);
  const o = new LineSegments2(g, material); o.renderOrder = poradie; if (material.dashed) o.computeLineDistances();
  o.onBeforeRender = (r, sc, kamera) => { r.getSize(velkost); o.material.resolution.copy(velkost); 
    const D = o.material.userData; if (!D.vzor) return; const plna = !vzorViditelny(D.vzor[0] + D.vzor[1], pxNaMeter(kamera, o)); o.material.gapSize = plna ? 0 : D.vzor[1];
    if (plna !== !!D.plna) { D.plna = plna; o.material.opacity *= plna ? 0.5 : 2; } };      // hrúbka v px potrebuje veľkosť plátna
  o.raycast = () => {};      // čiary sa nevyberajú lúčom (kresba podľa vzdialenosti na obrazovke, prvky podľa plôch)
  return o;
}
export const lomena = (B, material, poradie = 0, zavreta = false) => useckyNaPloche(B.slice(0, zavreta ? B.length : -1).flatMap((b, i) => [...b.toArray(), ...B[(i + 1) % B.length].toArray()]), material, poradie);
