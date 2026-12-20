// ================================================================== OPRAVA STIEN V PÔDORYSE 2D (13. 12. 2026)
// Používateľ: Pamir kreslí stenu po kusoch (iná výška, terasa…) a miesto delenia označí dvomi šípkami proti sebe.
// V skutočnosti je to jedna stena → v kresbe: bez deliacich čiar a šípok, steny spojené (L, T, +), pomúrnice:
//   roh L (pravý uhol) – dlhšia prechádza až po vonkajšiu hranu druhej, kratšia na ňu dosadne;
//   T – končiaca dosadne na bok prechádzajúcej; šikmý roh – obe na pokos (rozdelenie v rohu, „taký roh bez spoja neurobia“);
//   šev v priamke – pomúrnica ostáva v dvoch kusoch (môže byť v inej výške).
// Opatrne: mení sa len kresba (pôvodné prvky sa skryjú, nové sa pridajú na koniec), DXF ostáva. Steny = obrysy z modelu Pamiru.
import {SPP} from '../spoje/spravidla.js';

const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], dot = (a, b) => a[0] * b[0] + a[1] * b[1], crs = (a, b) => a[0] * b[1] - a[1] * b[0];
const nrm = a => { const l = Math.hypot(a[0], a[1]) || 1; return [a[0] / l, a[1] / l]; };
const xLine = (p, d, q, e) => { const den = crs(d, e); if (Math.abs(den) < 1e-9) return null; const t = crs(sub(q, p), e) / den; return [p[0] + d[0] * t, p[1] + d[1] * t]; };
const inConvex = (pt, Q, m) => { let s = 0; for (let i = 0; i < Q.length; i++) { const a = Q[i], b = Q[(i + 1) % Q.length], c = crs(sub(b, a), sub(pt, a)) / (Math.hypot(b[0] - a[0], b[1] - a[1]) || 1);
  if (Math.abs(c) < m) return false; const sg = Math.sign(c); if (s && sg !== s) return false; s = sg; } return true; };

const edges = Q => Q.map((a, i) => [a, Q[(i + 1) % Q.length]]);
const onLine = (a, b, e, tol) => { const d = nrm(sub(e[1], e[0])); return Math.abs(crs(d, nrm(sub(b, a)))) < 2e-3 && Math.abs(crs(d, sub(a, e[0]))) < tol && Math.abs(crs(d, sub(b, e[0]))) < tol; };

/* pomúrnica ako pás: os, šírka, dve bočné priamky, dva konce (každý koniec = hrana medzi bočnicami) */
function band(Q) { if (Q.length !== 4) return null; const E = edges(Q).map(([a, b]) => ({a, b, L: Math.hypot(b[0] - a[0], b[1] - a[1])}));
  const k = E[0].L + E[2].L >= E[1].L + E[3].L ? 0 : 1, s1 = E[k], s2 = E[k + 2]; const d = nrm(sub(s1.b, s1.a)); if (Math.abs(crs(d, nrm(sub(s2.a, s2.b)))) > 0.02) return null;      // bočnice rovnobežné
  const n = [-d[1], d[0]], w = Math.abs(dot(sub(s2.a, s1.a), n)); if (w < 40 || w > 400) return null; const off = dot(sub(s2.a, s1.a), n) > 0 ? 1 : -1, c0 = [s1.a[0] + n[0] * off * w / 2, s1.a[1] + n[1] * off * w / 2];
  const ts = Q.map(p => dot(sub(p, c0), d)); const t0 = Math.min(...ts), t1 = Math.max(...ts);
  return {d, n: [n[0] * off, n[1] * off], w, c0, t0, t1, L: t1 - t0,
    S: [{p: c0.map((v, i) => v - n[i] * off * w / 2), d}, {p: c0.map((v, i) => v + n[i] * off * w / 2), d}],
    end: [null, null]}; }      // end[i] = nová koncová priamka {p, e} (i = 0 začiatok t0, 1 koniec t1); null = pôvodná
