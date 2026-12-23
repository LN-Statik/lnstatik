// Značky úkosov pri pohľade na väzbu (23. 12. používateľ: „chýba mi značenie úkosov“), rovnaké ako na jeho výrobných výkresoch: koniec zrezaný šikmo v pôdoryse má pás od kratšieho boku po dlhší, vyplnený čiarkami.
//   Šikmé čiarky = rez vidno spredu (predný bok je kratší), vodorovné = rez je na zadnej strane. Koniec v rohu strechy (hrot z dvoch rezov) má oboje. Čiarky majú pevné miesto v modeli (mm) – pri približovaní nebehajú.
// Vlastník: tento súbor (čistá geometria); zvonka KROK a znackyUkosov(d, obrat?) → [{vpredu, uhol (° od kolmého rezu), B (obrys pásu [[s, z]…]), hrana: [A, B] (koniec kratšieho boku), ciarky: [[A, B]…]}] v súradniciach kusa d; d = doska z dreva.js {P, u, n, B, k0, k1, rezy}; obrat = pohľad z druhej strany.
import {vDreve, koniecRezov} from './ukosy.js';
import {orez, plocha} from './rovina.js';

export const KROK = 30;      // mm: vzdialenosť čiarok
const NAJMENEJ = 1;      // mm: užší pás sa neznačí (rez je kolmý)
// časť čiary a·s + b·z = c vnútri vypuklého obrysu
function vnutri(B, a, b, c) { const X = []; B.forEach((P, i) => { const Q = B[(i + 1) % B.length], p = a * P[0] + b * P[1] - c, q = a * Q[0] + b * Q[1] - c; if (p === q || p * q > 0) return; const t = p / (p - q); X.push([P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t]); }); X.sort((p, q) => p[0] - q[0] || p[1] - q[1]); return X.length > 1 ? [X[0], X[X.length - 1]] : null; }
export function znackyUkosov(d, obrat = false) {
  if (!d.rezy || !d.rezy.length || d.kruh) return []; const R = d.rezy.map(r => vDreve(r, d.P, d.u, d.n)).filter(q => Math.abs(q[0]) > 1e-3), out = [];
  for (const zn of [-1, 1]) {      // ľavý a pravý koniec
    const L = R.filter(q => Math.sign(q[0]) === zn); if (!L.length) continue; const {s, hrot, kh} = koniecRezov(L, zn, d.k0, d.k1);      // hrot = najdlhšie miesto konca
    for (const [k, vpredu] of [[d.k0, !obrat], [d.k1, obrat]]) { const od = s(k), w = zn * (hrot - od); if (w < NAJMENEJ) continue; const B = orez(d.B, -zn, 0, zn * od); if (B.length < 3 || Math.abs(plocha(B)) < NAJMENEJ) continue;
      const f = P => vpredu ? P[0] + P[1] : P[1], F = B.map(f), ciarky = []; for (let c = Math.ceil(Math.min(...F) / KROK) * KROK; c < Math.max(...F); c += KROK) { const u = vnutri(B, vpredu ? 1 : 0, 1, c); if (u) ciarky.push(u); }
      out.push({vpredu, uhol: Math.atan2(w, Math.abs(kh - k)) * 180 / Math.PI, B, hrana: vnutri(d.B, 1, 0, od), ciarky}); } }
  return out;
}
