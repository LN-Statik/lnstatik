// Prichytenie v reze: rohy, hrany a osi všetkého reziva, stredy, priesečníky osí s hranami, pomúrnice a steny; zvislice / vodorovné z uzlov (22. 12. používateľ: „k hranám reziva, k osi alebo k hocijakým referenčným bodom“). V reze je stále zapnuté – bez nastavení (22. 12. používateľ: „v reze nechcem vidieť tie pomôcky“).
// Značky a poradie druhov sú rovnaké ako v pôdoryse (zakazka/prichytenie.js – chyt). Shift = vodorovne, Ctrl = zvislo od posledného bodu.
// Vlastník: tento súbor; zvonka cieleRezu(x) → C (všetko), cieleDiagonaly(x) → C (len dôležité body), bodRezu(C, {p, a, obr, mx, my, zamok}) → {p, druh, vod}, polohaUzla(C, s, dosah) → s (na zvislicu iného uzla alebo stredu).
import {chyt, prienik} from '../zakazka/prichytenie.js';
import {osiDreva} from './osi.js';

const PX = 10, VOD_PX = 8, VSETKO = {koncove: true, stredy: true, priesecnik: true, kolmo: true, hrany: true};
const stred = (A, B) => [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];

export function cieleRezu(x) {
  const t = x.tvar, body = [], hrany = [], zvisle = [], vodiaci = P => { if (!zvisle.some(q => Math.abs(q[0] - P[0]) < 1)) zvisle.push(P); }, bod = (P, d) => body.push([P[0], P[1], 0, d]);
  const usecka = (A, B) => { bod(A, 'koncove'); bod(B, 'koncove'); bod(stred(A, B), 'stredy'); hrany.push([A, B, 0]); }, osi = osiDreva(x), uzly = x.dreva.filter(d => d.uz).flatMap(d => d.uz);
  uzly.forEach(P => { bod(P, 'koncove'); vodiaci(P); });      // uzly prútov (os môže byť posunutá vedľa)
  osi.forEach(([A, B]) => { hrany.push([A, B, 0]); bod(stred(A, B), 'stredy'); bod(A, 'koncove'); bod(B, 'koncove'); [A, B, stred(A, B)].forEach(vodiaci); });
  const zac = hrany.length; for (const d of x.dreva) d.B.forEach((P, i) => { const Q = d.B[(i + 1) % d.B.length]; if (Math.hypot(Q[0] - P[0], Q[1] - P[1]) > 1) usecka(P, Q); });
  for (const o of t.opory) { const w0 = o.w0 == null ? o.s0 : o.w0, w1 = o.w1 == null ? o.s1 : o.w1; usecka([o.s0, o.z], [o.s1, o.z]); usecka([w0, o.zs], [w1, o.zs]); [[o.s0, o.z], [o.s1, o.z], [(o.s0 + o.s1) / 2, o.z], [w0, o.zs], [w1, o.zs]].forEach(vodiaci); }
  for (const O of osi) for (const H of hrany.slice(zac)) { const X = prienik([...O, 0], H); if (X) bod(X, 'priesecnik'); }      // os prúta × hrana pásu
  return {body, hrany, kruhy: [], zvisle};
}

