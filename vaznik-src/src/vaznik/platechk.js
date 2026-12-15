// ================================================================== STYČNÍKOVÉ PLECHY (kovové dosky s prelisovanými tŕňmi)
// 14.–15. 12. používateľ: „aplikuj výpočet plechov z normy“, „chcem hodnoty, ktoré si viem overiť normou – ak dostanem hocaký plech, nech si to viem obhájiť“.
// Postup PRESNE podľa STN EN 1995-1-1 čl. 8.8 (pravidlá: STATIKA_PRAVIDLA.md – Plechy):
//  8.8.2 Aef, 8.8.4 (8.42)–(8.44) odolnosť zakotvenia, 8.8.5.1 (8.45)–(8.52) kotvenie (+ (3), (4) tlačený kontakt), 8.8.5.2 (8.53)–(8.60) doska v škáre.
// Parametre dosky (fa,0,0,k, fa,90,90,k, k1, k2, α0, ft/fc/fv,0,k, ft/fc/fv,90,k, γ0, kv, t) sú podľa 8.8.4 a 8.8.5.2 VŽDY zo skúšok (EN 1075 / EN 14545)
// pre daný typ dosky – zadávajú sa v Nastaveniach → Plechy z vyhlásenia o parametroch výrobcu. Predvolené hodnoty sú len ODVODENÉ z tabuliek
// Pilgr 2008 (tab. 3–6, hodnoty /γM → ×γM) – OVERIŤ a nahradiť údajmi výrobcu.
// γM (tab. 2.3): kotvenie tŕňov = spoje 1,3; oceľ dosky = 1,25. kmod: kotvenie podľa kombinácie; doska kmod = 1,0.

const A15 = [0, 15, 30, 45, 60, 75, 90], G15 = [0, 15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165, 180];
const row = v => Array(7).fill(v);
const PILGR = [
    {id: 'M20', re: 'M\\s*-?20', t: 1.0, red20: 0.9, dir: 'l',
      fa: [row(1.35), [1.22, 1.23, 1.23, 1.23, 1.23, 1.23, 1.23], [1.10, 1.10, 1.10, 1.11, 1.11, 1.11, 1.11], [0.97, 0.98, 0.98, 0.99, 0.99, 0.99, 1.00], [0.85, 0.86, 0.86, 0.87, 0.87, 0.88, 0.88], [0.72, 0.73, 0.74, 0.75, 0.75, 0.76, 0.77], [0.60, 0.61, 0.62, 0.63, 0.63, 0.64, 0.65]],
      ft: [89, 79, 69, 59, 67, 75, 83, 75, 67, 59, 69, 79, 89], fc: [62.5, 55.5, 58.5, 41.5, 47, 53, 58.5, 53, 47, 41.5, 48.5, 55.5, 62.5], fv: [45, 45, 56, 68, 53, 38, 22, 34, 45, 45, 45, 45, 45]},
    {id: 'M14', re: 'M\\s*-?14', t: 2.0, red20: 0.9, dir: 'l',
      fa: [[1.05, 1.00, 0.95, 0.90, 0.85, 0.80, 0.75], [1.04, 1.00, 0.96, 0.92, 0.88, 0.83, 0.79], [1.03, 1.00, 0.97, 0.93, 0.90, 0.87, 0.83], [1.03, 1.00, 0.97, 0.95, 0.93, 0.90, 0.88], [1.02, 1.00, 0.98, 0.97, 0.95, 0.93, 0.92], [1.01, 1.00, 0.99, 0.99, 0.98, 0.97, 0.96], row(1.00)],
      ft: [185, 145, 105, 65, 65, 65, 65, 65, 65, 65, 105, 145, 185], fc: [158, 123, 88, 53, 53, 53, 53, 53, 53, 53, 88, 123, 158], fv: [73, 73, 96, 129, 129, 100, 63, 51, 44, 44, 44, 45, 73]},
    {id: 'BV15', re: 'BV\\s*-?15', t: 1.5, red20: 0.8, dir: 'l',
      fa: [[1.60, 1.50, 1.40, 1.30, 1.20, 1.10, 1.00], [1.40, 1.32, 1.25, 1.17, 1.09, 1.02, 0.94], [1.21, 1.16, 1.11, 1.06, 1.01, 0.95, 0.90], [1.03, 1.01, 0.98, 0.94, 0.92, 0.89, 0.85], [0.90, 0.89, 0.88, 0.87, 0.85, 0.84, 0.83], [0.83, 0.83, 0.83, 0.81, 0.81, 0.81, 0.81], row(0.80)],
      ft: [37, 37, 37, 37, 54, 77, 100, 77, 54, 37, 37, 37, 37], fc: [37, 37, 37, 37, 54, 77, 100, 77, 54, 37, 37, 37, 37], fv: [37, 43, 48, 77, 71, 60, 48, 45, 43, 40, 37, 37, 37]},
    {id: 'BV20', re: 'BV\\s*-?20', t: 2.0, red20: 0.9, dir: 'l',
      fa: [[1.55, 1.44, 1.34, 1.24, 1.13, 1.03, 0.93], [1.34, 1.28, 1.19, 1.12, 1.04, 0.97, 0.89], [1.17, 1.11, 1.06, 1.01, 0.96, 0.91, 0.85], [1.01, 0.97, 0.94, 0.92, 0.87, 0.85, 0.82], [0.88, 0.86, 0.85, 0.83, 0.82, 0.81, 0.80], [0.80, 0.80, 0.80, 0.78, 0.78, 0.78, 0.77], row(0.77)],
      ft: [72, 72, 72, 72, 120, 165, 210, 165, 120, 72, 72, 72, 72], fc: [72, 72, 72, 72, 120, 165, 210, 165, 120, 72, 72, 72, 72], fv: [63, 67, 72, 87, 100, 90, 80, 70, 60, 60, 60, 62, 63]}];

