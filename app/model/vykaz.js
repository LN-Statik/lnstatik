// Výkaz reziva z modelu: prierezy, kusy a dĺžky všetkého dreva krovu okrem latiek stuženia (tie majú vlastný výpis – stuzenie.js); pásy väzníkov po kusoch podľa delenia (delenie.js).
// Vlastník: tento súbor (čistý výpočet); zvonka rozmerDreva(d) → {a, b, L} (prierez a ≤ b, najdlhšia strana; d.dl = celková dĺžka kusa, ktorý má v modeli viac častí – preplátovanie, d.cast = jeho ďalšia časť, d.rozmer = zadaný rozmer dreva, ktoré je v modeli inak otočené – výmena), objemDreva([drevo…]) → m³, vykazReziva(V, rezivo) → [{a, b, kusov, bm, dosiek, naSklade}] podľa prierezu.
import {deleniePasov} from './delenie.js';

export function rozmerDreva(d) {
  if (d.rozmer) return d.rozmer;      // kus rámu drevenej steny pozná svoj prierez aj dĺžku (skrátená stojka môže byť kratšia ako širšia)
  let naj = null; d.B.forEach((P, i) => { const Q = d.B[(i + 1) % d.B.length], e = [Q[0] - P[0], Q[1] - P[1]], l = Math.hypot(...e); if (!naj || l > naj.l) naj = {l, u: [e[0] / l, e[1] / l]}; });
  const roz = f => { const S = d.B.map(f); return Math.max(...S) - Math.min(...S); }, L = roz(q => q[0] * naj.u[0] + q[1] * naj.u[1]), v = roz(q => -q[0] * naj.u[1] + q[1] * naj.u[0]), t = d.k1 - d.k0; return {a: Math.round(Math.min(t, v)), b: Math.round(Math.max(t, v)), L: Math.round(d.dl || L)};
}
export const objemDreva = D => D.reduce((s, d) => { if (d.cast) return s; const r = rozmerDreva(d); return s + r.a * r.b * r.L; }, 0) / 1e9;
export function vykazReziva(V, r) {
  const M = new Map(), pridaj = (a, b, L) => { const k = a + 'x' + b, x = M.get(k) || M.set(k, {a, b, dlzky: []}).get(k); x.dlzky.push(L); };
  for (const x of V) { if (!x.dreva || x.p.typ === 'stuz' || x.mat && x.mat !== 'drevo') continue; const D = x.p.typ === 'vaznik' ? deleniePasov(x, r) : [];
    for (const d of x.dreva) { if (d.cast || d.ocel) continue; const {a, b, L} = rozmerDreva(d), q = (d.meno === 'hp' || d.meno === 'dp') && D.find(y => !y.ciapka && y.pas === d.meno && y.usek === d.kus); if (q) q.kusy.forEach(l => pridaj(a, b, l)); else pridaj(a, b, L); } }
  // koľko dosiek treba: kusy od najdlhšieho do prvej dosky, kam sa zmestia (rez berie len rezerva na konci dosky)
  const dosky = L => { const Z = [], m = r.dl - r.rez; for (const l of L.slice().sort((p, q) => q - p)) { const i = Z.findIndex(z => z >= l); if (i >= 0) Z[i] -= l; else Z.push(Math.max(0, m - l)); } return Z.length; };
  return [...M.values()].map(({a, b, dlzky}) => ({a, b, kusov: dlzky.length, bm: Math.round(dlzky.reduce((s, l) => s + l, 0) / 100) / 10, dosiek: dosky(dlzky), naSklade: r.prierezy.some(q => Math.min(...q) === a && Math.max(...q) === b)})).sort((x, y) => x.a - y.a || x.b - y.b);
}
