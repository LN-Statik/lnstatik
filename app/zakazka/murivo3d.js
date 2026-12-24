// Murované steny a pomúrnice na ploche: plné hranoly so spoločným obrysom, stena s oknami a dverami má diery bez vnútorných čiar.
// Vlastník: tento súbor; zvonka kresliMurivo(c) (c dáva model3d.js), hranol(B, z0, z1, O) a murivo(k, O, pohlad, paty) → {plochy, ciary} (k = teleso z kolizie.js, O = jeho obrys, paty = [{B, z0, O}] jeho kusy pod podlahou s obrysom), os(w), zber(), plocha(zberač, B, z, hore) – spoločné pre stena3d.js.
import * as THREE from '../vendor/three.module.min.js';
import {odcitaj, jednotkovy, kolmy, plus, skalar, vektorovy, orez} from '../model/rovina.js';
import {useky, podlaPolohy} from '../model/otvory.js';
import {obrys, obrysyTelies} from '../model/obrys.js';
import {tvar} from './tvary.js';
import {osiDosky} from './doska.js';

const M = 0.001, E = 0.5;
// miesto bodu v doske pre kresbu dreva (povrchy.js) – pomúrnica ide po najdlhšej hrane pôdorysu
function drevoHranola(g, B, z0, z1) { const f = osiDosky({B: B.map(([x, y]) => [x, y]), k0: z0, k1: z1, ram: {P: [0, 0, 0], U: [1, 0, 0], V: [0, 1, 0], N: [0, 0, 1]}}), A = g.attributes.position.array, D = []; for (let i = 0; i < A.length; i += 3) D.push(...f([A[i] / M, A[i + 1] / M, A[i + 2] / M])); g.setAttribute('drevo', new THREE.Float32BufferAttribute(D, 4)); return g; }
const geo = P => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); return g; };
export const os = w => { const u = jednotkovy(odcitaj(w.b, w.a)), n = kolmy(u); return {u, n, s: p => skalar(odcitaj(p, w.a), u), bod: (s, k) => plus(plus(w.a, u, s), n, k)}; };
// zberač trojuholníkov a čiar v mm
export function zber() { const P = [], C = [], b = ([x, y, z]) => [x * M, y * M, z * M], tri = (p, q, r) => P.push(...b(p), ...b(q), ...b(r));
  return {P, C, tri, ciara: (p, q) => C.push(...b(p), ...b(q)), stvorec: (p, q, r, s) => { tri(p, q, r); tri(p, r, s); }, hotovo: () => ({plochy: geo(P), ciary: C})}; }
export const plocha = (Z, B, z, hore) => { if (B.length < 3) return; const V = B.map(q => new THREE.Vector2(q[0], q[1])); for (let [i, j, k] of THREE.ShapeUtils.triangulateShape(V, [])) { if ((THREE.ShapeUtils.area([V[i], V[j], V[k]]) < 0) === hore) [j, k] = [k, j]; Z.tri([...B[i], z], [...B[j], z], [...B[k], z]); } };
const pas = (w, B, s0, s1) => { const {u} = os(w), o = skalar(w.a, u); return orez(orez(B, u[0], u[1], -(o + s1)), -u[0], -u[1], o + s0); };

// zvislý hranol: pôdorys B (mm, vypuklý), od z0 po z1 (mm); každá plocha samostatne = ostré hrany.
// O = spoločný obrys so susednými telesami {hrany, rohy}: boky a čiary len na vonkajších častiach hrán, zvislé čiary len v rohoch obrysu; pri telesách rôznej výšky navyše {horne, dolne (hrany hore a dole), zvisle: [[bod, od, do]…]} (beton3d.js).
// Vracia {plochy: geometria, ciary: súradnice čiar hrán}.
export function hranol(B, z0, z1, O) {
  const P = [], C = [], tri = (...V) => V.forEach(([x, y, z]) => P.push(x * M, y * M, z * M)), ciara = (a, b) => C.push(a[0] * M, a[1] * M, a[2] * M, b[0] * M, b[1] * M, b[2] * M);
  // plochy vždy lícom von (21. 12.: telesá stien idú v smere hodín – plochy boli otočené dnu, plné teleso vyzeralo priehľadne)
  const V = B.map(([x, y]) => new THREE.Vector2(x, y)), protiHod = THREE.ShapeUtils.area(V) > 0;      // vrch a spodok – aj nevypuklý (koniec v uzle)
  for (let [i, j, k] of THREE.ShapeUtils.triangulateShape(V, [])) { if (THREE.ShapeUtils.area([V[i], V[j], V[k]]) < 0) [j, k] = [k, j]; tri([...B[i], z1], [...B[j], z1], [...B[k], z1]); tri([...B[i], z0], [...B[k], z0], [...B[j], z0]); }
  for (const [a, b] of O.dolne || O.hrany) ciara([...a, z0], [...b, z0]); for (const [a, b] of O.horne || O.hrany) ciara([...a, z1], [...b, z1]);
  for (let [a, b] of O.hrany) { if (!protiHod) [a, b] = [b, a]; tri([...a, z0], [...b, z0], [...b, z1]); tri([...a, z0], [...b, z1], [...a, z1]); }
  for (const [r, d, h] of O.zvisle || O.rohy.map(r => [r, z0, z1])) ciara([...r, d], [...r, h]);
  const plochy = new THREE.BufferGeometry(); plochy.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); plochy.computeVertexNormals();      // bez zdieľaných bodov – rohy ostré
  return {plochy, ciary: C};
}

