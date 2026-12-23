// Šípky v pravouhlom rohu stien (21. 12. používateľ: „nenápadné červené šípky… kliknem, predĺži sa, na druhej stene sa skráti“):
//   pri vybratej stene je na skrátenej pomúrnici (pri drevených stenách na stene, ktorá na roh len dosadá) šípka k rohu; klik = táto predĺžená, druhá skrátená.
// Vlastník: tento súbor; zvonka sipkyRohov({SC, plocha}) → {kresli(steny, vybrané id, podlaha(pd) → mm) → [objekt…], pod(ev) → roh | null}, prehodRoh(prvky, roh).
import * as THREE from '../vendor/three.module.min.js';
import {rohyPomurnic, rohyDriev} from '../model/steny.js';
import {prehod} from '../model/drevostena.js';
import {UCHOP} from './materialy.js';

const M = 0.001, KLIK_PX = 10, DLZKA = 260, HROT = 90, OD_ROHU = 160, NAD = 5;      // mm: šípka kúsok od rohu (nie na úchope) a nad drevom
const v3 = ([x, y], z) => new THREE.Vector3(x * M, y * M, z * M);
export function sipkyRohov({SC, plocha}) {
  let sipky = [];
  return {
    kresli(steny, vybrane, podlaha) {
      sipky = []; if (!vybrane.size) return []; const R = [...rohyPomurnic(steny).map(r => ({...r, sirka: r.w.pom.s, so: r.o.pom.s, v: r.w.pom.v})), ...rohyDriev(steny).map(r => ({...r, drevo: true, sirka: r.w.t, so: r.o.t, v: 0}))];      // sirka = šírka toho, čo sa predĺži, so = cez čo
      return R.filter(r => vybrane.has(r.w.id) || vybrane.has(r.o.id)).flatMap(r => {
        const w = r.w, P = w[r.k], Q = w[r.k === 'a' ? 'b' : 'a'], L = Math.hypot(P[0] - Q[0], P[1] - Q[1]); if (L < 1) return [];
        const von = [(P[0] - Q[0]) / L, (P[1] - Q[1]) / L], n = [-von[1], von[0]], z = podlaha(w.pd) + w.v + r.v + NAD, d = r.so / 2 + OD_ROHU, dl = Math.min(DLZKA, L / 3), T = [P[0] - von[0] * d, P[1] - von[1] * d], A = [T[0] - von[0] * dl, T[1] - von[1] * dl];
        // tenké telo a vyplnený hrot (veľkosť podľa šírky pomúrnice)
        const hr = Math.min(HROT, r.sirka * 0.55), tl = hr * 0.16, x = (q, a, b) => [q[0] + von[0] * a + n[0] * b, q[1] + von[1] * a + n[1] * b], tvar = [x(A, 0, tl), x(T, -hr, tl), x(T, -hr, hr * 0.5), T, x(T, -hr, -hr * 0.5), x(T, -hr, -tl), x(A, 0, -tl)];
        const g = new THREE.BufferGeometry().setFromPoints(tvar.map(b => v3(b, z))); g.setIndex([0, 1, 5, 0, 5, 6, 2, 3, 4]); sipky.push({r, A, B: T, z}); return [Object.assign(new THREE.Mesh(g, UCHOP.sipka), {renderOrder: 1003})];
      });
    },
    // celá šípka (telo aj hrot) je klikateľná
    pod(ev) {
      const k = plocha.getBoundingClientRect(), mx = ev.clientX - k.left, my = ev.clientY - k.top, x = sipky.find(x => { const a = SC.naObrazovku(v3(x.A, x.z)), b = SC.naObrazovku(v3(x.B, x.z)), e = [b[0] - a[0], b[1] - a[1]], t = Math.max(0, Math.min(1, ((mx - a[0]) * e[0] + (my - a[1]) * e[1]) / (e[0] * e[0] + e[1] * e[1] || 1)));
        return Math.hypot(mx - a[0] - e[0] * t, my - a[1] - e[1] * t) <= KLIK_PX; }); return x ? x.r : null;
    },
  };
}
export function prehodRoh(prvky, r) {
  const w = prvky.find(p => p.id === r.w.id), o = prvky.find(p => p.id === r.o.id); if (!w || !o) return; if (r.drevo) return prehod(w, r.k, o, r.kO);
  if (w.pom && o.pom) { w.pom.rohy = {...w.pom.rohy, [r.k]: 'p'}; o.pom.rohy = {...o.pom.rohy, [r.kO]: 's'}; }
}
