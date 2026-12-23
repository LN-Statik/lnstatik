// Prút: voľný kus dreva medzi dvoma bodmi v priestore (vzpera, vešadlo, vodorovný aj zvislý).
//   prvok {id: 'pr1', typ: 'prut', pd, hl, a, b (konce osi v pôdoryse), za, zb (výšky koncov nad podlahou podlažia), s: [šírka, výška], u (natočenie okolo osi, °; pri zvislom otočenie v pôdoryse), ka, kb (koniec: 'k' kolmý, 'z' zvislý, 'v' vodorovný, 'd' po drevo, ktoré mu stojí v ceste)}
//   Koniec 'd' sa oreže po ploche prvého dreva, na ktoré os (alebo hrana) pri konci narazí (od PRED mm pred koncom po ZA mm za ním, aj predĺži); keď tam nič nie je, je kolmý.
// Vlastník: tento súbor (čistý výpočet); rozhranie: prvky.js. Zvonka PRUT, PRUT0 (predvolené hodnoty), KONCE [[kľúč, názov]…], osPruta(p, podlažie) → {A, B: [x, y, z], L (dĺžka), sklon (°)}.
import {orez, kolmy, odcitaj, vObryse} from './rovina.js';
import {rovinaRezu} from './ukosy.js';

export const PRUT0 = {s: [100, 140], u: 0, ka: 'k', kb: 'k'}, KONCE = [['k', 'Kolmý'], ['z', 'Zvislý'], ['v', 'Vodorovný'], ['d', 'Po drevo']];
const PRED = 500, ZA = 300, RAD = Math.PI / 180, SKORO = 0.05;      // mm; sin alebo cos, pod ktorým je os zvislá / vodorovná
const kladne = v => Number.isFinite(v) && v > 0, bod = P => Array.isArray(P) && P.length === 2 && P.every(Number.isFinite), kon = v => KONCE.some(k => k[0] === v) ? v : 'k';
const sk = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], na = (P, v, t) => [P[0] + v[0] * t, P[1] + v[1] * t, P[2] + v[2] * t], krat = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export function osPruta(p, pd) { const A = [...p.a, pd.z + p.za], B = [...p.b, pd.z + p.zb], L = Math.hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2]); return {A, B, L, sklon: Math.asin(Math.min(1, Math.abs(B[2] - A[2]) / (L || 1))) / RAD}; }

// prvá plocha dreva, do ktorej vojde polpriamka z M smerom von: {m (kolmica von), c, zvisla? (smer zvislej plochy v pôdoryse), bod} – ostáva strana s M
function plochaDreva(M, von, tQ, V, id) {
  let naj = null; for (const x of V) { if (x.p.id === id || !x.tvar) continue; for (const d of x.dreva) { if (d.ram) continue; const E = odcitaj(M, d.P), s0 = E[0] * d.u[0] + E[1] * d.u[1], k0 = E[0] * d.n[0] + E[1] * d.n[1], ds = von[0] * d.u[0] + von[1] * d.u[1], dk = von[0] * d.n[0] + von[1] * d.n[1], T = [];
    if (Math.abs(dk) > 1e-9) for (const k of [d.k0, d.k1]) T.push({t: (k - k0) / dk, m: [...d.n, 0], c: d.n[0] * d.P[0] + d.n[1] * d.P[1] + k, zvisla: d.u});
    d.B.forEach((P, i) => { const Q = d.B[(i + 1) % d.B.length], es = Q[0] - P[0], ez = Q[1] - P[1], q = ds * ez - von[2] * es, l = Math.hypot(es, ez); if (Math.abs(q) < 1e-9 || l < 1e-6) return; const t = ((P[0] - s0) * ez - (P[1] - M[2]) * es) / q, w = ((P[0] - s0) * von[2] - (P[1] - M[2]) * ds) / q; if (w < -1e-6 || w > 1 + 1e-6) return; const m = [-ez * d.u[0] / l, -ez * d.u[1] / l, es / l]; T.push({t, m, c: m[0] * d.P[0] + m[1] * d.P[1] + (-ez * P[0] + es * P[1]) / l, zvisla: Math.abs(es) < 1e-6 ? d.n : null}); });
    T.sort((a, b) => a.t - b.t); for (let i = 0; i < T.length - 1; i++) { if (T[i + 1].t - T[i].t < 0.5) continue; const t = (T[i].t + T[i + 1].t) / 2, s = s0 + ds * t, k = k0 + dk * t, z = M[2] + von[2] * t; if (k < d.k0 || k > d.k1 || !vObryse(d.B, [s, z])) continue; const r = T[i]; if (r.t > 0 && r.t > tQ - PRED && r.t < tQ + ZA && (!naj || r.t < naj.t)) naj = r; break; } } }
  if (!naj) return null; const zn = sk(naj.m, M) > naj.c ? -1 : 1; return {m: naj.m.map(v => v * zn), c: naj.c * zn, zvisla: naj.zvisla, bod: na(M, von, naj.t)};
}
// obrys B v rovine F = {P, U, V, N} orezaný rovinou m · X ≤ c; hrúbka K = [k0, k1]: drevo rovinu nikde neprerazí (dlhsi = nechá dlhší bok, šikmý rez dorobí úkos)
function orezRovinou(B, F, {m, c}, K, dlhsi = false) { const o = K.map(k => sk(m, F.P) + k * sk(m, F.N) - c), q = dlhsi ? [Math.min(...o)] : o; return q.reduce((Q, v) => Q.length < 3 ? Q : orez(Q, sk(m, F.U), sk(m, F.V), v), B); }

