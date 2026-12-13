// ================================================================== OPRAVA STIEN V PÔDORYSE 2D (13. 12. 2026)
// Používateľ: Pamir kreslí stenu po kusoch (iná výška, terasa…) a miesto delenia označí dvomi šípkami proti sebe.
// V skutočnosti je to jedna stena → v kresbe: bez deliacich čiar a šípok, steny spojené (L, T, +), pomúrnice:
//   roh L (pravý uhol) – dlhšia prechádza až po vonkajšiu hranu druhej, kratšia na ňu dosadne;
//   T – končiaca dosadne na bok prechádzajúcej; šikmý roh – obe na pokos (rozdelenie v rohu, „taký roh bez spoja neurobia“);
//   šev v priamke – pomúrnica ostáva v dvoch kusoch (môže byť v inej výške).
// Opatrne: mení sa len kresba (pôvodné prvky sa skryjú, nové sa pridajú na koniec), DXF ostáva. Steny = obrysy z modelu Pamiru.
import {SPP} from './spravidla.js';

const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], dot = (a, b) => a[0] * b[0] + a[1] * b[1], crs = (a, b) => a[0] * b[1] - a[1] * b[0];
const nrm = a => { const l = Math.hypot(a[0], a[1]) || 1; return [a[0] / l, a[1] / l]; };
const xLine = (p, d, q, e) => { const den = crs(d, e); if (Math.abs(den) < 1e-9) return null; const t = crs(sub(q, p), e) / den; return [p[0] + d[0] * t, p[1] + d[1] * t]; };
const inConvex = (pt, Q, m) => { let s = 0; for (let i = 0; i < Q.length; i++) { const a = Q[i], b = Q[(i + 1) % Q.length], c = crs(sub(b, a), sub(pt, a)) / (Math.hypot(b[0] - a[0], b[1] - a[1]) || 1);
  if (Math.abs(c) < m) return false; const sg = Math.sign(c); if (s && sg !== s) return false; s = sg; } return true; };
