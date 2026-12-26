// Drevo má hrúbku: väzník presne na konci hrebeňa alebo šikmo cez nárožie by rohom pásu pretŕčal bokom nad strechu (23. 12.: drevo nikdy nepretŕča cez rovinu). Celý pás zníži pokles (nadvaznost.js), tu sa zreže len roh pri zlome.
// Vlastník: tento súbor (čistá geometria); zvonka podStrechou(P, u, t, C, plochy) → (B, rezy) → časť obrysu B pod čiarou C (najvyššia dovolená hrana v osi [[s, z]…]) a pod strechou nad oboma bokmi dreva hrubého t; rezy = úkosy koncov (ukosy.js) – za úkosom drevo na tom boku nie je.
import {kolmy, plus} from './rovina.js';
import {usekyStrechy} from './podklad.js';
import {vyskaV, medzi, vyssie} from './pasy.js';
import {vDreve} from './ukosy.js';
import {SKOK} from './nadvaznost.js';

const VOLA = 0.5, ZUB = 3;      // mm – menší presah je zaokrúhlenie; o koľko najviac smie hrana za úkosom trčať, aby sa zrezala rovno s ostatnou (inak by tam ostal zub)
const cast = (C, a, b) => { a = Math.max(a, C[0][0]); b = Math.min(b, C[C.length - 1][0]); return b - a < 1 ? null : [[a, vyskaV(C, a)], ...C.filter(p => p[0] > a + 1e-6 && p[0] < b - 1e-6), [b, vyskaV(C, b)]]; };

export function podStrechou(P, u, t, C, plochy) {
  const n = kolmy(u), od = C[0][0], po = C[C.length - 1][0], R = usekyStrechy(P, u, od, po, plochy) || [], os = s => { const x = R.find(x => s <= x[1]) || R[R.length - 1]; return x ? x[2] * s + x[3] : Infinity; };
  const boky = [-t / 2, t / 2].flatMap(k => (usekyStrechy(plus(P, n, k), u, od, po, plochy) || []).filter(([a, b, m, q]) => os((a + b) / 2) - m * (a + b) / 2 - q < SKOK * t).map(([a, b, m, q]) => ({k, C: [[a, m * a + q], [b, m * b + q]]})));
  return (B, rezy = []) => [{k: 0, C}, ...boky].reduce((Q, {k, C}) => { if (Q.length < 3) return Q; let a = -Infinity, b = Infinity; for (const r of rezy) { const [x, y, z] = vDreve(r, P, u, n), s = (z - y * k) / x; if (x > 1e-6) b = Math.min(b, s); else if (x < -1e-6) a = Math.max(a, s); }
    const D = cast(C, a, b); if (!D || vyssie(Q, D) <= VOLA) return Q;
    // za úkosom drevo na tomto boku už nie je, na druhom ešte áno: vrch tam pokračuje rovno, keby mal ostať vyšší len o kúsok
    const S = Q.map(p => p[0]), dalej = (K, N, s) => { const E = [s, K[1] + (N[1] - K[1]) / (N[0] - K[0]) * (s - K[0])]; return vyssie(Q, s < K[0] ? [E, K] : [K, E]) < ZUB ? [E] : []; }, n0 = D.length - 1;
    return medzi(Q, null, [...(a > C[0][0] - 1 ? dalej(D[0], D[1], Math.min(...S)) : []), ...D, ...(b < C[C.length - 1][0] + 1 ? dalej(D[n0], D[n0 - 1], Math.max(...S)) : [])]); }, B);
}
