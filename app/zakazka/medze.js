// Rozumné medze pohľadu (22. 12. používateľ: „aby ma to nehodilo niekam extra ďaleko od nakreslených objektov… aj ďalšie takéto veci obmedz rozumne“).
//   Model sa nedá posunúť celý mimo obrazu ani oddialiť na bodku. Kto je už za medzou (iný projekt, zmazaný prvok), toho nič neťahá späť – len sa nedá ísť ešte ďalej.
// Vlastník: tento súbor; zvonka OKRAJ, ODDIALENIE, drz(teraz, nove, od, po) → číslo, medzeModelu(vrstva) → {box, stred, r, rohy} (m).
import * as THREE from '../vendor/three.module.min.js';

export const OKRAJ = 0.85, ODDIALENIE = 10;      // okraj modelu ostane aspoň 15 % polovice obrazu dnu; najďalej 10-násobok polovice modelu (najmenej 60 m)
const PRAZDNE = 20;      // bez modelu: ± 20 m okolo počiatku
export const drz = (teraz, nove, od, po) => Math.max(Math.min(od, teraz), Math.min(Math.max(po, teraz), nove));
export function medzeModelu(vrstva) {
  const box = new THREE.Box3(); vrstva.updateWorldMatrix(true, true); vrstva.traverse(o => { if (o.geometry && !o.userData.nekonecna) box.expandByObject(o); });      // pomocná priamka (±500 m) sa neráta
  if (box.isEmpty()) box.set(new THREE.Vector3(-PRAZDNE, -PRAZDNE, 0), new THREE.Vector3(PRAZDNE, PRAZDNE, 0));
  const {min: a, max: b} = box, rohy = [0, 1, 2, 3, 4, 5, 6, 7].map(i => new THREE.Vector3(i & 1 ? b.x : a.x, i & 2 ? b.y : a.y, i & 4 ? b.z : a.z));
  return {box, rohy, stred: box.getCenter(new THREE.Vector3()), r: Math.max(6, box.getSize(new THREE.Vector3()).length() / 2)};
}
