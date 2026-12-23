// Stred medzi dvoma prvkami (23. 12. používateľ: „medzi dvoma prvkami by som mohol vedieť nájsť stred“): keď je kurzor medzi dvoma rovnobežnými hranami rovnako ďaleko od oboch, bod sa chytí presne do stredu a ukáže sa k obom čiara.
//   Platí všade, kde sa kreslí alebo ťahá (plocha aj výkres), oboma smermi naraz – stred miestnosti. Rohy, stredy hrán, čiary a vodiace čiary majú prednosť.
// Vlastník: tento súbor (čistý výpočet); zvonka stredMedzi(hrany [[P, Q]…], p (bod pod kurzorom), dosah (mm), smer? (len po ňom)) → {p, vod: [[päta, p]…]} | null.
import {odcitaj, jednotkovy, kolmy, plus, skalar} from '../model/rovina.js';

const KOLMO = 0.02, NAJMENEJ = 100;      // sínus odchýlky od kolmice; mm: užšia medzera stred nemá
// najbližšia hrana kolmá na smer n na každej strane od bodu p → [vzdialenosť vpred, vzdialenosť vzad] | null
function medzera(hrany, p, n) {
  let a = Infinity, b = Infinity; for (const [P, Q] of hrany) { const e = odcitaj(Q, P), L2 = e[0] * e[0] + e[1] * e[1]; if (L2 < 1 || Math.abs(skalar(e, n)) > KOLMO * Math.sqrt(L2)) continue; const w = odcitaj(p, P), t = skalar(w, e) / L2; if (t < 0 || t > 1) continue; const d = -skalar(w, n) + skalar(e, n) * t; if (d >= 0) a = Math.min(a, d); if (d <= 0) b = Math.min(b, -d); }
  return a + b >= NAJMENEJ && a + b < Infinity ? [a, b] : null;
}
export function stredMedzi(hrany, p, dosah, smer = null) {
  let S; if (smer) S = [smer]; else { let naj = null; for (const [P, Q] of hrany) { const e = odcitaj(Q, P), L2 = e[0] * e[0] + e[1] * e[1]; if (L2 < 1) continue; const w = odcitaj(p, P), t = skalar(w, e) / L2; if (t < 0 || t > 1) continue; const d = Math.hypot(w[0] - e[0] * t, w[1] - e[1] * t); if (!naj || d < naj.d) naj = {d, e}; } if (!naj) return null; const u = jednotkovy(naj.e); S = [kolmy(u), u]; }
  const V = []; let X = p; for (const n of S) { const m = medzera(hrany, p, n); if (!m) continue; const k = (m[0] - m[1]) / 2; if (Math.abs(k) >= dosah) continue; X = plus(X, n, k); V.push([n, (m[0] + m[1]) / 2]); }
  return V.length ? {p: X, vod: V.flatMap(([n, d]) => [[plus(X, n, d), X], [plus(X, n, -d), X]])} : null;
}