function drevoPruta(p, pd, V) {
  const {A, B, L} = osPruta(p, pd), D = [0, 1, 2].map(i => (B[i] - A[i]) / L), vod = Math.hypot(D[0], D[1]), zvisly = vod < SKORO, f = p.u * RAD, u = zvisly ? [Math.cos(f), Math.sin(f)] : [D[0] / vod, D[1] / vod], n = kolmy(u), stvrt = !zvisly && Math.abs(Math.sin(2 * f)) > 1e-6, M = na(A, D, L / 2), E = 2 * (ZA + Math.max(...p.s));
  const [s, v] = !zvisly && !stvrt && Math.abs(Math.sin(f)) > 0.5 ? [p.s[1], p.s[0]] : p.s, DOSKA = {P: [A[0], A[1], 0], U: [...u, 0], V: [0, 0, 1], N: [...n, 0]}, T0 = krat(D, [...n, 0]).map(q => -q);      // T0 = kolmo na os v zvislej rovine
  const konce = [[A, D.map(q => -q), p.ka], [B, D, p.kb]].map(([Q, von, k]) => { const r = k === 'd' ? [0, 1, -1].reduce((x, zn) => x || plochaDreva(na(M, T0, zn * (v / 2 - 1)), von, L / 2, V, p.id), null) : k === 'z' && !zvisly ? {m: [von[0] / vod, von[1] / vod, 0]} : k === 'v' && Math.abs(von[2]) > SKORO ? {m: [0, 0, Math.sign(von[2])]} : {m: von}, x = r || {m: von}; return {...x, c: x.c == null ? sk(x.m, Q) : x.c}; });
  // zvislá doska pozdĺž osi, prierez sir (po n) × h; zvislý prút má šírku po u
  const doska = (sir, h) => { const d = zvisly ? [[-sir / 2, Math.min(A[2], B[2]) - E], [sir / 2, Math.min(A[2], B[2]) - E], [sir / 2, Math.max(A[2], B[2]) + E], [-sir / 2, Math.max(A[2], B[2]) + E]] : [[-E, -h / 2], [L + E, -h / 2], [L + E, h / 2], [-E, h / 2]].map(([t, y]) => [vod * t - D[2] * y, A[2] + D[2] * t + vod * y]), K = zvisly ? [-h / 2, h / 2] : [-sir / 2, sir / 2], rezy = [];
    const O = konce.reduce((Q, r) => { const sikmo = r.zvisla && Math.abs(sk(r.m, DOSKA.N)) > 1e-3; if (sikmo) rezy.push(rovinaRezu(r.bod, r.zvisla, M)); return orezRovinou(Q, DOSKA, r, K, sikmo); }, d); return O.length < 3 ? null : {meno: 'prút', P: p.a, u, n, B: O, k0: K[0], k1: K[1], ...(rezy.length ? {rezy} : {})}; };
  if (!stvrt) { const d = doska(s, v); return d && {u, n, d}; }
  // iné natočenie: vlastná rovina s osou U; do kontroly prienikov ide zvislá doska vpísaná do natočeného prierezu
  const W = na([0, 0, 0], T0, Math.cos(f)).map((q, i) => q - DOSKA.N[i] * Math.sin(f)), F = {P: A, U: D, V: W, N: krat(D, W)}, O = konce.reduce((Q, r) => orezRovinou(Q, F, r, [-s / 2, s / 2]), [[-E, -v / 2], [L + E, -v / 2], [L + E, v / 2], [-E, v / 2]]), cos = Math.abs(Math.cos(f)), sin = Math.abs(Math.sin(f)), t = Math.min(s / (s * cos + v * sin), v / (s * sin + v * cos));
  return O.length < 3 ? null : {u, n, d: {meno: 'prút', ram: F, B: O, k0: -s / 2, k1: s / 2, doska: doska(s * t, v * t)}};
}

export const PRUT = {
  typ: 'prut', vReze: true, pred: 'pr', meno: 'prút', druhy: [['prut', 'prúty', 'Krov', 'prut']],
  platny(p) { if (!bod(p.a) || !bod(p.b) || ![p.za, p.zb].every(Number.isFinite) || Math.hypot(...odcitaj(p.b, p.a), p.zb - p.za) < 1 || !Array.isArray(p.s) || p.s.length !== 2 || !p.s.every(kladne)) return false; if (!Number.isFinite(p.u)) p.u = 0; p.ka = kon(p.ka); p.kb = kon(p.kb); return true; },
  body: p => [p.a, p.b],
  otoc(p, uhol) { if (Math.hypot(...odcitaj(p.b, p.a)) < 1) p.u = ((p.u + uhol) % 180 + 180) % 180; }, zrkadli(p) { p.u = -p.u + 0; },
  dreva: (prvky, typy, podlazia, V) => { const hotove = V.slice(); return prvky.filter(p => p.typ === 'prut').map(p => { const pd = podlazia.find(x => x.id === p.pd) || podlazia[0], {A, B} = osPruta(p, pd), D = drevoPruta(p, pd, hotove), zaklad = {p, u: [1, 0], n: [0, 1], sirka: p.s[0]}; if (!D) return {...zaklad, chyba: 'Na prút medzi drevami nie je miesto.', dreva: []};
    const Lp = Math.hypot(B[0] - A[0], B[1] - A[1]), x = {...zaklad, u: D.u, n: D.n, tvar: {S: Lp < 1 ? [-p.s[0] / 2, p.s[0] / 2] : [0, Lp], H: [[0, A[2]], [Lp, B[2]]], z0: Math.min(A[2], B[2])}, dreva: [D.d]}; hotove.push(x); return x; }); },
};
