// Otočené obdĺžniky v rovine – miesto, ktoré zaberá popis, značka spoja, drevo alebo čiara: ram = {s: stred, c, d (smer dĺžky), a, b (polovica dĺžky a šírky), r (dosah od stredu)}.
// Vlastník: tento súbor (čistý výpočet); zvonka ram(stred, uhol, polovica, polovica?) (bez druhej štvorec), ramObdlznika([x0, y0, x1, y1]), ramUsecky(A, B), ramPasu(prvok z dreva.js) (pôdorys po celej dĺžke), ramTextu(text {p, u, vp, zar}, šírka), rohyRamu(ram) → 4 body, hlbka(A, B, voľné miesto okolo A) → ako hlboko do seba zasahujú (0 = vôbec).
import {plus} from './rovina.js';

const VYSKA = 0.36, DOTYK = 1e-6;      // polovica výšky veľkého písmena k veľkosti písma; mm
export const ram = (s, uhol, a, b = a) => ({s, c: Math.cos(uhol), d: Math.sin(uhol), a, b, r: Math.sqrt(a * a + b * b)});
export const ramObdlznika = ([a, b, c, d]) => ram([(a + c) / 2, (b + d) / 2], 0, (c - a) / 2, (d - b) / 2);
export const ramUsecky = (A, B) => ram([(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], Math.atan2(B[1] - A[1], B[0] - A[0]), Math.hypot(B[0] - A[0], B[1] - A[1]) / 2, 0);
export const ramPasu = x => { const [a, b] = x.tvar.S; return ram(plus(x.p.a, x.u, (a + b) / 2), Math.atan2(x.u[1], x.u[0]), (b - a) / 2, x.sirka / 2); };
export function ramTextu({p, u = 0, vp, zar = 'stred'}, sirka) { const c = Math.cos(u), d = Math.sin(u), po = zar === 'stred' ? 0 : zar === 'vpravo' ? -sirka / 2 : sirka / 2, hore = vp * VYSKA; return ram([p[0] + c * po - d * hore, p[1] + d * po + c * hore], u, sirka / 2, hore); }
export const rohyRamu = ({s, c, d, a, b}) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [s[0] + c * a * i - d * b * j, s[1] + d * a * i + c * b * j]);
// počíta sa tisíckrát pri každom pohybe (miesta popisov), preto len s číslami: oddeľujúca os v štyroch smeroch strán, najplytší presah je hĺbka
export function hlbka(A, B, m = 0) {
  const x = B.s[0] - A.s[0], y = B.s[1] - A.s[1], R = A.r + B.r + 1.5 * m; if (x * x + y * y >= R * R) return 0; const a = A.a + m, b = A.b + m, k = Math.abs(A.c * B.c + A.d * B.d), l = Math.abs(A.c * B.d - A.d * B.c);      // k, l = cos a sin uhla medzi nimi
  const h1 = a + B.a * k + B.b * l - Math.abs(x * A.c + y * A.d); if (h1 <= DOTYK) return 0; const h2 = b + B.a * l + B.b * k - Math.abs(y * A.c - x * A.d); if (h2 <= DOTYK) return 0;
  const h3 = B.a + a * k + b * l - Math.abs(x * B.c + y * B.d); if (h3 <= DOTYK) return 0; const h4 = B.b + a * l + b * k - Math.abs(y * B.c - x * B.d); return h4 <= DOTYK ? 0 : Math.min(h1, h2, h3, h4);
}
