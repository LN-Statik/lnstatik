// Vzhľad prvkov v 3D a 2D – hodnoty zmerané v starej appke (21. 12. používateľ: „nie takto vyzerali steny a pomúrnice… nemalo to textúru“):
//   stena = sivá priesvitná (#6B737D, 0,32) so svetlými hranami (#A9B0B8), pomúrnica = plná sivohnedá (#9C948A), strecha priesvitná, vybraté modro.
// 2D (pôdorys) bez svetla, presné farby starého pôdorysu: stena = svetlá priesvitná výplň s obrysom #667480, pomúrnica = svetlosivá #A1A19F.
// Hrany prvkov vždy ostré (plochy bez zdieľaných bodov, čiary hrán nad plochou). Vlastník: tento súbor; zvonka VZHLAD['3d' | '2d'] = {MAT, HRANA}.
import * as THREE from '../vendor/three.module.min.js';

const odsad = {polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1};      // plochy kúsok dozadu – čiary hrán sa nebijú s plochou
const MAT = {
  stena: new THREE.MeshStandardMaterial(Object.assign({color: 0x6B737D, transparent: true, opacity: 0.32, depthWrite: false, roughness: 0.9, metalness: 0}, odsad)),
  pom: new THREE.MeshStandardMaterial(Object.assign({color: 0x9C948A, roughness: 0.8, metalness: 0}, odsad)),
  strecha: new THREE.MeshLambertMaterial({color: 0x7FA8F2, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false}),
  vyber: new THREE.MeshBasicMaterial(Object.assign({color: 0x3B82F6, transparent: true, opacity: 0.22, depthWrite: false}, odsad)),      // vybraté / upravované: jemná modrá výplň, ostrý svetlomodrý obrys
  vyberStrechy: new THREE.MeshLambertMaterial({color: 0x3B82F6, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false}),
};
const HRANA = {
  stena: new THREE.LineBasicMaterial({color: 0xA9B0B8, transparent: true, opacity: 0.55}), pom: new THREE.LineBasicMaterial({color: 0x6E675E}),
  strecha: new THREE.LineBasicMaterial({color: 0xA9C4F7}), vyber: new THREE.LineBasicMaterial({color: 0x7CB4FF, depthTest: false}), nad: new THREE.LineBasicMaterial({color: 0xC7DCFF}),      // nad = prvok pod kurzorom
};
const bez = {toneMapped: false};      // 2D: farby presne, bez úpravy tónov
const MAT2 = Object.assign({}, MAT, {
  stena: new THREE.MeshBasicMaterial(Object.assign({color: 0xC8DCF0, transparent: true, opacity: 0.12, depthWrite: false}, odsad, bez)),
  pom: new THREE.MeshBasicMaterial(Object.assign({color: 0xA1A19F}, odsad, bez)),
});
const HRANA2 = Object.assign({}, HRANA, {stena: new THREE.LineBasicMaterial(Object.assign({color: 0x667480}, bez)), pom: new THREE.LineBasicMaterial(Object.assign({color: 0xA1A19F}, bez))});
export const VZHLAD = {'3d': {MAT, HRANA}, '2d': {MAT: MAT2, HRANA: HRANA2}};