// murovaná stena s otvormi. 2D: rez stenou – otvory ju prerušia, na ostení je čiara; 3D: celé teleso s dierami a ostením. Bez dosky pokračuje pod podlahu až po základ (stojiNa.js): v úrovni podlahy je to stále jeden múr bez čiary a bez plochy vnútri, len pod dverami vidno prah.
export function murivo(k, O, pohlad, paty = []) {
  const Z = zber(), {w, B, z0, z1} = k, {u, s, bod} = os(w), S = B.map(s), od = Math.min(...S), po = Math.max(...S), h = w.t / 2, D = podlaPolohy(w).map(o => ({s0: Math.max(od, o.s), s1: Math.min(po, o.s + o.w), d: z0 + o.p, h: Math.min(z1, z0 + o.p + o.h), dole: o.p <= 0})).filter(o => o.s1 - o.s0 > E && o.h > o.d), proti = THREE.ShapeUtils.area(B.map(q => new THREE.Vector2(q[0], q[1]))) > 0;
  const pozdlz = ([a, b]) => Math.abs(vektorovy(jednotkovy(odcitaj(b, a)), u)) < 0.02, stena = (a, b, d, v) => { if (!proti) [a, b] = [b, a]; Z.stvorec([...a, d], [...b, d], [...b, v], [...a, v]); }, na = (a, b, x) => { const p = s(a), q = s(b); return plus(a, odcitaj(b, a), (x - p) / ((q - p) || 1)); };
  if (pohlad === '2d') { const U = useky(w, od, po); for (const [p, q] of U) { plocha(Z, pas(w, B, p, q), z1, true); for (const x of [p, q]) if (x > od + E && x < po - E) Z.ciara([...bod(x, -h), z1], [...bod(x, h), z1]); }
    for (const e of O.hrany) { if (!pozdlz(e)) { Z.ciara([...e[0], z1], [...e[1], z1]); continue; } const [p, q] = [s(e[0]), s(e[1])]; for (const [c, d] of U) { const x = Math.max(Math.min(p, q), c), y = Math.min(Math.max(p, q), d); if (y - x > E) Z.ciara([...na(...e, x), z1], [...na(...e, y), z1]); } }
    return Z.hotovo(); }
  const dvere = D.filter(o => o.dole), P = paty.map(q => { const S = q.B.map(s); return {...q, s0: Math.min(...S), s1: Math.max(...S)}; }), naPate = x => { const m = Math.max(od + 1, Math.min(po - 1, x)); return P.some(q => q.s0 < m && q.s1 > m); }, dole = [...dvere, ...P].reduce((U, o) => U.flatMap(([p, q]) => o.s0 >= q || o.s1 <= p ? [[p, q]] : [[p, o.s0], [o.s1, q]].filter(([x, y]) => y - x > E)), [[od, po]]);
  plocha(Z, B, z1, true); for (const [p, q] of dole) plocha(Z, pas(w, B, p, q), z0, false);
  for (const e of O.hrany) { const [a, b] = e; Z.ciara([...a, z1], [...b, z1]); if (!pozdlz(e)) { if (!naPate((s(a) + s(b)) / 2)) Z.ciara([...a, z0], [...b, z0]); stena(a, b, z0, z1); continue; }
    // líc steny: polia medzi zlomami otvorov, v každom výšky, ktoré otvor nezaberá; čiary len po obryse a okolo otvorov
    const p = s(a), q = s(b), lo = Math.min(p, q), hi = Math.max(p, q), X = [lo, hi, ...[...D, ...P].flatMap(o => [o.s0, o.s1]).filter(x => x > lo && x < hi)].sort((x, y) => p < q ? x - y : y - x);
    for (let i = 1; i < X.length; i++) { if (Math.abs(X[i] - X[i - 1]) < E) continue; const m = (X[i] + X[i - 1]) / 2, c = na(a, b, X[i - 1]), d = na(a, b, X[i]), V = D.filter(o => o.s0 < m && o.s1 > m).sort((x, y) => x.d - y.d); let z = z0; for (const o of V) { if (o.d > z) stena(c, d, z, o.d); z = Math.max(z, o.h); } if (z < z1) stena(c, d, z, z1); if (!V.some(o => o.dole) && !naPate(m)) Z.ciara([...c, z0], [...d, z0]); }
    for (const o of D) { if (o.s0 < lo - E || o.s1 > hi + E) continue; const c = na(a, b, o.s0), d = na(a, b, o.s1); Z.ciara([...c, o.d], [...c, o.h]); Z.ciara([...d, o.d], [...d, o.h]); Z.ciara([...c, o.h], [...d, o.h]); if (!o.dole) Z.ciara([...c, o.d], [...d, o.d]); } }
  for (const o of D) { const [a, b, c, d] = [bod(o.s0, -h), bod(o.s0, h), bod(o.s1, h), bod(o.s1, -h)];      // ostenie: plochy smerujú do otvoru
    Z.stvorec([...a, o.d], [...b, o.d], [...b, o.h], [...a, o.h]); Z.stvorec([...c, o.d], [...d, o.d], [...d, o.h], [...c, o.h]); Z.stvorec([...a, o.h], [...b, o.h], [...c, o.h], [...d, o.h]); if (!o.dole) Z.stvorec([...a, o.d], [...d, o.d], [...c, o.d], [...b, o.d]);
    for (const [p, q] of [[a, b], [d, c]]) { Z.ciara([...p, o.h], [...q, o.h]); Z.ciara([...p, o.d], [...q, o.d]); } }
  for (const r of O.rohy) Z.ciara([...r, z0], [...r, z1]);
  for (const q of P) { plocha(Z, q.B, q.z0, false); for (const [a, b, d, v] of q.O.boky) stena(a, b, d, v); for (const [a, b] of q.O.dolne) Z.ciara([...a, q.z0], [...b, q.z0]); for (const [r, d, v] of q.O.zvisle) Z.ciara([...r, d], [...r, v]);
    for (const o of dvere) { const [x, y] = [Math.max(o.s0, q.s0), Math.min(o.s1, q.s1)]; if (y - x <= E) continue; plocha(Z, pas(w, B, x, y), z0, true); for (const b of [-h, h]) Z.ciara([...bod(x, b), z0], [...bod(y, b), z0]); } }
  return Z.hotovo();
}