const polyOf = p => { const o = []; for (let i = 0; i < p.length; i += 2) o.push([p[i], p[i + 1]]); return o; };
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
function sevRovny(L, own) { const C = SPP.steny || {}, n = {c: 0};
  const PM = L.map(o => Object.assign(o, {B: band(o.Q)})).filter(o => o.B);
  PM.forEach((A, ia) => PM.forEach((B, ib) => { if (ib <= ia || Math.abs(crs(A.B.d, B.B.d)) > 0.02 || Math.abs(dot(sub(B.B.c0, A.B.c0), A.B.n)) > 5 || Math.abs(A.B.w - B.B.w) > 5) return;
    const tA = q => dot(sub(q, A.B.c0), A.B.d), aT = [A.B.t0, A.B.t1], bT = B.Q.map(tA), b0 = Math.min(...bT), b1 = Math.max(...bT);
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

export function opravSteny(D, walls) {
  const C = SPP.steny || {}, tol = C.tol || 2, kon = C.kon || 400, pravy = Math.sin((90 - (C.pravy || 10)) * Math.PI / 180), sikmy = Math.sin((C.sikmy || 10) * Math.PI / 180);
  const S = stenyInfo(walls, C, tol), {WO, WA, WG, gOf} = S, st = {sipky: 0, ciary: 0, pom: 0, komin: WO.filter(w => w.ex === 'komín').length, stlp: WO.filter(w => w.ex === 'stĺp').length}; if (!WA.length) return st;
  const inWg = (pt, g) => WG(g).some(w => inConvex(pt, w.Q, 0.3));
  const WE = WA.flatMap(w => edges(w.Q).map(E => Object.assign(E, {g: w.g}))), add = [], HID = new Set();
  // 1) ŠÍPKY delenia steny: malý uzavretý trojuholník (Pamir: ~140 × 160 mm), dvojica proti sebe na čiare steny
  const tri = D.ents.filter(e => !e.skip && e.t === 'LWPOLYLINE' && e.cl && e.p && e.p.length === 6).filter(e => { const Q = polyOf(e.p); return Math.max(...edges(Q).map(([a, b]) => Math.hypot(b[0] - a[0], b[1] - a[1]))) <= (C.sipka || 250); });
  const cen = e => [(e.p[0] + e.p[2] + e.p[4]) / 3, (e.p[1] + e.p[3] + e.p[5]) / 3];      // šípka je takmer rovnostranná – dvojica = dve šípky blízko seba, hroty k sebe
  const tipTo = (e, q) => polyOf(e.p).sort((a, b) => Math.hypot(...sub(a, q)) - Math.hypot(...sub(b, q)))[0];
  tri.forEach(e => { const c = cen(e); if (tri.some(f => { if (f === e) return false; const cf = cen(f), t1 = tipTo(e, cf), t2 = tipTo(f, c); return Math.hypot(...sub(cf, c)) < (C.sipkaPar || 300) + 200 && Math.hypot(...sub(t1, t2)) < Math.hypot(...sub(cf, c)) - 50; })) { HID.add(e); st.sipky++; } });
  // 2) POMÚRNICE: pásy + spoje koncov
  const PM = pomPasy(D.ents.map((e, i) => ({e, i})).filter(o => !o.e.skip && o.e.role === 'pom' && o.e.cl && o.e.p && o.e.p.length === 8).map(o => Object.assign(o, {Q: polyOf(o.e.p)})), gOf);      /* pomúrnica na komíne / stĺpe sa nemení */
  const PE = PM.flatMap(o => edges(o.Q));
  spojPom(PM, C);
  PM.forEach(o => { const Q = bandPoly(o.B, o.Q); if (!Q) return; HID.add(o.e); add.push(Object.assign({}, o.e, {skip: 0, fix: 0, p: Q.flat(), gen: 1, src: o.i})); st.pom++; });
  // 3) ČIARY STIEN: úsek, ktorý má po oboch stranách stenu a leží na hrane steny (deliaca čiara) sa nekreslí; čiara na hrane pomúrnice tiež nie (pomúrnicu kreslí jej obrys)
  const onSeg = (m, E) => { const d = nrm(sub(E[1], E[0])), L = Math.hypot(...sub(E[1], E[0])), t = dot(sub(m, E[0]), d); return Math.abs(crs(d, sub(m, E[0]))) < tol && t > -tol && t < L + tol; };
  const SEEN = [], ALL = D.ents.filter(e => !e.skip && e.role === 'stena' && e.t === 'LINE').map(e => [[e.p[0], e.p[1]], [e.p[2], e.p[3]]]);
  D.ents.forEach((e, i) => { if (e.skip || e.role !== 'stena' || e.t !== 'LINE') return; const a = [e.p[0], e.p[1]], b = [e.p[2], e.p[3]], L = Math.hypot(...sub(b, a)); if (L < 1) return;
    const wG = [...new Set(WE.filter(E => onLine(a, b, E, tol)).map(E => E.g))], wE = wG.length > 0, pE = PE.filter(E => onLine(a, b, E, tol)); if (!wE && !pE.length) { SEEN.push([a, b]); return; }
    const d = nrm(sub(b, a)), n = [-d[1], d[0]], ts = [0, L];
    WE.filter(E => wG.includes(E.g)).forEach(([p, q]) => { const x = xLine(a, d, p, nrm(sub(q, p))); if (!x) return; const t = dot(sub(x, a), d), u = dot(sub(x, p), nrm(sub(q, p))); if (t > 0.5 && t < L - 0.5 && u > -0.5 && u < Math.hypot(...sub(q, p)) + 0.5) ts.push(t); });
    pE.forEach(E => E.forEach(p => { const t = dot(sub(p, a), d); if (t > 0.5 && t < L - 0.5) ts.push(t); }));
    ts.sort((x, y) => x - y); const keep = []; let gone = false;
    for (let k = 0; k + 1 < ts.length; k++) { const t0 = ts[k], t1 = ts[k + 1]; if (t1 - t0 < 0.5) continue; const m = [a[0] + d[0] * (t0 + t1) / 2, a[1] + d[1] * (t0 + t1) / 2];
      const out = wG.some(g => inWg([m[0] + n[0] * 3, m[1] + n[1] * 3], g) && inWg([m[0] - n[0] * 3, m[1] - n[1] * 3], g)) || pE.some(E => onSeg(m, E)); if (out) { gone = true; continue; }
      const last = keep[keep.length - 1]; if (last && Math.abs(last[1] - t0) < 0.5) last[1] = t1; else keep.push([t0, t1]); }
    if (!gone) { SEEN.push([a, b]); return; } HID.add(e); st.ciary++;
    keep.forEach(([t0, t1]) => { const q = [a[0] + d[0] * t0, a[1] + d[1] * t0, a[0] + d[0] * t1, a[1] + d[1] * t1]; SEEN.push([[q[0], q[1]], [q[2], q[3]]]); add.push(Object.assign({}, e, {skip: 0, fix: 0, gen: 1, src: i, p: q})); }); });
  // 4) CHÝBAJÚCA HRANA STENY: Pamir niekedy hranu kúska steny nenakreslí (roh 26ZK157) – doplní sa len na stene, ktorá je v kresbe (aspoň 2 hrany pred úpravou), a len ako vonkajšia hrana
  const cov = (A, B, S0 = SEEN) => { const d = nrm(sub(B, A)), L = Math.hypot(...sub(B, A)), I = []; S0.forEach(([p, q]) => { if (!onLine(p, q, [A, B], tol)) return; const u = [dot(sub(p, A), d), dot(sub(q, A), d)].sort((x, y) => x - y); I.push([Math.max(0, u[0]), Math.min(L, u[1])]); }); return {d, L, I: I.filter(x => x[1] > x[0]).sort((x, y) => x[0] - y[0])}; };
  WA.forEach(({Q, g}) => { const E = edges(Q), C2 = E.map(([A, B]) => cov(A, B)); if (E.filter(([A, B]) => cov(A, B, ALL).I.length).length < 2) return;      /* stena je v kresbe Pamiru (aspoň 2 hrany pred úpravou) */
    E.forEach(([A, B], k) => { const {d, L, I} = C2[k], n = [-d[1], d[0]], gaps = []; let t = 0; I.forEach(([u0, u1]) => { if (u0 > t + 20) gaps.push([t, u0]); t = Math.max(t, u1); }); if (L > t + 20) gaps.push([t, L]);
      const cut = []; WG(g).forEach(({Q: Q2}) => { if (Q2 === Q) return; Q2.forEach(v => { if (Math.abs(crs(d, sub(v, A))) < tol) cut.push(dot(sub(v, A), d)); }); edges(Q2).forEach(([p, q]) => { const x = xLine(A, d, p, nrm(sub(q, p))); if (!x) return; const u = dot(sub(x, p), nrm(sub(q, p))); if (u > -0.5 && u < Math.hypot(...sub(q, p)) + 0.5) cut.push(dot(sub(x, A), d)); }); });
      const G2 = []; gaps.forEach(([u0, u1]) => { const c = cut.filter(u => u > u0 + 0.5 && u < u1 - 0.5).sort((x, y) => x - y); let s0 = u0; c.forEach(u => { G2.push([s0, u]); s0 = u; }); G2.push([s0, u1]); });
      G2.filter(([u0, u1]) => u1 - u0 > 20).forEach(([u0, u1]) => { const m = [A[0] + d[0] * (u0 + u1) / 2, A[1] + d[1] * (u0 + u1) / 2]; if (inWg([m[0] + n[0] * 3, m[1] + n[1] * 3], g) === inWg([m[0] - n[0] * 3, m[1] - n[1] * 3], g)) return;      // len hranica (jedna strana mimo steny)
        add.push({t: 'LINE', ly: 'Standard', c: 7, role: 'stena', gen: 1, p: [A[0] + d[0] * u0, A[1] + d[1] * u0, A[0] + d[0] * u1, A[1] + d[1] * u1]}); st.ciary++; }); }); });
  HID.forEach(e => { e.skip = 1; e.fix = 1; }); add.forEach(e => D.ents.push(e)); return st;
}
/* zapnúť / vypnúť opravu v kresbe (porovnanie s pôvodným pôdorysom Pamiru) */
export function stenyZap(D, on) { D.ents.forEach(e => { if (e.fix) e.skip = on ? 1 : 0; else if (e.gen) e.skip = on ? 0 : 1; }); }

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
