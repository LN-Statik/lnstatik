// ================================================================== ZAVETRENIE VÄZNÍKOVÉHO KROVU (LayoutBrace z Pamiru) – druh a natočenie prierezu
// používateľ 10. 11. 2026: modré = zavetrenie spodného pásu – Pamir ho dáva VŽDY naplocho; červené = zavetrenie diagonál;
// ostatné = pozdĺžne zavetrenie diagonál alebo pozdĺžne zavetrenie horného pásu. V Pamire sa prvky dajú pootočiť (naplocho) – natočenie r (°) je v súbore.
// Druh podľa polohy voči väzníkom: v miestach, kde zavetrenie prechádza rovinou väzníka, porovnať výšku s dolným a horným okrajom väzníka.
import {vSpan} from '../apps/vazniky/geom3d.js';

export const BR_KINDS = [
  {k: 'sp', n: 'Zavetrenie spodného pásu', col: 0x2F6FD0, css: '#2F6FD0'},
  {k: 'dg', n: 'Zavetrenie diagonál', col: 0xD03A2C, css: '#D03A2C'},
  {k: 'pd', n: 'Pozdĺžne zavetrenie diagonál', col: 0xE08A1E, css: '#E08A1E'},
  {k: 'hp', n: 'Pozdĺžne zavetrenie horného pásu', col: 0x3E9A4A, css: '#3E9A4A'},
];

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot2 = (a, b) => a[0] * b[0] + a[1] * b[1];
const norm = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

// priesečníky zavetrenia s rovinami väzníkov: poloha vo väzníku (výška nad spodkom / pod vrchom v danom mieste)
function hits(R, q) {
  const out = [], A = q.a, B = q.b, d = sub(B, A);
  R.sol.forEach(S => { if (S.lie || Math.abs(S.s || 0) > 1e-6) return; const F = R.byMark[S.tm]; if (!F || F.brace) return;
    const den = d[0] * S.n[0] + d[1] * S.n[1]; if (Math.abs(den) < 1e-6) return; const t = ((S.P0[0] - A[0]) * S.n[0] + (S.P0[1] - A[1]) * S.n[1]) / den; if (t < -0.02 || t > 1.02) return;
    const P = [A[0] + d[0] * t, A[1] + d[1] * t, A[2] + d[2] * t], x = dot2(sub(P, [S.P0[0], S.P0[1], 0]), S.u) / (S.c || 1); if (x < F.box[0] - 30 || x > F.box[2] + 30) return;
    const v = vSpan(F.members, x); if (!v) return; const y = P[2] - (S.z || 0); out.push({lo: v[0], hi: v[1], y}); });
  return out;
}

// druh zavetrenia
export { hits as braceHits };
export function braceKind(R, q) {
  if (q.k) return q.k;      /* typ zvolený pri kreslení / ručne (2. 12.) */
  /* 12. 12. používateľ: „nesedia farby stužení“ – druh podľa názvu z Pamiru, sklon latky (napr. PZDP 25–121 mm) nerozhoduje:
     PZDP = pozdĺžne zavetrenie dolného (spodného) pásu, PZHP = horného pásu, PZDiag = pozdĺžne zavetrenie diagonál, DZDiag = zavetrenie diagonál */
  { const n = String(q.n || '').toUpperCase().replace(/\s+/g, ''); if (/^PZDP|^PZSP/.test(n)) return 'sp'; if (/^PZHP/.test(n)) return 'hp'; if (/^PZDIAG/.test(n)) return 'pd'; if (/^DZDIAG/.test(n)) return 'dg'; }
  const H = hits(R, q), flat = Math.abs(q.b[2] - q.a[2]) < 50;
  const top = H.length && H.every(h => h.hi - h.y < 160), low = H.length && H.filter(h => h.y - h.lo < 260).length >= H.length / 2;
  if (top && (H.length >= 2 || Math.abs(q.b[2] - q.a[2]) < 400)) return 'hp';      /* 2. 12. (25ZK050): diagonála zo spodu, ktorá trafí len jeden väzník pri hornom páse, je červená (dg), nie zelená */
  if (flat) return low || !H.length ? 'sp' : 'pd';
  return 'dg';
}

// natočenie prierezu: smer výšky h (väčší rozmer) – bez natočenia = výška v zvislej rovine cez os, r (°) = pootočenie okolo osi (Pamir);
// zavetrenie spodného pásu vždy naplocho (výška vodorovne)
export function braceAxes(q, kind) {
  const X = norm(sub(q.b, q.a)); let Zp = [-X[2] * X[0], -X[2] * X[1], 1 - X[2] * X[2]]; if (Math.hypot(...Zp) < 1e-6) Zp = [1, 0, 0]; Zp = norm(Zp);
  const W = cross(X, Zp); let r = (q.r || 0) * Math.PI / 180; if (kind === 'sp') r = Math.PI / 2;
  const Hd = norm(Zp.map((v, i) => Math.cos(r) * v - Math.sin(r) * W[i])), T = cross(X, Hd);
  return {X, H: Hd, T, h: Math.max(q.w, q.h), t: Math.min(q.w, q.h)};
}
