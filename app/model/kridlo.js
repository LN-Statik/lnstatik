// Krídlo strechy pod kurzorom: kam patrí celý rad väzníkov alebo väzieb – kolmo na hrebeň, od štítu po štít, pri valbe od prvého nosného väzníka.
//   Štít: krajný kus má bok zarovno s okrajom presahu (tak to má skoro každá skutočná sedlová strecha). Valba: prvý kus je vo vzdialenosti odValby od steny pod ňou. Kde krídlo prechádza do iného (kút L, T), rad ide po kút.
// Vlastník: tento súbor (čistý výpočet); zvonka plochaNad(plochy, bod) → plocha | null, kridlo({r, plochy}, K) → {u (smer kusov), n (smer radu), P, od, po, strany: [i, j], konce: [{druh: 'stit' | 'valba' | 'kut', hrana?}, …]} | null,
//   radKridla(kridlo, r, {odValby}, t) → {a, b, K, koniec (posledný kus je presne na konci)} | null (menej miesta ako na jeden kus).
import {odcitaj, jednotkovy, kolmy, plus, skalar, vektorovy, dlzka} from './rovina.js';
import {presahHrany} from './strecha.js';
import {usekyStrechy} from './podklad.js';

const TOL = 1, HREBEN = 300, VYSTUPOK = 1200;      // mm: ten istý bod; vodorovný vrch plochy dlhší ako toto je hrebeň; kratší výstupok steny na konci krídla rad nezastaví
const vnutri = (B, p) => B.every((a, i) => { const e = odcitaj(B[(i + 1) % B.length], a); return vektorovy(e, odcitaj(p, a)) / (dlzka(e) || 1) >= -TOL; }), vyska = (r, p) => r[0] * p[0] + r[1] * p[1] + r[2];
export function plochaNad(plochy, p) { let naj = null; for (const f of plochy) if (vnutri(f.body, p) && (!naj || vyska(f.rov, p) > vyska(naj.rov, p))) naj = f; return naj; }

