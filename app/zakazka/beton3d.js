// Časti murovanej stavby na ploche: veniec a preklady v stene, základy (pás, múrik, pätka, doska) a murovaný strop.
//   3D: plné telesá, strop priesvitný ako steny (drevo nad ním a pod ním ostane vidno). 2D: čo je nad rezom alebo pod podlahou, je čiarkovaný obrys; klik na dosku a strop prepadne na to, čo je pod nimi.
// Vlastník: tento súbor; zvonka kresliBeton(c) – c dáva model3d.js (c.murivo = telesaMuriva, c.telesa = telesaModelu).
import * as THREE from '../vendor/three.module.min.js';
import {obrys} from '../model/obrys.js';
import {plocha, orez, odcitaj, jednotkovy, skalar} from '../model/rovina.js';
import {poleNosnikov} from '../model/stropDoska.js';
import {hranol, zber} from './murivo3d.js';
import {PISMO} from './popisy3d.js';
import {tvar} from './tvary.js';

const DNU = 3, SIRKA_NOSNIKA = 160, DRUH = {dt: 'zaklad'};      // mm: veniec a preklad kúsok pod povrchom steny (plochy sa nebijú); šírka keramického nosníka
// vypuklý obrys zmenšený o d
function dnu(B, d) { const zn = plocha(B) > 0 ? 1 : -1; return B.reduce((Q, P, i) => { const e = jednotkovy(odcitaj(B[(i + 1) % B.length], P)), n = [e[1] * zn, -e[0] * zn]; return Q.length < 3 ? Q : orez(Q, n[0], n[1], -(skalar(P, n) - d)); }, B); }
// hranol s dierami: každá slučka má svoje boky
function doska({B, diery = [], z0, z1}) {
  const Z = zber(), S = [plocha(B) > 0 ? B : [...B].reverse(), ...diery.map(D => plocha(D) < 0 ? D : [...D].reverse())], V = S.map(L => L.map(q => new THREE.Vector2(q[0], q[1]))), W = S.flat();
  for (const [i, j, k] of THREE.ShapeUtils.triangulateShape(V[0], V.slice(1))) { const kladny = (W[j][0] - W[i][0]) * (W[k][1] - W[i][1]) - (W[j][1] - W[i][1]) * (W[k][0] - W[i][0]) > 0, [a, b, c] = kladny ? [i, j, k] : [i, k, j]; Z.tri([...W[a], z1], [...W[b], z1], [...W[c], z1]); Z.tri([...W[a], z0], [...W[c], z0], [...W[b], z0]); }
  for (const L of S) L.forEach((a, i) => { const b = L[(i + 1) % L.length]; Z.stvorec([...a, z0], [...b, z0], [...b, z1], [...a, z1]); Z.ciara([...a, z0], [...b, z0]); Z.ciara([...a, z1], [...b, z1]); Z.ciara([...a, z0], [...a, z1]); }); return Z.hotovo();
}
const ciary = (H, z) => H.flatMap(([a, b]) => [...a, z, ...b, z]).map(v => v * 0.001), obvod = B => B.map((a, i) => [a, B[(i + 1) % B.length]]);

