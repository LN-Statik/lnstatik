// Čo je vedľa kusa krovu: na každej strane najbližší rovnobežný kus, a keď tam žiadny nie je, okraj strechy (23. 12. používateľ: „ak si označím prvok… viditeľné vzdialenosti vzhľadom na okapovú líniu.. tak isto aj o susedné väzníky“).
//   Vzdialenosť je osová a kolmá na kus; meria sa tam, kde sú oba vedľa seba, mimo stredu (tam je bodka na posúvanie) a na oboch stranách v jednej čiare, ak sa dá.
// Vlastník: tento súbor (čistý výpočet); zvonka susedia({typy, podlazia, prvky}, V (drevá modelu – dreva.js), id) → [{zn: 1 | −1 (strana v smere kolmice kusa), d (mm), id: sused | null (okraj strechy), A, B: [x, y, z] (od osi kusa k susedovi)}…].
import {odcitaj, plus, skalar, vektorovy, dlzka} from './rovina.js';
import {podklady, usekyStrechy} from './podklad.js';
import {predpona, PO_JEDNOM} from './druhy.js';

const VEDLA = 200, DALEKO = 1e5, KDE = 0.32;      // mm: aspoň tak dlho musia byť kusy vedľa seba; kam až sa hľadá okraj strechy; miesto čiary medzi koncami (nie v strede)
const prienik = ([a, b], [c, d]) => [Math.max(a, c), Math.min(b, d)], dost = ([a, b]) => b - a >= VEDLA;

export function susedia(m, V, id) {
  const x = V.find(q => q.p.id === id); if (!x || !x.tvar || !x.p.a || !x.p.b || PO_JEDNOM.has(predpona(x.p.tid))) return [];
  const {p, u, n} = x, S = x.tvar.S, os = q => skalar(odcitaj(q, p.a), u), k = q => skalar(odcitaj(q, p.a), n), strany = [1, -1].map(zn => {
    let naj = null; for (const y of V) { if (y === x || y.p.typ !== p.typ || y.p.pd !== p.pd || !y.tvar || Math.abs(vektorovy(u, y.u)) > 1e-3) continue; const d = k(y.p.a) * zn; if (d < 1 || naj && d >= naj.d) continue; const [a, b] = y.tvar.S.map(s => os(plus(y.p.a, y.u, s))).sort((a, b) => a - b), kde = prienik(S, [a, b]); if (dost(kde)) naj = {zn, d, id: y.p.id, kde}; }
    return naj || {zn, d: null, id: null, kde: S}; });
  const spolu = prienik(strany[0].kde, strany[1].kde), miesto = q => { const [a, b] = dost(spolu) ? spolu : q.kde; return a + (b - a) * KDE; };
  const nad = strany.some(q => !q.id) && podklady(m.prvky, m.podlazia).strechaNad(p.pd, p.a, u, 0, dlzka(odcitaj(p.b, p.a)));
  return strany.flatMap(q => { const s = miesto(q), A = plus(p.a, u, s); let {d} = q; if (!q.id) { const U = nad && usekyStrechy(A, n.map(v => v * q.zn), 0, DALEKO, nad.plochy, 0); if (!U || U[0][0] > 1) return []; d = U[U.length - 1][1]; if (d < 1 || d > DALEKO - 1) return []; } const z = x.tvar.z0; return [{zn: q.zn, d, id: q.id, A: [...A, z], B: [...plus(A, n, q.zn * d), z]}]; });
}
