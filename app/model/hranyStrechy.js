// Hrany strešných rovín s výškou – odkvap, hrebeň, nárožia a úžľabia, každá raz (prichytenie na ploche, pôdorys na výkrese).
// Vlastník: tento súbor (čistý výpočet z plôch strecha.js); zvonka hranyRovin(plochy) → [[[x, y, z], [x, y, z], medzi dvoma rovinami (hrebeň, nárožie, úžľabie)]…].
import {obrys} from './obrys.js';

// kúsky jednej roviny spolu (spoločný obrys), hrana dvoch rovín len raz
export function hranyRovin(plochy) {
  const G = new Map(), out = new Map(); for (const f of plochy) (G.get(f.hrana) || G.set(f.hrana, []).get(f.hrana)).push(f);
  for (const F of G.values()) obrys(F.map(f => f.body.map(p => [p[0], p[1]]))).forEach((o, i) => o.hrany.forEach(H => { const [a, b, c] = F[i].rov, V = H.map(q => [Math.round(q[0]), Math.round(q[1]), a * q[0] + b * q[1] + c]); const k = V.map(q => q[0] + ',' + q[1]).sort().join(); out.set(k, [...V, out.has(k)]); }));
  return [...out.values()];
}