const kladny = v => v[0] < -0.5 || (Math.abs(v[0]) <= 0.5 && v[1] < 0) ? [-v[0], -v[1]] : v;      // rad ide vždy zľava doprava alebo zdola hore, nech je kurzor hocikde
// kus od steny po stenu má nad sebou jednu strechu: stúpa, prípadne vodorovne pod valbou, a klesá (pult len stúpa); cez úžľabie iného krídla celý väzník nejde
const tvarNad = (P, u, L, plochy) => { const T = (usekyStrechy(P, u, 0, L, plochy) || []).map(x => Math.abs(x[2]) < 1e-6 ? '0' : x[2] > 0 ? '+' : '-').join('').replace(/(.)\1+/g, '$1'); return {dobry: /^(\+|-|\+0?-)$/.test(T), valba: T.includes('0')}; };
// plocha má hore hrebeň (nie je to valba s jedným vrcholom); hranica dvoch kúskov tej istej roviny sa neráta
const maHrebenHore = (f, plochy) => { const F = plochy.filter(q => q.hrana === f.hrana), dole = Math.min(...F.flatMap(q => q.body.map(b => b[2]))), g = jednotkovy(f.rov); return F.some(q => q.body.some((P, i) => { const Q = q.body[(i + 1) % q.body.length]; if (Math.abs(P[2] - Q[2]) > TOL || P[2] < dole + HREBEN || dlzka(odcitaj(P, Q)) < HREBEN) return false; const n = plochaNad(plochy, plus([(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2], g, 20)); return !n || n.hrana !== f.hrana; })); };
export function kridlo({r, plochy}, K) {
  const f = plochaNad(plochy, K); if (!f) return null; const B = r.body, N = B.length, d = jednotkovy(odcitaj(B[(f.hrana + 1) % N], B[f.hrana]));
  // po svahu plochy pod kurzorom, alebo (valba) rovnobežne s jej stenou; keď sa dá oboje, kratšie rozpätie
  const [k1, k2] = [kolmy(d), maHrebenHore(f, plochy) ? null : d].map(v => { if (!v) return null; const u = kladny(v), n = kladny(kolmy(u)), Q = B.map(q => { const e = odcitaj(q, K); return [skalar(e, n), skalar(e, u)]; }); let i1 = null, i2 = null; Q.forEach((a, i) => { const b = Q[(i + 1) % N]; if ((a[0] > 0) === (b[0] > 0)) return; const s = a[1] - a[0] * (b[1] - a[1]) / (b[0] - a[0]); if (s < 0 && (!i1 || s > i1.s)) i1 = {i, s}; if (s >= 0 && (!i2 || s < i2.s)) i2 = {i, s}; });
    if (!i1 || !i2) return null; const T = tvarNad(plus(K, u, i1.s), u, i2.s - i1.s, plochy); return T.dobry ? {u, n, Q, i1, i2, L: i2.s - i1.s, valba: T.valba} : null; }), k = k1 && k2 && k1.valba ? (k2.L < k1.L ? k2 : k1) : k1 || k2; if (!k) return null; const {u, n, Q, i1, i2} = k;
  const naHrane = (i, x) => { const a = Q[i], b = Q[(i + 1) % N]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); }, I = [i1.i, i2.i].map(i => [Q[i][0], Q[(i + 1) % N][0]].sort((x, y) => x - y)); let od = Math.max(I[0][0], I[1][0]), po = Math.min(I[0][1], I[1][1]);
  for (const [x, s] of Q) if (x > od + TOL && x < po - TOL && s > naHrane(i1.i, x) + TOL && s < naHrane(i2.i, x) - TOL) { if (x > 0) po = Math.min(po, x); else od = Math.max(od, x); }      // výklenok medzi stenami
  // strana na konci krídla: cez celé rozpätie, alebo aspoň so sklonom cez jeho časť (krídlo T alebo L) – popri nej by bol väzník bez výšky
  const koniec = x => { const J = B.map((_, j) => j).filter(j => j !== i1.i && j !== i2.i && [Q[j], Q[(j + 1) % N]].every(q => Math.abs(q[0] - x) < TOL)), cela = J.find(j => [i1.i, i2.i].every(i => (i + 1) % N === j || (j + 1) % N === i)), cast = J.find(j => { const s = (Q[j][1] + Q[(j + 1) % N][1]) / 2; return r.hrany[j].d === 'sklon' && Math.abs(Q[j][1] - Q[(j + 1) % N][1]) > VYSTUPOK && s > naHrane(i1.i, x) && s < naHrane(i2.i, x); }), j = cela ?? cast; return j == null ? {druh: 'kut'} : {druh: r.hrany[j].d === 'sklon' ? 'valba' : 'stit', hrana: j}; };
  return {u, n, P: K.slice(0, 2), od, po, strany: [i1.i, i2.i], konce: [koniec(od), koniec(po)], naStrane: (k, x) => plus(plus(K, n, x), u, naHrane(k ? i2.i : i1.i, x))};
}

export function radKridla(k, r, {odValby}, t) {
  const kraj = (c, x, zn) => c.druh === 'valba' ? x + zn * odValby : c.druh === 'stit' ? x - zn * (presahHrany(r, c.hrana) - t / 2) : x + zn * t / 2, x0 = kraj(k.konce[0], k.od, 1), x1 = kraj(k.konce[1], k.po, -1); if (x1 - x0 < 0) return null;
  const [z, c] = k.konce[0].druh === 'kut' && k.konce[1].druh !== 'kut' ? [x1, x0] : [x0, x1], bod = (i, x) => k.naStrane(i, x).map(v => Math.round(v * 10) / 10);      // rad začína na pevnom konci (štít, valba)
  return {a: bod(0, z), b: bod(1, z), K: bod(0, c), koniec: k.konce.every(q => q.druh !== 'kut')};
}
