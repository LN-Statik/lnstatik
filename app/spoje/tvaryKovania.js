// Ako vyzerá kovanie v 3D: diel z výsledku výpočtu rozloží na hotové tvary a ich polohy v priestore. Rovnaké tvary kreslí plocha naraz (plocha.js).
//   Diel má začiatok o a smery y, z (x = y × z): uholník o = kút, y po prvom dreve, z po druhom · spojka o = ohyb, y hore, z od prvého dreva, m = líce druhého · strmeň o = stred dna, y hore, z po dreve · pás o = stred, y po páse, z von · pätka o = stred dna, y hore · skrutka, kotva, svorník o = hlava, y dnu, l dĺžka.
// Vlastník: tento súbor; zvonka kusyKovania(diel výsledku) → [{k (kľúč tvaru), M (Matrix4, m)}…], tvarKovania(k) → geometria (m; spoločná pre všetky projekty).
import * as THREE from '../vendor/three.module.min.js';
import {diel} from './diely.js';

const HR = 2.5, STRAN = 14, USKO = 32, SEDLO = 60;      // mm: hrúbka plechu, uško strmeňa, dĺžka jeho dna; STRAN = koľkouholník je guľatina
// zvislý hranol: obrys B v dvoch osiach, od – do v tretej (osi = poradie súradníc)
function hranol(P, B, od, po, osi) {
  const v = ([a, b], c) => { const q = [0, 0, 0]; q[osi[0]] = a; q[osi[1]] = b; q[osi[2]] = c; return q; }, troj = (a, b, c) => P.push(...a, ...b, ...c), n = B.length;
  for (let i = 1; i < n - 1; i++) { troj(v(B[0], po), v(B[i], po), v(B[i + 1], po)); troj(v(B[0], od), v(B[i + 1], od), v(B[i], od)); }
  B.forEach((a, i) => { const b = B[(i + 1) % n]; troj(v(a, od), v(b, od), v(b, po)); troj(v(a, od), v(b, po), v(a, po)); });
}
const obd = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]], kruh = (r, n = STRAN) => Array.from({length: n}, (_, i) => [r * Math.cos(i * 2 * Math.PI / n), r * Math.sin(i * 2 * Math.PI / n)]);
const XY = [0, 1, 2], XZ = [0, 2, 1], ZY = [2, 1, 0], valec = (P, r, od, po, n) => hranol(P, kruh(r, n), od, po, XZ);
const TVARY = {
  uholnik(P, {a, b, w}) { const x = w / 2, r = Math.min(26, a / 3); hranol(P, obd(-x, x, 0, a), 0, HR, XY); hranol(P, obd(-x, x, HR, b), 0, HR, XZ); hranol(P, [[HR, HR], [HR + r, HR], [HR, HR + r]], -4, 4, ZY); },
  plech(P, {w, h}) { hranol(P, obd(0, w, 0, h), 0, HR, ZY); },      // polovica krokvovej spojky: od ohybu po výške y a do šírky z
  strmen(P, {w, h}) { const x = w / 2; hranol(P, obd(-x, x, 0, SEDLO), -HR, 0, XZ); for (const s of [-1, 1]) { hranol(P, [[0, 0], [SEDLO, 0], [SEDLO, h * 0.55], [0, h]], s < 0 ? -x - HR : x, s < 0 ? -x : x + HR, ZY); hranol(P, s < 0 ? obd(-x - USKO, -x, 0, h) : obd(x, x + USKO, 0, h), 0, HR, XY); } },
  pas(P, {l, w}) { hranol(P, obd(-w / 2, w / 2, -l / 2, l / 2), 0, HR, XY); },
  patka(P, {w, h}) { const x = w / 2; hranol(P, obd(-x - USKO, x + USKO, -x, x), 0, 5, XZ); for (const s of [-1, 1]) hranol(P, obd(-35, 35, 5, h), s < 0 ? -x - 4 : x, s < 0 ? -x : x + 4, ZY); },
  skrutka(P, {p, l}) { valec(P, p * 0.5, 0, l); valec(P, p * 1.1, -HR, 0.5); },
  kotva(P, {p, l}) { valec(P, p * 0.5, -18, l); valec(P, p * 1.5, -3, 0); valec(P, p * 0.95, -13, -3, 6); },
  svornik(P, {p, l}) { valec(P, p * 0.5, -10, l - 6); for (const [a, b] of [[-3, 0], [l - 23, l - 20]]) valec(P, p * 1.9, a, b); for (const [a, b] of [[-12, -3], [l - 20, l - 9]]) valec(P, p * 0.9, a, b, 6); },
};
const HOTOVE = new Map();
export function tvarKovania(k) {
  let g = HOTOVE.get(k); if (g) return g; const [t, x] = JSON.parse(k), P = []; TVARY[t](P, x); g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P.map(v => v * 0.001), 3)); g.computeVertexNormals(); g.userData.spolocna = true; HOTOVE.set(k, g); return g;
}
const v3 = v => new THREE.Vector3(...v);
// kolmica na smer tyče: hociktorá
const kolmo = y => { const v = Math.abs(y.z) < 0.9 ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(1, 0, 0); return v.addScaledVector(y, -v.dot(y)).normalize(); };
function poloha(o, y, z) { const Y = v3(y).normalize(), Z = z ? v3(z).normalize() : kolmo(Y), X = new THREE.Vector3().crossVectors(Y, Z).normalize(); return new THREE.Matrix4().makeBasis(X, Y, Z).setPosition(o[0] * 0.001, o[1] * 0.001, o[2] * 0.001); }
export function kusyKovania(d) {
  const x = diel(d.d), k = (t, r) => JSON.stringify([t, r]); if (d.t === 'uholnik') return [{k: k('uholnik', {a: x.a, b: x.b, w: x.w}), M: poloha(d.o, d.y, d.z)}]; if (d.t === 'pas') return [{k: k('pas', {l: x.l, w: x.w}), M: poloha(d.o, d.y, d.z)}];
  if (d.t === 'spojka') { const p = k('plech', {w: x.w, h: x.l / 2}); return [{k: p, M: poloha(d.o, d.y, d.m)}, {k: p, M: poloha(d.o, d.y.map(v => -v), d.z)}]; }
  if (d.t === 'strmen' || d.t === 'patka') return [{k: k(d.t, {w: x.w, h: x.h}), M: poloha(d.o, d.y, d.z)}]; return [{k: k(d.t === 'svornik' || d.t === 'kotva' ? d.t : 'skrutka', {p: x.p || 8, l: Math.round(d.l || 100)}), M: poloha(d.o, d.y)}];
}