export function kresliBeton(c) {
  const {MAT, HRANA} = c, v2d = c.pohlad === '2d', hrana = (id, zaklad) => c.vyber(id) ? HRANA.vyber : c.zle(id) ? HRANA.kolizia : c.nad(id) ? HRANA.nad : zaklad;
  // veniec, preklady, pásy a múriky pod stenami: rovnaké vedľa seba majú spoločný obrys (veniec je súvislý, v rohu nemá čiaru)
  const G = new Map(); for (const k of c.murivo) { const druh = DRUH[k.druh] || k.druh; if (!c.viditelny(k.w, druh) || v2d && (k.druh === 'dt' || k.druh === 'veniec' && !k.w.ven.iz)) continue; const kl = [k.druh, k.w.pd, k.z0, k.z1, k.druh === 'preklad' ? k.w.id + k.o : ''].join('|'); (G.get(kl) || G.set(kl, []).get(kl)).push(k); }
  for (const K of G.values()) { const B = K.map(k => k.B), O = c.daj('b' + JSON.stringify(B), () => ({O: obrys(B)})).O, vStene = K[0].druh === 'veniec' || K[0].druh === 'preklad';
    K.forEach((k, i) => { const druh = DRUH[k.druh] || k.druh, id = k.w.id, vyb = c.vyber(id), T = v2d ? c.daj('c' + JSON.stringify([O[i].hrany, k.z1]), () => tvar({ciary: ciary(O[i].hrany, k.z1)})) : c.daj('h' + JSON.stringify([k.B, k.z0, k.z1, O[i], vStene]), () => tvar(hranol(vStene ? dnu(k.B, DNU) : k.B, k.z0, k.z1 - (vStene ? DNU : 0), O[i])));
      c.pridaj(T, vyb ? MAT.vyberPom : MAT[k.mat], hrana(id, v2d ? HRANA.zaRezom : HRANA[k.mat]), id, k.w, druh, k.o ? {cast: k.w.id + ':' + k.o} : {}); }); }
  for (const k of c.telesa) { if (k.druh !== 'patka' && k.druh !== 'zdoska' && k.druh !== 'sdoska' || !c.viditelny(k.w, k.druh)) continue; const strop = k.druh === 'sdoska', vyb = c.vyber(k.id), kl = JSON.stringify([k.B, k.diery, k.z0, k.z1]);
    if (!v2d) { c.pridaj(c.daj('s' + kl, () => tvar(doska(k))), strop ? (vyb ? MAT.vyber : MAT.stena) : vyb ? MAT.vyberPom : MAT.beton, hrana(k.id, strop ? HRANA.stena : HRANA.beton), k.id, k.w, k.druh); continue; }
    const T = c.daj('d' + kl, () => { const D = doska({...k, z0: k.z1 - 1}), S = [k.B, ...(k.diery || [])]; return tvar({plochy: D.plochy, ciary: ciary(S.flatMap(obvod), k.z1)}); }); c.pridaj(T, vyb ? MAT.vyber : MAT.nenapadna, hrana(k.id, HRANA.zaRezom), k.id, k.w, k.druh, {pod: true});
    if (strop) popisStropu(c, k); }
}
// murovaný strop v pôdoryse: osi keramických nosníkov a nápis
function popisStropu(c, k) {
  const p = k.w, N = c.daj('n' + JSON.stringify([p, k.diery, c.telesa.filter(t => t.druh === 'stena' && t.w.pd === p.pd).map(t => t.B)]), () => ({N: poleNosnikov(p, c.prvky).nosniky})).N, u = p.u * Math.PI / 180, n = [-Math.sin(u), Math.cos(u)], h = SIRKA_NOSNIKA / 2;
  if (N.length) c.pridaj(c.daj('o' + JSON.stringify([N, k.z1]), () => tvar({ciary: ciary(N.flatMap(({A, B}) => [h, -h].map(d => [[A[0] + n[0] * d, A[1] + n[1] * d], [B[0] + n[0] * d, B[1] + n[1] * d]])), k.z1)})), null, c.HRANA.symbol, k.id, p, 'sdoska');
  const X = k.B.reduce((s, q) => [s[0] + q[0] / k.B.length, s[1] + q[1] / k.B.length], [0, 0]), t = p.d === 'ker' ? 'keramický strop ' + p.v : 'ŽB doska ' + p.v, f = u > Math.PI / 2 + 1e-6 ? u - Math.PI : u; c.popisy.push({q: {t, p: [X[0] + Math.sin(f) * PISMO / 2, X[1] - Math.cos(f) * PISMO / 2], u: f, vp: PISMO, zar: 'stred'}, z: k.z1, pd: c.pd(p.pd)});
}