const endPt = (B, i) => [B.c0[0] + B.d[0] * (i ? B.t1 : B.t0), B.c0[1] + B.d[1] * (i ? B.t1 : B.t0)];
const into = (B, i) => i ? [-B.d[0], -B.d[1]] : B.d;      // smer od konca do tela kusu
function bandPoly(B, Q0) { const cut = i => { const E = B.end[i]; if (!E) return null; return B.S.map(s => xLine(s.p, s.d, E.p, E.e)); };
  const a = cut(0), b = cut(1); if (!a && !b) return null;
  const o0 = a || B.S.map(s => xLine(s.p, s.d, endPt(B, 0), B.n)), o1 = b || B.S.map(s => xLine(s.p, s.d, endPt(B, 1), B.n));
  if ((!a || !b) && Q0) { const keep = !a ? 0 : 1, P = Q0.slice().sort((p, q) => dot(sub(p, B.c0), B.d) - dot(sub(q, B.c0), B.d)), pk = keep ? P.slice(2) : P.slice(0, 2);      // pôvodný (možno šikmý) koniec ostáva
    pk.sort((p, q) => dot(sub(p, B.c0), B.n) - dot(sub(q, B.c0), B.n)); if (keep) { o1[0] = pk[0]; o1[1] = pk[1]; } else { o0[0] = pk[0]; o0[1] = pk[1]; } }
  return [o0[0], o1[0], o1[1], o0[1]]; }


/* steny z IFC: úroveň (vrch steny) a vylúčené – komín a stĺp sa nespájajú */
function stenyInfo(walls, C, tol) {
  /* steny: obrys z IFC + úroveň (vrch steny) + vylúčené: komín (nie je nosná stena krovu) a stĺp (krátka „stena“ pod nosníkom) sa so stenami nespájajú – ostanú, ako ich nakreslil Pamir */
  const WO = (walls || []).map(w => Array.isArray(w) ? {poly: w} : w).filter(w => w && w.poly && w.poly.length >= 3).map(w => { const Q = w.poly.map(p => [p[0], p[1]]), Lmax = Math.max(...edges(Q).map(([a, b]) => Math.hypot(...sub(b, a))));
    const kom = /kom[ií]n|chimney/i.test((w.typ || '') + ' ' + (w.name || '')); return {Q, Lmax, g: w.zt == null ? 0 : Math.round(w.zt / (C.uroven || 20)), ex: kom ? 'komín' : ''}; });
  /* stĺp = krátky kus, ktorý nie je kúskom rohu: rohový kúsok (napr. 300 × 300 pri terase) sa dotýka dvoch stien rôzneho smeru, stĺp v línii steny len stien jedného smeru (alebo žiadnej) */
  const axis = w => { const E = edges(w.Q).sort((a, b) => Math.hypot(...sub(b[1], b[0])) - Math.hypot(...sub(a[1], a[0])))[0]; return nrm(sub(E[1], E[0])); };
  const touch = (a, b) => edges(a.Q).some(E => edges(b.Q).some(F => { const d = nrm(sub(E[1], E[0])); if (!onLine(F[0], F[1], E, tol)) return false; const u = [dot(sub(F[0], E[0]), d), dot(sub(F[1], E[0]), d)].sort((x, y) => x - y), L = Math.hypot(...sub(E[1], E[0])); return Math.min(L, u[1]) - Math.max(0, u[0]) > 10; }));
  WO.forEach(w => { if (w.ex || w.Lmax >= (C.stlp || 600)) return; const N = WO.filter(o => o !== w && !o.ex && o.Lmax >= (C.stlp || 600) && touch(w, o)).map(axis);
    const roh = N.some((a, i) => N.some((b, j) => j > i && Math.abs(crs(a, b)) > 0.5)); if (!roh) w.ex = 'stĺp'; });
  const WA = WO.filter(w => !w.ex);
  const WG = g => WA.filter(w => w.g === g);      // len steny v rovnakej výškovej úrovni (vrch steny) sa spájajú
  const gOf = pt => { const w = WO.find(w => inConvex(pt, w.Q, -0.5)); return w ? (w.ex ? null : w.g) : undefined; };      // úroveň steny pod bodom (null = komín / stĺp)      /* zmeny sa zapíšu až na konci – pri chybe ostane pôdorys celý pôvodný */
  return {WO, WA, WG, gOf}; }
