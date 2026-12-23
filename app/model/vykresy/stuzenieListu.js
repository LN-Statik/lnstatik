// Stuženie väzníkov na výkrese tak, ako ho značí výkres krovu: v pôdoryse čiary vo farbe druhu so značkou (PZDP, DZDiag…), v pohľade na väzník prierez latky na páse a čiarkovane kríže po oboch stranách diagonály, v tabuľke značenie a výpis kusov.
// Vlastník: tento súbor (čistý výpočet); zvonka kusyStuzenia(stuženia, nad) → [kusy pôdorysu], stuzenieVPohlade(väzník, stuženia, zr) → [kusy pohľadu], riadkyStuzenia(Z, podlažie | null) → [{d, znacka, nazov, latka, kusy: text, bm}].
import {druhStuzenia, vypisStuzenia} from '../stuzenie.js';
import {odcitaj, skalar} from '../rovina.js';
import {obalBodov} from './tvary.js';

const mm = v => Math.round(v).toLocaleString('sk-SK'), koniec = (d, t) => [0, 1].map(i => d.ram.P[i] + d.ram.U[i] * t), dlzka = d => d.B[1][0];
export function kusyStuzenia(X, nad) {
  return X.flatMap(x => { const L = x.dreva.map(d => [koniec(d, 0), koniec(d, dlzka(d))]), zn = druhStuzenia(x.p.d)[1], popisane = x.p.d === 'dd' ? [L[Math.floor(L.length / 4) * 2]] : L, o = nad ? {nad: true} : {};
    return [{druh: 'stuz', id: x.p.id, tr: x.vzhlad, vypln: null, hrany: L, ...o}, ...popisane.map(([A, B]) => ({druh: 'znacky', id: x.p.id, popisok: {t: zn, A, B}, patri: 'stuz', ...o}))]; });
}
// kde latka pretína rovinu väzníka: jej prierez v súradniciach (s, z)
function rezLatky(d, x) { const n = x.n, {P, U, V, N} = d.ram, un = U[0] * n[0] + U[1] * n[1]; if (Math.abs(un) < 0.2) return null; const t = skalar(odcitaj(x.p.a, P), n) / un; if (t < -1 || t > dlzka(d) + 1) return null; const w = d.B[2][1], na = (v, k) => { const Q = [0, 1, 2].map(i => P[i] + V[i] * v + N[i] * k); const tt = skalar(odcitaj(x.p.a, Q), n) / un; const R = [0, 1, 2].map(i => Q[i] + U[i] * tt); return [skalar(odcitaj(R, x.p.a), x.u), R[2]]; }; return {B: [na(-w, 0), na(w, 0), na(w, d.k1), na(-w, d.k1)], stred: na(0, d.k1 / 2), strana: N[0] * x.u[0] + N[1] * x.u[1] || N[2]}; }
export function stuzenieVPohlade(x, X, zr) {
  const out = []; for (const y of X) { const R = y.dreva.map(d => rezLatky(d, x)).filter(Boolean); if (!R.length) continue; const rez = R.map(q => zr(q.B)); out.push({druh: 'stuz', id: y.p.id, tr: y.vzhlad + 'Rez', vypln: rez, hrany: null, o: obalBodov(rez.flat()), hl: 0});
    if (y.p.d === 'dd') { const H = [1, -1].map(s => R.filter(q => Math.sign(q.strana) === s).map(q => q.stred)).filter(S => S.length > 1).map(S => zr([S.reduce((a, b) => b[1] > a[1] ? b : a), S.reduce((a, b) => b[1] < a[1] ? b : a)])); if (H.length) out.push({druh: 'stuz', id: y.p.id, tr: y.vzhlad, vypln: null, hrany: H, o: null}); } }
  return out;
}
export const riadkyStuzenia = (Z, pd) => vypisStuzenia(Z.telesa().krov.filter(x => pd == null || Z.pd(x.p.pd) === Z.pd(pd))).map(q => ({d: q.d, znacka: q.znacka, nazov: druhStuzenia(q.d)[2], latka: q.a + ' × ' + q.b + ' ' + q.tr, kusy: q.kusy.map(([L, n]) => n + ' × ' + mm(L)).join(', '), bm: q.bm}));
