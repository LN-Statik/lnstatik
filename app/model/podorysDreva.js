// Pôdorys jedného dreva a porovnanie dvoch pôdorysov (vypuklé mnohouholníky, mm).
// Vlastník: tento súbor (čistý výpočet); zvonka pasPodorysu(P, u, n, a, b, k0, k1) → obdĺžnik, podorysDosky(d) → obrys aj s úkosmi, prekryv(A, B) → bool (spoločná plocha nad 1 mm²), vzdialenost(A, B) → mm (0 = prekrývajú sa), bodVObryse(B, p) → p, keď leží v obryse, inak najbližší bod na jeho okraji.
import {odcitaj, plus, skalar, plocha, prienik, vObryse} from './rovina.js';
import {orezRezmi} from './ukosy.js';

export const pasPodorysu = (P, u, n, a, b, k0, k1) => { const B = s => plus(P, u, s); return [plus(B(a), n, k0), plus(B(b), n, k0), plus(B(b), n, k1), plus(B(a), n, k1)]; };
export const podorysDosky = d => { const S = d.B.map(q => q[0]); return orezRezmi(pasPodorysu(d.P, d.u, d.n, Math.min(...S), Math.max(...S), d.k0, d.k1), d.rezy); };
export function prekryv(A, B) { if (A.length < 3 || B.length < 3) return false; const P = prienik(A, B); return P.length > 2 && Math.abs(plocha(P)) > 1; }
const naHrany = (B, p) => B.map((a, i) => { const e = odcitaj(B[(i + 1) % B.length], a); return plus(a, e, Math.max(0, Math.min(1, skalar(odcitaj(p, a), e) / (skalar(e, e) || 1)))); }), dl = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), kHrane = (B, p) => Math.min(...naHrany(B, p).map(q => dl(p, q)));
export const bodVObryse = (B, p) => vObryse(B, p) ? p : naHrany(B, p).reduce((a, b) => dl(b, p) < dl(a, p) ? b : a);
export const vzdialenost = (A, B) => A.length < 3 || B.length < 3 ? Infinity : prekryv(A, B) ? 0 : Math.min(...A.map(p => kHrane(B, p)), ...B.map(p => kHrane(A, p)));