/* pásy pomúrnice + úroveň steny pod nimi; na komíne / stĺpe sa nemenia */
function pomPasy(L, gOf) { return L.map(o => Object.assign(o, {B: band(o.Q)})).filter(o => o.B).map(o => Object.assign(o, {g: gOf([o.B.c0[0] + o.B.d[0] * (o.B.t0 + o.B.t1) / 2, o.B.c0[1] + o.B.d[1] * (o.B.t0 + o.B.t1) / 2])})).filter(o => o.g !== null); }
/* spoje koncov pomúrnic (L, T, pokos, dosadnutie) – mení o.B.end; rovnaké pre 2D aj 3D */
function spojPom(PM, C) { const kon = C.kon || 400, pravy = Math.sin((90 - (C.pravy || 10)) * Math.PI / 180), sikmy = Math.sin((C.sikmy || 10) * Math.PI / 180);
  /* koniec kusu, na ktorý v priamke nadväzuje ďalší kus (šev – napr. iná výška), nie je voľný: do rohu ide ten kus, ktorý je v rohu */
  PM.forEach(o => { o.zav = [0, 1].map(i => { const pe = endPt(o.B, i); return PM.some(q => q !== o && Math.abs(crs(o.B.d, q.B.d)) < 0.02 && Math.abs(dot(sub(q.B.c0, o.B.c0), o.B.n)) < 5 && [0, 1].some(k => Math.hypot(...sub(endPt(q.B, k), pe)) < 5)); }); });
  const used = new Set(), J = [];
  PM.forEach((A, ia) => PM.forEach((B, ib) => { if (ib <= ia || A.g !== B.g) return; const s = Math.abs(crs(A.B.d, B.B.d)); if (s < sikmy) return;      // rovnobežné = šev v priamke, bez zmeny
    const X = xLine(A.B.c0, A.B.d, B.B.c0, B.B.d); if (!X) return;
    const nearEnd = o => { const t = dot(sub(X, o.B.c0), o.B.d); if (t > o.B.t0 + kon && t < o.B.t1 - kon) return {mid: true};
      const c = [0, 1].map(i => ({i, dd: Math.abs(t - (i ? o.B.t1 : o.B.t0))})).filter(q => q.dd <= kon && !o.zav[q.i]).sort((a, b) => a.dd - b.dd); return c[0] || null; };
    const ea = nearEnd(A), eb = nearEnd(B); if (!ea || !eb || (ea.mid && eb.mid)) return;
    J.push({A, B, ea, eb, X, s, dd: (ea.dd || 0) + (eb.dd || 0)}); }));
  J.sort((a, b) => a.dd - b.dd).forEach(j => { const {A, B, ea, eb, X} = j, kA = ea.mid ? null : A.i + ':' + ea.i, kB = eb.mid ? null : B.i + ':' + eb.i; if ((kA && used.has(kA)) || (kB && used.has(kB))) return;
    const side = (T, dir, far) => { const s = T.B.S.slice().sort((p, q) => dot(sub(p.p, X), dir) - dot(sub(q.p, X), dir)); return far ? s[0] : s[1]; };      // bočnica T bližšie (far=false) / ďalej od smeru dir
    const butt = (E, ie, T) => { const dir = into(E.B, ie), s = side(T, dir, false); E.B.end[ie] = {p: s.p, e: s.d}; };      // E dosadne na bližšiu bočnicu T
    if (ea.mid || eb.mid) { const [E, ie, T] = ea.mid ? [B, eb.i, A] : [A, ea.i, B]; butt(E, ie, T); used.add(E.i + ':' + ie); return; }      // T
    if (j.s >= pravy) { const [T, it, E, ie] = A.B.L >= B.B.L ? [A, ea.i, B, eb.i] : [B, eb.i, A, ea.i];      // L: dlhšia prechádza po vonkajšiu hranu kratšej
      const s = side(E, into(T.B, it), true); T.B.end[it] = {p: s.p, e: s.d}; butt(E, ie, T); }
    else { const bis = nrm([into(A.B, ea.i)[0] + into(B.B, eb.i)[0], into(A.B, ea.i)[1] + into(B.B, eb.i)[1]]); A.B.end[ea.i] = {p: X, e: bis}; B.B.end[eb.i] = {p: X, e: bis}; }      // šikmý roh: pokos
    used.add(kA); used.add(kB); });
  /* voľný koniec, ktorý mieri do iného kusu (napr. tenšia stena v priamke s rohom – 26ZK153: 200 ↔ 300), dosadne na jeho bok */
  PM.forEach(E => [0, 1].forEach(ie => { if (used.has(E.i + ':' + ie) || E.zav[ie]) return; let best = null;
    PM.forEach(T => { if (T === E || T.g !== E.g || Math.abs(crs(E.B.d, T.B.d)) < sikmy) return; const X = xLine(E.B.c0, E.B.d, T.B.c0, T.B.d); if (!X) return;
      const te = dot(sub(X, E.B.c0), E.B.d), dd = ie ? te - E.B.t1 : E.B.t0 - te; if (dd < -5 || dd > kon) return;      // os ide z konca von (nie späť do kusu)
      const tt = dot(sub(X, T.B.c0), T.B.d), ext = T.B.w; if (tt < T.B.t0 - (T.B.end[0] ? kon : ext) || tt > T.B.t1 + (T.B.end[1] ? kon : ext)) return;
      if (!best || dd < best.dd) best = {T, X, dd}; });
    if (!best) return; const dir = into(E.B, ie), S2 = best.T.B.S.slice().sort((p, q) => dot(sub(p.p, best.X), dir) - dot(sub(q.p, best.X), dir)); E.B.end[ie] = {p: S2[1].p, e: S2[1].d}; used.add(E.i + ':' + ie); }));
  /* 13. 12. používateľ (26ZK166): voľný koniec so šikmým rezom z Pamiru (pokos do steny bez pomúrnice) → rovný rez po najďalší bod */
  PM.forEach(E => [0, 1].forEach(ie => { if (used.has(E.i + ':' + ie) || E.zav[ie] || E.B.end[ie]) return; const ts = E.Q.map(p => dot(sub(p, E.B.c0), E.B.d)).sort((x, y) => x - y), d2 = ie ? ts[3] - ts[2] : ts[1] - ts[0];
    const pe = endPt(E.B, ie), cont = PM.some(q => q !== E && Math.abs(crs(E.B.d, q.B.d)) < 0.02 && Math.abs(dot(sub(q.B.c0, E.B.c0), E.B.n)) < 5 && [0, 1].some(k => Math.hypot(...sub(endPt(q.B, k), pe)) < E.B.w + 10));      /* šikmý šev v priamke s ďalším kusom ostáva */
    if (d2 > 2 && !cont) { E.B.end[ie] = {p: endPt(E.B, ie), e: E.B.n}; used.add(E.i + ':' + ie); } }));
}
/* 13. 12. používateľ (26ZK166): dve steny v priamke so šikmým švom (Pamir: stena ↔ prievlak) – šev zbytočne šikmý → rovný.
   Roh dostane plná stena (nie prievlak, inak dlhšia), šev ide kolmo cez jej najďalší bod. Rovnako pomúrnice na nich. w.poly0 / w.pq0 = tvar z Pamiru. */
