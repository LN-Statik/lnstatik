// ================================================================== STYČNÍKOVÉ PLECHY (kovové dosky s prelisovanými tŕňmi)
// 14. 12. používateľ: „mal by si mať odo mňa drevársku normu – je tam výpočet pre styčníkové plechy, aplikuj to“.
// Postup: STN EN 1995-1-1 čl. 8.8 (8.8.2 Aef, 8.8.5.1 kotvenie (8.45)–(8.49), (8.52), 8.8.5.2 doska v škáre) a 9.2.2.
// Hodnoty únosností: tabuľky z PILGR, M.: Spoje se styčníkovými deskami s prolisovanými trny, VUT Brno 2008 (tab. 3–6:
// BV15, BV20, M20, M14 – hodnoty už delené γM, kotvenie × kmod, doska kmod = 1,0 podľa 8.8.3(2)). NIE SÚ to hodnoty z ETA – OVERIŤ.
// Všetky čísla sú v Nastaveniach → Plechy (dajú sa prepísať), tu sú len predvolené.

const A15 = [0, 15, 30, 45, 60, 75, 90], G15 = [0, 15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165, 180];
const row = v => Array(7).fill(v);
export const PLT_DEF = {v: 1, kont: false, def: 'M20',      /* typ, keď ho export neuvádza (Pamir dáva len rozmer, napr. „1015“; na výkresoch M20) */      /* 8.8.5.1(3): tlačený kontakt dreva – plech na 50 % sily; predvolene VYPNUTÉ (na strane bezpečnosti) */
  src: 'Pilgr 2008, tab. 3–6 (podľa ČSN 73 1701 / výrobcov BOVA a MiTek) – OVERIŤ podľa ETA',
  typ: [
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
      ft: [72, 72, 72, 72, 120, 165, 210, 165, 120, 72, 72, 72, 72], fc: [72, 72, 72, 72, 120, 165, 210, 165, 120, 72, 72, 72, 72], fv: [63, 67, 72, 87, 100, 90, 80, 70, 60, 60, 60, 62, 63]}]};
export const PLT_ANG = {a: A15, g: G15};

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
export const faOf = (T, al, be) => lin(A15, T.fa.map(r => lin(A15, r, al)), be);

/* POSÚDENIE JEDNÉHO PLECHU
   P = {Q: 4 rohy dosky, d: hlavný smer dosky x}, T = typ (tabuľky), kmod (kotvenie), red = zníženie pre rozpätie > 20 m
   M = prúty pod doskou: {id, poly, u (smer vlákien), F: [Fx, Fy] N – sila z prúta do styčníka na OBE dosky, A: bod pôsobenia (uzol), cut: prút v uzle končí, ten: ťah}
   vracia pre každý prút kotvenie (8.52) a pre končiace prúty dosku v škáre (Pilgr – kritický rez, kvadratická interakcia ako 8.55) */
