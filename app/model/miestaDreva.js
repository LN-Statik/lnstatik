// Kde prvok krovu naozaj je: konce a stred viditeľného dreva po jeho čiare, na vrchu dreva. Čiara a → b môže siahať ďalej (drevo orezala strecha alebo sused) aj bližšie (horný pás s presahom).
//   (23. 12. používateľ: „ten bod na konci väzníka trošku odišlo niekam, kam nechceme“, „tu sú bodky zase nejako divno“)
// Vlastník: tento súbor (čistý výpočet); zvonka miestaDreva(x) → {a, stred, b} = [x, y, z] na dreve | null (prvok bez tvaru), x = prvok z dreva.js.
import {odcitaj, plus, skalar} from './rovina.js';
import {rozsah} from './podklad.js';
import {podorysDosky, bodVObryse} from './podorysDreva.js';

const vrch = (B, s) => { const Z = B.flatMap((p, i) => { const q = B[(i + 1) % B.length]; return Math.abs(p[0] - q[0]) < 1e-9 ? (Math.abs(p[0] - s) < 1e-6 ? [p[1], q[1]] : []) : (p[0] - s) * (q[0] - s) <= 0 ? [p[1] + (q[1] - p[1]) * (s - p[0]) / (q[0] - p[0])] : []; }); return Z.length ? Math.max(...Z) : null; };
// zvislé dosky po čiare prvku: rozsah v strede hrúbky aj s úkosmi koncov
function zvisle(x) {
  const K = x.dreva.filter(d => !d.ram && d.u && Math.abs(skalar(d.u, x.u)) > 0.999).map(d => { const k = (d.k0 + d.k1) / 2, P = plus(d.P, d.n, k), r = rozsah(P, d.u, -1e6, 1e6, podorysDosky(d)), o = skalar(odcitaj(P, x.p.a), x.u), zn = skalar(d.u, x.u); return r && {od: Math.min(o + zn * r[0], o + zn * r[1]), po: Math.max(o + zn * r[0], o + zn * r[1]), z: s => vrch(d.B, (s - o) / zn), k: Math.abs(skalar(odcitaj(P, x.p.a), x.n))}; }).filter(Boolean); if (!K.length) return null;
  const naOsi = K.filter(q => q.k <= x.sirka / 2 + 1), L = naOsi.length ? naOsi : K, od = Math.min(...L.map(q => q.od)), po = Math.max(...L.map(q => q.po));
  const bod = s => { const v = Math.max(od + 1, Math.min(po - 1, s)), Z = L.filter(q => q.od <= v && q.po >= v).map(q => q.z(v)).filter(z => z != null); return Z.length ? [...plus(x.p.a, x.u, s), Math.max(...Z)] : null; };
  const kusu = s => { const q = L.reduce((a, b) => Math.max(b.od - s, s - b.po) < Math.max(a.od - s, s - a.po) ? b : a); return bod(Math.max(q.od, Math.min(q.po, s))); };      // v medzere najbližšie drevo
  return [od, (od + po) / 2, po].map(s => bod(s) || kusu(s));
}
// dosky vo vlastnej rovine (rebrík, zavetrenie, latky): najbližšie miesto na ich vrchu ku koncom a stredu čiary
function lezate(x) {
  const D = x.dreva.filter(d => d.ram), {a, b} = x.p; if (!D.length) return null;
  return [a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], b].map(K => { let naj = null; for (const {ram: {P, U, V, N}, B, k1} of D) { const O = P.map((v, i) => v + N[i] * k1), det = U[0] * V[1] - U[1] * V[0]; if (Math.abs(det) < 0.05) continue;      // zvislá doska – z nej v pôdoryse vidno len hranu
    const e = odcitaj(K, O), q = bodVObryse(B, [(e[0] * V[1] - e[1] * V[0]) / det, (U[0] * e[1] - U[1] * e[0]) / det]), X = O.map((v, i) => v + U[i] * q[0] + V[i] * q[1]), d = Math.hypot(X[0] - K[0], X[1] - K[1]); if (!naj || d < naj.d - 0.01 || d < naj.d + 0.01 && X[2] > naj.X[2]) naj = {d, X}; } return naj && naj.X; });
}
export function miestaDreva(x) { const M = x && !x.chyba && x.dreva && x.dreva.length ? zvisle(x) || lezate(x) : null; return M && M.every(Boolean) ? {a: M[0], stred: M[1], b: M[2]} : null; }
