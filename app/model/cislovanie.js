// Značky prvkov krovu ako na výrobných výkresoch (22. 12. používateľ: „V1.1… je to vlastne ten istý väzník, ale úkosy sú opačne“ – overené na výkresoch a dátach pre pílu):
//   rovnaký tvar = rovnaká značka (aj otočený naopak); ten istý tvar s úkosmi na opačnú stranu = .1 a .2; iný tvar = vlastné číslo. Písmená a / b má delený väzník (spodná časť a čiapka).
//   Strojený väzník (2 a viac vrstiev) má pred značkou ich počet: 2×V8.
//   Prvý tvar typu má číslo typu, ďalšie tvary toho istého typu najbližšie voľné číslo, ktoré nepatrí inému typu.
// Vlastník: tento súbor (čistý výpočet); zvonka ocisluj(X, typy) – doplní x.znacka prvkom X s tvarom (väzníky, námetky, nárožné, krokvy).
import {predpona, znackaTypu} from './druhy.js';
import {skalar} from './rovina.js';

const KROK = 5;      // mm – menší rozdiel nie je iný tvar
const r = v => Math.round(v / KROK);
// podpis tvaru z oboch strán; uk(τ) = ako sa zapíše sklon úkosu (so stranou alebo bez nej)
function podpis(x, uk) {
  const t = x.tvar, u = t.uzly || {h: [], d: []}, B = [...t.H, ...(t.G || []), ...[...u.h, ...u.d].map(q => [q.s, null]), ...(t.pruty || []).filter(q => q.os).flatMap(q => q.os), ...((t.ciapka && t.ciapka.H) || [])];
  const R = x.dreva.flatMap(d => (d.rezy || []).map(q => { const a = skalar(q.n, x.u); return Math.abs(a) < 1e-6 ? null : [d.meno, a > 0, Math.round(uk(skalar(q.n, x.n) / a) * 50) + 0]; })).filter(Boolean);
  const strana = (f, naopak) => B.map(([s, z]) => r(f(s)) + ':' + (z == null ? '' : r(z - t.z0))).sort().join() + '|' + R.map(([m, b, v]) => m + (b !== naopak ? '>' : '<') + v).sort().join();
  return [strana(s => s - t.S[0], false), strana(s => t.S[1] - s, true)].sort()[0];
}
const PODPISY = new WeakMap(), podpisy = x => PODPISY.get(x.tvar) || PODPISY.set(x.tvar, [podpis(x, Math.abs), podpis(x, v => v)]).get(x.tvar);      // hotový tvar má podpis raz (bez strán, so stranami)
export function ocisluj(X, typy) {
  const cislo = id => +/\d+$/.exec(id)[0], obsadene = new Set([...typy, ...X.map(x => x.typ)].map(t => znackaTypu(t.id))), tvary = new Map();
  for (const x of X) { x.znacka = znackaTypu(x.typ.id); if (!x.tvar) continue; const [bez, s] = podpisy(x), k = x.typ.id + '|' + bez, T = tvary.get(k) || tvary.set(k, {typ: x.typ.id, P: new Map()}).get(k); (T.P.get(s) || T.P.set(s, []).get(s)).push(x); }
  const prve = new Set();
  for (const T of tvary.values()) { let z = znackaTypu(T.typ); if (prve.has(T.typ)) { const pred = predpona(z); let n = cislo(T.typ) + 1; while (obsadene.has(pred + n)) n++; z = pred + n; obsadene.add(z); } prve.add(T.typ);
    [...T.P.values()].forEach((L, i) => L.forEach(x => { x.znacka = (x.vrstiev > 1 ? x.vrstiev + '×' : '') + z + (T.P.size > 1 ? '.' + (i + 1) : ''); })); }
}