// diagonála a prút: len body, na ktorých záleží (22. 12. používateľ: „nech sa neviem prichytávať na 1000 bodoch… na pomúrnici, vo vrchole a takýchto dôležitých“) – všetko na vnútorných hranách pásov / krokiev:
//   uzly, vrchol a lomy, nad stredom pomúrnic (väzník), pod väznicou, stredy medzi nimi; zvislica z nich na druhý pás; mimo bodov ide koniec po hrane pásu, medzi pásmi voľne alebo na os iného dreva
export function cieleDiagonaly(x) {
  const t = x.tvar, W = t.W, body = [], hrany = [], zvisle = [];
  for (const [k, C] of Object.entries(t.vnutro)) {
    const f = W.na[k], D = C.filter(p => p[0] > W.S0 && p[0] < W.S1), S = [W.S0, ...D.map(p => p[0]), W.S1], P = D.map(p => p[0]).concat(t.uzly[k[0]].filter(q => q.k === k).map(q => q.s), k === 'dv' ? t.opory.map(o => (o.s0 + o.s1) / 2) : (t.vaznice || []).map(v => v.s)).filter(s => s > W.S0 && s < W.S1).sort((a, b) => a - b).filter((s, i, A) => !i || s - A[i - 1] > 1);
    for (let i = 1; i < S.length; i++) if (S[i] - S[i - 1] > 1) hrany.push([[S[i - 1], f(S[i - 1] + 1e-6)], [S[i], f(S[i] - 1e-6)], 0]);
    P.forEach(s => { body.push([s, f(s), 0, 'koncove']); zvisle.push([s, f(s)]); }); for (const Q of [S, [W.S0, ...P, W.S1]]) Q.forEach((s, i, A) => { if (i && s - A[i - 1] > 600) { const m = (s + A[i - 1]) / 2; body.push([m, f(m), 0, 'stredy']); } });
  }
  for (const [A, B] of osiDreva(x, !!t.vnutro.dv)) hrany.push([A, B, 0]);
  return {body, hrany, kruhy: [], zvisle, dnu: ([s, z]) => { const h = W.na.hs, d = W.na.dv; return [s, Math.min(h ? h(s) : z, d ? Math.max(d(s), z) : z)]; }};
}

const BODY = new Set(['koncove', 'stredy', 'priesecnik', 'kolmo']);
export function bodRezu(C, {p, a, obr, mx, my, zamok}) {
  if (C.dnu) { p = C.dnu(p); [mx, my] = obr(p); }      // kurzor v páse = na jeho hrane
  const px = P => { const [X, Y] = obr(P); return Math.hypot(X - mx, Y - my); };
  let v = chyt(C, {p, a, typy: VSETKO, obr, mx, my, px: PX}) || {p, druh: null, vod: []};
  if (a && zamok) { const Z = v.druh ? v.p : null; return {p: zamok === 'x' ? [v.p[0], a[1]] : [a[0], v.p[1]], druh: Z ? 'vodiace' : null, vod: Z ? [[Z, zamok === 'x' ? [Z[0], a[1]] : [a[0], Z[1]]]] : []}; }
  if (BODY.has(v.druh)) return v;
  // zvislice (a z posledného bodu aj vodorovná): na osi pásu priesečník s ňou, inak najbližšia z každého smeru
  const Z = a ? [a, ...C.zvisle] : C.zvisle; let nx = null, nz = null;
  if (v.druh === 'hrany' && Math.abs(v.hrana[0]) > 1e-6) { for (const q of Z) { const X = [q[0], v.p[1] + (q[0] - v.p[0]) * v.hrana[1] / v.hrana[0]], d = px(X); if (d < VOD_PX && (!nx || d < nx.d)) nx = {q, d, X}; } return nx ? {p: nx.X, druh: 'vodiace', vod: [[nx.q, nx.X]]} : v; }
  if (v.druh) return v;
  for (const q of Z) { const X = [q[0], p[1]], Y = [p[0], q[1]], dx = px(X), dz = px(Y); if (dx < VOD_PX && (!nx || dx < nx.d)) nx = {q, d: dx}; if (q === a && dz < VOD_PX) nz = {q, d: dz}; }
  const P = [nx ? nx.q[0] : p[0], nz ? nz.q[1] : p[1]]; return {p: P, druh: nx || nz ? 'vodiace' : null, vod: [nx, nz].filter(Boolean).map(n => [n.q, P])};
}
export function polohaUzla(C, s, dosah) { let n = null; for (const q of C.zvisle) { const d = Math.abs(q[0] - s); if (d <= dosah && (n == null || d < Math.abs(n - s))) n = q[0]; } return n == null ? Math.round(s) : n; }
