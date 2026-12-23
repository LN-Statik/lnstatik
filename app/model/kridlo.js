// Krídlo strechy pod kurzorom: kam patrí celý rad väzníkov alebo väzieb – kolmo na hrebeň, od štítu po štít, pri valbe od prvého nosného väzníka.
//   Štít: krajný kus má bok zarovno s okrajom presahu (tak to má skoro každá skutočná sedlová strecha). Valba: prvý kus je vo vzdialenosti odValby od steny pod ňou. Kde krídlo prechádza do iného (kút L, T), rad ide po kút.
// Vlastník: tento súbor (čistý výpočet); zvonka plochaNad(plochy, bod) → plocha | null, kridlo({r, plochy}, K, nosne? = hotové väzníky [{id, a, b}]) → {u (smer kusov), n (smer radu), P, od, po, oprety (jeden bok je hotový väzník), strany: [strana obrysu alebo id, …], konce: [{druh: 'stit' | 'valba' | 'kut', hrana?}, …]} | null,
//   radKridla(kridlo, r, {odValby}, t, susedia?, rozostup?) → {a, b, K, koniec (posledný kus je presne na konci)} | null (menej miesta ako na jeden kus).
import {odcitaj, jednotkovy, kolmy, plus, skalar, vektorovy, dlzka} from './rovina.js';
import {presahHrany} from './strecha.js';
import {usekyStrechy} from './podklad.js';

const TOL = 1, HREBEN = 300, VYSTUPOK = 1200, KRIZOM = 0.3, NAJMENEJ = 300;      // mm: ten istý bod; vodorovný vrch plochy dlhší ako toto je hrebeň; kratší výstupok steny na konci krídla rad nezastaví; hotový väzník najviac o toľko šikmejšie od kolmice je bok krídla; posledné pole pri susednom rade
const vnutri = (B, p) => B.every((a, i) => { const e = odcitaj(B[(i + 1) % B.length], a); return vektorovy(e, odcitaj(p, a)) / (dlzka(e) || 1) >= -TOL; }), vyska = (r, p) => r[0] * p[0] + r[1] * p[1] + r[2];
export function plochaNad(plochy, p) { let naj = null; for (const f of plochy) if (vnutri(f.body, p) && (!naj || vyska(f.rov, p) > vyska(naj.rov, p))) naj = f; return naj; }

