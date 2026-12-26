// Drevo ako uzavreté teleso: steny (rovinné mnohouholníky lícom von) a čiary, ktoré na ňom vidno. Doska má obrys B v rovine väzby (s, z) a hrúbku k0…k1; úkosy (ukosy.js) skosia jej konce, roviny skos (vazba.js) jej hornú hranu, zárezy v líci (kusySteny.js) ju miestami stenčia, drevo panelu a steny má vlastnú rovinu ram.
//   Uzavreté vždy (23. 12. používateľ: „tu sa s rezivom niečo stalo“ – šikmý koniec, ktorého rez vyšiel presne na roh dreva, ostal dutý): pôdorys dosky (s, k) sa oreže úkosmi a každá jeho hrana aj každá hrana obrysu dá práve jednu stenu; susedné steny majú spoločné rohy.
// Vlastník: tento súbor (čistý výpočet); zvonka telesoDreva(drevo) → {steny: [{V: [[x, y, z]…] (mm), T: [[a, b]…] (tie isté rohy v rovine steny, proti smeru hodín – na trojuholníky), otoc (líce je z druhej strany)}…], ciary: [[A, B]…] (mm)}, prietok(steny) → vektorový súčet plôch (uzavreté teleso = 0) a plocha spolu, objem(steny) → mm³.
import {orez, plocha} from './rovina.js';
import {lichobezniky} from './kladenie.js';
import {castiPasu} from './kusySteny.js';
import {vDreve} from './ukosy.js';
import {kruh} from './profily.js';

const BLIZKO = 0.01, ROVNO = 1 - 1e-6, NA_VRCHU = 2;      // mm: bližšie body sú jeden bod; steny v jednej rovine (kosínus uhla) čiaru medzi sebou nemajú; mm od vrcholu nárožnej
const bezDvojic = B => B.filter((p, i) => { const q = B[(i + B.length - 1) % B.length]; return Math.abs(p[0] - q[0]) > BLIZKO || Math.abs(p[1] - q[1]) > BLIZKO; }), protiHod = B => plocha(B) < 0 ? B.slice().reverse() : B;
const medzi = (B, a, b) => bezDvojic(orez(orez(B, 1, 0, -Math.max(a, b)), -1, 0, Math.min(a, b)));      // časť medzi dvoma zvislicami
// zvislica v s pretína mnohouholník v úsekoch [[od, do]…]; zlava = rez tesne vľavo od s
function useky(B, s, zlava) { const Z = []; B.forEach((a, i) => { const b = B[(i + 1) % B.length], je = q => zlava ? q[0] >= s : q[0] > s; if (je(a) !== je(b)) Z.push(a[1] + (b[1] - a[1]) * (s - a[0]) / (b[0] - a[0])); }); Z.sort((p, q) => p - q); return Z.flatMap((z, i) => i % 2 && z - Z[i - 1] > BLIZKO ? [[Z[i - 1], z]] : []); }