/* odvodenie parametrov normy z Pilgrových tabuliek (×γM): fa,0,0,k = tab(β0,α0)·1,3; fa,90,90,k = tab(β90,α90)·1,3; k1 = k2 = sklon riadku β = 0 (na °), α0 = 90°;
   ft/fc,0,k = doska γ = 90° (škára kolmo na hlavný smer)·1,25; ft/fc,90,k = γ = 0°·1,25; fv,0,k = strih γ = 0°·1,25; fv,90,k = strih γ = 90°·1,25; γ0 = 0, kv = 0 (na strane bezpečnosti) */
const fromPilgr = T => { const r = v => Math.round(v * 100) / 100, a = 1.3, s = 1.25; return {id: T.id, re: T.re, t: T.t, red20: T.red20, dir: T.dir,
  fa00: r(T.fa[0][0] * a), fa9090: r(T.fa[6][6] * a), k1: r((T.fa[0][6] - T.fa[0][0]) * a / 90 * 1000) / 1000, k2: r((T.fa[0][6] - T.fa[0][0]) * a / 90 * 1000) / 1000, a0: 90,
  ft0: r(T.ft[6] * s), fc0: r(T.fc[6] * s), fv0: r(T.fv[0] * s), ft90: r(T.ft[0] * s), fc90: r(T.fc[0] * s), fv90: r(T.fv[6] * s), g0: 0, kv: 0,
  src: 'odvodené z Pilgr 2008, tab. 3–6 (×γM) – nahradiť vyhlásením o parametroch výrobcu'}; };
