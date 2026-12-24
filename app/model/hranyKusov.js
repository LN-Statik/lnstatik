// Hrany kusov na chytanie: čo z nich vidno zhora (pôdorys) a ich skutočné hrany a steny v priestore (24. 12. používateľ: „takéto kríženie, to sú body, ktorých sa chcem vedieť chytiť“, „neviem sa chytiť teraz ani hrán ničoho“).
//   Zhora: kus z viacerých driev (väzník) má len svoj vonkajší obrys – diagonála pod horným pásom ani styk pásov na jeho boku nie je roh. Stojky drevenej steny sa v pôdoryse kreslia, majú teda aj svoje hrany.
// Vlastník: tento súbor (čistý výpočet, výsledok sa pamätá pri dreve alebo telese); kus = {D: drevá, stena?} alebo {B: obrys, z0, z1} (mm).
//   Zvonka obal(kus) → [x0, y0, z0, x1, y1, z1], zhora(kus) → {hrany: [[A, B]…], rohy: [A…], stredy: [A…]}, vPriestore(kus) → {hrany: [[A, B]…], steny: [{V: [bod…], T: [[a, b]…] (tie isté rohy v rovine steny)}…]}; bod = [x, y, z], steny = rovinné mnohouholníky.
import {podorysDosky} from './podorysDreva.js';
import {telesoDreva} from './telesoDreva.js';

const TOL = 0.5, SPOLU = 1.5;      // mm: bod na hrane susedného dreva; dva rohy bližšie pri sebe sú jeden
const pamataj = f => { const M = new WeakMap(); return k => { const kluc = k.D || k; let v = M.get(kluc); if (!v) M.set(kluc, v = f(k)); return v; }; };
const obvod = B => B.map((P, i) => [P, B[(i + 1) % B.length]]);
const vRame = ({P, U, V, N}, [s, z], k) => P.map((v, i) => v + U[i] * s + V[i] * z + N[i] * k);      // doska vo vlastnej rovine (rebrík, zavetrenie, latka)

export const obal = pamataj(k => {
  const B = k.D ? k.D.flatMap(d => d.ram ? d.B.flatMap(q => [vRame(d.ram, q, d.k0), vRame(d.ram, q, d.k1)]) : d.B.flatMap(([s, z]) => [d.k0, d.k1].map(n => [d.P[0] + d.u[0] * s + d.n[0] * n, d.P[1] + d.u[1] * s + d.n[1] * n, z]))) : k.B.flatMap(p => [[p[0], p[1], k.z0], [p[0], p[1], k.z1]]), o = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity];
  for (const b of B) for (let i = 0; i < 3; i++) { if (b[i] < o[i]) o[i] = b[i]; if (b[i] > o[i + 3]) o[i + 3] = b[i]; } return o;
});

