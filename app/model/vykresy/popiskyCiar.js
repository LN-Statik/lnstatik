// Značky pozdĺž čiar na výkrese (stuženie): každá pri svojej čiare tam, kde neprekryje iný text, značku spoja, inú čiaru stuženia ani – keď sa dá – drevo; najradšej v strede čiary a nad ňou, čitateľná zdola alebo sprava.
// Vlastník: tento súbor (čistý výpočet); zvonka popiskyCiar(K (viditeľné kusy pohľadu), T (hotové tvary pohľadu, mm modelu), m, vp, spoje? (miesta značiek – miestaZnaciek.js)) → [{t, p, u, vp, zar} pre textNaPapieri].
import {sirka} from './pismo.js';
import {rohyTextu} from './tvary.js';
import {ram, ramUsecky, hlbka} from '../ramy.js';
import {ramySpojov} from '../miestaZnaciek.js';
import {skalar} from '../rovina.js';

const CENA = {text: 1000, ciara: 60, drevo: 8, dole: 1}, OD = 0.8, MEDZERA = 0.6;      // čím vyššia, tým skôr sa tomu značka vyhne (posun o výšku písma stojí 1); mm papiera: nad čiarou, voľné miesto okolo
// vypuklý mnohouholník a obdĺžnik zasahujú do seba (oddeľujúca os)
const osi = B => B.map((P, i) => { const Q = B[(i + 1) % B.length]; return [Q[1] - P[1], P[0] - Q[0]]; }), rozsah = (B, n) => { const S = B.map(q => skalar(q, n)); return [Math.min(...S), Math.max(...S)]; };
const zasahuje = (A, B) => [...osi(A), ...osi(B)].every(n => { const [a, b] = rozsah(A, n), [c, d] = rozsah(B, n); return a < d && c < b; }), rohy = ({s, osi: [[u, a], [n, b]]}) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [s[0] + u[0] * a * i + n[0] * b * j, s[1] + u[1] * a * i + n[1] * b * j]);
export function popiskyCiar(K, T, m, vp, spoje = null) {
  const Z = [...T.filter(q => q.t != null && q.t.trim()).map(q => ({B: rohyTextu({...q, em: q.em * m}), c: CENA.text})), ...(spoje ? ramySpojov(spoje).map(R => ({R, c: CENA.text})) : []), ...K.filter(k => k.druh === 'stuz' && k.hrany).flatMap(k => k.hrany.map(h => ({R: ramUsecky(...h), c: CENA.ciara}))), ...K.filter(k => k.vypln && k.druh === 'vaznik').flatMap(k => k.vypln.map(B => ({B, c: CENA.drevo})))], g = MEDZERA * m;
  return K.filter(k => k.popisok).map(({popisok: {t, A, B}}) => {
    let e = [B[0] - A[0], B[1] - A[1]]; const L = Math.hypot(...e) || 1; e = e.map(v => v / L); if (e[0] < -1e-6 || Math.abs(e[0]) <= 1e-6 && e[1] < 0) { [A, B] = [B, A]; e = e.map(v => -v); } const n = [-e[1], e[0]], u = Math.atan2(e[1], e[0]), w = sirka(t, vp / m, 600) * m, bod = (s, k) => [A[0] + e[0] * s + n[0] * k, A[1] + e[1] * s + n[1] * k]; let naj = null;
    for (let i = 0; i * vp <= Math.max(0, L - w) / 2; i++) for (const zn of i ? [1, -1] : [1]) for (const nad of [true, false]) { const s = L / 2 + i * vp * zn, k = nad ? OD * m : -OD * m - vp * 0.74, zaklad = i + (nad ? 0 : CENA.dole); if (naj && naj.c <= zaklad) continue; const R = ram(bod(s, k + vp * 0.37), u, w / 2 + g, vp * 0.37 + g / 2), Rb = rohy(R), c = zaklad + Z.reduce((q, z) => q + ((z.R ? hlbka(R, z.R) > 0 : zasahuje(Rb, z.B)) ? z.c : 0), 0); if (!naj || c < naj.c) naj = {c, s, k, R}; }
    Z.push({R: naj.R, c: CENA.text}); return {t, p: bod(naj.s, naj.k), u, vp, zar: 'stred'};
  });
}