export const PLT_DEF = {v: 3, kont: true, gMa: 1.3, gMs: 1.25, def: 'GNA20',      /* kont: 8.8.5.1(3),(4) tlačený kontakt – 15. 12. používateľ: áno */
  src: 'STN EN 1995-1-1 čl. 8.8; parametre dosky zo skúšok (vyhlásenie o parametroch); predvolené odvodené z Pilgr 2008 – OVERIŤ',
  typ: [
    /* 15. 12.: MiTek GNA20-MIT (výroba MiTek Vyškov, osvedčenie 1020-CPR-070038938 podľa EN 14545:2008 – doklad používateľa). Deklarované hodnoty výrobcu podľa
       Materials 2026, 19(16), 3542, tab. 4 (zdroj [14] = vyhlásenie o parametroch MiTek) – OVERIŤ priamo vo vyhlásení o parametroch; γ0 = −0,30 (jednotka OVERIŤ), ρk = 350 kg/m³. */
    {id: 'GNA20', re: 'GNA\\s*-?20|M\\s*-?20', t: 1.0, red20: 1, dir: 'l', fa00: 2.83, fa9090: 1.63, k1: -0.013, k2: 0.0004, a0: 29, ft0: 152, fc0: 89, fv0: 61, ft90: 83, fc90: 70, fv90: 42, g0: -0.3, kv: 0.87,
      src: 'MiTek GNA20-MIT – deklarované vlastnosti (EN 14545:2008) podľa Materials 2026 tab. 4 – OVERIŤ vo vyhlásení o parametroch'},
    ...PILGR.map(fromPilgr).map(t => t.id === 'M20' ? Object.assign(t, {re: '^M20-PILGR$'}) : t)]};
export const PLT_KEYS = [['t', 't', 'mm', 'hrúbka dosky'], ['fa00', 'f<sub>a,0,0,k</sub>', 'MPa', '8.8.4'], ['fa9090', 'f<sub>a,90,90,k</sub>', 'MPa', '8.8.4'], ['k1', 'k<sub>1</sub>', 'MPa/°', '(8.44)'], ['k2', 'k<sub>2</sub>', 'MPa/°', '(8.44)'], ['a0', 'α<sub>0</sub>', '°', '(8.44)'],
  ['ft0', 'f<sub>t,0,k</sub>', 'N/mm', '(8.58)'], ['fc0', 'f<sub>c,0,k</sub>', 'N/mm', '(8.58)'], ['fv0', 'f<sub>v,0,k</sub>', 'N/mm', '(8.56)'], ['ft90', 'f<sub>t,90,k</sub>', 'N/mm', '(8.59)'], ['fc90', 'f<sub>c,90,k</sub>', 'N/mm', '(8.59)'], ['fv90', 'f<sub>v,90,k</sub>', 'N/mm', '(8.57)'], ['g0', 'γ<sub>0</sub>', '°', '(8.56)'], ['kv', 'k<sub>v</sub>', '–', '(8.60)'], ['red20', 'k (rozpätie > 20 m)', '–', 'Pilgr – OVERIŤ']];

export const pltType = (P, name) => { const s = String(name || ''), T = P.typ || []; return T.find(t => { try { return new RegExp(t.re, 'i').test(s); } catch (er) { return false; } }) || (P.def ? T.find(t => t.id === P.def) : null) || null; };
/* ---------- geometria (2D, mm) ---------- */
const area = P => { let a = 0; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length]; a += p[0] * q[1] - q[0] * p[1]; } return a / 2; };
const ccw = P => area(P) < 0 ? P.slice().reverse() : P;
const cent = P => { let a = 0, x = 0, y = 0; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length], c = p[0] * q[1] - q[0] * p[1]; a += c; x += (p[0] + q[0]) * c; y += (p[1] + q[1]) * c; } return a ? [x / (3 * a), y / (3 * a)] : P[0]; };
/* orez konvexného / ľubovoľného mnohouholníka polrovinou n·p ≥ k (Sutherland–Hodgman) */
function clipHalf(P, n, k) { const out = [], f = p => n[0] * p[0] + n[1] * p[1] - k; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], fa = f(a), fb = f(b);
    if (fa >= 0) out.push(a); if ((fa >= 0) !== (fb >= 0)) { const t = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } } return out; }
