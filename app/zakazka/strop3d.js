// Strop a otvory v strope na ploche: v 3D plné stropnice, v pôdoryse priesvitné (steny pod nimi ostanú vidno a dajú sa vybrať) s nápisom prierez / raster pozdĺž stropníc; otvor je plocha s krížom.
// Vlastník: tento súbor; zvonka kresliStropy(c) – c dáva model3d.js (rovnaké ako pre steny, stena3d.js). Kreslí každý prvok s vlastným obrysom alebo plochou (prvky.js).
import * as THREE from '../vendor/three.module.min.js';
import {dosky} from './doska.js';
import {textNaPloche} from './text3d.js';

const M = 0.001, NAPIS = {vp: 220, farba: 0xD9C6A3, nad: 100};
const rovina = (B, z) => { const g = new THREE.BufferGeometry(), I = []; for (let i = 1; i < B.length - 1; i++) I.push(0, i, i + 1); g.setAttribute('position', new THREE.Float32BufferAttribute(B.flatMap(([x, y]) => [x * M, y * M, z * M]), 3)); g.setIndex(I); g.computeVertexNormals(); return g; };
const ciara = (a, b, z) => [a[0] * M, a[1] * M, z * M, b[0] * M, b[1] * M, z * M];

export function kresliStropy(c) {
  const {MAT, HRANA} = c, v2d = c.pohlad === '2d'; for (const x of c.V) { if (!x.obrys || !c.viditelny(x.p, x.p.typ)) continue; const id = x.p.id, vyb = c.vyber(id), zly = c.zle(id) || x.chyby.length > 0, nad = c.nad === id;
    if (x.dreva.length) { const {plochy, ciary} = dosky(x), hrana = vyb ? HRANA.vyberDreva : c.zle(id) ? HRANA.kolizia : nad ? HRANA.nadDreva : HRANA.drevo; if (v2d) c.pridaj(plochy, vyb ? MAT.vyberVyplne : MAT.vypln, vyb ? HRANA.vyber : hrana, id, ciary, x.p, x.p.typ, true); else c.pridaj(plochy, vyb ? MAT.vyberPom : MAT.drevo, hrana, id, ciary, x.p, x.p.typ); }
    if (x.plocha) { const {B, z} = x.plocha, hrana = vyb ? HRANA.vyber : zly ? HRANA.kolizia : nad ? HRANA.nad : HRANA.otvor; c.pridaj(rovina(B, z), vyb ? MAT.vyberOtvoru : MAT.dvere, hrana, id, B.flatMap((a, i) => ciara(a, B[(i + 1) % B.length], z)), x.p, x.p.typ); c.pridaj(null, null, vyb ? HRANA.vyber : HRANA.symbol, id, [...ciara(B[0], B[2], z), ...ciara(B[1], B[3], z)], x.p, x.p.typ); }
    if (v2d && x.popis) { let f = Math.atan2(x.popis.u[1], x.popis.u[0]); if (f > Math.PI / 2 + 1e-6) f -= Math.PI; else if (f <= -Math.PI / 2 + 1e-6) f += Math.PI; c.text(textNaPloche({p: [x.popis.p[0] + Math.sin(f) * NAPIS.vp / 2, x.popis.p[1] - Math.cos(f) * NAPIS.vp / 2], t: x.popis.t, vp: NAPIS.vp, u: f, zar: 'stred'}, x.tvar.vrch + NAPIS.nad, NAPIS.farba)); } }
}