// steny dosky v súradniciach dreva [s, z, k] (pravotočivých)
function stenyDosky({B: B0, k0, k1, rezy = [], P, u, n}) {
  const B1 = protiHod(bezDvojic(B0)), S = B1.map(q => q[0]), s0 = Math.min(...S), s1 = Math.max(...S), out = [], B = B1.map(([s, z]) => [s - s0 < BLIZKO ? s0 : s1 - s < BLIZKO ? s1 : s, z]),      // čelo je presne zvislé aj po zaokrúhlení, inak by ho skoro rovnobežný úkos pretínal hore a dole na inom mieste
    daj = (V, T, otoc) => { if (V.length > 2 && Math.abs(plocha(T)) > BLIZKO) out.push({V, T, otoc}); };
  // pôdorys: kde konce neskosil úkos, presahuje obrys o 1 mm – stenu tam dá zvislá hrana obrysu
  let R = [[s0 - 1, k0], [s1 + 1, k0], [s1 + 1, k1], [s0 - 1, k1]]; for (const [x, y, z] of rezy.map(r => vDreve(r, P, u, n))) if (Math.abs(x) > 1e-6 && [s0, s1].some(s => [k0, k1].some(k => x * s + y * k - z > BLIZKO))) R = orez(R, x, y, -z);
  R = bezDvojic(R); if (R.length < 3) return out;
  R.forEach((A, i) => { const C = R[(i + 1) % R.length], ds = C[0] - A[0], dk = C[1] - A[1], L = Math.hypot(ds, dk); if (Math.max(A[0], C[0]) < s0 - 0.5 || Math.min(A[0], C[0]) > s1 + 0.5) return;      // líca dosky a čelá v rovinách úkosov
    if (Math.abs(ds) > BLIZKO) { const Q = medzi(B, A[0], C[0]); daj(Q.map(([s, z]) => [s, z, A[1] + dk * (s - A[0]) / ds]), Q.map(([s, z]) => [s * L / Math.abs(ds), z]), ds > 0); }
    else for (const [z0, z1] of useky(B, (A[0] + C[0]) / 2, dk > 0)) daj([[A[0], z0, A[1]], [C[0], z0, C[1]], [C[0], z1, C[1]], [A[0], z1, A[1]]], [[0, z0], [L, z0], [L, z1], [0, z1]], true); });
  B.forEach((a, i) => { const b = B[(i + 1) % B.length], ds = b[0] - a[0], dz = b[1] - a[1];      // plášť po obryse
    if (Math.abs(ds) > BLIZKO) { const Q = medzi(R, a[0], b[0]); daj(Q.map(([s, k]) => [s, a[1] + dz * (s - a[0]) / ds, k]), Q, ds < 0); }
    else for (const [ka, kb] of useky(R, (a[0] + b[0]) / 2, dz > 0)) daj([[a[0], a[1], ka], [b[0], b[1], ka], [b[0], b[1], kb], [a[0], a[1], kb]], [[0, ka], [Math.abs(dz), ka], [Math.abs(dz), kb], [0, kb]], false); });
  return out;
}
// kus so zárezmi v líci (zapustená diagonála steny): hranoly rôznej hrúbky, steny medzi nimi len tam, kde sa hrúbka mení
function stenyZarezaneho(d) {
  const blizko = (p, q) => Math.abs(p[0] - q[0]) < 0.1 && Math.abs(p[1] - q[1]) < 0.1; let T = (d.B.length > 4 ? lichobezniky(d.B) : [d.B]).map(B => ({B, k0: d.k0, k1: d.k1}));
  for (const z of d.zarezy) T = T.flatMap(q => { const [pod, v, nad] = castiPasu(q.B, z.pas); return [{...q, B: pod}, {...q, B: v, ...(Math.abs(z.k1 - d.k1) < 0.5 ? {k1: Math.min(q.k1, z.k0)} : {k0: Math.max(q.k0, z.k1)})}, {...q, B: nad}]; }).filter(q => q.B.length > 2 && Math.abs(plocha(q.B)) > 1);
  T = T.map(q => ({...q, B: protiHod(q.B)}));
  return T.flatMap((q, i) => [{V: q.B.map(([s, z]) => [s, z, q.k0]), T: q.B, otoc: true}, {V: q.B.map(([s, z]) => [s, z, q.k1]), T: q.B, otoc: false}, ...q.B.flatMap((a, j) => { const b = q.B[(j + 1) % q.B.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), s = T.find((o, k) => k !== i && o.B.some((c, l) => blizko(c, b) && blizko(o.B[(l + 1) % o.B.length], a)));
    return (s ? [[q.k0, Math.min(q.k1, s.k0)], [Math.max(q.k0, s.k1), q.k1]] : [[q.k0, q.k1]]).filter(([c, e]) => e - c > 0.1).map(([c, e]) => ({V: [[...a, c], [...b, c], [...b, e], [...a, e]], T: [[0, c], [L, c], [L, e], [0, e]], otoc: false})); })]);
}
// okrúhly stĺp: zvislý valec (s, k v pôdoryse); čiary len na podstavách
function stenyValca(d) {
  const Z = d.B.map(q => q[1]), z0 = Math.min(...Z), z1 = Math.max(...Z), K = protiHod(kruh(d.kruh)), vyska = z1 - z0;
  return [{V: K.map(([s, k]) => [s, z0, k]), T: K, otoc: false}, {V: K.map(([s, k]) => [s, z1, k]), T: K, otoc: true}, ...K.map((a, i) => { const b = K[(i + 1) % K.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); return {V: [[a[0], z0, a[1]], [b[0], z0, b[1]], [b[0], z1, b[1]], [a[0], z1, a[1]]], T: [[0, 0], [L, 0], [L, vyska], [0, vyska]], otoc: true, oblina: true}; })];
}

