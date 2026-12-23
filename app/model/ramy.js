// Otočené obdĺžniky v rovine – miesto, ktoré zaberá popis, značka spoja, drevo alebo čiara: ram = {s: stred, osi: [[smer, polovica dĺžky], [kolmý smer, polovica šírky]], r (dosah od stredu)}.
// Vlastník: tento súbor (čistý výpočet); zvonka ram(stred, uhol, polovica, polovica?) (bez druhej štvorec), ramObdlznika([x0, y0, x1, y1]), ramUsecky(A, B), ramPasu(prvok z dreva.js) (pôdorys po celej dĺžke), ramTextu(text {p, u, vp, zar}, šírka), hlbka(A, B, voľné miesto okolo A) → ako hlboko do seba zasahujú (0 = vôbec).
import {odcitaj, skalar, plus} from './rovina.js';

const VYSKA = 0.36;      // polovica výšky veľkého písmena k veľkosti písma
export const ram = (s, uhol, a, b = a) => { const c = Math.cos(uhol), d = Math.sin(uhol); return {s, osi: [[[c, d], a], [[-d, c], b]], r: Math.hypot(a, b)}; };
export const ramObdlznika = ([a, b, c, d]) => ram([(a + c) / 2, (b + d) / 2], 0, (c - a) / 2, (d - b) / 2);
export const ramUsecky = (A, B) => ram([(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], Math.atan2(B[1] - A[1], B[0] - A[0]), Math.hypot(B[0] - A[0], B[1] - A[1]) / 2, 0);
export const ramPasu = x => { const [a, b] = x.tvar.S; return ram(plus(x.p.a, x.u, (a + b) / 2), Math.atan2(x.u[1], x.u[0]), (b - a) / 2, x.sirka / 2); };
export function ramTextu({p, u = 0, vp, zar = 'stred'}, sirka) { const c = Math.cos(u), d = Math.sin(u), po = zar === 'stred' ? 0 : zar === 'vpravo' ? -sirka / 2 : sirka / 2, hore = vp * VYSKA; return ram([p[0] + c * po - d * hore, p[1] + d * po + c * hore], u, sirka / 2, hore); }
export function hlbka(A, B, m = 0) {
  const e = odcitaj(B.s, A.s); if (Math.hypot(e[0], e[1]) >= A.r + B.r + 1.5 * m) return 0; let naj = Infinity; const dosah = (R, os, k) => R.osi.reduce((s, [o, r]) => s + Math.abs(skalar(o, os)) * (r + k), 0);
  for (const [os] of [...A.osi, ...B.osi]) { const h = dosah(A, os, m) + dosah(B, os, 0) - Math.abs(skalar(e, os)); if (h <= 1e-6) return 0; naj = Math.min(naj, h); } return naj;
}