export function plateCheck(P, M, T, kmod, opt = {}) { const red = opt.red || 1, kont = !!opt.kont, out = [];
  const Q = ccw(P.Q), dl = Math.hypot(P.d[0], P.d[1]) || 1, dx = [P.d[0] / dl, P.d[1] / dl];
  M.forEach(m => { const Fn = Math.hypot(m.F[0], m.F[1]); let k = kont && !m.ten && m.cut ? 0.5 : 1; const Fp = [m.F[0] / 2 * k, m.F[1] / 2 * k], F = Fn / 2 * k;      /* jedna doska = polovica sily */
    const ef = clipPoly(inset(m.poly, m.u, T.t), Q), A = ef.length >= 3 ? Math.abs(area(ef)) : 0; const r = {id: m.id, A, F, cut: m.cut, ef};
    if (A < 50) { if (F > 1) { r.eta = 9.99; r.k = 'bez účinnej plochy'; } else r.eta = 0; out.push(r); return; }
    const c = cent(ccw(ef)), al = F > 1e-6 ? fold(Fp, dx) : 0, be = F > 1e-6 ? fold(Fp, m.u) : 0, fd = faOf(T, al, be) * kmod * red, f00 = faOf(T, 0, 0) * kmod * red;
    const Ax0 = cent(ccw(m.poly)), tA = (m.A[0] - Ax0[0]) * m.u[0] + (m.A[1] - Ax0[1]) * m.u[1], Ax = [Ax0[0] + m.u[0] * tA, Ax0[1] + m.u[1] * tA], MA = Math.abs((c[0] - Ax[0]) * Fp[1] - (c[1] - Ax[1]) * Fp[0]);      /* 15. 12.: bod pôsobenia = priemet uzla na os prúta (nie stred celého pásu) */      /* sila pôsobí v osi prúta (ťažisko jeho prierezu) – moment k ťažisku Aef (8.46); 15. 12.: predtým v uzle → falošná excentricita */
    const ux = m.u, uy = [-ux[1], ux[0]], s = ef.map(p => p[0] * ux[0] + p[1] * ux[1]), t = ef.map(p => p[0] * uy[0] + p[1] * uy[1]), ex = Math.max(...s) - Math.min(...s), ey = Math.max(...t) - Math.min(...t), hef = Math.min(ex, ey) || 1;
    const dd = Math.sqrt((A / hef) ** 2 + hef ** 2), Wp = A * dd / 4, tF = F / A, tM = MA / Wp, e1 = (tF / fd) ** 2 + (tM / f00) ** 2;      /* (8.45)–(8.49), (8.52) */
    Object.assign(r, {al, be, fa: faOf(T, al, be), fa00: faOf(T, 0, 0), kmod, red, fd, f00, tF, tM, MA, hef, dd, Wp, e1, eta: e1, k: 'kotvenie (8.52)'});
    if (m.cut) {      /* škára = konce prúta pod doskou (hrany naprieč vláknami) */
      const PP = ccw(m.poly); let best = null; for (let i = 0; i < PP.length; i++) { const a = PP[i], b = PP[(i + 1) % PP.length], e = [b[0] - a[0], b[1] - a[1]], L = Math.hypot(e[0], e[1]); if (L < 1 || Math.abs((e[0] * m.u[1] - e[1] * m.u[0]) / L) < 0.5) continue;
        let a2 = a, b2 = b, ok = true; for (let j = 0; j < Q.length && ok; j++) { const q0 = Q[j], q1 = Q[(j + 1) % Q.length], n = [-(q1[1] - q0[1]), q1[0] - q0[0]], f = p => n[0] * (p[0] - q0[0]) + n[1] * (p[1] - q0[1]), fa = f(a2), fb = f(b2); if (fa < 0 && fb < 0) ok = false; else if (fa < 0 || fb < 0) { const tt = fa / (fa - fb), p = [a2[0] + (b2[0] - a2[0]) * tt, a2[1] + (b2[1] - a2[1]) * tt]; if (fa < 0) a2 = p; else b2 = p; } }
        if (!ok) continue; const l = Math.hypot(b2[0] - a2[0], b2[1] - a2[1]); if (l > 20 && (!best || l > best.l)) best = {l, a: a2, b: b2}; }
      if (best) { const e = [(best.b[0] - best.a[0]) / best.l, (best.b[1] - best.a[1]) / best.l], g = (Math.atan2(dx[0] * e[1] - dx[1] * e[0], dx[0] * e[0] + dx[1] * e[1]) * 180 / Math.PI + 360) % 180;      /* γ: hlavný smer dosky → škára, 0–180° */
        const mid = [(best.a[0] + best.b[0]) / 2, (best.a[1] + best.b[1]) / 2], Mj = Math.abs(m.M || 0) / 2 * k,      /* moment v prúte na jednu dosku (8.53: F_M = 2M/l); sila prechádza uzlom – bez excentricity */ nrm = Math.abs(Fp[0] * -e[1] + Fp[1] * e[0]), sh = Math.abs(Fp[0] * e[0] + Fp[1] * e[1]);
        const sn = nrm / best.l + 6 * Mj / (best.l * best.l), ss = sh / best.l, Rn = lin(G15, m.ten ? T.ft : T.fc, g) * red, Rv = lin(G15, T.fv, g) * red, e2 = (sn / Rn) ** 2 + (ss / Rv) ** 2;      /* N/mm na jednu dosku; kmod = 1,0 (8.8.3(2)) */
        Object.assign(r, {l: best.l, g, sn, ss, Rn, Rv, e2, nrm, sh, Mj, ten: !!m.ten, jl: [best.a, best.b]}); if (e2 > r.eta) { r.eta = e2; r.k = 'doska v škáre'; } } }
    out.push(r); });
  return out; }

/* farebná stupnica využitia ako v Pamire (0 tmavozelená … 100 červená) – 15. 12. používateľ */
export const PLT_SC = [[0, 0x1E6B34], [0.2, 0x2E8B45], [0.4, 0x4CAF50], [0.6, 0x9ACD32], [0.8, 0xF2D21B], [0.9, 0xF29A1B], [1.0, 0xE53935]];
export function pltCol(v) { const S = PLT_SC; if (!(v > 0)) return S[0][1]; if (v >= 1) return S[S.length - 1][1]; for (let i = 1; i < S.length; i++) if (v <= S[i][0]) { const t = (v - S[i - 1][0]) / (S[i][0] - S[i - 1][0]), a = S[i - 1][1], b = S[i][1], ch = (x, k) => (x >> k) & 255; return [16, 8, 0].reduce((c, k) => c | (Math.round(ch(a, k) + (ch(b, k) - ch(a, k)) * t) << k), 0); } return S[S.length - 1][1]; }
