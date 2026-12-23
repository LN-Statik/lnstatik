// Strešné roviny na ploche: naznačená plocha a hrany rovín (odkvap, hrebeň, nárožie, úžľabie); každá plocha sa dá vybrať samostatne. V 3D aj laty, kontralaty a debnenie zo skladby strechy (model/latovanie.js).
// Vlastník: tento súbor; zvonka kresliStrechy(c) (c dáva model3d.js).
import * as THREE from '../vendor/three.module.min.js';
import {obrys} from '../model/obrys.js';
import {plochyStrechy, idPlochy} from '../model/strecha.js';
import {drevoStrechy} from '../model/latovanie.js';
import {dosky} from './doska.js';
import {tvar, klucDreva} from './tvary.js';
import {lomena} from './ciary.js';
import {NEPLATNA} from './krov3d.js';

const M = 0.001, POD_DREVO = 60;      // mm; v pôdoryse je hrana strechy kúsok pod vrchom dreva, inak by naň kreslila čiaru
// rovinný vypuklý mnohouholník v priestore (mm)
function plosa(B) {
  const P = B.flatMap(([x, y, z]) => [x * M, y * M, z * M]), I = []; for (let i = 1; i < B.length - 1; i++) I.push(0, i, i + 1);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}
// kúsky jednej roviny majú spoločný obrys – čiary len na hranách rovín, nie medzi kúskami → [{plochy, ciary, hrana}] | null (neplatný obrys)
function casti(s, z, dole) {
  const R = plochyStrechy(s, z), G = new Map(); if (R.chyba) return null; for (const f of R.plochy) (G.get(f.hrana) || G.set(f.hrana, []).get(f.hrana)).push(f);
  return [...G.values()].flatMap(F => { const O = obrys(F.map(f => f.body.map(p => [p[0], p[1]]))); return F.map((f, i) => { const v = q => [q[0] * M, q[1] * M, (f.rov[0] * q[0] + f.rov[1] * q[1] + f.rov[2] - dole) * M]; return Object.assign(tvar({plochy: plosa(f.body), ciary: O[i].hrany.flatMap(([a, b]) => [...v(a), ...v(b)])}), {hrana: f.hrana}); }); });
}

// drevo zo skladby sa počíta raz na zmenu modelu (V je po každej zmene nové pole)
const HOTOVE = new WeakMap();
const zoSkladby = (r, z, V, s) => { const M = HOTOVE.get(V) || HOTOVE.set(V, new Map()).get(V); return M.get(r.id) || M.set(r.id, drevoStrechy(r, z, V, s)).get(r.id); };

export function kresliStrechy(c) {
  const {MAT, HRANA} = c, dole = c.pohlad === '2d' ? POD_DREVO : 0;
  if (c.pohlad !== '2d') for (const r of c.prvky) { const s = r.typ === 'strecha' && r.skl && (c.skladby || []).find(q => q.id === r.skl); if (!s) continue; const P = c.pd(r.pd), vyb = c.vyber(r.id), nad = c.nad(r.id);
    for (const {v, dreva} of zoSkladby(r, P.z + P.h + (r.dz || 0), c.V, s)) { const druh = v.b ? 'laty' : 'opl'; if (dreva.length && c.viditelny(r, druh)) c.pridaj(c.daj(klucDreva(dreva), () => tvar(dosky({dreva}))), vyb ? MAT.vyberPom : v.b ? MAT.drevo : MAT.opl, vyb ? HRANA.vyberDreva : nad ? HRANA.nadDreva : v.b ? HRANA.drevo : HRANA.opl, r.id, r, druh); } }
  for (const s of c.prvky) { if (s.typ !== 'strecha' || !c.viditelny(s, 'strecha')) continue; const P = c.pd(s.pd), z = P.z + P.h + (s.dz || 0), L = c.daj('s' + JSON.stringify([s, z, dole]), () => casti(s, z, dole));
    if (!L) { c.objekt(lomena(s.body.map(b => new THREE.Vector3(b[0] * M, b[1] * M, z * M)), NEPLATNA, 998, true)); continue; }      // neplatný obrys (pri úprave): červený obrys namiesto zmiznutej strechy
    const cela = c.vyber(s.id); L.forEach(T => { const id = idPlochy(s, T.hrana), vyb = cela || c.vyber(id);      // plocha je samostatne vyberateľná časť strechy
      c.pridaj(T, vyb ? MAT.vyberStrechy : MAT.strecha, vyb ? HRANA.vyber : c.nad(s.id) || c.nad(id) ? HRANA.nad : HRANA.strecha, id, s, 'strecha', {strecha: true}); }); }
}