function sevRovny(L, own) { const n = {c: 0};
  const PM = L.map(o => Object.assign(o, {B: band(o.Q)})).filter(o => o.B);
  PM.forEach((A, ia) => PM.forEach((B, ib) => { if (ib <= ia || Math.abs(crs(A.B.d, B.B.d)) > 0.02 || Math.abs(dot(sub(B.B.c0, A.B.c0), A.B.n)) > 5 || Math.abs(A.B.w - B.B.w) > 5) return;
    const tA = q => dot(sub(q, A.B.c0), A.B.d), bT = B.Q.map(tA), b0 = Math.min(...bT), b1 = Math.max(...bT);
    const ia2 = Math.abs(b0 - A.B.t1) < A.B.w + 10 ? 1 : Math.abs(b1 - A.B.t0) < A.B.w + 10 ? 0 : -1; if (ia2 < 0) return;      /* A koniec ia2 ↔ B koniec na tej strane */
    const ib2 = dot(A.B.d, B.B.d) > 0 ? 1 - ia2 : ia2;
    const obl = (o, i) => { const ts = o.Q.map(q => dot(sub(q, o.B.c0), o.B.d)).sort((x, y) => x - y); return i ? ts[3] - ts[2] : ts[1] - ts[0]; };
    if (obl(A, ia2) < 2 && obl(B, ib2) < 2) return;
    const endE = (o, i) => { const s = o.Q.map(q => [q, dot(sub(q, o.B.c0), o.B.d)]).sort((x, y) => x[1] - y[1]); return i ? [s[2][0], s[3][0]] : [s[0][0], s[1][0]]; };
    const corner = (o, i) => { const [p1, p2] = endE(o, i); return L.some(q => q !== A && q !== B && q.Q.some(a1 => Math.hypot(...sub(a1, p1)) < 3) && q.Q.some(a1 => Math.hypot(...sub(a1, p2)) < 3)); };      /* šikmý koniec je skutočný roh s inou stenou */
    if (corner(A, ia2) || corner(B, ib2)) return;
    const [O, io, Z, iz] = own(A, B) ? [A, ia2, B, ib2] : [B, ib2, A, ia2], X = endPt(O.B, io);      /* najďalší bod vlastníka rohu */
    O.B.end[io] = {p: X, e: O.B.n}; Z.B.end[iz] = {p: X, e: O.B.n}; n.c++; }));
  return PM; }