// ako hlboko je bod vo vypuklom obryse (mm; mimo neho záporné)
function hlbka(B, p) { let S = 0; for (let i = 0; i < B.length; i++) { const a = B[i], b = B[(i + 1) % B.length]; S += a[0] * b[1] - b[0] * a[1]; } const zn = S < 0 ? -1 : 1; let naj = Infinity; for (let i = 0; i < B.length; i++) { const a = B[i], b = B[(i + 1) % B.length], x = b[0] - a[0], y = b[1] - a[1], L = Math.hypot(x, y); if (L < TOL) continue; const d = zn * (x * (p[1] - a[1]) - y * (p[0] - a[0])) / L; if (d < naj) naj = d; } return naj; }
const vrchDosky = (d, s) => { let z = -Infinity; d.B.forEach((a, i) => { const b = d.B[(i + 1) % d.B.length], x0 = Math.min(a[0], b[0]), x1 = Math.max(a[0], b[0]); if (s < x0 - TOL || s > x1 + TOL) return; z = Math.max(z, x1 - x0 < TOL ? Math.max(a[1], b[1]) : a[1] + (b[1] - a[1]) * (Math.max(x0, Math.min(x1, s)) - a[0]) / (b[0] - a[0])); }); return z; };
// pôdorys jednej dosky (rohy bližšie ako 1,5 mm sú jeden – úkos ich zdvojí) a jej vrch v bode q
const jednoducho = B => { const S = [0, 1].map(i => B.reduce((s, q) => s + q[i], 0) / B.length), od = q => Math.hypot(q[0] - S[0], q[1] - S[1]); return B.filter((q, i) => { const p = B[(i + B.length - 1) % B.length], n = B[(i + 1) % B.length]; return ![[p, od(p) >= od(q)], [n, od(n) > od(q)]].some(([r, von]) => von && Math.hypot(r[0] - q[0], r[1] - q[1]) < SPOLU); }); };
const doska = d => ({B: jednoducho(d.ram ? d.B.map(q => vRame(d.ram, q, d.k1)).map(q => [q[0], q[1]]) : podorysDosky(d)), z: d.ram ? q => { const {P, U, V, N} = d.ram, n = [0, 1, 2].map(i => U[(i + 1) % 3] * V[(i + 2) % 3] - U[(i + 2) % 3] * V[(i + 1) % 3]), O = P.map((v, i) => v + N[i] * d.k1); return Math.abs(n[2]) < 1e-6 ? O[2] : O[2] - (n[0] * (q[0] - O[0]) + n[1] * (q[1] - O[1])) / n[2]; } : q => vrchDosky(d, (q[0] - d.P[0]) * d.u[0] + (q[1] - d.P[1]) * d.u[1])});
const rovno = (P, Q) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2], vsetky = B => ({hrany: obvod(B), rohy: B, stredy: obvod(B).map(([P, Q]) => rovno(P, Q))}), spoj = L => ({hrany: L.flatMap(x => x.hrany), rohy: L.flatMap(x => x.rohy), stredy: L.flatMap(x => x.stredy)});
function obrysDriev(D) {
  const P = D.map(doska).filter(x => x.B.length > 2), vnutri = (i, j) => P[i].B.every(q => hlbka(P[j].B, q) >= -TOL), V = P.filter((x, i) => !P.some((_, j) => j !== i && vnutri(i, j) && (j < i || !vnutri(j, i)))).map(x => x.B), vrch = q => [q[0], q[1], Math.max(...P.filter(x => hlbka(x.B, q) >= -SPOLU).map(x => x.z(q)))];      // vidno najvyššie drevo na tom mieste
  const O = spoj(V.map(B => { const I = V.filter(q => q !== B), kde = q => Math.max(-Infinity, ...I.map(C => hlbka(C, q))), priRohu = q => I.some(C => C.some(c => Math.hypot(c[0] - q[0], c[1] - q[1]) <= TOL));      // roh, ktorý leží na boku iného dreva, na obryse rohom nie je
    return {hrany: obvod(B).filter(([A, C]) => kde(rovno(A, C)) <= TOL), rohy: B.filter(q => { const h = kde(q); return h < -TOL || h <= TOL && priRohu(q); }), stredy: obvod(B).map(([A, C]) => rovno(A, C)).filter(q => kde(q) < -TOL)}; }));
  return {hrany: O.hrany.map(h => h.map(vrch)), rohy: O.rohy.map(vrch), stredy: O.stredy.map(vrch)};
}
export const zhora = pamataj(k => {
  if (k.D) { const S = k.stena ? k.D.filter(d => d.meno === 'stojka').map(d => obrysDriev([d])) : []; return spoj([obrysDriev(k.D), ...S]); }
  const {hrany, rohy, stredy} = vsetky(k.B), hore = q => [q[0], q[1], k.z1]; return {hrany: hrany.map(h => h.map(hore)), rohy: rohy.map(hore), stredy: stredy.map(hore)};
});

export const vPriestore = pamataj(k => {
  if (k.D) { const T = k.D.map(telesoDreva); return {hrany: T.flatMap(t => t.ciary), steny: T.flatMap(t => t.steny)}; }
  const {B, z0, z1} = k, v = z => B.map(p => [p[0], p[1], z]), dole = v(z0), hore = v(z1);
  return {hrany: [...obvod(dole), ...obvod(hore), ...B.map((_, i) => [dole[i], hore[i]])], steny: [{V: dole, T: B}, {V: hore, T: B}, ...obvod(B).map(([P, Q], i) => { const L = Math.hypot(Q[0] - P[0], Q[1] - P[1]), j = (i + 1) % B.length; return {V: [dole[i], dole[j], hore[j], hore[i]], T: [[0, z0], [L, z0], [L, z1], [0, z1]]}; })]};
});
