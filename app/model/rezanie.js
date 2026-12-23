// Rezný plán dosiek: z koľkých celých dosiek sa kusy narežú, kde na doske ktorý leží – čo najmenej dosiek, aj z odrezkov a výrezov na okná; šikmé kusy (štít, väzník, úžľabie) idú po dvoch proti sebe. Vlákna ostávajú po dĺžke dosky, kus sa smie otočiť alebo prevrátiť (OSB má obe strany rovnaké).
//   kusy = kusy z kladenie.js {casti, r, m2} v polohe, v akej idú na dosku (x po šírke dosky, y po dĺžke)
// Vlastník: tento súbor (KNOW-HOW, časom na server); zvonka rezPlan(kusy, [šírka, dĺžka], {pila}) → [{kusy: [{i (poradie v kusy), x, y, s, v, otoc (o 180°), zrk (prevrátený)}]}] (doska po doske), naDoske(kus, miesto) → bod kusa ↦ bod na doske.
import {plocha} from './rovina.js';

const E = 0.5, PILA = 4, NAJUZSI = 60, NAJVYREZ = 300, OPLATI = 50;      // mm: tolerancia; hrúbka rezu; menší odrezok sa neráta; výrez, z ktorého sa ešte reže; od akej úspory sa dva šikmé kusy dajú k sebe
const vyska = (B, x) => { let naj = -Infinity; B.forEach((P, i) => { const Q = B[(i + 1) % B.length], [a, b] = P[0] < Q[0] ? [P, Q] : [Q, P]; if (x < a[0] - 1e-6 || x > b[0] + 1e-6) return; naj = Math.max(naj, b[0] - a[0] < 1e-6 ? Math.max(a[1], b[1]) : a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0])); }); return naj; };

