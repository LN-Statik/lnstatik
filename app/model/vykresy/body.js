// Body pohľadu, na ktoré sa kótuje: rohy, stredy a hrany toho, čo na pohľade vidno. Kóta si pamätá, ktorý bod ktorého prvku meria – po zmene modelu ide za ním, a keď prvok alebo bod zmizne, označí sa.
//   kľúč bodu {p: id prvku, i: poradie vrcholu, n: počet vrcholov prvku, j?: druhý vrchol hrany, t?: poloha na hrane (0…1), x?: {p, i, n, j} – druhá hrana, bod je ich priesečník (krokva na líci steny: kóta ide za krokvou aj za stenou)}
// Vlastník: tento súbor (čistý výpočet); zvonka zberBodov() → {L, pridaj(druh, id, V, hrany?)}, obvod(V), cieleBodov(G, v) → {body, hrany, kruhy} pre chyt (zakazka/prichytenie.js), kVrcholu(ciele, bod), klucBodu(G, bod) → kľúč | null, bodKluca(G, kľúč, povodny) → [x, y] | null, podlaModelu(G, p) → {p: kóta na súčasných bodoch, stratena}.
import {vyrovnaj} from '../koty.js';
import {obalBodov} from './tvary.js';

const DOTYK = 1, BLIZKO = 2, SIKMO = 0.05;      // mm; hrany skoro rovnakého smeru priesečník neurčia (sínus uhla)
export const obvod = V => V.map((_, i) => [i, (i + 1) % V.length]);
export function zberBodov() { const L = [], M = new Map(); return {L, pridaj(druh, id, V, H = obvod(V)) { let b = M.get(id); if (!b) { b = {druh, id, V: [], H: []}; M.set(id, b); L.push(b); } const n = b.V.length; b.V.push(...V); b.H.push(...H.map(([i, j]) => [i + n, j + n])); }}; }
const stred = (a, b, t = 0.5) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

// vrcholy bližšie než BLIZKO sa na papieri rozoznať nedajú (drobné skosenie konca dreva): platí ten vonkajší – inak by kóta ukázala 9 999 namiesto 10 000
function vonkajsie(L) {
  const o = obalBodov(L); if (!o) return []; const S = [(o[0] + o[2]) / 2, (o[1] + o[3]) / 2], P = L.map(q => ({q, r: d(q, S), von: false})).sort((a, b) => a.q[0] - b.q[0]);
  P.forEach((a, i) => { for (let j = i + 1; j < P.length && P[j].q[0] - a.q[0] < BLIZKO; j++) if (d(a.q, P[j].q) < BLIZKO) (a.r >= P[j].r ? P[j] : a).von = true; }); return P.filter(p => !p.von).map(p => p.q);
}
export function cieleBodov(G, v) {
  const skry = new Set(v.skry), B = G.body.filter(b => !skry.has(b.druh)), body = vonkajsie(B.flatMap(b => b.V)).map(q => [q[0], q[1], 0, 'koncove']), hrany = [];
  for (const b of B) for (const [i, j] of b.H) { const P = b.V[i], Q = b.V[j]; if (d(P, Q) < BLIZKO) continue; const S = stred(P, Q); body.push([S[0], S[1], 0, 'stredy']); hrany.push([P, Q, 0]); }
  return {body, hrany, kruhy: []};
}
// iný chytený bod (stred, priesečník) tesne pri vrchole = ten vrchol
export const kVrcholu = (C, q) => C.body.find(b => b[3] === 'koncove' && d(b, q) < BLIZKO) || null;
const naHrane = (P, Q, q) => { const e = [Q[0] - P[0], Q[1] - P[1]], L2 = e[0] * e[0] + e[1] * e[1] || 1, t = Math.max(0, Math.min(1, ((q[0] - P[0]) * e[0] + (q[1] - P[1]) * e[1]) / L2)); return [t, d(stred(P, Q, t), q)]; };
export function klucBodu(G, q) {
  let naj = DOTYK, out = null; for (const b of G.body) b.V.forEach((P, i) => { const l = d(P, q); if (l < naj) { naj = l; out = {p: b.id, i, n: b.V.length}; } }); if (out) return out;
  const H = []; for (const b of G.body) for (const [i, j] of b.H) { const P = b.V[i], Q = b.V[j], D = d(P, Q); if (D < DOTYK) continue; const [t, l] = naHrane(P, Q, q); if (l < DOTYK) H.push({l, t, k: {p: b.id, i, n: b.V.length, j}, e: [(Q[0] - P[0]) / D, (Q[1] - P[1]) / D]}); }
  if (!H.length) return null; H.sort((a, b) => a.l - b.l); const A = H[0], B = H.find(h => h.k.p !== A.k.p && Math.abs(A.e[0] * h.e[1] - A.e[1] * h.e[0]) > SIKMO); return {...A.k, t: Math.round(A.t * 1e5) / 1e5, ...(B ? {x: B.k} : {})};
}
// priesečník priamok dvoch hrán
function kriz([P, Q], [S, T]) { const e = [Q[0] - P[0], Q[1] - P[1]], f = [T[0] - S[0], T[1] - S[1]], D = e[0] * f[1] - e[1] * f[0]; if (Math.abs(D) < 1e-6) return null; const t = ((S[0] - P[0]) * f[1] - (S[1] - P[1]) * f[0]) / D; return [P[0] + e[0] * t, P[1] + e[1] * t]; }
export function bodKluca(G, k, povodny) {
  const najdi = q => G.body.find(x => x.id === q.p), b = najdi(k), c = k.x && najdi(k.x); if (!b || (k.x && !c)) return null;
  if (b.V.length === k.n && (!c || c.V.length === k.x.n)) return k.j == null ? b.V[k.i] : c ? kriz([b.V[k.i], b.V[k.j]], [c.V[k.x.i], c.V[k.x.j]]) : stred(b.V[k.i], b.V[k.j], k.t);
  const P = b.V.find(q => d(q, povodny) < DOTYK); if (P) return P; return b.H.some(([i, j]) => naHrane(b.V[i], b.V[j], povodny)[1] < DOTYK) ? povodny : null;      // prvok sa prerobil (iný počet bodov): platí, kým na tom mieste nejaký jeho bod je
}
// kresba s kľúčmi (kóta, popis…) na bodoch, kde sú teraz; bod bez kľúča je voľný a ostáva
export function podlaModelu(G, p) {
  if (!p.kl || !G || !G.body) return {p, stratena: !!(p.kl && p.kl.some(Boolean))}; let stratena = false, zmena = false;
  const body = p.body.map((q, i) => { const k = p.kl[i]; if (!k) return q; const n = bodKluca(G, k, q); if (!n) { stratena = true; return q; } if (d(n, q) > 0.01) zmena = true; return n; });
  if (!zmena) return {p, stratena}; const n = {...p, body: body.map(q => q.slice())}; if (p.typ === 'kota') vyrovnaj(n); else if (p.typ === 'popis' || p.typ === 'text') for (let i = 1; i < n.body.length; i++) n.body[i] = p.body[i].map((v, o) => v + n.body[0][o] - p.body[0][o]); return {p: n, stratena};
}
