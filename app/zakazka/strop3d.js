// Strop a otvory v strope na ploche: v 3D plné stropnice, v pôdoryse priesvitné (steny pod nimi ostanú vidno a dajú sa vybrať) s nápisom prierez / raster pozdĺž stropníc; otvor je plocha s krížom.
// Záklop (dosky na stropniciach) kreslí oplastenie3d.js.
// Vlastník: tento súbor; zvonka kresliStropy(c) – c dáva model3d.js (rovnaké ako pre steny, stena3d.js). Kreslí každý prvok s vlastným obrysom alebo plochou (prvky.js).
import * as THREE from '../vendor/three.module.min.js';
import {dosky} from './doska.js';
import {PISMO} from './popisy3d.js';
import {popisStropu} from '../model/znackyPrvkov.js';
import {tvar, klucDreva} from './tvary.js';

const M = 0.001;
const rovina = (B, z) => { const g = new THREE.BufferGeometry(), I = []; for (let i = 1; i < B.length - 1; i++) I.push(0, i, i + 1); g.setAttribute('position', new THREE.Float32BufferAttribute(B.flatMap(([x, y]) => [x * M, y * M, z * M]), 3)); g.setIndex(I); g.computeVertexNormals(); return g; };
const ciara = (a, b, z) => [a[0] * M, a[1] * M, z * M, b[0] * M, b[1] * M, z * M];

export function kresliStropy(c) {
  const {MAT, HRANA} = c, v2d = c.pohlad === '2d'; for (const x of c.V) { if (!x.obrys || !c.viditelny(x.p, x.p.typ)) continue; const id = x.p.id, druh = x.p.typ, vyb = c.vyber(id), zly = c.zle(id) || x.chyby.length > 0, nad = c.nad(id), vrch = x.tvar.vrch;
    if (x.dreva.length) { const T = c.daj(klucDreva(x.dreva), () => tvar(dosky(x))), hrana = vyb ? HRANA.vyberDreva : c.zle(id) ? HRANA.kolizia : nad ? HRANA.nadDreva : HRANA.drevo; if (v2d) c.pridaj(T, vyb ? MAT.vyberVyplne : MAT.vypln, vyb ? HRANA.vyber : hrana, id, x.p, druh, {pod: true}); else c.pridaj(T, vyb ? MAT.vyberPom : MAT.drevo, hrana, id, x.p, druh); }
    if (x.plocha) { const {B, z} = x.plocha, [T, kriz] = c.daj('p' + JSON.stringify([B, z]), () => [tvar({plochy: rovina(B, z), ciary: B.flatMap((a, i) => ciara(a, B[(i + 1) % B.length], z))}), tvar({ciary: [...ciara(B[0], B[2], z), ...ciara(B[1], B[3], z)]})]);
      c.pridaj(T, vyb ? MAT.vyberOtvoru : MAT.otvorStropu, vyb ? HRANA.vyber : zly ? HRANA.kolizia : nad ? HRANA.nad : HRANA.otvor, id, x.p, druh); c.pridaj(kriz, null, vyb ? HRANA.vyber : HRANA.symbol, id, x.p, druh); }
    const q = v2d && popisStropu(x, {vp: PISMO}); if (q) c.popisy.push({q, z: vrch, pd: c.pd(x.p.pd)}); }
}