// kus s rovným spodkom a šikmým vrchom: výška nad spodkom v bode x (0…s); keď je rovný vrch, kus sa berie otočený
function sikmy(k) {
  const [x0, y0, x1, y1] = k.r, s = x1 - x0, v = y1 - y0; if (s * v - k.m2 * 1e6 < 2e4) return null;
  for (const otoc of [false, true]) { const C = k.casti.map(B => B.map(([x, y]) => otoc ? [x1 - x, y1 - y] : [x - x0, y - y0])), X = [...new Set(C.flat().map(q => Math.round(q[0] * 10) / 10))].sort((a, b) => a - b), h = x => Math.max(0, ...C.map(B => vyska(B, x))); let m2 = 0; for (let i = 1; i < X.length; i++) m2 += (h(X[i] - 0.01) + h(X[i - 1] + 0.01)) / 2 * (X[i] - X[i - 1]); if (Math.abs(m2 - k.m2 * 1e6) < 1e3) return {h, X, s, v, otoc}; }
  return null;
}
// najtesnejšie dva kusy proti sebe: druhý hore nohami, prípadne prevrátený, pri ľavom alebo pravom okraji → {v, x, y, zrk}
function spolu(a, b, pila) {
  let naj = null; for (const zrk of [false, true]) for (const x of [...new Set([0, a.s - b.s])]) { const hb = zrk ? q => b.h(q) : q => b.h(b.s - q), X = [...a.X, ...b.X.map(q => (zrk ? q : b.s - q) + x)].filter(q => q >= Math.max(0, x) - 1e-6 && q <= Math.min(a.s, x + b.s) + 1e-6), y = Math.max(0, ...X.map(q => a.h(q) + hb(q - x) - b.v)) + pila * 1.2, v = Math.max(a.v, y + b.v); if (!naj || v < naj.v - 1) naj = {v, x: x < 0 ? 0 : x, xa: x < 0 ? -x : 0, y, zrk}; }
  return naj;
}
function poDvoch(L, H, pila) {
  const S = L.map(q => ({q, t: sikmy(q.k)})).filter(o => o.t).sort((a, b) => b.t.v - a.t.v), prec = new Set(), out = [], lepsi = (x, y) => !y || x.uspora > y.uspora + 20 || x.uspora > y.uspora - 20 && x.p.v > y.p.v + 1;      // rovnaká úspora: radšej dvojica, ktorá dosku viac zaplní
  S.forEach((a, i) => { if (prec.has(a.q)) return; let naj = null; for (const b of S.slice(i + 1)) { if (prec.has(b.q) || Math.min(a.t.s, b.t.s) < 0.8 * Math.max(a.t.s, b.t.s)) continue; const p = spolu(a.t, b.t, pila), x = {b, p, uspora: a.t.v + b.t.v - p.v}; if (p.v <= H + E && x.uspora > OPLATI && lepsi(x, naj)) naj = x; } if (!naj) return;
    const {b, p} = naj; prec.add(a.q).add(b.q); out.push({s: Math.max(a.t.s, b.t.s), v: p.v, D: [{i: a.q.i, x: p.xa, y: 0, s: a.t.s, v: a.t.v, otoc: a.t.otoc, zrk: false}, {i: b.q.i, x: p.x, y: p.y, s: b.t.s, v: b.t.v, otoc: !b.t.otoc, zrk: p.zrk}]}); });
  return [...out, ...L.filter(q => !prec.has(q))];
}
// každý kus (alebo dvojica) do najmenšieho odrezku, do ktorého vojde, inak nová doska
function uloz(L, W, H, pila) {
  const D = [], volne = [];
  const vloz = (F, q) => { D[F.d].kusy.push(...q.D.map(c => ({...c, x: F.x + c.x, y: F.y + c.y}))); const ds = F.s - q.s - pila, dv = F.v - q.v - pila, siroko = ds * F.v > F.s * dv; if (ds >= NAJUZSI) volne.push({d: F.d, x: F.x + q.s + pila, y: F.y, s: ds, v: siroko ? F.v : q.v}); if (dv >= NAJUZSI) volne.push({d: F.d, x: F.x, y: F.y + q.v + pila, s: siroko ? q.s : F.s, v: dv});
    if (q.k) for (const [x0, y0, x1, y1] of vyrezy(q.k)) if (Math.min(x1 - x0, y1 - y0) - 2 * pila >= NAJVYREZ) volne.push({d: F.d, x: F.x + x0 + pila, y: F.y + y0 + pila, s: x1 - x0 - 2 * pila, v: y1 - y0 - 2 * pila}); };
  for (const q of L) { let naj = -1; volne.forEach((F, j) => { if (F.s >= q.s - E && F.v >= q.v - E && (naj < 0 || F.s * F.v < volne[naj].s * volne[naj].v)) naj = j; }); if (naj >= 0) vloz(volne.splice(naj, 1)[0], q); else { D.push({kusy: []}); vloz({d: D.length - 1, x: 0, y: 0, s: Math.max(W, q.s), v: Math.max(H, q.v)}, q); } }
  return D;
}
// niekoľko poradí, platí to s najmenším počtom dosiek
const PORADIA = [(a, b) => b.s * b.v - a.s * a.v || b.v - a.v, (a, b) => b.v - a.v || b.s - a.s, (a, b) => b.s - a.s || b.v - a.v];
export function rezPlan(kusy, [W, H], {pila = PILA} = {}) {
  const L = kusy.map((k, i) => { const s = k.r[2] - k.r[0], v = k.r[3] - k.r[1]; return {i, k, s, v, D: [{i, x: 0, y: 0, s, v, otoc: false, zrk: false}]}; }); let naj = null;
  for (const Q of [poDvoch(L, H, pila), L]) for (const f of PORADIA) { const D = uloz([...Q].sort(f), W, H, pila); if (!naj || D.length < naj.length) naj = D; } return naj;
}
export const naDoske = (k, c) => ([x, y]) => { let a = x - k.r[0], b = y - k.r[1]; if (c.zrk) a = c.s - a; if (c.otoc) { a = c.s - a; b = c.v - b; } return [c.x + a, c.y + b]; };
// pravouhlé výrezy kusa (okno, dvere): prázdne polia mriežky z jeho častí, spojené po stĺpcoch
function vyrezy(k) {
  if (k.casti.length < 2) return []; const [x0, y0, x1, y1] = k.r, X = [...new Set(k.casti.flat().map(q => Math.round(q[0])))].sort((a, b) => a - b), Y = [...new Set(k.casti.flat().map(q => Math.round(q[1])))].sort((a, b) => a - b), plne = (x, y) => k.casti.some(B => vnutri(B, x, y)), out = [];
  for (let j = 1; j < Y.length; j++) for (let i = 1; i < X.length; i++) { if (plne((X[i] + X[i - 1]) / 2, (Y[j] + Y[j - 1]) / 2)) continue; const p = out.find(r => r[2] === X[i - 1] && r[1] === Y[j - 1] && r[3] === Y[j]); if (p) p[2] = X[i]; else out.push([X[i - 1], Y[j - 1], X[i], Y[j]]); }
  for (let i = 0; i < out.length; i++) for (let j = out.length - 1; j > i; j--) if (out[i][0] === out[j][0] && out[i][2] === out[j][2] && out[i][3] === out[j][1]) { out[i][3] = out[j][3]; out.splice(j, 1); }
  return out.map(r => [r[0] - x0, r[1] - y0, r[2] - x0, r[3] - y0]).filter(r => r[2] <= x1 - x0 + 1 && r[3] <= y1 - y0 + 1);
}
const vnutri = (B, x, y) => { const zn = plocha(B) > 0 ? 1 : -1; return B.every((P, i) => { const Q = B[(i + 1) % B.length]; return zn * ((Q[0] - P[0]) * (y - P[1]) - (Q[1] - P[1]) * (x - P[0])) > 0; }); };