// spoločný obrys len pri stenách (súvislé murivo); pomúrnica má každý kus s vlastným obrysom – v rohu vidno, ako je rozdelená (22. 12. používateľ)
export function kresliMurivo(c) {
  const {MAT, HRANA} = c, G = new Map(); for (const k of c.telesa) { if (k.druh !== 'stena' && k.druh !== 'pom' || !c.viditelny(k.w, k.druh)) continue; const kl = k.sam || k.druh === 'pom' ? k.id : [k.druh, k.w.pd, k.z0, k.z1].join('|'); (G.get(kl) || G.set(kl, []).get(kl)).push(k); }
  // päty stien (bez dosky pod podlahou) majú vlastný spoločný obrys: sused, ktorý na základe nestojí, ich nezakrýva
  const paty = k => (k.casti || []).filter(q => q.pata), obrysP = L => c.daj('p' + JSON.stringify(L.map(q => [q.B, q.z0, q.z1])), () => ({O: obrysyTelies(L)})).O, W = c.pohlad === '2d' ? [] : [...G.values()].flat().flatMap(k => paty(k).map(q => ({...q, id: k.id}))), OW = W.length ? obrysP(W) : [];
  for (const K of G.values()) { const B = K.map(k => k.B), O = c.daj('o' + JSON.stringify(B), () => ({O: obrys(B)})).O;
    K.forEach((k, i) => { const vyb = c.vyber(k.id), pom = k.druh === 'pom', o = vyb ? obrys([k.B])[0] : O[i];      // vybratá stena celá (aj šikmá hrana pokosu), inak spoločný obrys
      const jeho = W.length ? paty(k) : [], P = jeho.length ? vyb ? jeho.map((q, i) => ({...q, O: obrysP(jeho)[i]})) : W.flatMap((q, i) => q.id === k.id ? [{...q, O: OW[i]}] : []) : [];
      const T = c.daj('m' + JSON.stringify([k.B, k.z0, k.z1, o, k.casti ? [k.w, c.pohlad, P] : 0]), () => { const t = tvar(k.casti ? murivo(k, o, c.pohlad, P) : hranol(k.B, k.z0, k.z1, o)); if (k.druh === 'pom') drevoHranola(t.plochy, k.B, k.z0, k.z1); return t; });
      c.pridaj(T, pom ? (vyb ? MAT.vyberPom : MAT.pom) : MAT[(vyb ? 'vyber-' : '') + 'stena-' + k.w.mat] || MAT[(vyb ? 'vyber-' : '') + 'stena'], vyb ? (pom && c.pohlad !== '2d' ? HRANA.vyberDreva : HRANA.vyber) : c.zle(k.id) ? HRANA.kolizia : c.nad(k.id) ? HRANA.nad : HRANA[k.druh], k.id, k.w, k.druh); }); }      // plná pomúrnica má v 3D len viditeľné hrany
}
