// Strop a otvory v strope na ploche: v 3D plné stropnice, v pôdoryse priesvitné (steny pod nimi ostanú vidno a dajú sa vybrať) s nápisom prierez / raster pozdĺž stropníc; otvor je plocha s krížom.
// Záklop (doska na stropniciach s dierami na otvory) sa ukáže spolu s opláštením stien.
// Vlastník: tento súbor; zvonka kresliStropy(c) – c dáva model3d.js (rovnaké ako pre steny, stena3d.js). Kreslí každý prvok s vlastným obrysom alebo plochou (prvky.js).
import * as THREE from '../vendor/three.module.min.js';
import {dosky} from './doska.js';
import {textNaPloche} from './text3d.js';
import {rozmerOtvoru} from '../model/strop.js';
import {tvar, klucDreva} from './tvary.js';

const M = 0.001, NAPIS = {vp: 220, farba: 0xD9C6A3, nad: 100};
const rovina = (B, z) => { const g = new THREE.BufferGeometry(), I = []; for (let i = 1; i < B.length - 1; i++) I.push(0, i, i + 1); g.setAttribute('position', new THREE.Float32BufferAttribute(B.flatMap(([x, y]) => [x * M, y * M, z * M]), 3)); g.setIndex(I); g.computeVertexNormals(); return g; };
// doska s dierami: vrch, spodok, boky po obvode aj v otvoroch
function doska(B, D, z0, z1) {
  const P = [], C = [], b = (q, z) => [q[0] * M, q[1] * M, z * M], v2 = L => L.map(q => new THREE.Vector2(q[0], q[1])), V = v2(B), H = D.map(v2); if (THREE.ShapeUtils.isClockWise(V)) V.reverse(); H.forEach(h => { if (!THREE.ShapeUtils.isClockWise(h)) h.reverse(); }); const L = V.concat(...H).map(q => [q.x, q.y]);
  for (const [i, j, k] of THREE.ShapeUtils.triangulateShape(V, H)) P.push(...b(L[i], z1), ...b(L[j], z1), ...b(L[k], z1), ...b(L[i], z0), ...b(L[k], z0), ...b(L[j], z0));
  for (const R of [V, ...H]) R.forEach((q, i) => { const a = [q.x, q.y], c = [R[(i + 1) % R.length].x, R[(i + 1) % R.length].y]; P.push(...b(a, z0), ...b(c, z0), ...b(c, z1), ...b(a, z0), ...b(c, z1), ...b(a, z1)); C.push(...ciara(a, c, z0), ...ciara(a, c, z1), ...b(a, z0), ...b(a, z1)); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); return {plochy: g, ciary: C};
}
const ciara = (a, b, z) => [a[0] * M, a[1] * M, z * M, b[0] * M, b[1] * M, z * M];

export function kresliStropy(c) {
  const {MAT, HRANA} = c, v2d = c.pohlad === '2d'; for (const x of c.V) { if (!x.obrys || !c.viditelny(x.p, x.p.typ)) continue; const id = x.p.id, druh = x.p.typ, vyb = c.vyber(id), zly = c.zle(id) || x.chyby.length > 0, nad = c.nad === id, vrch = x.tvar.vrch;
    if (x.dreva.length) { const T = c.daj(klucDreva(x.dreva), () => tvar(dosky(x))), hrana = vyb ? HRANA.vyberDreva : c.zle(id) ? HRANA.kolizia : nad ? HRANA.nadDreva : HRANA.drevo; if (v2d) c.pridaj(T, vyb ? MAT.vyberVyplne : MAT.vypln, vyb ? HRANA.vyber : hrana, id, x.p, druh, {pod: true}); else c.pridaj(T, vyb ? MAT.vyberPom : MAT.drevo, hrana, id, x.p, druh); }
    if (!v2d && x.otvory && x.typ.zaklop && c.viditelny(x.p, 'opl')) { const D = [x.p.body, x.otvory.map(rozmerOtvoru), vrch, vrch + x.typ.zaklop]; c.pridaj(c.daj('k' + JSON.stringify(D), () => tvar(doska(...D))), vyb ? MAT.vyberPom : MAT.opl, vyb ? HRANA.vyberDreva : HRANA.opl, id, x.p, druh); }
    if (x.plocha) { const {B, z} = x.plocha, [T, kriz] = c.daj('p' + JSON.stringify([B, z]), () => [tvar({plochy: rovina(B, z), ciary: B.flatMap((a, i) => ciara(a, B[(i + 1) % B.length], z))}), tvar({ciary: [...ciara(B[0], B[2], z), ...ciara(B[1], B[3], z)]})]);
      c.pridaj(T, vyb ? MAT.vyberOtvoru : MAT.dvere, vyb ? HRANA.vyber : zly ? HRANA.kolizia : nad ? HRANA.nad : HRANA.otvor, id, x.p, druh); c.pridaj(kriz, null, vyb ? HRANA.vyber : HRANA.symbol, id, x.p, druh); }
    if (v2d && x.popis) { let f = Math.atan2(x.popis.u[1], x.popis.u[0]); if (f > Math.PI / 2 + 1e-6) f -= Math.PI; else if (f <= -Math.PI / 2 + 1e-6) f += Math.PI; const q = {p: [x.popis.p[0] + Math.sin(f) * NAPIS.vp / 2, x.popis.p[1] - Math.cos(f) * NAPIS.vp / 2], t: x.popis.t, vp: NAPIS.vp, u: f, zar: 'stred'}; c.objekt(c.daj('z' + JSON.stringify([q, vrch]), () => textNaPloche(q, vrch + NAPIS.nad, NAPIS.farba))); } }
}