const kladny = v => v[0] < -0.5 || (Math.abs(v[0]) <= 0.5 && v[1] < 0) ? [-v[0], -v[1]] : v;      // rad ide vždy zľava doprava alebo zdola hore, nech je kurzor hocikde
// kus od steny po stenu má nad sebou jednu strechu: stúpa, prípadne vodorovne pod valbou, a klesá (pult len stúpa); cez úžľabie iného krídla celý väzník nejde
//   opretý = jeden koniec na hotovom väzníku (krížová časť domu L a T): môže sa pri ňom skončiť aj vodorovne; nosný bližšie, ako siaha plocha od steny, je valbový koniec – tam patria námetky
const tvarNad = (P, u, L, plochy, oprety) => { const T = (usekyStrechy(P, u, 0, L, plochy) || []).map(x => Math.abs(x[2]) < 1e-6 ? '0' : x[2] > 0 ? '+' : '-').join('').replace(/(.)\1+/g, '$1'); return {dobry: oprety ? /^0?\+?0?-?0?$/.test(T) && T.length > 1 : /^(\+|-|\+0?-)$/.test(T), valba: T.includes('0')}; };
// plocha má hore hrebeň (nie je to valba s jedným vrcholom); hranica dvoch kúskov tej istej roviny sa neráta
const maHrebenHore = (f, plochy) => { const F = plochy.filter(q => q.hrana === f.hrana), dole = Math.min(...F.flatMap(q => q.body.map(b => b[2]))), g = jednotkovy(f.rov); return F.some(q => q.body.some((P, i) => { const Q = q.body[(i + 1) % q.body.length]; if (Math.abs(P[2] - Q[2]) > TOL || P[2] < dole + HREBEN || dlzka(odcitaj(P, Q)) < HREBEN) return false; const n = plochaNad(plochy, plus([(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2], g, 20)); return !n || n.hrana !== f.hrana; })); };
export function kridlo({r, plochy}, K, nosne = []) {
  const f = plochaNad(plochy, K); if (!f) return null; const B = r.body, N = B.length, d = jednotkovy(odcitaj(B[(f.hrana + 1) % N], B[f.hrana])), naCiare = (z, x) => z.a[1] + (z.b[1] - z.a[1]) * (x - z.a[0]) / (z.b[0] - z.a[0]);      // z = bok krídla v súradniciach [po rade, po kuse]
  // po svahu plochy pod kurzorom, alebo (valba) rovnobežne s jej stenou; keď sa dá oboje, kratšie rozpätie. Bok krídla = najbližšia strana obrysu alebo hotový väzník krížom
  const hreben = maHrebenHore(f, plochy), [k1, k2] = [kolmy(d), d].map((v, j) => { const u = kladny(v), n = kladny(kolmy(u)), na = q => { const e = odcitaj(q, K); return [skalar(e, n), skalar(e, u)]; }, Q = B.map(na); let z1 = null, z2 = null;
    for (const z of [...Q.map((a, i) => ({kto: i, a, b: Q[(i + 1) % N]})), ...nosne.map(v => ({kto: v.id, oprety: true, a: na(v.a), b: na(v.b)})).filter(z => Math.abs(z.a[1] - z.b[1]) < KRIZOM * Math.abs(z.a[0] - z.b[0]))]) { if ((z.a[0] > 0) === (z.b[0] > 0)) continue; const s = naCiare(z, 0); if (s < 0 && (!z1 || s > z1.s)) z1 = {...z, s}; if (s >= 0 && (!z2 || s < z2.s)) z2 = {...z, s}; }
    if (!z1 || !z2 || z1.oprety && z2.oprety) return null; const oprety = !!(z1.oprety || z2.oprety), stena = z1.oprety ? z2 : z1; if (j && hreben && !oprety || oprety && plochy.some(q => q.hrana === stena.kto && q.body.some(p => Math.abs(na(p)[1] - naCiare(stena, na(p)[0])) > z2.s - z1.s - TOL))) return null; const T = tvarNad(plus(K, u, z1.s), u, z2.s - z1.s, plochy, oprety); return T.dobry ? {u, n, Q, z1, z2, L: z2.s - z1.s, valba: T.valba, oprety} : null; }), k = k1 && k2 && k1.valba && k1.oprety === k2.oprety ? (k2.L < k1.L ? k2 : k1) : k1 && (!k1.oprety || !k2) ? k1 : k2 || k1; if (!k) return null; const {u, n, Q, z1, z2, oprety} = k;
  const I = [z1, z2].map(z => [z.a[0], z.b[0]].sort((x, y) => x - y)); let od = Math.max(I[0][0], I[1][0]), po = Math.min(I[0][1], I[1][1]);
  for (const [x, s] of Q) if (x > od + TOL && x < po - TOL && s > naCiare(z1, x) + TOL && s < naCiare(z2, x) - TOL) { if (x > 0) po = Math.min(po, x); else od = Math.max(od, x); }      // výklenok medzi stenami
  // strana na konci krídla: cez celé rozpätie, alebo aspoň so sklonom cez jeho časť (krídlo T alebo L) – popri nej by bol väzník bez výšky
  const koniec = x => { const [s1, s2] = [naCiare(z1, x), naCiare(z2, x)], J = B.map((_, j) => ({j, S: [Q[j], Q[(j + 1) % N]]})).filter(q => q.j !== z1.kto && q.j !== z2.kto && q.S.every(p => Math.abs(p[0] - x) < TOL)).map(q => ({...q, spolu: Math.min(s2, Math.max(q.S[0][1], q.S[1][1])) - Math.max(s1, Math.min(q.S[0][1], q.S[1][1]))})), j = J.find(q => q.spolu > s2 - s1 - HREBEN) || J.find(q => r.hrany[q.j].d === 'sklon' && q.spolu > VYSTUPOK); return j ? {druh: r.hrany[j.j].d === 'sklon' ? 'valba' : 'stit', hrana: j.j} : {druh: 'kut'}; };
  return {u, n, P: K.slice(0, 2), od, po, oprety, strany: [z1.kto, z2.kto], konce: [koniec(od), koniec(po)], naStrane: (k, x) => plus(plus(K, n, x), u, naCiare(k ? z2 : z1, x))};
}

// susedia = hotové kusy tesne za kútom na začiatku a na konci (poloha po rade | null): rad od nich pokračuje svojím rozostupom, pri druhom ostane aspoň NAJMENEJ
export function radKridla(k, r, {odValby}, t, susedia = [null, null], roz = 0) {
  const kraj = (i, x, zn) => { const c = k.konce[i]; return c.druh === 'valba' ? x + zn * odValby : c.druh === 'stit' ? x - zn * (presahHrany(r, c.hrana) - t / 2) : susedia[i] != null ? susedia[i] + zn * (i && susedia[0] != null ? NAJMENEJ : roz) : x + zn * t / 2; }, x0 = kraj(0, k.od, 1), x1 = kraj(1, k.po, -1); if (x1 - x0 < 0) return null;
  const [z, c] = k.konce[0].druh === 'kut' && k.konce[1].druh !== 'kut' ? [x1, x0] : [x0, x1], bod = (i, x) => k.naStrane(i, x).map(v => Math.round(v * 10) / 10);      // rad začína na pevnom konci (štít, valba)
  return {a: bod(0, z), b: bod(1, z), K: bod(0, c), koniec: k.konce.every(q => q.druh !== 'kut')};
}
