// Pôdorys jedného dreva a porovnanie dvoch pôdorysov (vypuklé mnohouholníky, mm).
// Vlastník: tento súbor (čistý výpočet); zvonka pasPodorysu(P, u, n, a, b, k0, k1) → obdĺžnik, podorysDosky(d) → obrys aj s úkosmi, prekryv(A, B) → bool (spoločná plocha nad 1 mm²), vzdialenost(A, B) → mm (0 = prekrývajú sa).
import {odcitaj, plus, skalar, dlzka, orez, plocha} from './rovina.js';
import {orezRezmi} from './ukosy.js';

export const pasPodorysu = (P, u, n, a, b, k0, k1) => { const B = s => plus(P, u, s); return [plus(B(a), n, k0), plus(B(b), n, k0), plus(B(b), n, k1), plus(B(a), n, k1)]; };
export const podorysDosky = d => { const S = d.B.map(q => q[0]); return orezRezmi(pasPodorysu(d.P, d.u, d.n, Math.min(...S), Math.max(...S), d.k0, d.k1), d.rezy); };
const prienik = (A, B) => B.reduce((Q, a, i) => { if (Q.length < 3) return Q; const e = odcitaj(B[(i + 1) % B.length], a), zn = plocha(B) > 0 ? 1 : -1; return dlzka(e) < 1e-6 ? Q : orez(Q, zn * e[1], -zn * e[0], -zn * (e[1] * a[0] - e[0] * a[1])); }, A);
export function prekryv(A, B) { if (A.length < 3 || B.length < 3) return false; const P = prienik(A, B); return P.length > 2 && Math.abs(plocha(P)) > 1; }
const kHrane = (B, p) => Math.min(...B.map((a, i) => { const b = B[(i + 1) % B.length], e = odcitaj(b, a), t = Math.max(0, Math.min(1, skalar(odcitaj(p, a), e) / (skalar(e, e) || 1))); return Math.hypot(p[0] - a[0] - e[0] * t, p[1] - a[1] - e[1] * t); }));
export const vzdialenost = (A, B) => A.length < 3 || B.length < 3 ? Infinity : prekryv(A, B) ? 0 : Math.min(...A.map(p => kHrane(B, p)), ...B.map(p => kHrane(A, p)));