const clipPoly = (P, C) => { C = ccw(C); let R = P; for (let i = 0; i < C.length && R.length; i++) { const a = C[i], b = C[(i + 1) % C.length], n = [-(b[1] - a[1]), b[0] - a[0]], L = Math.hypot(n[0], n[1]) || 1; R = clipHalf(R, [n[0] / L, n[1] / L], (n[0] * a[0] + n[1] * a[1]) / L); } return R; };
/* 8.8.2: Aef = styk dosky s drevom zmenšený o 5 mm od okrajov dreva a o 6·t od konca dreva (Pilgr: c = 5 + 6·t·sin δ, δ = uhol hrany a vlákien) */
function inset(P, u, t) { P = ccw(P); let R = P; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], e = [b[0] - a[0], b[1] - a[1]], L = Math.hypot(e[0], e[1]); if (L < 1e-6) continue;
    const sd = Math.abs((e[0] * u[1] - e[1] * u[0]) / L), c = 5 + 6 * t * sd, n = [-e[1] / L, e[0] / L]; R = clipHalf(R, n, n[0] * a[0] + n[1] * a[1] + c); if (!R.length) break; } return R; }
/* ostrý uhol medzi dvoma smermi (0–90°) */
const fold = (a, b) => { const c = Math.abs(a[0] * b[0] + a[1] * b[1]) / ((Math.hypot(a[0], a[1]) * Math.hypot(b[0], b[1])) || 1); return Math.acos(Math.min(1, c)) * 180 / Math.PI; };
const lin = (X, Y, x) => { if (x <= X[0]) return Y[0]; for (let i = 1; i < X.length; i++) if (x <= X[i]) { const t = (x - X[i - 1]) / (X[i] - X[i - 1]); return Y[i - 1] + (Y[i] - Y[i - 1]) * t; } return Y[Y.length - 1]; };
/* tab. 3 / 5: fa,α,β (riadky β, stĺpce α), lineárna interpolácia */

const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;
/* 8.8.4: (8.44) fa,α,0,k; (8.42) β ≤ 45°, (8.43) 45° < β ≤ 90° */
export function faK(T, al, be) { const fa0 = al <= T.a0 ? T.fa00 + T.k1 * al : T.fa00 + T.k1 * T.a0 + T.k2 * (al - T.a0);
  if (be <= 45) return Math.max(fa0 - (fa0 - T.fa9090) * be / 45, T.fa00 - (T.fa00 - T.fa9090) * Math.sin(rad(Math.max(al, be))));
  return T.fa00 - (T.fa00 - T.fa9090) * Math.sin(rad(Math.max(al, be))); }

/* POSÚDENIE JEDNÉHO PLECHU
   P = {Q: 4 rohy dosky, d: hlavný smer dosky x}; T = typ (parametre normy); kmod = kombinácia; opt: {red, kont, gMa, gMs}
   M = prúty pod doskou: {id, poly, u (vlákna), F: [Fx, Fy] N na OBE dosky (sila z prúta do uzla), A: uzol, M: moment v prúte N·mm, cut, ten, pas, h, spl (tlačený styk pásov)} */
