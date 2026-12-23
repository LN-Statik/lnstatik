// Drevo zo skladieb a opláštenie na ploche: dosky OSB a preglejky po kusoch so škárami (steny, väzníky, stropy, strechy – model/dosky.js), debnenie a obklad, laty a rošty (model/latovanie.js). V pôdoryse len tenká čiara dosky na väzníku (stenu kreslí stena3d.js).
//   Dosky a debnenie = druh „opláštenie“, laty a rošty = druh „laty a rošty“ – oba sa zapínajú v ľavom paneli.
// Vlastník: tento súbor; zvonka kresliOplastenie(c) (c dáva model3d.js).
import * as THREE from '../vendor/three.module.min.js';
import {plochyDosiek, kusyPlochy} from '../model/dosky.js';
import {vrstvySteny} from '../model/oplastenie.js';
import {latySteny, drevoStrechy} from '../model/latovanie.js';
import {vModeli, jeKladena} from '../model/latky.js';
import {doskaVrstvy} from './stena3d.js';
import {dosky} from './doska.js';
import {tvar, klucDreva} from './tvary.js';

const M = 0.001;
// kusy jednej plochy ako jedno teleso: lícové plochy z vypuklých častí, boky a čiary len po obryse kusa
function telesoDosiek({ram: {P, U, V, N}, k0, k1}, kusy) {
  const T = [], C = [], b = ([x, y], k) => [0, 1, 2].map(i => (P[i] + U[i] * x + V[i] * y + N[i] * k) * M), pravotociva = (U[1] * V[2] - U[2] * V[1]) * N[0] + (U[2] * V[0] - U[0] * V[2]) * N[1] + (U[0] * V[1] - U[1] * V[0]) * N[2] > 0, tri = (p, q, r) => pravotociva ? T.push(...p, ...q, ...r) : T.push(...p, ...r, ...q);
  for (const k of kusy) { for (const B0 of k.casti) { const B = THREE.ShapeUtils.area(B0.map(q => new THREE.Vector2(...q))) < 0 ? B0.slice().reverse() : B0; for (let i = 1; i < B.length - 1; i++) { tri(b(B[0], k1), b(B[i], k1), b(B[i + 1], k1)); tri(b(B[0], k0), b(B[i + 1], k0), b(B[i], k0)); } }
    for (const [p, q] of k.hrany) { const e = [q[0] - p[0], q[1] - p[1]], L = Math.hypot(...e) || 1, vnutri = k.casti.some(B => { const m = [(p[0] + q[0]) / 2 - e[1] / L, (p[1] + q[1]) / 2 + e[0] / L]; let d = false; B.forEach((a, i) => { const c = B[(i + 1) % B.length]; if ((a[1] > m[1]) !== (c[1] > m[1]) && m[0] < a[0] + (m[1] - a[1]) * (c[0] - a[0]) / (c[1] - a[1])) d = !d; }); return d; }), [x, y] = vnutri ? [p, q] : [q, p]; tri(b(x, k0), b(y, k0), b(y, k1)); tri(b(x, k0), b(y, k1), b(x, k1)); C.push(...b(p, k0), ...b(q, k0), ...b(p, k1), ...b(q, k1), ...b(p, k0), ...b(p, k1)); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(T, 3)); g.computeVertexNormals(); return {plochy: g, ciary: C};
}
// plochy a drevo zo skladieb sa počítajú raz na zmenu modelu (V je po každej zmene nové pole)
const HOTOVE = new WeakMap(), raz = (V, k, vyrob) => { const Z = HOTOVE.get(V) || HOTOVE.set(V, new Map()).get(V); if (!Z.has(k)) Z.set(k, vyrob()); return Z.get(k); };

export function kresliOplastenie(c) {
  const {MAT, HRANA, V} = c, v2d = c.pohlad === '2d', PRV = new Map(c.prvky.map(p => [p.id, p])), m = {prvky: c.prvky, podlazia: c.podlazia, zadanie: {skladby: c.skladby || []}}, daj = (T, id, p, druh, drevo) => { if (c.uprava && c.uprava.id === p.id) return; const vyb = c.vyber(id); c.pridaj(T, drevo ? (vyb ? MAT.vyberPom : MAT.drevo) : vyb ? MAT.vyberOpl : MAT.opl, vyb ? HRANA.vyberDreva : c.nad(id) ? HRANA.nadDreva : drevo ? HRANA.drevo : HRANA.opl, id, p, druh); };
  if (v2d) { for (const x of V) if (x.p.typ === 'vaznik' && x.p.op && x.tvar && c.viditelny(x.p, 'vaznik')) for (const q of raz(V, 'v' + x.p.id, () => plochyDosiek(m, [x]))) c.pridaj(c.daj('po' + JSON.stringify([q.ram, q.k1, x.tvar.S]), () => tvar({ciary: vPodoryse(q, x.tvar)})), null, HRANA.opl, x.p.id, x.p, 'vaznik'); return; }
  for (const q of raz(V, 'dosky', () => plochyDosiek(m, V))) { const p = PRV.get(q.id); if (p && c.viditelny(p, 'opl')) daj(c.daj('do' + JSON.stringify([q.ram, q.k0, q.k1, q.obrysy, q.diery, q.od, q.f, q.vod, q.v.skara]), () => tvar(telesoDosiek(q, kusyPlochy(q)))), q.id, p, 'opl', false); }
  for (const x of V) { const w = x.p; if (w.typ !== 'stena' || !x.konce) continue; const opl = c.viditelny(w, 'opl'), laty = c.viditelny(w, 'laty'); if (!opl && !laty) continue;
    for (const q of raz(V, 's' + w.id, () => vrstvySteny(x, V, c.skladby)).filter(q => vModeli(q.v.k) && !jeKladena(q.v.k))) { const k = JSON.stringify([w.a, w.b, w.t, w.v, w.otvory, q, c.z(w)]); if (q.v.b) { if (laty) daj(c.daj('j' + k + x.raster, () => tvar(dosky({dreva: latySteny(x, q)}))), w.id, w, 'laty', true); } else if (opl) for (const T of c.daj('l' + k, () => doskaVrstvy(w, q, c.z(w)).map(tvar))) daj(T, w.id, w, 'opl', false); } }
  for (const r of c.prvky) { const s = r.typ === 'strecha' && r.skl && (c.skladby || []).find(q => q.id === r.skl); if (!s) continue; const P = c.pd(r.pd);
    for (const {v, dreva} of raz(V, 'r' + r.id, () => drevoStrechy(r, P.z + P.h + (r.dz || 0), V, s))) { const druh = v.b ? 'laty' : 'opl'; if (dreva.length && !jeKladena(v.k) && c.viditelny(r, druh)) daj(c.daj(klucDreva(dreva), () => tvar(dosky({dreva}))), r.id, r, druh, !!v.b); } }
}
// doska na boku väzníka v pôdoryse: čiara jej vonkajšieho líca a konce
function vPodoryse({ram: {P, U, N}, k0, k1, obrysy}, t) {
  const X = obrysy.flat().map(q => q[0]), z = (t.vrch || Math.max(...t.H.map(q => q[1]))) * M, b = (s, k) => [(P[0] + U[0] * s + N[0] * k) * M, (P[1] + U[1] * s + N[1] * k) * M, z], a = Math.min(...X), e = Math.max(...X); return [...b(a, k1), ...b(e, k1), ...b(a, k0), ...b(a, k1), ...b(e, k0), ...b(e, k1)];
}
