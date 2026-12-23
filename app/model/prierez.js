// Prierezy ostatných prvkov (komín, strešné okno, výmena, stĺp, prút, nosník) zvislou rovinou väzby – čo jej v reze stojí v ceste alebo sa jej dotýka z boku.
// Vlastník: tento súbor (čistý výpočet); zvonka prierezy(V, x) → [{id, typ, mat ('drevo' alebo materiál), B: [[s, z]…] v súradniciach väzby x, vedla (len sa dotýka jej boku)}]; V = drevaModelu(…). Ktoré druhy sa ukazujú, hovorí vReze v prvky.js.
import {odcitaj, skalar, vektorovy, orez} from './rovina.js';
import {PRVKY} from './prvky.js';

const DOTYK = 2, ROVNOBEZNE = 0.02;      // mm; sin uhla
const zRozsah = (d, s) => { const Z = orez(orez(d.B, 1, 0, -s - 0.5), -1, 0, s - 0.5).map(q => q[1]); return Z.length ? [Math.min(...Z), Math.max(...Z)] : null; };
// doska d v rovine väzby x (bod P, smer u): obrys, keď je s ňou rovnobežná, inak pás, kde ju čiara pretína
function dosky(d, x, bok) {
  const e = odcitaj(x.p.a, d.P), a = skalar(x.u, d.u), c = skalar(x.u, d.n), k = skalar(e, d.n), s0 = skalar(e, d.u); if (Math.abs(vektorovy(x.u, d.u)) < ROVNOBEZNE) { if (k < d.k0 - bok || k > d.k1 + bok) return null; const zn = Math.sign(a); return {B: d.B.map(q => [zn * (q[0] - s0), q[1]]), vedla: k < d.k0 + 1 || k > d.k1 - 1}; }
  // čiara väzby je v doske, keď k0 ≤ k + c·s ≤ k1; bočný dotyk sa pri krížení neberie
  const S = [(d.k0 - k) / c, (d.k1 - k) / c].sort((p, q) => p - q), R = S.map(s => zRozsah(d, s0 + a * s)); if (R.some(r => !r)) return null; return {B: [[S[0], R[0][0]], [S[1], R[1][0]], [S[1], R[1][1]], [S[0], R[0][1]]], vedla: false};
}
// kus vo vlastnej rovine (rám okna), ktorého os V je kolmá na väzbu
function vRovine(d, x) { const {P, U, V, N} = d.ram, v = V[0] * x.n[0] + V[1] * x.n[1]; if (Math.abs(Math.abs(v) - 1) > 1e-3) return null; const w = ((x.p.a[0] - P[0]) * x.n[0] + (x.p.a[1] - P[1]) * x.n[1]) / v, W = d.B.map(q => q[1]); if (w < Math.min(...W) || w > Math.max(...W)) return null;
  const S = d.B.map(q => q[0]), bod = (s, k) => { const X = [0, 1, 2].map(i => P[i] + U[i] * s + N[i] * k); return [skalar(odcitaj(X, x.p.a), x.u), X[2]]; }, [a, b] = [Math.min(...S), Math.max(...S)]; return {B: [bod(a, d.k0), bod(b, d.k0), bod(b, d.k1), bod(a, d.k1)], vedla: false}; }

export function prierezy(V, x) {
  const [od, po] = x.tvar.S, moje = new Set((x.tvar.opory || []).map(o => o.nosnik).filter(Boolean)); return V.flatMap(y => { const P = PRVKY.get(y.p.typ); if (!P || !P.vReze || !y.tvar || moje.has(y.p.id)) return []; const out = [];
    for (const d of y.dreva) { const q = d.ram ? vRovine(d, x) : dosky(d, x, x.sirka / 2 + DOTYK); if (!q) continue; const S = q.B.map(b => b[0]); if (Math.max(...S) < od || Math.min(...S) > po) continue; out.push({id: y.p.id, typ: y.p.typ, mat: y.mat || 'drevo', ...q}); } return out; });
}