export function plateCheck(P, M, T, kmod, opt = {}) { const red = opt.red || 1, kont = opt.kont !== false, gMa = opt.gMa || 1.3, gMs = opt.gMs || 1.25, out = [];
  const Q = ccw(P.Q), dl = Math.hypot(P.d[0], P.d[1]) || 1, dx = [P.d[0] / dl, P.d[1] / dl];
  M.forEach(m => { const F0 = Math.hypot(m.F[0], m.F[1]) / 2, M0 = Math.abs(m.M || 0) / 2, ef = clipPoly(inset(m.poly, m.u, T.t), Q), A = ef.length >= 3 ? Math.abs(area(ef)) : 0;      /* jedna doska = polovica sily a momentu (8.45 pozn.) */
    const al = F0 > 1e-6 ? fold(m.F, dx) : 0, be = F0 > 1e-6 ? fold(m.F, m.u) : 0, r = {id: m.id, A, F0, M0, al, be, cut: m.cut, ten: !!m.ten, ef};
    /* tlačený kontakt: (4) styk tlačených pásov – (8.50), (8.51); (3) iný tlačený kontakt – spoj na F/2 */
    let FA = F0, MAp = M0, rule = '';
    if (kont && !m.ten && m.cut && m.spl && m.h > 0) { FA = Math.sqrt((F0 * Math.cos(rad(be)) / 2 - 3 * M0 / (2 * m.h)) ** 2 + (F0 * Math.sin(rad(be))) ** 2); MAp = M0 / 2; rule = '8.8.5.1(4) – styk tlačených pásov'; }
    else if (kont && !m.ten && m.cut) { FA = F0 / 2; rule = '8.8.5.1(3) – tlačený kontakt, spoj na F/2'; }
    Object.assign(r, {FA, MAp, rule});
    if (A < 50) { r.eta = FA > 1 ? 9.99 : 0; r.k = FA > 1 ? 'bez účinnej plochy' : ''; out.push(r); return; }
    /* 8.8.5.1: τF = FA/Aef (8.45); MA = moment v ťažisku Aef = M prúta + sila v osi prúta × rameno; τM = MA/Wp (8.46), Wp = Aef·d/4 (8.48), d (8.49) */
    const c = cent(ccw(ef)), Ax0 = cent(ccw(m.poly)), tA = (m.A[0] - Ax0[0]) * m.u[0] + (m.A[1] - Ax0[1]) * m.u[1], Ax = [Ax0[0] + m.u[0] * tA, Ax0[1] + m.u[1] * tA], sc0 = FA / (F0 || 1), Fp = [m.F[0] / 2 * sc0, m.F[1] / 2 * sc0];
    const ecc = Math.abs((c[0] - Ax[0]) * Fp[1] - (c[1] - Ax[1]) * Fp[0]), MA = MAp + ecc;
    const ux = m.u, uy = [-ux[1], ux[0]], s = ef.map(p => p[0] * ux[0] + p[1] * ux[1]), t = ef.map(p => p[0] * uy[0] + p[1] * uy[1]), ex = Math.max(...s) - Math.min(...s), ey = Math.max(...t) - Math.min(...t), hef = Math.min(ex, ey) || 1;
    const dd = Math.sqrt((A / hef) ** 2 + hef ** 2), Wp = A * dd / 4, tF = FA / A, tM = MA / Wp;
    const fak = faK(T, al, be), fd = kmod * fak * red / gMa, f00 = kmod * T.fa00 * red / gMa, e1 = (tF / fd) ** 2 + (tM / f00) ** 2;      /* (8.52) */
    Object.assign(r, {fak, fd, f00, kmod, red, gMa, tF, tM, MA, ecc, hef, dd, Wp, e1, eta: e1, k: 'kotvenie (8.52)'});
    if (m.cut) {      /* 8.8.5.2: škára = koniec prúta pod doskou (hrana naprieč vláknami), najdlhší úsek v doske */
      const PP = ccw(m.poly); let best = null; for (let i = 0; i < PP.length; i++) { const a = PP[i], b = PP[(i + 1) % PP.length], e = [b[0] - a[0], b[1] - a[1]], L = Math.hypot(e[0], e[1]); if (L < 1 || Math.abs((e[0] * m.u[1] - e[1] * m.u[0]) / L) < 0.5) continue;
        let a2 = a, b2 = b, ok = true; for (let j = 0; j < Q.length && ok; j++) { const q0 = Q[j], q1 = Q[(j + 1) % Q.length], n = [-(q1[1] - q0[1]), q1[0] - q0[0]], f = p => n[0] * (p[0] - q0[0]) + n[1] * (p[1] - q0[1]), fa = f(a2), fb = f(b2); if (fa < 0 && fb < 0) ok = false; else if (fa < 0 || fb < 0) { const tt = fa / (fa - fb), p = [a2[0] + (b2[0] - a2[0]) * tt, a2[1] + (b2[1] - a2[1]) * tt]; if (fa < 0) a2 = p; else b2 = p; } }
        if (!ok) continue; const l = Math.hypot(b2[0] - a2[0], b2[1] - a2[1]); if (l > 20 && (!best || l > best.l)) best = {l, a: a2, b: b2}; }
      if (best) { const e = [(best.b[0] - best.a[0]) / best.l, (best.b[1] - best.a[1]) / best.l], g = deg(Math.acos(Math.min(1, Math.abs(dx[0] * e[0] + dx[1] * e[1])))), gr = rad(g), ar = rad(al);      /* γ: hlavný smer x – škára (0–90°) */
        const FM = 2 * MAp / best.l, Fx = Math.max(Math.abs(FA * Math.cos(ar) + 2 * FM * Math.sin(gr)), Math.abs(FA * Math.cos(ar) - 2 * FM * Math.sin(gr))), Fy = Math.max(Math.abs(FA * Math.sin(ar) + 2 * FM * Math.cos(gr)), Math.abs(FA * Math.sin(ar) - 2 * FM * Math.cos(gr)));      /* (8.53), (8.54) */
        const fn0 = m.ten ? T.ft0 : T.fc0, fn90 = m.ten ? T.ft90 : T.fc90, kk = m.ten ? 1 + T.kv * Math.sin(2 * gr) : 1;      /* (8.58)–(8.60) */
        const FxRk = Math.max(Math.abs(fn0 * best.l * Math.sin(gr - rad(T.g0) * Math.sin(2 * gr))), Math.abs(T.fv0 * best.l * Math.cos(gr))), FyRk = Math.max(Math.abs(fn90 * best.l * Math.cos(gr)), Math.abs(kk * T.fv90 * best.l * Math.sin(gr)));      /* (8.56), (8.57) */
        const FxRd = FxRk * red / gMs, FyRd = FyRk * red / gMs, e2 = (Fx / FxRd) ** 2 + (Fy / FyRd) ** 2;      /* (8.55), kmod = 1,0 */
        Object.assign(r, {l: best.l, g, FM, Fx, Fy, fn0, fn90, kk, FxRk, FyRk, FxRd, FyRd, gMs, e2, jl: [best.a, best.b]}); if (e2 > r.eta) { r.eta = e2; r.k = 'doska v škáre (8.55)'; } } }
    out.push(r); });
  return out; }