const kriz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], sucet = L => L.reduce((s, v) => [s[0] + v[0], s[1] + v[1], s[2] + v[2]], [0, 0, 0]);
const vektorPlochy = ({V, otoc}) => sucet(V.slice(2).map((c, i) => { const [a, b] = [V[0], V[i + 1]], n = kriz([0, 1, 2].map(j => b[j] - a[j]), [0, 1, 2].map(j => c[j] - a[j])); return n.map(v => v * (otoc ? -0.5 : 0.5)); }));
export function prietok(steny) { const N = steny.map(vektorPlochy); return {von: sucet(N), plocha: N.reduce((s, n) => s + Math.hypot(...n), 0)}; }
export const objem = steny => steny.reduce((o, q) => { const n = vektorPlochy(q); return o + (q.V[0][0] * n[0] + q.V[0][1] * n[1] + q.V[0][2] * n[2]) / 3; }, 0);

// čiary: hrany stien, ktoré nie sú v jednej rovine so susednou
function ciaryStien(steny) {
  const H = new Map(), k = q => q.map(v => Math.round(v * 10)).join(); for (const q of steny) { const n = vektorPlochy(q), l = Math.hypot(...n) || 1, e = n.map(v => v / l); q.V.forEach((A, i) => { const B = q.V[(i + 1) % q.V.length], kluc = [k(A), k(B)].sort().join('|'), je = H.get(kluc); if (je) je.N.push([e, q.oblina]); else H.set(kluc, {A, B, N: [[e, q.oblina]]}); }); }
  return [...H.values()].filter(({N}) => N.length !== 2 || !(N[0][1] && N[1][1]) && N[0][0][0] * N[1][0][0] + N[0][0][1] * N[1][0][1] + N[0][0][2] * N[1][0][2] < ROVNO).map(({A, B}) => [A, B]);
}
export function telesoDreva(d) {
  const bod = d.ram ? (([P, U, V, N]) => ([s, z, k]) => [0, 1, 2].map(i => P[i] + U[i] * s + V[i] * z + N[i] * k))([d.ram.P, d.ram.U, d.ram.V, d.ram.N]) : ([s, z, k]) => [d.P[0] + d.u[0] * s + d.n[0] * k, d.P[1] + d.u[1] * s + d.n[1] * k, z];
  const naMieste = (S, f = bod) => S.map(q => ({...q, V: q.V.map(f), otoc: q.otoc !== !d.ram}));      // vlastná rovina: N = U × V, vo väzbe je n opačne
  if (!d.skos) { const steny = naMieste((d.kruh ? stenyValca : d.zarezy ? stenyZarezaneho : stenyDosky)(d)); return {steny, ciary: ciaryStien(steny)}; }
  // nárožná krokva skosená po oboch rovinách strechy (d.skos): dve polovice po osi, čo je nad rovinou, klesne na ňu; čiary na osi ostanú len na vrchole
  const vrch = ([x, y]) => Math.min(...d.skos.map(r => r[0] * x + r[1] * y + r[2])), naOsi = ([x, y]) => Math.abs((x - d.P[0]) * d.n[0] + (y - d.P[1]) * d.n[1]) < 0.5, dolu = q => { const p = bod(q); return [p[0], p[1], Math.min(p[2], vrch(p))]; };
  const P = [[d.k0, 0], [0, d.k1]].map(([k0, k1]) => naMieste(stenyDosky({...d, k0, k1}), dolu)); return {steny: P.flat(), ciary: P.flatMap(ciaryStien).filter(L => !(L.every(naOsi) && L.some(q => vrch(q) - q[2] > NA_VRCHU)))};
}