const quadOf = (o, ref) => { const Q = bandPoly(o.B, o.Q); if (!Q) return null; let N = [Q[0], Q[3], Q[2], Q[1]];
  const mA = [(ref[0][0] + ref[1][0]) / 2, (ref[0][1] + ref[1][1]) / 2], dA = q => Math.hypot((q[0][0] + q[1][0]) / 2 - mA[0], (q[0][1] + q[1][1]) / 2 - mA[1]);
  if (dA(N) > dA([N[3], N[2]])) N = [N[3], N[2], N[1], N[0]]; if (Math.hypot(N[0][0] - ref[0][0], N[0][1] - ref[0][1]) > Math.hypot(N[1][0] - ref[0][0], N[1][1] - ref[0][1])) N = [N[1], N[0], N[3], N[2]];
  return N.map(p => p.map(v => Math.round(v * 10) / 10)); };
export function stenySev(walls) { if (!(SPP.steny || {}).on) return 0; walls.forEach(w => { if (w.poly0) w.poly = w.poly0; });
  /* drobnosti z Pamiru (odskok líca, medzera 1 mm): roh steny do SPP.steny.prichyt mm od rohu dlhšej steny sa naň prichytí */
  { const tol = (SPP.steny || {}).prichyt || 10, Wd = walls.filter(w => w.poly && w.poly.length >= 3).map(w => { const P = w.poly; let l = 0; P.forEach((a, i) => { const c = P[(i + 1) % P.length]; l = Math.max(l, Math.hypot(c[0] - a[0], c[1] - a[1])); }); return {w, l}; }).sort((x, y) => y.l - x.l), FX = [];
    Wd.forEach(({w}) => { let ch = false; const ax = (() => { const B = band(w.poly.map(p => [p[0], p[1]])); return B && B.L > 1.5 * B.w ? B.d : null; })(), kom = /kom[ií]n|chimney/i.test((w.typ || '') + ' ' + (w.name || ''));      /* len po osi steny (predĺžiť / skrátiť), nie šikmo cez líce */
      const P = w.poly.map(p => { if (kom) return [p[0], p[1]]; let b = null; FX.forEach(u => { const d = Math.hypot(u[0] - p[0], u[1] - p[1]); if (d > 0.01 && d <= tol && (!ax || Math.abs(crs(ax, [(u[0] - p[0]) / d, (u[1] - p[1]) / d])) < 0.2) && (!b || d < b.d)) b = {u, d}; }); if (b) { ch = true; return [b.u[0], b.u[1]]; } return [p[0], p[1]]; });
      if (ch) { if (!w.poly0) w.poly0 = w.poly; w.poly = P; } w.poly.forEach(p => FX.push(p)); }); }
  const zb = w => w.zb != null ? w.zb : -3000, L = walls.map(w => ({w, Q: (w.poly || []).map(p => [p[0], p[1]])})).filter(o => o.Q.length === 4 && o.w.zt != null);
  const PM = sevRovny(L, (A, B) => { const pa = zb(A.w) > -1000, pb = zb(B.w) > -1000; return pa !== pb ? !pa : A.B.L >= B.B.L; }); let n = 0;
  PM.forEach(o => { if (!o.B.end[0] && !o.B.end[1]) return; const N = quadOf(o, o.w.poly); if (!N) return; if (!o.w.poly0) o.w.poly0 = o.w.poly; o.w.poly = N.map(p => [p[0], p[1]]); n++; }); return n; }