/* farebná stupnica využitia ako v Pamire (0 tmavozelená … 100 červená) – 15. 12. používateľ */
export const PLT_SC = [[0, 0x1E6B34], [0.2, 0x2E8B45], [0.4, 0x4CAF50], [0.6, 0x9ACD32], [0.8, 0xF2D21B], [0.9, 0xF29A1B], [1.0, 0xE53935]];
/* 15. 12. používateľ: „vyzerá to ako meteorológia“ – tlmené farby (30 % do sivej plechu) na zobrazenie plochy; stupnica a hodnoty sa nemenia */
/* 15. 12. používateľ: plochy Aef (kde sa počíta) výrazne, mimo nich viditeľné, ale slabšie – t0 = podiel sivej */
export const inPoly = (P, Q) => { let c = false; for (let i = 0, j = Q.length - 1; i < Q.length; j = i++) if ((Q[i][1] > P[1]) !== (Q[j][1] > P[1]) && P[0] < (Q[j][0] - Q[i][0]) * (P[1] - Q[i][1]) / (Q[j][1] - Q[i][1]) + Q[i][0]) c = !c; return c; };
export function pltColS(v, t0) { const a = pltCol(v), b = 0x4A5059, t = t0 != null ? t0 : 0.3, ch = (x, k) => (x >> k) & 255; return [16, 8, 0].reduce((c, k) => c | (Math.round(ch(a, k) + (ch(b, k) - ch(a, k)) * t) << k), 0); }
export function pltCol(v) { const S = PLT_SC; if (!(v > 0)) return S[0][1]; if (v >= 1) return S[S.length - 1][1]; for (let i = 1; i < S.length; i++) if (v <= S[i][0]) { const t = (v - S[i - 1][0]) / (S[i][0] - S[i - 1][0]), a = S[i - 1][1], b = S[i][1], ch = (x, k) => (x >> k) & 255; return [16, 8, 0].reduce((c, k) => c | (Math.round(ch(a, k) + (ch(b, k) - ch(a, k)) * t) << k), 0); } return S[S.length - 1][1]; }
