// Čiary na ploche (22. 12. používateľ: „daj pekné ostré plné čiary“): všetky čiary (hrany prvkov, líce, vodiace, kresba) majú hrúbku v px a hladké okraje.
// Obyčajné čiary grafickej karty (1 bod) vyzerali šikmo ako bodkované – preto sa nepoužívajú.
// Vlastník: tento súbor; zvonka SIRKA, farbaCiary({color, px, bodky, …}) → materiál, useckyNaPloche(pole súradníc, materiál, poradie), lomena(body Vector3, materiál, poradie, zavreta).
import * as THREE from '../vendor/three.module.min.js';
import {LineSegments2} from '../vendor/ciary/LineSegments2.js';
import {LineSegmentsGeometry} from '../vendor/ciary/LineSegmentsGeometry.js';
import {LineMaterial} from '../vendor/ciary/LineMaterial.js';

export const SIRKA = 1.2;      // px obrazovky – tenká čiara
const velkost = new THREE.Vector2();
// bodky = [čiarka, medzera] v px obrazovky – rovnaké pri každom priblížení
export const farbaCiary = ({px = SIRKA, bodky = null, ...o}) => { const m = new LineMaterial({linewidth: px, worldUnits: false, ...o});
  if (bodky) { m.dashed = true; [m.dashSize, m.gapSize] = bodky; m.userData.bodky = true; } return m; };
const pxNaMeter = (k, o) => velkost.y / (k.isOrthographicCamera ? k.top - k.bottom : 2 * Math.tan(k.fov * Math.PI / 360) * Math.max(0.01, k.position.distanceTo(o.geometry.boundingSphere.center)));
// pole = [x, y, z, x, y, z…] po dvoch bodoch (m)
export function useckyNaPloche(pole, material, poradie = 0) {
  const g = new LineSegmentsGeometry(); g.setPositions(pole);
  const o = new LineSegments2(g, material); o.renderOrder = poradie; if (material.dashed) o.computeLineDistances();
  o.onBeforeRender = (r, sc, kamera) => { r.getSize(velkost); o.material.resolution.copy(velkost); if (o.material.userData.bodky) o.material.dashScale = pxNaMeter(kamera, o); };      // hrúbka a bodky v px potrebujú veľkosť plátna
  o.raycast = () => {};      // čiary sa nevyberajú lúčom (kresba podľa vzdialenosti na obrazovke, prvky podľa plôch)
  return o;
}
export const lomena = (B, material, poradie = 0, zavreta = false) => useckyNaPloche(B.slice(0, zavreta ? B.length : -1).flatMap((b, i) => [...b.toArray(), ...B[(i + 1) % B.length].toArray()]), material, poradie);
