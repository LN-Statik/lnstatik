// Čo sa stalo s obrysom strechy medzi dvoma stavmi: kam sa posunul ktorý roh a ktorá strana a kde teraz stranu pretne čiara kusa, ktorý na nej ležal.
//   Pridaný alebo zmazaný roh posunie čísla ostatných, preto sa rohy párujú podľa polohy. Strana, ktorá sa len otočila, sa neposúva (kus sa po ňu dotiahne).
// Vlastník: tento súbor (čistý výpočet); zvonka zmenaObrysu(r0, r) → {S0 (strany pôvodného obrysu – valba.js), roh(c) → poradie v novom obryse | null (zmizol), posunRohu(c), posunStrany(i) → vektor, jeStit(i) → zo sklonu je štít,
//   naHrane(bod, u?) → strana pôvodného obrysu, ku ktorej koniec kusa patrí: na líci steny, v jej hrúbke alebo v presahu strechy (u = smer kusa: berie sa tá, ktorú pretína) | undefined, naStranu(e, bod, P, u) → {bod} (kde čiara P + u pretne stranu e po zmene, rovnako ďaleko od nej – koniec na okraji strechy ostane na okraji; bod = kde bol koniec predtým) | {posun} (roh ju obišiel: o koľko treba kus posunúť, aby bol od neho ako predtým) | null},
//   tuhyPohyb(r0, r) → premena (premena.js), keď sa strecha posunula alebo otočila vcelku | null.
import {odcitaj, plus, skalar, vektorovy, dlzka} from './rovina.js';
import {stranyStrechy} from './valba.js';
import {otocT} from './premena.js';

const NA_OBRYSE = 5, V_STENE = 500, TEN_ISTY = 1, POZDLZ = 0.2, PRESNE = 2, NIC = [0, 0];      // mm: bod leží na strane; koniec v hrúbke steny (os alebo vnútorné líce); roh ostal, kde bol; sin uhla: čiara, ktorá ide skoro po strane, ju nepretína; mm: rohy sú na celé mm
// poradie rohu pôvodného obrysu B0 v novom B | null
function parRohov(B0, B) {
  const d = B.length - B0.length; if (!d) return B0.map((_, i) => i); if (Math.abs(d) > 1) return B0.map(q => { const i = B.findIndex(p => dlzka(odcitaj(p, q)) < TEN_ISTY); return i < 0 ? null : i; });
  const [viac, menej] = d > 0 ? [B, B0] : [B0, B], suma = k => menej.reduce((s, q, i) => s + dlzka(odcitaj(q, viac[i < k ? i : i + 1])), 0), k = viac.map((_, i) => i).reduce((a, b) => suma(b) < suma(a) ? b : a); return B0.map((_, i) => d > 0 ? i < k ? i : i + 1 : i === k ? null : i < k ? i : i - 1);
}
export function zmenaObrysu(r0, r) {
  const S0 = stranyStrechy(r0), S = stranyStrechy(r), n0 = S0.length, n = S.length, po = parRohov(r0.body, r.body), najvacsi = Math.max(0, ...S0.map(e => e.p)), roh = c => po[(c + n0) % n0], posunRohu = c => roh(c) == null ? NIC : odcitaj(r.body[roh(c)], r0.body[(c + n0) % n0]);
  // strany nového obrysu medzi najbližšími rohmi, ktoré ostali
  const strany = i => { let a = i, b = i + 1; while (roh(a) == null && a > i - n0) a--; while (roh(b) == null && b < i + n0) b++; if (roh(a) == null || roh(b) == null) return []; const out = []; for (let k = roh(a); k !== roh(b); k = (k + 1) % n) out.push(S[k]); return out; };
  return {S0, roh, posunRohu,
    posunStrany: i => { const {n: v} = S0[i], [a, b] = [i, i + 1].map(c => skalar(posunRohu(c), v)); return Math.abs(a - b) < TEN_ISTY ? [v[0] * a, v[1] * a] : NIC; },
    jeStit: i => { const Q = strany(i); return S0[i].sklon && Q.length > 0 && Q.every(e => !e.sklon); },
    naHrane: (q, u = null) => { const X = S0.map(e => { const v = odcitaj(q, e.A); return {e, o: skalar(v, e.n), s: skalar(v, e.u), sin: u ? Math.abs(vektorovy(u, e.u)) : 1}; }).filter(({e, o, s, sin}) => { const mimo = NA_OBRYSE + (o < -NA_OBRYSE ? najvacsi : 0); return e.L > NA_OBRYSE && o > -e.p - NA_OBRYSE && o < V_STENE && s > -mimo && s < e.L + mimo && sin > POZDLZ; }), na = X.filter(({e, o}) => Math.abs(o) < NA_OBRYSE || Math.abs(o + e.p) < NA_OBRYSE);
      return (na.length ? na.sort((a, b) => b.sin - a.sin) : X.sort((a, b) => Math.abs(a.o) - Math.abs(b.o))).map(x => x.e)[0]; },
    naStranu(e, bod, P, u) {
      const o = skalar(odcitaj(bod, e.A), e.n), od = skalar(odcitaj(bod, e.A), e.u), pred = NA_OBRYSE + Math.max(0, -od), za = NA_OBRYSE + Math.max(0, od - e.L), naOkraji = e.p > 0 && Math.abs(o + e.p) < NA_OBRYSE, X = strany(e.i).map(q => { const d = vektorovy(u, q.u), A = plus(q.A, q.n, naOkraji ? -q.p : o); return Math.abs(d) < POZDLZ ? null : {q, A, s: vektorovy(odcitaj(A, P), u) / d}; }).filter(Boolean), dnu = X.find(({q, s}) => s > -pred && s < q.L + za); if (dnu) return {bod: plus(dnu.A, dnu.q.u, dnu.s)}; if (!X.length) return null;
      const z = X[0], k = X[X.length - 1]; return {posun: z.s < 0 ? plus(NIC, z.q.u, Math.min(od, z.q.L / 2) - z.s) : plus(NIC, k.q.u, k.q.L - Math.min(e.L - od, k.q.L / 2) - k.s)};
    }};
}
export function tuhyPohyb(r0, r) {
  const [A, B] = [r0.body, r.body]; if (A.length !== B.length || JSON.stringify(r0.hrany.map(h => [h.d, h.u, h.z, h.pv])) !== JSON.stringify(r.hrany.map(h => [h.d, h.u, h.z, h.pv]))) return null; const smer = L => { const e = odcitaj(L[1], L[0]); return Math.atan2(e[1], e[0]); }, O = otocT(A[0], (smer(B) - smer(A)) * 180 / Math.PI), t = odcitaj(B[0], A[0]), f = q => plus(O.f(q), t);
  return A.every((q, i) => dlzka(odcitaj(f(q), B[i])) <= PRESNE) && A.some((q, i) => dlzka(odcitaj(q, B[i])) > PRESNE) ? {uhol: O.uhol, f} : null;
}