/* 13. 12.: pomúrnica ako objekt – spoje rohov sa vypočítajú raz v modeli (w.pq = tvar pásu z pôdorysu), 2D aj 3D kreslia tú istú pomúrnicu (platesOf). w.pq0 = tvar z Pamiru */
export function pomSpoj(walls) { const C = SPP.steny || {}; if (!C.on) return 0; const S = stenyInfo(walls, C, C.tol || 2);
  walls.forEach(w => { if (w.pq0) w.pq = w.pq0; });
  { const zb = w => w.zb != null ? w.zb : -3000, L0 = walls.map(w => ({w, Q: (w.pq || []).map(p => [p[0], p[1]])})).filter(o => o.Q.length === 4);      /* šikmý šev pomúrnic v priamke → rovný (ako steny) */
    sevRovny(L0, (A, B) => { const pa = zb(A.w) > -1000, pb = zb(B.w) > -1000; return pa !== pb ? !pa : A.B.L >= B.B.L; }).forEach(o => { if (!o.B.end[0] && !o.B.end[1]) return; const N = quadOf(o, o.w.pq); if (N) o.w.pq = N; }); }
  const PM = pomPasy(walls.map((w, i) => ({w, i, Q: (w.pq || []).map(p => [p[0], p[1]])})).filter(o => o.Q.length === 4), S.gOf); spojPom(PM, C); let n = 0;
  PM.forEach(o => { const Q = bandPoly(o.B, o.Q); if (!Q) return; const o0 = [Q[0], Q[3]], o1 = [Q[1], Q[2]]; if (!o.w.pq0) o.w.pq0 = o.w.pq; let N = [o0[0], o0[1], o1[1], o1[0]];
    /* rovnaký smer ako tvar z Pamiru (koniec A = P0–P1): úpravy konca (POME a / b) sa vzťahujú na ten istý koniec */
    const P0 = o.w.pq0, mA = [(P0[0][0] + P0[1][0]) / 2, (P0[0][1] + P0[1][1]) / 2], dA = q => Math.hypot((q[0][0] + q[1][0]) / 2 - mA[0], (q[0][1] + q[1][1]) / 2 - mA[1]);
    if (dA(N) > dA([N[3], N[2]])) N = [N[3], N[2], N[1], N[0]];
    if (Math.hypot(N[0][0] - P0[0][0], N[0][1] - P0[0][1]) > Math.hypot(N[1][0] - P0[0][0], N[1][1] - P0[0][1])) N = [N[1], N[0], N[3], N[2]];      /* aj rovnaká strana (P0 → P3) */
    o.w.pq = N.map(p => p.map(v => Math.round(v * 10) / 10)); n++; });
  return n; }

/* 20. 12. používateľ: „opravu stien vymaž“ – oprava kresby stien z výkresu Pamíru (opravSteny, stenyZap) zrušená; steny kreslí model */

/* 13. 12. používateľ (3D): dve plné steny sa v rohu dotýkajú len hranou a štvorec rohu medzi nimi chýba (v Pamire je tam len prievlak / nič) –
   v 3D sa roh doplní: štvorec = prienik pásov oboch stien, od spodku stien po spodok prievlaku (ak je nad ním), inak po vrch nižšej steny. Dáta Pamiru sa nemenia. */
