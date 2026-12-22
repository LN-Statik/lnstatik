// Prichytenie v reze: konce a stredy prútov, osi pásov, uzly a zvislice / vodorovné z nich. V reze je stále zapnuté – bez nastavení (22. 12. používateľ: „v reze nechcem vidieť tie pomôcky“).
// Značky a poradie druhov sú rovnaké ako v pôdoryse (zakazka/prichytenie.js – chyt). Shift = vodorovne, Ctrl = zvislo od posledného bodu.
// Vlastník: tento súbor; zvonka cieleRezu(x) → C, bodRezu(C, {p, a, obr, mx, my, zamok}) → {p, druh, vod}, polohaUzla(C, s, dosah) → s (na zvislicu iného uzla alebo stredu).
import {chyt} from '../zakazka/prichytenie.js';

const PX = 10, VOD_PX = 8, VSETKO = {koncove: true, stredy: true, kolmo: true, hrany: true};
const stred = (A, B) => [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];

export function cieleRezu(x) {
  const t = x.tvar, body = [], hrany = [], zvisle = [], bod = (P, d) => { body.push([P[0], P[1], 0, d]); if (!zvisle.some(q => Math.abs(q[0] - P[0]) < 1)) zvisle.push(P); };
  if (t.W) { const {S0, S1, zd, zh} = t.W, L = [S0, ...t.H.map(q => q[0]).filter(s => s > S0 + 1 && s < S1 - 1), S1].map(s => [s, zh(s)]);      // osi pásov (krokiev)
    L.forEach((P, i) => { bod(P, 'koncove'); if (i) { bod(stred(L[i - 1], P), 'stredy'); hrany.push([L[i - 1], P, 0]); } });
    if (zd) { const M = [S0, ...t.G.map(q => q[0]).filter(s => s > S0 + 1 && s < S1 - 1), S1].map(s => [s, zd(s)]); M.forEach((P, i) => { bod(P, 'koncove'); if (i) { bod(stred(M[i - 1], P), 'stredy'); hrany.push([M[i - 1], P, 0]); } }); } }
  for (const d of x.dreva) if (d.os) { const [A, B] = d.os; bod(A, 'koncove'); bod(B, 'koncove'); bod(stred(A, B), 'stredy'); hrany.push([A, B, 0]); }
  for (const o of t.opory) bod([(o.s0 + o.s1) / 2, o.z], 'stredy');
  return {body, hrany, kruhy: [], zvisle};
}

export function bodRezu(C, {p, a, obr, mx, my, zamok}) {
  const px = P => { const [X, Y] = obr(P); return Math.hypot(X - mx, Y - my); };
  let v = chyt(C, {p, a, typy: VSETKO, obr, mx, my, px: PX}) || {p, druh: null, vod: []};
  if (a && zamok) { const Z = v.druh ? v.p : null; return {p: zamok === 'x' ? [v.p[0], a[1]] : [a[0], v.p[1]], druh: Z ? 'vodiace' : null, vod: Z ? [[Z, zamok === 'x' ? [Z[0], a[1]] : [a[0], Z[1]]]] : []}; }
  if (v.druh === 'koncove' || v.druh === 'stredy' || v.druh === 'kolmo') return v;
  // zvislice (a z posledného bodu aj vodorovná): na osi pásu priesečník s ňou, inak najbližšia z každého smeru
  const Z = a ? [a, ...C.zvisle] : C.zvisle; let nx = null, nz = null;
  if (v.druh === 'hrany' && Math.abs(v.hrana[0]) > 1e-6) { for (const q of Z) { const X = [q[0], v.p[1] + (q[0] - v.p[0]) * v.hrana[1] / v.hrana[0]], d = px(X); if (d < VOD_PX && (!nx || d < nx.d)) nx = {q, d, X}; } return nx ? {p: nx.X, druh: 'vodiace', vod: [[nx.q, nx.X]]} : v; }
  if (v.druh) return v;
  for (const q of Z) { const X = [q[0], p[1]], Y = [p[0], q[1]], dx = px(X), dz = px(Y); if (dx < VOD_PX && (!nx || dx < nx.d)) nx = {q, d: dx}; if (q === a && dz < VOD_PX) nz = {q, d: dz}; }
  const P = [nx ? nx.q[0] : p[0], nz ? nz.q[1] : p[1]]; return {p: P, druh: nx || nz ? 'vodiace' : null, vod: [nx, nz].filter(Boolean).map(n => [n.q, P])};
}
export function polohaUzla(C, s, dosah) { let n = null; for (const q of C.zvisle) { const d = Math.abs(q[0] - s); if (d <= dosah && (n == null || d < Math.abs(n - s))) n = q[0]; } return n == null ? Math.round(s) : n; }