const segD = (p, a, b) => { const ab = sub(b, a), l2 = dot(ab, ab) || 1, t = Math.max(0, Math.min(1, dot(sub(p, a), ab) / l2)); return Math.hypot(p[0] - a[0] - ab[0] * t, p[1] - a[1] - ab[1] * t); };
const inPoly = (p, P) => { let c = false; for (let a = 0, b = P.length - 1; a < P.length; b = a++) { const q = P[a], r = P[b]; if ((q[1] > p[1]) !== (r[1] > p[1]) && p[0] < (r[0] - q[0]) * (p[1] - q[1]) / (r[1] - q[1]) + q[0]) c = !c; } return c; };
const polyD = (p, P) => inPoly(p, P) ? 0 : Math.min(...P.map((a, i) => segD(p, a, P[(i + 1) % P.length])));
export function stenyRohy(walls, zm) { const C = SPP.steny || {}, tol = Math.max(C.tol || 2, 5), lev = C.uroven || 20, zbOf = w => w.zb != null ? w.zb : zm;
  const F = walls.map(w => ({w, Q: w.poly && w.poly.map(p => [p[0], p[1]])})).filter(o => o.Q && o.Q.length >= 4 && zbOf(o.w) <= -1000 && !/kom[ií]n|chimney/i.test((o.w.typ || '') + ' ' + (o.w.name || '')));
  F.forEach(o => { let b = null; o.Q.forEach((a, i) => { const c = o.Q[(i + 1) % o.Q.length], l = Math.hypot(c[0] - a[0], c[1] - a[1]); if (!b || l > b.l) b = {l, a, d: nrm(sub(c, a))}; }); o.d = b.d; o.n = [-b.d[1], b.d[0]];
    const ls = o.Q.map(p => dot(sub(p, b.a), o.n)); o.s0 = Math.min(...ls); o.s1 = Math.max(...ls); o.a = b.a; o.L = b.l; });
  const out = [];
  for (let i = 0; i < F.length; i++) for (let j = i + 1; j < F.length; j++) { const A = F[i], B = F[j];
    if (Math.abs(zbOf(A.w) - zbOf(B.w)) > lev || Math.abs((A.w.zt || 0) - (B.w.zt || 0)) > lev || A.L < (C.stlp || 600) || B.L < (C.stlp || 600) || Math.abs(crs(A.d, B.d)) < Math.sin(30 * Math.PI / 180)) continue;
    const ln = (o, s) => [o.a[0] + o.n[0] * s, o.a[1] + o.n[1] * s];
    const Q = [[A.s0, B.s0], [A.s1, B.s0], [A.s1, B.s1], [A.s0, B.s1]].map(([sa, sb]) => xLine(ln(A, sa), A.d, ln(B, sb), B.d)); if (Q.some(q => !q)) continue;
    const c = [Q.reduce((s, q) => s + q[0], 0) / 4, Q.reduce((s, q) => s + q[1], 0) / 4];
    if (polyD(c, A.Q) > (B.s1 - B.s0) / 2 + tol || polyD(c, B.Q) > (A.s1 - A.s0) / 2 + tol) continue;      /* koniec každej steny je pri štvorci rohu */
    if (F.some(o => inPoly(c, o.Q))) continue;      /* roh už niečo vypĺňa (T, L, priechodná stena) */
    if (out.some(r => Math.hypot(r.c[0] - c[0], r.c[1] - c[1]) < 10)) continue;
    let top = Math.min(A.w.zt || 0, B.w.zt || 0); walls.forEach(w => { if (w.poly && zbOf(w) > -1000 && inPoly(c, w.poly)) top = Math.min(top, zbOf(w)); });
    const Qi = Q.map(q => { const v = sub(c, q), l = Math.hypot(v[0], v[1]) || 1; return [q[0] + v[0] / l * 1.5, q[1] + v[1] / l * 1.5]; });      /* o 1 mm dnu – kde roh čiastočne kryje stena (pokos), plochy sa nebijú */
    out.push({poly: Qi, poly0: Q, c, zb: Math.max(zbOf(A.w), zbOf(B.w)), top, A: A.w, B: B.w, lintel: top < Math.min(A.w.zt || 0, B.w.zt || 0)}); }
  return out; }
