/* 15. 12. používateľ: kreslenie prvkov ako v SCII (bez zadávania rovín – prichytávanie v 3D) a čistý nový projekt bez Pamiru.
   „Celý program musí byť postavený na rovnakom princípe“ – nakreslený prvok sa prevedie na zostavu v tvare IFC z Pamiru
   a prejde tou istou stavbou modelu (buildRoofIfc): typ, prvok, prúty, prierez, trieda – všetko ostatné v programe (statika, skupiny,
   knižnica prierezov, zaťažovacie panely, výkazy) mu rozumie rovnako ako prvkom z Pamiru.
   Uložené v spojoch zákazky: SP.drw = [{id, A: [x, y, z], B: [x, y, z], pre, mark, b, h, mat}] (mm, svetové súradnice). */

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], nrm = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); }, crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
import {office} from '../rozhranie/zadanie.js';
export const EMPTY_D = () => ({asm: [], walls: [], braces: [], roofs: [], proj: '', site: ''});

/* rám prúta: x pozdĺž prúta, z = x × Z (vodorovne), y = z × x (hore); pri stĺpe z = X sveta. Väzník zo šablóny: x vodorovne v smere A→B, y = Z hore */
export function drwFrame(A, B, tr) { const d = sub(B, A); if (tr) d[2] = 0; const ex = nrm(d), ez = Math.abs(ex[2]) > 0.97 ? [1, 0, 0] : nrm(crs(ex, [0, 0, 1])), ey = nrm(crs(ez, ex)); return {o: A, x: ex, y: ey, z: ez}; }

/* VÄZNÍKY ZO ŠABLÓNY (15. 12. používateľ: „chýbajú typy väzníkov“) – tvary podľa archívu 2025 (VAZNIKY_TYPY.md):
   sedlový /\ (W Fink, M so stĺpikom, Z dvojitý W), valbový lichobežník /-\, polovičný /-, pultový /, napájací (pultový + koncová zvislica, 2 diagonály), plochý (rovnobežné pásy).
   Rozpätie = vodorovná vzdialenosť A–B, sklon d.deg, výška vodorovného horného pásu d.ht (lichobežník, polovičný, plochý), počet polí d.np (0 = podľa rozpätia).
   Dolný pás vždy vodorovný; O = horný pás, U = spodný pás, D = výplň (ako v Pamire). */
export const DRW_TPL = [['W', 'Sedlový W (Fink)'], ['M', 'Sedlový M (stĺpik v strede)'], ['Z', 'Sedlový dvojitý W'], ['L', 'Valbový lichobežník /-\\'], ['H', 'Polovičný /-'], ['P', 'Pultový /'], ['N', 'Napájací (pultový so zvislicou)'], ['F', 'Plochý (rovnobežné pásy)']];
export const TPL_HT = t => /[LHF]/.test(t);      /* tvary s vodorovným horným pásom – treba výšku */
export function trussDef(d) { const L = Math.hypot(d.B[0] - d.A[0], d.B[1] - d.A[1]), t = Math.tan((+d.deg || 30) * Math.PI / 180), ty = d.tpl || 'W', H2 = L / 2 * t, Hp = L * t;
  let ht = +d.ht || 0; const np0 = Math.max(0, Math.round(+d.np || 0)), even = n => Math.max(2, n + (n % 2)), auto = (len, pl) => Math.max(1, Math.round(len / pl));      /* auto polia: dĺžka poľa okolo 2 m (Pamir) */
  const D = {L, top: [], lv: false, rv: false, webs: []}, zig = (x0, x1, yA, yB, n, startTop) => { const P = []; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; P.push([x, (i % 2 === 0) === startTop ? yA(x) : yB(x)]); } for (let i = 0; i < n; i++) D.webs.push([P[i][0], P[i][1], P[i + 1][0], P[i + 1][1]]); };
  const yT = x => { const T = D.top; for (let i = 0; i < T.length - 1; i++) if (x >= T[i][0] - 1e-6 && x <= T[i + 1][0] + 1e-6) { const k = (x - T[i][0]) / ((T[i + 1][0] - T[i][0]) || 1); return T[i][1] + k * (T[i + 1][1] - T[i][1]); } return 0; }, y0 = () => 0;
  if (ty === 'W' || ty === 'M' || ty === 'Z') { D.top = [[0, 0], [L / 2, H2], [L, 0]];
    if (ty === 'M') D.webs = [[L / 4, H2 / 2, L / 2, 0], [L / 2, H2, L / 2, 0], [3 * L / 4, H2 / 2, L / 2, 0]];
    else if (ty === 'W') D.webs = [[L / 4, H2 / 2, L / 3, 0], [L / 3, 0, L / 2, H2], [L / 2, H2, 2 * L / 3, 0], [2 * L / 3, 0, 3 * L / 4, H2 / 2]];
    else { const n = np0 ? even(np0) : Math.max(6, even(auto(L, 1800))); zig(L / n, L - L / n, yT, y0, n - 2, true); } }
  else if (ty === 'P' || ty === 'N') { D.top = [[0, 0], [L, Hp]]; D.rv = true;
    if (ty === 'N') D.webs = [[L / 3, yT(L / 3), L / 2, 0], [L / 2, 0, L, Hp]];
    else { const n = np0 || Math.max(2, auto(L, 1800)); zig(L / (2 * n), L, yT, y0, 2 * n - 1, true); } }
  else { if (!ht) ht = ty === 'F' ? Math.max(600, Math.round(L / 10 / 50) * 50) : Math.round(Math.min(H2, Hp) * 0.55 / 50) * 50; const a = Math.min(ht / t, ty === 'H' ? L : L / 2);
    if (ty === 'L') { D.top = [[0, 0], [a, ht], [L - a, ht], [L, 0]]; D.webs.push([a, 0, a, ht], [L - a, 0, L - a, ht], [a / 2, ht / 2, a, 0], [L - a / 2, ht / 2, L - a, 0]); const n = np0 || even(auto(L - 2 * a, 1800)); zig(a, L - a, yT, y0, n, true); }
    else if (ty === 'H') { D.top = [[0, 0], [a, ht], [L, ht]]; D.rv = true; D.webs.push([a, 0, a, ht], [a / 2, ht / 2, a, 0]); const n = np0 || Math.max(1, auto(L - a, 1800)); zig(a, L, yT, y0, n, true); }
    else { D.top = [[0, ht], [L, ht]]; D.lv = D.rv = true; const n = np0 || Math.max(2, auto(L, 1500)); for (let i = 1; i < n; i++) D.webs.push([L * i / n, 0, L * i / n, ht]); for (let i = 0; i < n; i++) { const l = i < n / 2; D.webs.push(l ? [L * i / n, ht, L * (i + 1) / n, 0] : [L * i / n, 0, L * (i + 1) / n, ht]); } } }
  D.ht = ht; D.yT = yT; return D; }
export function tplBars(d) { const D = trussDef(d), B = [['U1', 0, 0, D.L, 0]]; D.top.slice(0, -1).forEach((p, i) => B.push(['O' + (i + 1), p[0], p[1], D.top[i + 1][0], D.top[i + 1][1]]));
  let k = 1; if (D.lv) B.push(['D' + k++, 0, 0, 0, D.top[0][1]]); if (D.rv) B.push(['D' + k++, D.L, 0, D.L, D.top[D.top.length - 1][1]]); D.webs.forEach(w => { if (Math.hypot(w[2] - w[0], w[3] - w[1]) > 50) B.push(['D' + k++, ...w]); }); return B; }

/* ---- väzník zo šablóny ako z Pamiru: prúty orezané na seba (päta – zvislý strih spodného pásu, horný pás sedí na spodnom; spoje horného pásu – zvislý strih; výplň po vnútorné líca pásov),
   spodná hrana spodného pásu = klinutá výška uloženia (vrch pomúrnice).
   Bez plechov (15. 12. používateľ): plech navrhne statika po prepočte podľa potrebnej plochy. */
const clipH = (P, a, b, c) => { const out = []; P.forEach((p, i) => { const q = P[(i + 1) % P.length], fp = a * p[0] + b * p[1] - c, fq = a * q[0] + b * q[1] - c; if (fp <= 0) out.push(p); if (fp * fq < 0) { const t = fp / (fp - fq); out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } }); return out; };
const strip = (x0, y0, x1, y1, h) => { const L = Math.hypot(x1 - x0, y1 - y0) || 1, u = [(x1 - x0) / L, (y1 - y0) / L], n = [-u[1] * h / 2, u[0] * h / 2], E = L; return [[x0 - u[0] * E - n[0], y0 - u[1] * E - n[1]], [x1 + u[0] * E - n[0], y1 + u[1] * E - n[1]], [x1 + u[0] * E + n[0], y1 + u[1] * E + n[1]], [x0 - u[0] * E + n[0], y0 - u[1] * E + n[1]]]; };
function trussGeo(d) { const D = trussDef(d), L = D.L, T = D.top, hU = +d.h || 120, hO = hU, hD = +d.hd || 70, C = (Q, H2) => H2.reduce((q, h) => clipH(q, ...h), Q);
  /* horné pásy: vonkajšie / vnútorné líce (polrovina „a·x + b·y ≤ c“ = pod lícom) */
  const seg = T.slice(0, -1).map((p, i) => { const q = T[i + 1], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, n = [-(q[1] - p[1]) / l, (q[0] - p[0]) / l]; const nn = n[1] < 0 ? [-n[0], -n[1]] : n, c0 = nn[0] * p[0] + nn[1] * p[1]; return {p, q, n: nn, out: [nn[0], nn[1], c0 + hO / 2], inn: [nn[0], nn[1], c0 - hO / 2]}; });
  const OUT = seg.map(g => g.out), INN = seg.map(g => g.inn), Utop = [0, -1, -hU / 2];
  const heelL = !D.lv && Math.abs(T[0][1]) < 1, heelR = !D.rv && Math.abs(T[T.length - 1][1]) < 1, tL = s0 => Math.abs(s0.n[1]) > 1e-6 ? s0.n[0] / s0.n[1] : 0;
  const xeOf = (g, left) => { const sl = Math.abs((g.q[1] - g.p[1]) / ((g.q[0] - g.p[0]) || 1)), eo = hO / 2 * Math.hypot(1, sl); return left ? Math.min(0, (hU / 2 - eo) / sl) : Math.max(L, L - (hU / 2 - eo) / sl); };
  const xL = heelL ? xeOf(seg[0], true) : -hD / 2, xR = heelR ? xeOf(seg[seg.length - 1], false) : L + hD / 2;
  const M = [], bars = tplBars(d);
  bars.forEach(([n, x0, y0, x1, y1]) => { let Q;
    if (n === 'U1') Q = C([[xL, -hU / 2], [xR, -hU / 2], [xR, hU / 2], [xL, hU / 2]], OUT);
    else if (/^O/.test(n)) { const i = +n.slice(1) - 1, g = seg[i], H2 = [[-1, 0, -(i === 0 ? xL : g.p[0])], [1, 0, i === seg.length - 1 ? xR : g.q[0]]]; if (Math.abs(g.p[1]) < 1 || Math.abs(g.q[1]) < 1) H2.push(Utop); Q = C(strip(x0, y0, x1, y1, hO), H2); }
    else { const vert = Math.abs(x1 - x0) < 1; Q = C(strip(x0, y0, x1, y1, hD), [Utop, ...INN, [-1, 0, -(D.lv ? (vert && x0 < 1 ? -hD / 2 : hD / 2) : xL)], [1, 0, D.rv ? (vert && x0 > L - 1 ? L + hD / 2 : L - hD / 2) : xR]]); }
    if (Q.length >= 3) M.push({n, Q, fill: /^D/.test(n)}); });
  return {members: M}; }

/* nakreslený prvok → zostava ako z IFC (prút = hranol b × h; väzník = orezané prúty + plechy) */
export function drwAsm(d) { const tr = !!d.tpl, M0 = drwFrame(d.A, d.B, tr), b = +d.b || 45;
  /* vloženie: klinutá čiara = spodná hrana prvku (väzník: spodok spodného pásu; prút: spodná hrana, pri stĺpe os) – „ref: 'os'“ = os prúta */
  const vert = !tr && Math.abs(M0.x[2]) > 0.97, sh = tr ? (+d.h || 120) / 2 : d.ref === 'os' || vert ? 0 : (+d.h || 120) / 2, rr = (+d.rot || 0) * Math.PI / 180, cr = Math.cos(rr), sr = Math.sin(rr), Y = [0, 1, 2].map(i => M0.y[i] * cr + M0.z[i] * sr), Z = [0, 1, 2].map(i => M0.z[i] * cr - M0.y[i] * sr);      /* natočenie prierezu okolo osi prúta (LCS Rotation zo SCIA) */
  const M = Object.assign({}, M0, {y: Y, z: Z, o: [0, 1, 2].map(i => M0.o[i] + Y[i] * sh)});
  const W = (x, y, z) => [0, 1, 2].map(i => M.o[i] + x * M.x[i] + y * M.y[i] + z * M.z[i]);
  const prism = (Q, z0, z1) => { const B0 = Q.map(([x, y]) => W(x, y, z0)), B1 = Q.map(([x, y]) => W(x, y, z1)); return [B0, B1, ...Q.map((_, i) => { const j = (i + 1) % Q.length; return [B0[i], B0[j], B1[j], B1[i]]; })]; };
  if (tr) { const G = trussGeo(d); return {mark: d.mark, d: 'Väzník ' + d.tpl + ' (' + d.mark + ')', M,
    members: G.members.map(m => ({n: m.n, f: prism(m.Q, -b / 2, b / 2), sec: [b, m.fill ? +d.hd || 70 : +d.h || 120], grade: d.mat || 'C24'})),
    plates: []}; }
  const L = Math.hypot(...sub(d.B, d.A)), h = +d.h || 120;
  return {mark: d.mark, d: 'Kreslený prvok (' + d.mark + ')', M, members: [{n: '1', f: prism([[0, -h / 2], [L, -h / 2], [L, h / 2], [0, h / 2]], -b / 2, b / 2), sec: [b, h], grade: d.mat || 'C24'}], plates: []}; }

/* model zákazky + nakreslené prvky: základ (Pamir alebo prázdny) sa nemení, nakreslené sa pridajú na koniec (čísla prvkov z Pamiru ostanú) */
export function drwMerge(R, list, buildRoofIfc) { if (!buildRoofIfc) buildRoofIfc = R && R._bld; if (!R || !buildRoofIfc) return R; R._bld = buildRoofIfc; if (!R._base) R._base = {sol: R.sol.slice(), types: R.types.slice(), frames: R.pmr.frames.slice(), byMark: Object.assign({}, R.byMark), walls: (R.pmr.layout.walls || []).slice()};
  { if (!R._base.rf) R._base.rf = (R.pmr.layout.rfaces || []).slice(); const RF = (list || []).filter(d => d && d.roof).flatMap(d => roofFaces(d).map(f => Object.assign(f, {rid: d.id}))); R.roofDrw = RF; R.pmr.layout.rfaces = R._base.rf.concat(RF.map(f => f.plan)); }      /* nakreslená strecha = strešné roviny pre zaťaženie aj kreslenie */
  { const AJ = wallAdj(list); R.pmr.layout.walls = R._base.walls.concat((list || []).filter(d => d && d.wall && d.A && d.B).map(d => wallOf(d, AJ[d.id])).filter(Boolean)); }      /* nakreslená stena = stena ako z Pamiru (pomúrnica navrchu, podpery podľa pravidiel) */
  const B = R._base; R.sol = B.sol.slice(); R.types = B.types.slice(); R.pmr.frames = B.frames.slice(); R.byMark = Object.assign({}, B.byMark);
  /* všetky nakreslené naraz jednou stavbou (aj stovky prvkov); pri chybe po jednom, chybný sa vynechá */
  const L2 = (list || []).filter(d => d && !d.wall && d.A && d.B && Math.hypot(...sub(d.B, d.A)) >= 20), baseM = new Set(B.types.map(t => t.mark)), take = (r1, LL) => { r1.sol.forEach((S, i) => { if (baseM.has(S.tm)) { console.warn('kreslený prvok: označenie ' + S.tm + ' už má prvok z Pamiru'); return; } S.k = R.sol.length; S.drw = LL[i].id; R.sol.push(S); });
    r1.types.forEach(t => { if (baseM.has(t.mark)) return; const t0 = R.types.find(x => x.drw && x.mark === t.mark); if (t0) { t0.count += t.count; t0.count0 = t0.count; return; } t.drw = true; R.types.push(t); R.pmr.frames.push(t.F); R.byMark[t.mark] = t.F; }); };
  try { take(buildRoofIfc(Object.assign(EMPTY_D(), {asm: L2.map(drwAsm)}), null, {}), L2); }
  catch (e) { console.warn('kreslené prvky – stavba po jednom', e); L2.forEach(d => { try { take(buildRoofIfc(Object.assign(EMPTY_D(), {asm: [drwAsm(d)]}), null, {}), [d]); } catch (e2) { console.warn('kreslený prvok vynechaný', d.mark, e2); } }); }
  R.types.sort((a, b) => a.mark.localeCompare(b.mark, 'sk', {numeric: true}));
  ['_zpl', '_ceil', '_rg'].forEach(k => { delete R[k]; }); R._drwV = (R._drwV || 0) + 1; return R; }

/* stena: os A–B v pôdoryse, hrúbka d.t, spodok d.A[2], vrch d.A[2] + d.hw (vrch = uloženie – pomúrnica).
   Rohy (15. 12. používateľ – medzera v rohu): stena, ktorá v rohu končí (B), prejde cez roh o polovicu hrúbky druhej steny, stena, ktorá tam začína (A), sa o ňu skráti;
   pomúrnica rovnako o polovicu šírky pomúrnice (spoj na tupo ako v Pamire). */
export function wallAdj(list) { const W = (list || []).filter(d => d && d.wall && d.A && d.B), out = {}; W.forEach(d => { out[d.id] = {A: 0, B: 0, pA: 0, pB: 0}; });
  W.forEach(d => W.forEach(e => { if (e === d) return; ['A', 'B'].forEach(k => ['A', 'B'].forEach(q => { const p = d[k], r = e[q]; if (Math.hypot(p[0] - r[0], p[1] - r[1]) > 5 || Math.abs(p[2] - r[2]) > 5) return;
    const ext = k === 'B' && q === 'A' ? true : k === 'A' && q === 'B' ? false : d.id < e.id; out[d.id][k] += (ext ? 1 : -1) * (e.t || 300) / 2; out[d.id]['p' + k] += (ext ? 1 : -1) * 145 / 2; })); }));
  return out; }
export function wallOf(d, adj) { const L = Math.hypot(d.B[0] - d.A[0], d.B[1] - d.A[1]); if (L < 50) return null; const j = adj || {A: 0, B: 0, pA: 0, pB: 0}, u = [(d.B[0] - d.A[0]) / L, (d.B[1] - d.A[1]) / L], r = v => Math.round(v * 10) / 10;
  const quad = (ea, eb, w) => { const n = [-u[1] * w / 2, u[0] * w / 2], A = [d.A[0] - u[0] * ea, d.A[1] - u[1] * ea], B = [d.B[0] + u[0] * eb, d.B[1] + u[1] * eb]; return [[A[0] - n[0], A[1] - n[1]], [A[0] + n[0], A[1] + n[1]], [B[0] + n[0], B[1] + n[1]], [B[0] - n[0], B[1] - n[1]]].map(p => p.map(r)); };
  return {poly: quad(j.A, j.B, d.t || 300), pq: quad(j.pA, j.pB, 145), pw: 145, zb: d.A[2], zt: d.A[2] + (d.hw || 2700), sup: true, name: 'S' + d.id, drw: d.id}; }

/* STREŠNÉ ROVINY (15. 12. používateľ: „v Pamire som si nakreslil strešnú rovinu a potom mi to dosť pomáhalo pri kreslení… k tomu sa viaže strecha“).
   Strecha = konvexný obrys (pôdorys odkvapu) vo výške odkvapu z, sklon deg, presah ov; každá hrana je „s“ (sklon – rovina) alebo „g“ (štít – bez roviny).
   Rovina hrany i: z_i(p) = z + tg(α)·(vzdialenosť p od hrany dovnútra); strecha = najnižšia z rovín (valba, sedlo, pult vznikne sám).
   Tvar L / T = dve strechy cez seba – kde sa pretnú, je úžľabie (viditeľná je vyššia). */
export function hull2d(P) { const Q = P.map(p => [p[0], p[1]]).sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
  Q.forEach(p => { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }); Q.slice().reverse().forEach(p => { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); });
  return lo.slice(0, -1).concat(up.slice(0, -1)); }
export function roofFaces(d) { const P = d.P || [], n = P.length; if (n < 3) return []; const z = +d.z || 0, ov = +d.ov || 0, E = d.e || [];
  const ed = P.map((p, i) => { const q = P[(i + 1) % n], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, nI = [-(q[1] - p[1]) / l, (q[0] - p[0]) / l], t = Math.tan((+((d.de || [])[i] || d.deg) || 35) * Math.PI / 180); return {p, q, nI, t, s: E[i] !== 'g'}; });      /* nI = dovnútra (obrys proti smeru hodín) */
  /* obrys s presahom: každá hrana posunutá von o ov */ let O = [[-1e7, -1e7], [1e7, -1e7], [1e7, 1e7], [-1e7, 1e7]]; ed.forEach(g => { O = clipH(O, -g.nI[0], -g.nI[1], -(g.nI[0] * g.p[0] + g.nI[1] * g.p[1]) + ov); });
  const S = ed.filter(g => g.s), pl = g => ({a: g.t * g.nI[0], b: g.t * g.nI[1], c: z - g.t * (g.nI[0] * g.p[0] + g.nI[1] * g.p[1])});
  if (!S.length) return [{plan: O, a: 0, b: 0, c: z, e: -1}];
  return S.map(g => { const A = pl(g); let Q = O; S.forEach(h => { if (h === g) return; const B = pl(h); Q = clipH(Q, A.a - B.a, A.b - B.b, B.c - A.c); }); Q = Q.filter((p, i) => { const q = Q[(i + 1) % Q.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 1; }); return Q.length >= 3 ? Object.assign({plan: Q, e: ed.indexOf(g)}, A) : null; }).filter(Boolean); }

/* ďalšie voľné označenie pre predponu (K1, K2… – pokračuje za prvkami z Pamiru) */
export function drwMark(R, pre) { let n = 0; const re = new RegExp('^' + pre + '(\\d+)'); (R.types || []).forEach(t => { const m = String(t.mark).match(re); if (m) n = Math.max(n, +m[1]); }); return pre + (n + 1); }

/* druhy kreslených prvkov – predpona, názov, predvolený prierez (knižnica / Pamir) */
export const DRW_KIND = [['K', 'Krokva', 45, 120], ['KH', 'Krokva hlavnej väzby', 140, 160], ['VD', 'Väznica dolná (pomúrnicová)', 155, 185], ['VS', 'Väznica stredná', 155, 185], ['VH', 'Väznica hrebeňová', 155, 185], ['KL', 'Kliešťina', 100, 200], ['VT', 'Väzný trám', 200, 250], ['KT', 'Krátča', 200, 250], ['VM', 'Výmena', 160, 235],
  ['S', 'Stĺp', 160, 160], ['SS', 'Stĺpik sklopený', 160, 160], ['VE', 'Vesadlo', 160, 160], ['VZ', 'Vzpera', 160, 190], ['PS', 'Pásik', 100, 130], ['P', 'Trám / prievlak', 140, 200], ['HK', 'Hrebeňová krokva', 45, 120], ['O', 'Okapová fošňa', 45, 120], ['PK', 'Pomocná krokva', 45, 70]];      /* tesárske prvky (klasický krov) – názvy ako v ateliéri / SCIA; prierezy len predvolené – prednosť má knižnica a model */

/* ------------------------------------------------------------------ KRESLENIE V 3D (ako SCIA, bez zadávania rovín)
   Prichytenie: koniec prúta · roh steny · priesečník · stred · na osi · mriežka 100 mm; os X / Y / Z (červená / zelená / modrá), Shift = drž smer;
   rovina sa odvodí z prvého bodu (na väzníku = rovina väzníka, inak vodorovne; R = iná rovina); číslo + Enter = dĺžka, tri čísla = posun dx dy dz.
   Nástroje: Výber · Prút (reťaz, Esc ukončí) · Väzník zo šablóny · Kopírovať v rade · Zrkadliť · Presunúť; Rozdeliť, Predĺžiť k…, Delete, Ctrl+Z / Ctrl+Y. */
const TOOLS = [['vyber', 'Výber', 'M5 3l12 7-5 1.5L9.5 17z'], ['stena', 'Stena', 'M2 16h16M4 16V8h12v8M4 8l2-3h8l2 3'], ['strecha', 'Strecha', 'M2 13l8-7 8 7M5 13l5-4.5 5 4.5M2 13h16'], ['prut', 'Prút', 'M4 16L16 4M3 17h3M14 3h3v3'], ['vaznik', 'Väzník', 'M2 15h16L10 5zM6 15l4-10 4 10M6 15l2-6M14 15l-2-6'], ['kopia', 'Kopírovať v rade', 'M3 14h3V4H3zM9 14h3V4H9zM15 14h3V4h-3z'], ['zrkadlo', 'Zrkadliť', 'M10 2v16M8 5L3 15h5zM12 5l5 10h-5z'], ['presun', 'Presunúť', 'M10 2v16M2 10h16M7 5l3-3 3 3M7 15l3 3 3-3']];
const AXC = {X: 0xff6b6b, Y: 0x63d47a, Z: 0x5aa8ff, '∥': 0xc79bff, '⟂': 0xc79bff, 'spád': 0x7fd6d0, 'vrstevnica': 0x7fd6d0};
const escH = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const add3 = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], mul3 = (a, k) => [a[0] * k, a[1] * k, a[2] * k], dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], dist3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const toW = (S, v) => { const {o, ex, ey, ez} = S.mx; return [0, 1, 2].map(i => o[i] + v[0] * ex[i] + v[1] * ey[i] + v[2] * ez[i]); };
/* najbližší bod priamky P + t·d k lúču O + s·D */
const rayLine = (P, d, O, D) => { const w = sub(P, O), a = dot3(d, d), b = dot3(d, D), c = dot3(D, D), e = dot3(d, w), f = dot3(D, w), den = a * c - b * b; if (Math.abs(den) < 1e-9) return null; return (b * f - c * e) / den; };

export function drwTool(o) {
  const {THREE} = o, T = {on: false}; let OV = null, bar = null, tip = null, G = null, GP = null, list = [], undo = [], redo = [], tool = 'prut', A = null, cur = null, tb = '', sel = new Set(), lockDir = null, plane = null, changed = false, CAND = null, mv = null, lastZ = null, kind = 'K', sec = null, mat = 'C24', shift = false;
  const opt = {n: 4, tpl: 'W', deg: 30, hd: 70, t: 300, hw: 2700, ov: 0, ref: 'hr', rot: 0, rdeg: 35, rov: 500, rz: 0}; let RP = [];      /* RP = rozpracovaný obrys strechy */ let wz = null, refD = null, drag = false;
  const R = () => o.R(), SP = () => o.SP() || {};
  const save = () => { o.onChange(list.map(d => Object.assign({}, d))); changed = true; CAND = null; drawAll(); };
  const snap0 = () => { undo.push(JSON.stringify(list)); if (undo.length > 60) undo.shift(); redo.length = 0; };
  /* predvolený prierez: knižnica prierezov (priradenie predpone) → najčastejší prierez tej predpony v modeli → predvolený druh */
  const secFor = pre => { const L = SP().secLib, a = L && (L.asg || []).find(q => q.pre === pre && (q.rl === '*' || q.rl === 'h' || q.rl === 'v')); if (a) return {b: a.b, h: a.h, mat: a.mat || 'C24', src: 'knižnica'};
    const cnt = {}; (R().sol || []).forEach(S => { if ((S.tm.match(/^\d*x?([A-Za-z]+)/) || [, ''])[1].toUpperCase() !== pre || S.members.length !== 1) return; const q = S.members[0].mxq; const k = q.b + '×' + q.h + '|' + (q.grade || ''); cnt[k] = (cnt[k] || 0) + 1; });
    const best = Object.entries(cnt).sort((x, y) => y[1] - x[1])[0]; if (best) { const [bh, g] = best[0].split('|'), [b, h] = bh.split('×').map(Number); return {b, h, mat: g || 'C24', src: 'model'}; }
    const K = DRW_KIND.find(k => k[0] === pre) || DRW_KIND[0]; return {b: K[2], h: K[3], mat: 'C24', src: 'predvolené'}; };
  const setKind = k => { kind = k; const s = secFor(k); sec = {b: s.b, h: s.h}; mat = s.mat; };
  /* označenie: rovnaký druh, prierez a dĺžka (±2 mm) = rovnaké označenie ako v Pamire; inak ďalšie voľné */
  const markFor = d => { const L = Math.round(Math.hypot(...sub(d.B, d.A)) / 4), same = list.find(x => x.pre === d.pre && x.b === d.b && x.h === d.h && (x.tpl || '') === (d.tpl || '') && (x.deg || 0) === (d.deg || 0) && (x.ht || 0) === (d.ht || 0) && (x.np || 0) === (d.np || 0) && Math.round(Math.hypot(...sub(x.B, x.A)) / 4) === L); if (same) return same.mark;
    let n = 0; const re = new RegExp('^' + d.pre + '(\\d+)$'); (R().types || []).concat(list.map(x => ({mark: x.mark}))).forEach(t => { const m = String(t.mark).match(re); if (m) n = Math.max(n, +m[1]); }); return d.pre + (n + 1); };
  const newId = () => Math.max(0, ...list.map(d => d.id || 0)) + 1;
  /* posun / otočenie / zrkadlenie pre každý druh (prút, stena, väzník: A–B; strecha: obrys P + výška z) */
  const xf = (d, f, rev) => { if (d.roof) { const Q = d.P.map(p => f([p[0], p[1], d.z])); const o2 = Object.assign({}, d, {P: Q.map(q => [Math.round(q[0]), Math.round(q[1])]), z: Math.round(Q[0][2])}); if (rev) { o2.P.reverse(); if (d.e) o2.e = d.e.slice(0, -1).reverse().concat([d.e[d.e.length - 1]]); } return o2; } return Object.assign({}, d, {A: f(d.A).map(Math.round), B: f(d.B).map(Math.round)}); };
  const ptsOf = d => d.roof ? d.P.map(p => [p[0], p[1], d.z]) : [d.A, d.B];
  const mk = (Aa, Bb, extra) => { const d = Object.assign({id: newId(), A: Aa.map(Math.round), B: Bb.map(Math.round), pre: kind, b: sec.b, h: sec.h, mat}, extra || {}, !extra || !extra.tpl ? Object.assign(opt.ref === 'os' ? {ref: 'os'} : {}, opt.rot ? {rot: opt.rot} : {}) : {}); d.mark = markFor(d); return d; };

  /* body a osi na prichytenie (raz po každej zmene) */
  function cands() { if (CAND) return CAND; const pts = [], segs = [], Rr = R(); if (!Rr) return (CAND = {pts, segs});
    (Rr.sol || []).forEach(S => { if (!S || !S.mx) return; (S.members || []).forEach((m, mi) => { if (!m.axis) return; const a = toW(S, [m.axis[0], m.axis[1], 0]), b = toW(S, [m.axis[2], m.axis[3], 0]); segs.push({a, b, S, mi, id: S.drw});
      pts.push({p: a, t: 'koniec prúta', r: 0, S}, {p: b, t: 'koniec prúta', r: 0, S}, {p: mul3(add3(a, b), 0.5), t: 'stred prúta', r: 3, S}); }); });
    list.filter(d => d.roof).forEach(d => { roofFaces(d).forEach(f => { const P3 = f.plan.map(p => [p[0], p[1], f.a * p[0] + f.b * p[1] + f.c]); P3.forEach((p, i) => { const q = P3[(i + 1) % P3.length], hz = Math.abs(p[2] - q[2]) < 2;
      pts.push({p, t: 'roh strechy', r: 1}); segs.push({a: p, b: q, id: 'R' + d.id, rf: hz ? (Math.abs(p[2] - (d.z - Math.tan((d.deg || 35) * Math.PI / 180) * (d.ov || 0))) < 5 ? 'odkvap' : 'hrebeň') : 'nárožie / štít'}); }); }); });
    ((Rr.pmr && Rr.pmr.layout && Rr.pmr.layout.walls) || []).forEach(w => { if (!w.poly || w.poly.length < 3) return; const P = w.poly.map(p => [p[0], p[1], w.zt]); P.forEach((p, i) => { pts.push({p, t: 'roh steny', r: 1}); segs.push({a: p, b: P[(i + 1) % P.length], wall: 1, id: w.drw ? 'W' + w.drw : null}); }); if (P.length === 4) { const m = (i, j) => [(P[i][0] + P[j][0]) / 2, (P[i][1] + P[j][1]) / 2, w.zt]; segs.push({a: m(0, 1), b: m(2, 3), pom: 1}); }      /* os pomúrnice navrchu steny – uloženie krokvy / väzníka */ });
    list.filter(d => d.wall).forEach(d => { const h = d.hw || 2700; [d.A, d.B].forEach(p => { pts.push({p: [p[0], p[1], p[2] + h], t: 'os steny – vrch', r: 0}, {p, t: 'os steny – spodok', r: 0, base: 1}); }); });
    return (CAND = {pts, segs}); }
  const wzOf = () => wz != null ? wz : 0;
  const zDef = () => { if (lastZ != null) return lastZ; const W = ((R().pmr || {}).layout || {}).walls || []; return W.length ? Math.max(...W.map(w => w.zt || 0)) : 0; };

  /* lúč a obrazovka */
  let W0 = 1, H0 = 1, RC = null; const V = new THREE.Vector3();
  const scr = p => { V.set(p[0] / 1000, p[1] / 1000, p[2] / 1000).project(o.cam); return V.z < 1 && V.z > -1 ? [(V.x + 1) / 2 * W0, (1 - V.y) / 2 * H0] : null; };
  const rayOf = ev => { const r = o.dom.getBoundingClientRect(); W0 = r.width; H0 = r.height; const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2((ev.clientX - r.left) / r.width * 2 - 1, -(ev.clientY - r.top) / r.height * 2 + 1), o.cam); RC = rc;
    return {O: rc.ray.origin.toArray().map(v => v * 1000), D: rc.ray.direction.toArray(), x: ev.clientX - r.left, y: ev.clientY - r.top}; };
  const onPlane = (ry, pl) => { const dn = dot3(ry.D, pl.n); if (Math.abs(dn) < 1e-6) return null; const t = dot3(sub(pl.p, ry.O), pl.n) / dn; return t > 0 ? add3(ry.O, mul3(ry.D, t)) : null; };
  const grid = (p, pl) => { if (Math.abs(pl.n[2]) > 0.99) return [Math.round(p[0] / 100) * 100, Math.round(p[1] / 100) * 100, p[2]];
    const u = Math.abs(pl.n[2]) < 0.01 ? nrm(crs([0, 0, 1], pl.n)) : nrm(crs(pl.n, [0, 0, 1])), v = nrm(crs(pl.n, u)), q = sub(p, pl.p), a = Math.round(dot3(q, u) / 100) * 100, b = Math.round(dot3(q, v) / 100) * 100; return add3(pl.p, add3(mul3(u, a), mul3(v, b))); };

  /* zámok smeru: Shift (drž smer) alebo os X / Y / Z, rovnobežne / kolmo k naposledy prejdenej osi – do 6° na obrazovke */
  function lockOf(ry, mx) { const a = scr(A); let dir = lockDir, ax = lockDir ? 'drž smer' : null;
    if (!dir && a) { const v = [mx[0] - a[0], mx[1] - a[1]], vl = Math.hypot(...v); if (vl > 18) { let bst = null; [['X', [1, 0, 0]], ['Y', [0, 1, 0]], ['Z', [0, 0, 1]]].concat(refD ? [['∥', refD], ['⟂', [-refD[1], refD[0], 0]]] : []).concat(plane && plane.roof ? (() => { const f = plane.roof, g = Math.hypot(f.a, f.b) || 1, dn = [-f.a / g, -f.b / g], fall = nrm([dn[0], dn[1], -g]); return [['spád', fall], ['vrstevnica', [-dn[1], dn[0], 0]]]; })() : []).forEach(([n, u]) => { const b = scr(add3(A, mul3(u, 1000))); if (!b) return; const w = [b[0] - a[0], b[1] - a[1]], wl = Math.hypot(...w); if (wl < 4) return; const c = Math.abs((v[0] * w[0] + v[1] * w[1]) / vl / wl); if (c > Math.cos(6 * Math.PI / 180) && (!bst || c > bst.c + 1e-4 || (Math.abs(c - bst.c) < 1e-4 && n.length > 1))) bst = {c, n, u}; }); if (bst) { dir = bst.u; ax = bst.n; } } }
    if (!dir) return null; const t = rayLine(A, dir, ry.O, ry.D); if (t == null) return null; const L = Math.round(t / 10) * 10;
    return {p: add3(A, mul3(dir, L)), t: ax === 'drž smer' ? 'drž smer' : ax === '∥' ? 'rovnobežne' : ax === '⟂' ? 'kolmo' : ax === 'spád' ? 'v spáde strechy' : ax === 'vrstevnica' ? 'vodorovne po streche' : 'os ' + ax, ax, dir}; }
  const rzOf = () => opt.rz || zDef();
  const roofHit = ry => { let best = null; (R().roofDrw || []).forEach(f => { const n = [-f.a, -f.b, 1], dn = dot3(ry.D, n); if (Math.abs(dn) < 1e-9) return; const t = (f.c - (ry.O[2] - f.a * ry.O[0] - f.b * ry.O[1])) / (ry.D[2] - f.a * ry.D[0] - f.b * ry.D[1]); if (!(t > 0)) return; const P = add3(ry.O, mul3(ry.D, t)); if (!inPg(f.plan, P)) return; if (!best || t < best.t) best = {t, P, f}; });
    if (!best) return null; const f = best.f, nn = nrm([-f.a, -f.b, 1]), pl = {n: nn, p: best.P, nm: 'rovina strechy', roof: f}; return {p: grid(best.P, pl).map(v => Math.round(v * 10) / 10), t: 'na streche · ' + (Math.atan(Math.hypot(f.a, f.b)) * 180 / Math.PI).toFixed(1).replace('.', ',') + '°', face: f}; };
  /* hľadanie bodu pod kurzorom */
  function find(ev) { const ry = rayOf(ev), C = cands(), mx = [ry.x, ry.y], d2 = q => q ? Math.hypot(q[0] - mx[0], q[1] - mx[1]) : 1e9;
    if (tool === 'vyber' || tool === 'predlz') { let best = null; list.forEach(d => { if (tool === 'vyber' && sel.size === 1 && sel.has(d.id)) ['A', 'B'].forEach(e => { const dd = d2(scr(d.wall ? [d[e][0], d[e][1], d[e][2] + (d.hw || 2700)] : d[e])); if (dd < 10 && (!best || dd < best.dd)) best = {dd, end: {id: d.id, e}, p: d[e]}; }); });
      if (best) return {p: best.p, t: 'koniec – presunúť', end: best.end};
      C.segs.forEach(s => { if (s.wall && !s.id) return; const a = scr(s.a), b = scr(s.b); if (!a || !b) return; const L2 = (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2 || 1, t = Math.max(0, Math.min(1, ((mx[0] - a[0]) * (b[0] - a[0]) + (mx[1] - a[1]) * (b[1] - a[1])) / L2)), dd = Math.hypot(a[0] + t * (b[0] - a[0]) - mx[0], a[1] + t * (b[1] - a[1]) - mx[1]);
        if (dd < 8 && (!best || dd < best.dd)) best = {dd, s}; });
      if (!best) return null; const sid = best.s.id, dd = sid != null && list.find(d => (d.wall ? 'W' + d.id : d.roof ? 'R' + d.id : d.id) === sid); return {p: null, seg: best.s, id: dd ? dd.id : null, t: dd ? (dd.wall ? 'stena' : dd.roof ? 'strecha' : dd.mark) : best.s.S ? best.s.S.tm + ' (Pamir)' : 'stena (Pamir)'}; }
    let hit = null;
    /* 1. body */ C.pts.forEach(q => { const dd = d2(scr(q.p)); if (dd < 12) { const sc = dd + q.r * 3; if (!hit || sc < hit.sc) hit = {p: q.p, t: q.t, S: q.S, sc, base: q.base}; } });
    /* 2. priesečník dvoch osí pri kurzore */ if (!hit) { const near = []; C.segs.forEach(s => { const a = scr(s.a), b = scr(s.b); if (!a || !b) return; const L2 = (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2 || 1, t = Math.max(0, Math.min(1, ((mx[0] - a[0]) * (b[0] - a[0]) + (mx[1] - a[1]) * (b[1] - a[1])) / L2)); const dd = Math.hypot(a[0] + t * (b[0] - a[0]) - mx[0], a[1] + t * (b[1] - a[1]) - mx[1]); if (dd < 14) near.push({s, dd}); });
      near.sort((x, y) => x.dd - y.dd); const N = near.slice(0, 10);
      for (let i = 0; i < N.length && !hit; i++) for (let j = i + 1; j < N.length && !hit; j++) { const s1 = N[i].s, s2 = N[j].s, d1 = sub(s1.b, s1.a), e2 = sub(s2.b, s2.a), t = rayLine(s1.a, d1, s2.a, nrm(e2)); if (t == null || t < -0.001 || t > 1.001) continue; const P = add3(s1.a, mul3(d1, t)), u = dot3(sub(P, s2.a), e2) / dot3(e2, e2); if (u < -0.001 || u > 1.001) continue; const Q = add3(s2.a, mul3(e2, u)); if (dist3(P, Q) > 3) continue; if (d2(scr(P)) < 12) hit = {p: P, t: 'priesečník'}; }
      if (!hit && N.length && N[0].dd < 8 && !A) { const s = N[0].s, d = sub(s.b, s.a), t = rayLine(s.a, d, ry.O, ry.D); if (t != null) hit = {p: add3(s.a, mul3(d, Math.max(0, Math.min(1, t)))), t: s.wall ? 'na hrane steny' : s.pom ? 'na osi pomúrnice' : s.rf ? 'na hrane strechy · ' + s.rf : 'na osi', S: s.S, sg: s}; }
      if (N.length && N[0].dd < 8) { const d = sub(N[0].s.b, N[0].s.a), hl = Math.hypot(d[0], d[1]); if (hl > 100 && !(A && dist3(N[0].s.a, A) < 1e-6)) refD = [d[0] / hl, d[1] / hl, 0]; }      /* prejdená os / hrana = smer pre rovnobežne a kolmo (ako v SCII) */
      /* 15. 12. používateľ („ak držím os pomúrnice, nemám možnosť kresliť kolmo“): zámok smeru + os pod kurzorom = ich priesečník (kolmo na os pomúrnice presne na nej) */
      if (!hit && A) { const L = lockOf(ry, mx); if (L) { const s1 = N.length && N[0].dd < 14 ? N[0].s : null; if (s1) { const e2 = sub(s1.b, s1.a), t = rayLine(A, L.dir, s1.a, nrm(e2)); if (t != null) { const P = add3(A, mul3(L.dir, t)), u = dot3(sub(P, s1.a), e2) / dot3(e2, e2), Q = add3(s1.a, mul3(e2, Math.max(0, Math.min(1, u)))); if (u > -0.001 && u < 1.001 && dist3(P, Q) < 5) return {p: P.map(v => Math.round(v * 10) / 10), t: L.t + ' · ' + (s1.wall ? 'hrana steny' : s1.pom ? 'os pomúrnice' : s1.rf ? 'hrana strechy' : 'os prúta'), ax: L.ax, dir: L.dir}; } }
        return L; } }
      if (!hit && N.length && N[0].dd < 8 && A && !lockDir) { const s = N[0].s, d = sub(s.b, s.a), t = rayLine(s.a, d, ry.O, ry.D); if (t != null) hit = {p: add3(s.a, mul3(d, Math.max(0, Math.min(1, t)))), t: s.wall ? 'na hrane steny' : s.pom ? 'na osi pomúrnice' : s.rf ? 'na hrane strechy · ' + s.rf : 'na osi', S: s.S, sg: s}; } }
    if (hit && hit.sg) { const d = sub(hit.sg.b, hit.sg.a), hl = Math.hypot(d[0], d[1]); if (hl > 100) refD = [d[0] / hl, d[1] / hl, 0]; }      /* naposledy prejdená os / hrana = smer pre rovnobežne a kolmo (ako v SCII) */
    if (hit) { hit.p = hit.p.map(v => Math.round(v * 10) / 10); if (tool === 'stena') hit.p[2] = A ? A[2] : hit.base ? hit.p[2] : wzOf(); return hit; }
    if (A) { const L = lockOf(ry, mx); if (L) return L; }
    /* 3b. strešná rovina pod kurzorom (najbližšia zhora) – bod na streche; prvý bod na streche = kreslí sa v jej rovine */
    if (!A && tool !== 'stena' && tool !== 'strecha') { const h = roofHit(ry); if (h) return h; }
    /* 4. rovina */ const pl = A ? plane : {n: [0, 0, 1], p: [0, 0, tool === 'stena' ? wzOf() : tool === 'strecha' ? rzOf() : zDef()], nm: tool === 'stena' ? 'podlaha' : tool === 'strecha' ? 'odkvap' : 'vodorovne'}; const P = pl && onPlane(ry, pl); if (!P) return null; return {p: grid(P, pl), t: 'mriežka · ' + pl.nm}; }

  /* vzhľad */
  const matW = new THREE.MeshStandardMaterial({color: 0xd9bc8c, roughness: 0.85}), matR = new THREE.MeshBasicMaterial({color: 0x8fb3d9, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide}), matWl = new THREE.MeshStandardMaterial({color: 0xc9c4bb, roughness: 0.95, side: THREE.DoubleSide}), matS = new THREE.MeshStandardMaterial({color: 0x5aa8ff, roughness: 0.6, emissive: 0x10304f, transparent: true, opacity: 0.55, depthTest: false})      /* výber leží presne na prvku (nie ako ďalší kus) */;
  function geoOf(d) { if (d.roof) { const P = []; roofFaces(d).forEach(f => { const Q = f.plan.map(p => [p[0], p[1], f.a * p[0] + f.b * p[1] + f.c]); for (let i = 1; i < Q.length - 1; i++) P.push(...Q[0], ...Q[i], ...Q[i + 1]); }); const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.Float32BufferAttribute(P.map(v => v / 1000), 3)); ge.computeVertexNormals(); return ge; }
    if (d.wall) { const w = wallOf(d, wallAdj(list)[d.id]), P = []; if (!w) return new THREE.BufferGeometry(); const Q = w.poly, C = [...Q.map(p => [p[0], p[1], w.zb]), ...Q.map(p => [p[0], p[1], w.zt])];
      [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]].forEach(F => { const q = F.map(i => C[i]); P.push(...q[0], ...q[1], ...q[2], ...q[0], ...q[2], ...q[3]); });
      const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.Float32BufferAttribute(P.map(v => v / 1000), 3)); ge.computeVertexNormals(); return ge; }
    const g = drwAsm(d), P = []; g.members.forEach(m => { m.f.forEach(q => { for (let i = 1; i < q.length - 1; i++) P.push(...q[0], ...q[i], ...q[i + 1]); }); }); const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.Float32BufferAttribute(P.map(v => v / 1000), 3)); ge.computeVertexNormals(); return ge; }
  const inPg = (P, q) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { if ((P[i][1] > q[1]) !== (P[j][1] > q[1]) && q[0] < (P[j][0] - P[i][0]) * (q[1] - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; } return c; };
  function freeEnds() { const C = cands(), out = [], WL = ((R().pmr || {}).layout || {}).walls || []; list.forEach(d => { if (d.tpl || d.wall || d.roof) return; ['A', 'B'].forEach(e => { const p = d[e]; const o2 = d[e === 'A' ? 'B' : 'A'], onWall = q => WL.some(w => w.poly && Math.abs(q[2] - w.zt) < 80 + (+d.h || 120) && inPg(w.poly, q)); let sup = false; for (let i = 0; i <= 20 && !sup; i++) sup = onWall(add3(p, mul3(sub(o2, p), i / 40)));      /* koniec je uložený, ak prvok leží na stene v polovici pri tomto konci (presah cez pomúrnicu nie je voľný koniec) */ if (sup) return; const ok = C.segs.some(s => { if (s.wall || (s.S && s.S.drw === d.id)) return false; const dd = sub(s.b, s.a), L2 = dot3(dd, dd) || 1, t = Math.max(0, Math.min(1, dot3(sub(p, s.a), dd) / L2)), m = s.S && s.S.members[s.mi], ho = m && m.mxq ? Math.max(m.mxq.h, m.mxq.b) : 0; return dist3(p, add3(s.a, mul3(dd, t))) < 30 + (d.ref === 'os' ? (Math.max(d.h, d.b) + ho) / 2 : 0);      /* os prúta (SCIA): konce sa dotýkajú telesom, nie osou */ }); if (!ok) out.push(p); }); }); return out; }
  function drawAll() { if (!G) return; G.children.slice().forEach(c => { G.remove(c); if (c.geometry) c.geometry.dispose(); });
    const live = o.live && o.live(); list.forEach(d => { if (live && !sel.has(d.id) && !d.roof) return;      /* v statike kreslí model statika sama (spL.rebuild) – tu len výber */ const me = new THREE.Mesh(geoOf(d), sel.has(d.id) ? matS : d.roof ? matR : d.wall ? matWl : matW); me.userData.drw = d.id; if (sel.has(d.id)) me.renderOrder = 15; G.add(me); const ed = new THREE.LineSegments(new THREE.EdgesGeometry(me.geometry, 30), new THREE.LineBasicMaterial({color: 0x3a2e1f, transparent: true, opacity: 0.55})); G.add(ed); });
    const fe = freeEnds(); if (fe.length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(fe.flat().map(v => v / 1000), 3)); const pp = new THREE.Points(g, new THREE.PointsMaterial({color: 0xff5050, size: 11, sizeAttenuation: false, depthTest: false})); pp.renderOrder = 20; G.add(pp); }
    overlay(); if (bar) { const w = bar.querySelector('.dw-warn'), Wn = warns(); if (fe.length) Wn.unshift(fe.length + (fe.length === 1 ? ' voľný koniec' : fe.length < 5 ? ' voľné konce' : ' voľných koncov')); if (w) { w.textContent = Wn.length ? Wn[0] + (Wn.length > 1 ? ' · +' + (Wn.length - 1) : '') : ''; w.title = Wn.join('\n'); } } o.need(); }
  /* živé kontroly: väzník bez uloženia (labilný – nemá na čom stáť), prút dlhší ako najdlhší kus toho prierezu v Sklade */
  function warns() { const out = [], WL = ((R().pmr || {}).layout || {}).walls || [], C = cands();
    const held = p => WL.some(w => w.poly && Math.abs(p[2] - w.zt) < 80 && inPg(w.poly, p)) || C.segs.some(s => { if (s.wall) return false; const dd = sub(s.b, s.a), L2 = dot3(dd, dd) || 1, t = Math.max(0, Math.min(1, dot3(sub(p, s.a), dd) / L2)); return dist3(p, add3(s.a, mul3(dd, t))) < 30 && !(s.S && s.S.drw && list.some(d => d.id === s.S.drw && d.tpl && (dist3(d.A, p) < 1 || dist3(d.B, p) < 1))); });
    const bad = new Set(); list.forEach(d => { if (d.tpl && !held(d.A) && !held(d.B)) bad.add(d.mark); }); if (bad.size) out.push([...bad].join(', ') + ' bez uloženia');
    const SK = skMax(); if (SK) { const long = new Set(); list.forEach(d => { if (d.wall || d.tpl || d.roof) return; const m = SK[Math.min(d.b, d.h) + '×' + Math.max(d.b, d.h)]; if (m && dist3(d.A, d.B) > m) long.add(d.mark + ' > ' + m + ' mm'); }); if (long.size) out.push('dlhšie ako v Sklade: ' + [...long].join(', ')); }
    return out; }
  const skMax = () => { let L; try { L = (((office() || {}).spj || {}).rezSk) || []; } catch (e) { return null; } const M = {}; L.forEach(r => { const m = String(r.prz || '').match(/(\d+)\D+(\d+)/), l = parseFloat(r.l); if (!m || !(l > 0)) return; const k = Math.min(+m[1], +m[2]) + '×' + Math.max(+m[1], +m[2]); M[k] = Math.max(M[k] || 0, l); }); return Object.keys(M).length ? M : null; };
  /* presnosť ako v CAD (používateľ: „nech to nevyzerá ako detská hračka“): ostrý kríž namiesto kurzora, značka prichytenia podľa druhu (□ koniec, △ stred, ✕ priesečník, ○ na osi, ◇ roh steny),
     pri zámku osi prerušovaná vodiaca čiara cez celú plochu, údaje s presnosťou na mm: dĺžka, uhol v pôdoryse, sklon, súradnice */
  function overlay() { if (!OV) return; o.cam.updateMatrixWorld(); const r = o.dom.getBoundingClientRect(); W0 = r.width; H0 = r.height; let h = '';
    const P = cur && cur.p ? scr(cur.p) : null, M = LE ? [LE.clientX - r.left, LE.clientY - r.top] : null, c = P || M;
    if (A) { const a = scr(A); if (a && c) { const col = cur && cur.ax ? '#' + AXC[cur.ax].toString(16).padStart(6, '0') : '#E8ECF0';
        if (cur && cur.dir) { const b = scr(add3(A, mul3(cur.dir, 1000))); if (b) { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, k = 4000 / l; h += `<line x1="${a[0] - dx * k}" y1="${a[1] - dy * k}" x2="${a[0] + dx * k}" y2="${a[1] + dy * k}" stroke="${col}" stroke-width="1" stroke-dasharray="6 5" opacity=".75"/>`; } }
        h += `<line x1="${a[0]}" y1="${a[1]}" x2="${c[0]}" y2="${c[1]}" stroke="${col}" stroke-width="1.4"/><rect x="${a[0] - 3}" y="${a[1] - 3}" width="6" height="6" fill="${col}"/>`; } }
    if (M) h += `<g stroke="#F4F6F8" stroke-width="1" opacity=".9"><line x1="${M[0] - 14}" y1="${M[1]}" x2="${M[0] - 4}" y2="${M[1]}"/><line x1="${M[0] + 4}" y1="${M[1]}" x2="${M[0] + 14}" y2="${M[1]}"/><line x1="${M[0]}" y1="${M[1] - 14}" x2="${M[0]}" y2="${M[1] - 4}"/><line x1="${M[0]}" y1="${M[1] + 4}" x2="${M[0]}" y2="${M[1] + 14}"/></g>`;
    if (P && cur.t) { const t = cur.t, x = P[0], y = P[1], st = 'fill="none" stroke="#FFD25A" stroke-width="1.6"';
      h += /koniec|os steny/.test(t) ? `<rect x="${x - 6}" y="${y - 6}" width="12" height="12" ${st}/>` : /stred/.test(t) ? `<path d="M${x} ${y - 7}L${x + 7} ${y + 5}H${x - 7}z" ${st}/>` : /priesečník/.test(t) ? `<path d="M${x - 6} ${y - 6}L${x + 6} ${y + 6}M${x + 6} ${y - 6}L${x - 6} ${y + 6}" ${st}/>`
        : /roh/.test(t) ? `<path d="M${x} ${y - 7}L${x + 7} ${y}L${x} ${y + 7}L${x - 7} ${y}z" ${st}/>` : /na osi|hrane/.test(t) ? `<circle cx="${x}" cy="${y}" r="6" ${st}/>` : `<circle cx="${x}" cy="${y}" r="2" fill="#C8CED6"/>`; }
    if (tool === 'vyber' && sel.size === 1) { const d = list.find(x => sel.has(x.id)); if (d && d.roof) d.P.forEach((p, i) => { const q = d.P[(i + 1) % d.P.length], m = scr([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, d.z]); if (m) h += `<g><circle cx="${m[0]}" cy="${m[1]}" r="9" fill="#0E1A28" stroke="${(d.e || [])[i] === 'g' ? '#FFB86B' : '#9CCBFF'}" stroke-width="1.5"/><text x="${m[0]}" y="${m[1] + 4}" text-anchor="middle" font-size="11" fill="#E8EBEE">${i + 1}</text></g>`; }); else if (d) [d.A, d.B].forEach(p => { const q = scr(d.wall ? [p[0], p[1], p[2] + (d.hw || 2700)] : p); if (q) h += `<rect x="${q[0] - 4.5}" y="${q[1] - 4.5}" width="9" height="9" fill="#0E1A28" stroke="#9CCBFF" stroke-width="1.5"/>`; }); }      /* úchopy koncov – ťahať myšou */
    OV.innerHTML = h; }
  function preview() { if (!GP) return; GP.children.slice().forEach(c => { GP.remove(c); if (c.geometry) c.geometry.dispose(); if (c.material) c.material.dispose(); });
    if (tool === 'strecha' && RP.length) { const Q = RP.concat(cur && cur.p ? [cur.p] : []), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(Q.concat(Q.length > 2 ? [Q[0]] : []).flat().map(v => v / 1000), 3)); const ln = new THREE.Line(g, new THREE.LineBasicMaterial({color: 0x9CCBFF, depthTest: false})); ln.renderOrder = 21; GP.add(ln);
      if (Q.length >= 3) GP.add(new THREE.Mesh(geoOf({roof: 1, P: hull2d(Q), z: rzOf(), deg: opt.rdeg, ov: opt.rov}), new THREE.MeshBasicMaterial({color: 0x9CCBFF, transparent: true, opacity: 0.18, depthWrite: false, side: THREE.DoubleSide}))); }
    if (A && cur && cur.p) { const B = cur.p, col = cur.ax && AXC[cur.ax] ? AXC[cur.ax] : 0xffffff;
      if (tool === 'stena') GP.add(new THREE.Mesh(geoOf({wall: 1, A, B: [B[0], B[1], A[2]], t: opt.t, hw: opt.hw}), new THREE.MeshBasicMaterial({color: col, transparent: true, opacity: 0.25, depthWrite: false})));
      if (tool === 'prut' && sec) { const me = new THREE.Mesh(geoOf({A, B, b: sec.b, h: sec.h}), new THREE.MeshBasicMaterial({color: col, transparent: true, opacity: 0.28, depthWrite: false})); GP.add(me); }
      if (tool === 'vaznik' && Math.hypot(B[0] - A[0], B[1] - A[1]) > 500) { const me = new THREE.Mesh(geoOf({A, B: [B[0], B[1], A[2]], tpl: opt.tpl, deg: opt.deg, b: sec.b, h: sec.h, hd: opt.hd, ht: opt.ht, np: opt.np}), new THREE.MeshBasicMaterial({color: 0xffffff, transparent: true, opacity: 0.3, depthWrite: false})); GP.add(me); }
      if (/kopia|presun/.test(tool)) { const dv = sub(B, A), n = tool === 'kopia' ? opt.n : 1; list.filter(d => sel.has(d.id)).forEach(d => { for (let i = 1; i <= n; i++) { const me = new THREE.Mesh(geoOf(xf(d, p => add3(p, mul3(dv, i)))), new THREE.MeshBasicMaterial({color: 0xffffff, transparent: true, opacity: 0.25, depthWrite: false})); GP.add(me); } }); }
      if (tool === 'zrkadlo') { list.filter(d => sel.has(d.id)).forEach(d => { const m2 = mirr(d, A, B); if (m2) GP.add(new THREE.Mesh(geoOf(m2), new THREE.MeshBasicMaterial({color: 0xffffff, transparent: true, opacity: 0.25, depthWrite: false}))); }); }
    }
    overlay(); o.need(); }
  const mirr = (d, P, Q) => { const u = nrm([Q[0] - P[0], Q[1] - P[1], 0]); if (!isFinite(u[0]) || Math.hypot(Q[0] - P[0], Q[1] - P[1]) < 1) return null; const n = [-u[1], u[0], 0], f = X => { const s = dot3(sub(X, P), n); return sub(X, mul3(n, 2 * s)); }; if (d.roof) return xf(d, f, true); return Object.assign({}, d, d.tpl ? {A: f(d.B), B: f(d.A)} : {A: f(d.A), B: f(d.B)}); };
  function showTip(ev) { if (!tip) return; if (!ev || (!cur && !tb)) { tip.style.display = 'none'; return; } const r = o.box.getBoundingClientRect();
    const L = A && cur && cur.p ? Math.round(dist3(A, cur.p)) : null, hint = {strecha: RP.length ? (RP.length >= 3 ? 'ďalší roh · Enter / pravé tlačidlo uzavrie' : 'ďalší roh obrysu') : 'prvý roh obrysu strechy (odkvap)', stena: A ? 'ďalší roh steny (Esc ukončí)' : 'začiatok steny (os)', prut: A ? '' : 'začiatok prútu', vaznik: A ? 'druhá podpera' : 'prvá podpera', kopia: A ? 'smer a rozteč' : 'základný bod', zrkadlo: A ? 'druhý bod osi' : 'prvý bod osi zrkadlenia', presun: A ? 'kam' : 'odkiaľ', vyber: '', predlz: 'klikni prút, ku ktorému predĺžiť'}[tool] || '';
    const f0 = v => Math.round(v).toLocaleString('sk-SK'), f1 = v => v.toFixed(1).replace('.', ','), P = cur && cur.p; let geo = '';
    if (A && P) { const d = sub(P, A), hz = Math.hypot(d[0], d[1]); geo = `<span>L ${f0(L)}</span>` + (hz > 1 ? `<span>${f1((Math.atan2(d[1], d[0]) * 180 / Math.PI + 360) % 360)}°</span>` : '') + (Math.abs(d[2]) > 1 ? `<span>sklon ${f1(Math.atan2(d[2], hz) * 180 / Math.PI)}°</span>` : '') + `<span class="dw-d">Δ ${f0(d[0])} · ${f0(d[1])} · ${f0(d[2])}</span>`; }
    else if (P) geo = `<span class="dw-d">X ${f0(P[0])} · Y ${f0(P[1])} · Z ${f0(P[2])}</span>`;
    tip.innerHTML = `<div class="dw-t1">${cur && cur.t ? `<b>${escH(cur.t)}</b>` : ''}${geo}</div>${tb ? `<div class="dw-in">${A ? (tb.trim().split(/[\s;]+/).length === 3 ? 'Δ' : 'L =') : 'X Y Z ='} <u>${escH(tb)}</u><i></i> ↵</div>` : ''}${hint ? `<small>${escH(hint)}</small>` : ''}`;
    tip.style.display = 'block'; tip.style.left = (ev.clientX - r.left + 16) + 'px'; tip.style.top = (ev.clientY - r.top + 14) + 'px'; }

  /* operácie */
  function finish(B) { if (!A) return; const dv = sub(B, A);
    if (tool === 'stena') { if (Math.hypot(B[0] - A[0], B[1] - A[1]) < 100) return; snap0(); list.push({id: newId(), wall: 1, A: A.map(Math.round), B: [Math.round(B[0]), Math.round(B[1]), Math.round(A[2])], t: opt.t, hw: opt.hw}); wz = A[2]; save(); A = [B[0], B[1], A[2]]; plane = {n: [0, 0, 1], p: A, nm: 'podlaha'}; return 'ret'; }
    if (tool === 'prut') { if (dist3(A, B) < 20) return; snap0(); let A1 = A, B1 = B; if (opt.ov > 0) { const u = nrm(sub(B, A)); if (B[2] < A[2] - 1) B1 = add3(B, mul3(u, opt.ov)); else A1 = sub(A, mul3(u, opt.ov)); }      /* presah (krokva cez pomúrnicu) na nižšom konci */ list.push(mk(A1, B1)); save(); A = B.slice(); lastZ = B[2]; plane = plane ? Object.assign({}, plane, {p: A}) : plane; return 'ret'; }
    if (tool === 'vaznik') { if (Math.hypot(B[0] - A[0], B[1] - A[1]) < 500) return; snap0(); const s = secFor('V'); list.push(mk(A, [B[0], B[1], A[2]], Object.assign({pre: 'V', tpl: opt.tpl, deg: +opt.deg, b: s.b, h: s.h, hd: +opt.hd || 70, mat: s.mat}, TPL_HT(opt.tpl) && opt.ht ? {ht: +opt.ht} : {}, opt.np ? {np: +opt.np} : {}))); save(); A = null; return; }
    if (tool === 'kopia' || tool === 'presun') { if (!sel.size || dist3(A, B) < 1) { A = null; return; } snap0(); const S0 = list.filter(d => sel.has(d.id)), nw = new Set();
      if (tool === 'presun') S0.forEach(d => { Object.assign(d, xf(d, p => add3(p, dv))); });
      else for (let i = 1; i <= opt.n; i++) S0.forEach(d => { const c = Object.assign(xf(d, p => add3(p, mul3(dv, i))), {id: newId()}); list.push(c); nw.add(c.id); });
      save(); A = null; return; }
    if (tool === 'zrkadlo') { if (!sel.size) { A = null; return; } snap0(); list.filter(d => sel.has(d.id)).forEach(d => { const m2 = mirr(d, A, B); if (m2) { m2.id = newId(); m2.A = m2.A.map(Math.round); m2.B = m2.B.map(Math.round); list.push(m2); } }); save(); A = null; return; } }
  function click(ev) { cur = find(ev); shift = ev.shiftKey;
    if (tool === 'vyber') { if (cur && cur.end) { tool = 'koniec'; mv = cur.end; const d = list.find(x => x.id === mv.id); A = d[mv.e === 'A' ? 'B' : 'A'].slice(); plane = {n: [0, 0, 1], p: d[mv.e], nm: 'vodorovne'}; barUpd(); return true; }
      const id = cur && cur.id; if (!ev.shiftKey) sel.clear(); if (id) { if (sel.has(id) && ev.shiftKey) sel.delete(id); else sel.add(id); } drawAll(); barUpd(); return true; }
    if (tool === 'predlz') { const s = cur && cur.seg; if (s) { snap0(); const d1 = sub(s.b, s.a); list.filter(d => sel.has(d.id) && !d.tpl && !d.roof).forEach(d => { const dd = sub(d.B, d.A), t = rayLine(s.a, d1, d.A, nrm(dd)); if (t == null) return; const X = add3(s.a, mul3(d1, t)), e = dist3(X, d.A) < dist3(X, d.B) ? 'A' : 'B'; d[e] = X.map(Math.round); }); save(); } tool = 'vyber'; barUpd(); return true; }
    if (tool === 'koniec') { if (cur && cur.p) { snap0(); const d = list.find(x => x.id === mv.id); if (d) { d[mv.e] = cur.p.map(Math.round); if (d.wall) { const o2 = d[mv.e === 'A' ? 'B' : 'A']; d[mv.e][2] = o2[2]; } else d.mark = markFor(Object.assign({}, d, {mark: null})); } save(); } tool = 'vyber'; A = null; mv = null; barUpd(); preview(); return true; }
    if (tool === 'strecha') { if (!cur || !cur.p) return true; const p = [cur.p[0], cur.p[1], rzOf()]; if (RP.length >= 3 && Math.hypot(p[0] - RP[0][0], p[1] - RP[0][1]) < 1) { roofClose(); return true; } RP.push(p); A = p.slice(); plane = {n: [0, 0, 1], p: A, nm: 'odkvap'}; tb = ''; preview(); return true; }
    if (!cur || !cur.p) return true; tb = '';
    if (!A) { if (/kopia|zrkadlo|presun/.test(tool) && !sel.size) { flash('Najprv vyber prvky (nástroj Výber).'); return true; } A = cur.p.slice(); lastZ = A[2];
      const S = cur.S; plane = cur.face ? {n: nrm([-cur.face.a, -cur.face.b, 1]), p: A, nm: 'rovina strechy', roof: cur.face} : S && S.mx && S.members.length > 1 && Math.abs(S.mx.ez[2]) < 0.5 ? {n: S.mx.ez.slice(), p: A, nm: 'rovina väzníka ' + S.tm} : {n: [0, 0, 1], p: A, nm: 'vodorovne'}; preview(); return true; }
    if (finish(cur.p) === 'ret') { preview(); return true; } A = null; preview(); return true; }
  function roofClose() { if (RP.length < 3) { RP = []; A = null; preview(); return; } const H = hull2d(RP); snap0(); list.push({id: newId(), roof: 1, P: H.map(p => p.map(Math.round)), z: Math.round(rzOf()), deg: +opt.rdeg || 35, ov: +opt.rov || 0, e: H.map(() => 's')});
    if (H.length < RP.length) flash('Obrys je upravený na konvexný – tvar L / T nakresli ako dve strechy (kde sa pretnú, vznikne úžľabie).'); RP = []; A = null; save(); preview(); }
  function typed() { const nums = tb.replace(/,/g, '.').split(/[\s;]+/).filter(Boolean).map(Number); tb = ''; if (nums.some(v => !isFinite(v)) || !nums.length) return;
    if (tool === 'strecha') { let P = null; if (nums.length >= 2) P = A ? [A[0] + nums[0], A[1] + nums[1], rzOf()] : [nums[0], nums[1], rzOf()]; else if (A && cur && cur.p) { const u = nrm([cur.p[0] - A[0], cur.p[1] - A[1], 0]); if (isFinite(u[0])) P = [A[0] + u[0] * nums[0], A[1] + u[1] * nums[0], rzOf()]; } if (P) { RP.push(P); A = P.slice(); plane = {n: [0, 0, 1], p: A, nm: 'odkvap'}; } preview(); return; }
    if (nums.length === 3) { const P = A ? add3(A, nums) : nums; if (!A) { A = P; lastZ = A[2]; plane = {n: [0, 0, 1], p: A, nm: 'vodorovne'}; } else finish(P); preview(); return; }
    if (!A || !cur || !cur.p) return; const dir = cur.dir || nrm(sub(cur.p, A)); if (!isFinite(dir[0])) return; finish(add3(A, mul3(dir, nums[0]))); preview(); }
  function key(ev) { if (!T.on) return false; const k = ev.key;
    if ((ev.ctrlKey || ev.metaKey) && /^[zZ]$/.test(k)) { if (ev.shiftKey) doRedo(); else doUndo(); return true; } if ((ev.ctrlKey || ev.metaKey) && /^[yY]$/.test(k)) { doRedo(); return true; }
    if (/^[0-9.,\- ;]$/.test(k) && !ev.ctrlKey && !ev.metaKey && (A || tb || k !== ' ')) { tb += k; showTip(LE); return true; }
    if (k === 'Backspace' && tb) { tb = tb.slice(0, -1); showTip(LE); return true; }
    if (k === 'Enter') { if (tb) typed(); else if (tool === 'strecha') roofClose(); showTip(LE); return true; }
    if (k === 'Shift' && A && cur && cur.p && !lockDir) { const d = nrm(sub(cur.p, A)); if (isFinite(d[0])) lockDir = d; return true; }
    if ((k === 'r' || k === 'R' || k === 'Tab') && A) { const P = [plane && (plane.nm.startsWith('rovina väzníka') || plane.roof) ? plane : null, ...(R().roofDrw || []).filter(f => inPg(f.plan, A) && !(plane && plane.roof === f)).map(f => ({n: nrm([-f.a, -f.b, 1]), nm: 'rovina strechy', roof: f})), {n: [0, 0, 1], nm: 'vodorovne'}, {n: [0, 1, 0], nm: 'zvislá v osi X'}, {n: [1, 0, 0], nm: 'zvislá v osi Y'}].filter(Boolean); const i = P.findIndex(q => plane && q.nm === plane.nm); plane = Object.assign({}, P[(i + 1) % P.length], {p: A}); flash('Rovina: ' + plane.nm); return true; }
    if (k === 'Tab') { flash('Tab = ďalšia pracovná rovina (po prvom bode)'); return true; }
    if (k === 'Escape') { if (tb) tb = ''; else if (tool === 'strecha' && RP.length) { roofClose(); } else if (A) { A = null; lockDir = null; if (tool === 'koniec') tool = 'vyber'; } else if (tool !== 'vyber') { tool = 'vyber'; barUpd(); } else { sel.clear(); drawAll(); barUpd(); } preview(); showTip(null); return true; }      /* Esc nikdy neukončí kreslenie – len tlačidlo Hotovo */
    if (k === 'Delete' || (k === 'Backspace' && !tb)) { if (sel.size) { snap0(); list = list.filter(d => !sel.has(d.id)); sel.clear(); save(); barUpd(); } return true; }
    return false; }
  function keyUp(ev) { if (ev.key === 'Shift') lockDir = null; }
  function doUndo() { if (!undo.length) return; redo.push(JSON.stringify(list)); list = JSON.parse(undo.pop()); sel.clear(); save(); barUpd(); }
  function doRedo() { if (!redo.length) return; undo.push(JSON.stringify(list)); list = JSON.parse(redo.pop()); sel.clear(); save(); barUpd(); }
  function split(n) { n = n || 2; const S0 = list.filter(d => sel.has(d.id) && !d.tpl && !d.roof && !d.wall); if (!S0.length) return; snap0(); S0.forEach(d => { const A0 = d.A, B0 = d.B, P = i => add3(A0, mul3(sub(B0, A0), i / n)).map(Math.round); d.B = P(1); for (let i = 1; i < n; i++) list.push(Object.assign({}, d, {id: newId(), A: P(i), B: P(i + 1)})); }); list.forEach(d => { if (!d.wall && (sel.has(d.id) || !d.mark)) d.mark = markFor(Object.assign({}, d, {id: -1})); }); sel.clear(); save(); barUpd(); }
  let flT = 0; function flash(t) { const f = bar && bar.querySelector('.dw-fl'); if (!f) return; f.textContent = t; f.style.opacity = 1; clearTimeout(flT); flT = setTimeout(() => { f.style.opacity = 0; }, 2200); }

  /* lišta */
  /* VLASTNOSTI VÝBERU (15. 12. používateľ: „lepšie nástroje aj možnosti pre úpravy“): zmena platí pre všetky vybrané; prázdne pole = rôzne hodnoty */
  const SL = () => list.filter(d => sel.has(d.id)), same = (L, f) => { const v = L.map(f); return v.every(x => x === v[0]) ? v[0] : ''; };
  function selHtml() { const L = SL();
    if (!L.length) return `<span class="dw-h">klikni prvok · Shift pridá · ťahaj štvorček na konci · Delete zmaže</span><button data-all>Vybrať všetko</button>`;
    const M = L.filter(d => !d.wall && !d.tpl && !d.roof), V = L.filter(d => d.tpl), Wl = L.filter(d => d.wall), Ro = L.filter(d => d.roof), inp = (k, v, w) => `<input data-p="${k}" value="${v === '' || v == null ? '' : escH(v)}" placeholder="—" inputmode="decimal"${w ? ` style="width:${w}px"` : ''}>`;
    let h = `<span class="dw-h">${L.length} ${L.length === 1 ? 'vybraný' : L.length < 5 ? 'vybrané' : 'vybraných'}</span>`;
    if (M.length) { const pre = same(M, d => d.pre); h += `<label>Druh<select data-p="pre">${pre === '' ? '<option value="" selected>—</option>' : ''}${DRW_KIND.map(k => `<option value="${k[0]}"${pre === k[0] ? ' selected' : ''}>${escH(k[1])}</option>`).join('')}</select></label><label>Prierez${inp('b', same(M, d => d.b))}×${inp('h', same(M, d => d.h))}</label><label>Trieda<select data-p="mat">${same(M, d => d.mat) === '' ? '<option value="" selected>—</option>' : ''}${['C16', 'C24', 'C30', 'GL24h', 'GL28h'].map(m => `<option${same(M, d => d.mat) === m ? ' selected' : ''}>${m}</option>`).join('')}</select></label><label>Vložiť<select data-p="ref">${['hr', 'os'].map(r => `<option value="${r}"${same(M, d => d.ref === 'os' ? 'os' : 'hr') === r ? ' selected' : ''}>${r === 'os' ? 'os' : 'spodná hrana'}</option>`).join('')}</select></label><label>Natočenie${inp('rot', same(M, d => +d.rot || 0), 40)}°</label>`;
      if (M.length === 1) h += `<label>Dĺžka${inp('len', Math.round(dist3(M[0].A, M[0].B)), 58)}mm</label>`; }
    if (V.length) h += `<label>Tvar<select data-p="tpl">${DRW_TPL.map(t => `<option value="${t[0]}"${same(V, d => d.tpl) === t[0] ? ' selected' : ''}>${escH(t[1])}</option>`).join('')}</select></label><label>Sklon${inp('deg', same(V, d => d.deg), 40)}°</label><label>Pásy${inp('b', same(V, d => d.b))}×${inp('h', same(V, d => d.h))}</label><label>Výplň v.${inp('hd', same(V, d => d.hd || 70))}</label>${V.some(d => TPL_HT(d.tpl)) ? `<label>Výška${inp('ht', same(V, d => d.ht || ''), 50)}</label>` : ''}<label>Polia${inp('np', same(V, d => d.np || ''), 30)}</label>`;
    if (Ro.length) h += `<label>Sklon${inp('rdeg', same(Ro, d => d.deg), 40)}°</label><label>Presah${inp('rov', same(Ro, d => d.ov || 0), 50)}</label><label>Výška${inp('rz', same(Ro, d => d.z), 56)}</label>${Ro.length === 1 ? `<span class="dw-h">hrany:</span>${Ro[0].P.map((_, i) => `<button data-redge="${i}" class="dw-re${(Ro[0].e || [])[i] === 'g' ? ' g' : ''}" title="hrana ${i + 1}: klik = sklon ⇄ štít">${i + 1} ${(Ro[0].e || [])[i] === 'g' ? 'štít' : 'sklon'}</button>`).join('')}` : ''}`;
    if (Wl.length) h += `<label>Hrúbka${inp('t', same(Wl, d => d.t || 300), 50)}</label><label>Výška${inp('hw', same(Wl, d => d.hw || 2700), 50)}</label>`;
    return h; }
  const selActs = () => `<button data-same title="vybrať všetky prvky s rovnakým označením">Rovnaké</button><button data-cp1 title="kópia – klikni odkiaľ a kam">Kópia</button><button data-rot90 title="otočiť o 90° okolo stredu výberu (pôdorys)">Otočiť 90°</button><button data-flip title="obrátiť smer prúta / väzníka">Obrátiť</button><button data-split title="rozdeliť na rovnaké diely">Rozdeliť</button><input data-p="nsp" value="${opt.nsp || 2}" inputmode="numeric" title="počet dielov" style="width:30px"><button data-ext title="predĺžiť / skrátiť ku klinutému prútu">Predĺžiť k…</button><button data-del class="dw-del" title="zmazať (Delete)">Zmazať</button>`; //
  function selProp(k, v) { const L = SL(); if (!L.length) return; snap0(); const n = parseFloat(String(v).replace(',', '.'));
    L.forEach(d => { if (k === 'pre' && v && !d.wall && !d.tpl) d.pre = v; else if (k === 'mat' && v && !d.wall && !d.tpl) d.mat = v; else if (k === 'ref' && !d.wall && !d.tpl) { if (v === 'os') d.ref = 'os'; else delete d.ref; }
      else if (k === 'tpl' && d.tpl) d.tpl = v; else if ((k === 'ht' || k === 'np') && d.tpl && !isFinite(n)) delete d[k]; else if (!isFinite(n)) return;
      else if (k === 'len' && !d.wall && !d.roof) { const u = nrm(sub(d.B, d.A)); if (n > 20) d.B = add3(d.A, mul3(u, n)).map(Math.round); }
      else if (k === 'rot' && !d.wall && !d.tpl) { if (n) d.rot = n; else delete d.rot; }
      else if ((k === 'b' || k === 'h') && !d.wall && n > 0) d[k] = Math.round(n); else if (k === 'deg' && d.tpl && n > 3 && n < 75) d.deg = n; else if ((k === 'ht' || k === 'np') && d.tpl) { if (n > 0) d[k] = Math.round(n); else delete d[k]; } else if (k === 'hd' && d.tpl && n > 0) d.hd = Math.round(n);
      else if ((k === 't' || k === 'hw') && d.wall && n > 0) d[k] = Math.round(n);
      else if (d.roof) { if (k === 'rdeg' && n > 0 && n < 80) d.deg = n; else if (k === 'rov' && n >= 0) d.ov = Math.round(n); else if (k === 'rz') d.z = Math.round(n); } });
    L.forEach(d => { if (!d.wall && !d.roof) d.mark = markFor(Object.assign({}, d, {id: -1})); }); save(); barUpd(); }
  function selWire(q) { if (!bar) return; bar.querySelectorAll('[data-p]').forEach(el => { if (el.dataset.p === 'nsp') { el.onchange = () => { const v = Math.round(parseFloat(el.value)); opt.nsp = v >= 2 && v <= 50 ? v : 2; }; return; } el.onchange = () => selProp(el.dataset.p, el.value); });
    const on = (s1, f) => { const b = q(s1); if (b) b.onclick = f; };
    bar.querySelectorAll('[data-redge]').forEach(b => b.onclick = () => { const d = SL().find(x => x.roof); if (!d) return; snap0(); const i = +b.dataset.redge; d.e = d.P.map((_, j) => (d.e || [])[j] || 's'); d.e[i] = d.e[i] === 'g' ? 's' : 'g'; save(); barUpd(); });
    on('[data-all]', () => { list.forEach(d => sel.add(d.id)); drawAll(); barUpd(); });
    on('[data-same]', () => { const mk = new Set(SL().map(d => d.wall ? 'W' : d.mark)); list.forEach(d => { if (mk.has(d.wall ? 'W' : d.mark)) sel.add(d.id); }); drawAll(); barUpd(); });
    on('[data-cp1]', () => { opt.n = 1; tool = 'kopia'; A = null; barUpd(); });
    on('[data-rot90]', () => { const L = SL(); if (!L.length) return; snap0(); const P = L.flatMap(ptsOf), c = [0, 1].map(i => (Math.min(...P.map(p => p[i])) + Math.max(...P.map(p => p[i]))) / 2), r = p => [Math.round(c[0] - (p[1] - c[1])), Math.round(c[1] + (p[0] - c[0])), p[2]]; L.forEach(d => Object.assign(d, xf(d, r))); save(); });
    on('[data-flip]', () => { const L = SL().filter(d => !d.roof); if (!L.length) return; snap0(); L.forEach(d => { const t = d.A; d.A = d.B; d.B = t; if (d.tpl) { d.B = [d.B[0], d.B[1], d.A[2]]; } }); save(); });
    on('[data-split]', () => split(opt.nsp || 2)); on('[data-del]', () => key({key: 'Delete'})); on('[data-ext]', () => { tool = 'predlz'; barUpd(); }); }
  function barUpd() { if (!bar) return; const ic = d => `<svg viewBox="0 0 20 20" width="17" height="17"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    const ctx = tool === 'strecha' ? `<label>Sklon<input data-rdeg value="${opt.rdeg}" inputmode="decimal">°</label><label title="presah strechy za obrys (odkvap)">Presah<input data-rov value="${opt.rov}" inputmode="numeric">mm</label><label title="výška obrysu – prázdne = vrch pomúrnice">Výška<input data-rz value="${opt.rz || ''}" placeholder="pomúrnica" inputmode="numeric">mm</label><button data-rwall title="obrys podľa stien (vonkajšie líce)">Podľa stien</button><span class="dw-h">rohy obrysu · Enter / pravé tlačidlo uzavrie · štít nastavíš pri výbere strechy</span>`
      : tool === 'stena' ? `<label>Hrúbka<input data-wt value="${opt.t}" inputmode="numeric">mm</label><label>Výška<input data-whw value="${opt.hw}" inputmode="numeric">mm</label><span class="dw-h">na stene je pomúrnica – podpery podľa pravidiel</span>`
      : tool === 'prut' ? `<label>Druh<select data-k>${DRW_KIND.map(k => `<option value="${k[0]}"${kind === k[0] ? ' selected' : ''}>${escH(k[1])}</option>`).join('')}</select></label><label>Prierez<input data-b value="${sec.b}" inputmode="numeric">×<input data-h value="${sec.h}" inputmode="numeric"></label><label title="čo je klinutá čiara: spodná hrana prvku (uloženie) alebo os prúta (ako systémová čiara v SCII)">Vložiť<select data-ref><option value="hr"${opt.ref !== 'os' ? ' selected' : ''}>spodná hrana</option><option value="os"${opt.ref === 'os' ? ' selected' : ''}>os</option></select></label><label title="natočenie prierezu okolo osi prúta">Natočenie<input data-rot value="${opt.rot}" inputmode="decimal">°</label><label title="predĺženie prúta za nižší bod (napr. krokva cez pomúrnicu)">Presah<input data-ov value="${opt.ov}" inputmode="numeric">mm</label><label>Trieda<select data-mat>${['C16', 'C24', 'C30', 'GL24h', 'GL28h'].map(m => `<option${m === mat ? ' selected' : ''}>${m}</option>`).join('')}</select></label>`
      : tool === 'vaznik' ? `<label>Tvar<select data-tpl>${DRW_TPL.map(t => `<option value="${t[0]}"${opt.tpl === t[0] ? ' selected' : ''}>${escH(t[1])}</option>`).join('')}</select></label><label>Sklon<input data-deg value="${opt.deg}" inputmode="decimal">°</label><label>Výplň výška<input data-hd value="${opt.hd}" inputmode="numeric">mm</label>${TPL_HT(opt.tpl) ? `<label title="výška vodorovného horného pásu (prázdne = podľa rozpätia)">Výška<input data-ht value="${opt.ht || ''}" placeholder="auto" inputmode="numeric">mm</label>` : ''}<label title="počet polí výplne (prázdne = podľa rozpätia, pole ~2 m)">Polia<input data-np value="${opt.np || ''}" placeholder="auto" inputmode="numeric"></label>`
      : tool === 'kopia' ? `<label>Počet kópií<input data-n value="${opt.n}" inputmode="numeric"></label><span class="dw-h">${sel.size ? 'klikni základný bod a bod v rozteči (alebo zadaj rozteč + Enter)' : 'najprv vyber prvky'}</span>`
      : /zrkadlo|presun/.test(tool) ? `<span class="dw-h">${sel.size ? (tool === 'zrkadlo' ? 'dva body osi zrkadlenia (v pôdoryse)' : 'odkiaľ → kam') : 'najprv vyber prvky'}</span>`
      : selHtml();
    bar.innerHTML = `<div class="dw-r1"><div class="dw-tools">${TOOLS.map(([k, n, d]) => `<button data-t="${k}" class="${tool === k || (tool === 'koniec' && k === 'vyber') ? 'on' : ''}" title="${escH(n)}">${ic(d)}</button>`).join('')}</div><span class="dw-tn">${escH((TOOLS.find(t => t[0] === tool) || TOOLS[0])[1])}</span><i class="dw-gap"></i>${tool === 'vyber' && sel.size ? `<span class="dw-acts">${selActs()}</span>` : ''}<span class="dw-warn"></span><button data-un title="späť (Ctrl+Z)"${undo.length ? '' : ' disabled'}>${ic('M7 5L3 9l4 4M3 9h9a5 5 0 0 1 0 10h-2')}</button><button data-re title="znova (Ctrl+Y)"${redo.length ? '' : ' disabled'}>${ic('M13 5l4 4-4 4M17 9H8a5 5 0 0 0 0 10h2')}</button><button data-done class="dw-done">Hotovo</button></div><div class="dw-r2 dw-ctx">${ctx}</div><span class="dw-fl"></span>`;      /* 15. 12. používateľ: lišta vždy rovnako dlhá – hore nástroje, dole voľby nástroja / vlastnosti výberu */
    bar.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { tool = b.dataset.t; A = null; RP = []; tb = ''; lockDir = null; if (tool === 'prut' && !sec) setKind(kind); barUpd(); preview(); });
    const q = s => bar.querySelector(s), num = (el, f) => { if (el) el.onchange = () => { const v = parseFloat(String(el.value).replace(',', '.')); if (isFinite(v) && v > 0) f(v); barUpd(); }; };
    if (q('[data-ref]')) q('[data-ref]').onchange = e => { opt.ref = e.target.value; }; if (q('[data-rot]')) q('[data-rot]').onchange = e => { const v = parseFloat(String(e.target.value).replace(',', '.')); opt.rot = isFinite(v) ? v : 0; barUpd(); }; if (q('[data-k]')) q('[data-k]').onchange = e => { setKind(e.target.value); barUpd(); };
    num(q('[data-b]'), v => { sec.b = Math.round(v); }); num(q('[data-h]'), v => { sec.h = Math.round(v); }); if (q('[data-mat]')) q('[data-mat]').onchange = e => { mat = e.target.value; };
    if (q('[data-tpl]')) q('[data-tpl]').onchange = e => { opt.tpl = e.target.value; barUpd(); }; ['ht', 'np'].forEach(k2 => { const el = q('[data-' + k2 + ']'); if (el) el.onchange = () => { const v = Math.round(parseFloat(String(el.value).replace(',', '.'))); opt[k2] = v > 0 ? v : 0; }; }); num(q('[data-deg]'), v => { opt.deg = Math.min(75, v); }); num(q('[data-hd]'), v => { opt.hd = Math.round(v); }); num(q('[data-n]'), v => { opt.n = Math.max(1, Math.min(200, Math.round(v))); }); num(q('[data-wt]'), v => { opt.t = Math.round(v); }); num(q('[data-rdeg]'), v => { opt.rdeg = Math.min(80, v); }); num(q('[data-rov]'), v => { opt.rov = Math.round(v); }); if (q('[data-rov]')) q('[data-rov]').onchange = e => { const v = parseFloat(String(e.target.value).replace(',', '.')); opt.rov = isFinite(v) && v >= 0 ? Math.round(v) : 0; barUpd(); }; if (q('[data-rz]')) q('[data-rz]').onchange = e => { const v = parseFloat(String(e.target.value).replace(',', '.')); opt.rz = isFinite(v) ? Math.round(v) : 0; barUpd(); };
    if (q('[data-rwall]')) q('[data-rwall]').onclick = () => { const W = ((R().pmr || {}).layout || {}).walls || []; if (!W.length) { flash('Nie sú nakreslené steny.'); return; } RP = hull2d(W.flatMap(w => w.poly || [])).map(p => [p[0], p[1], rzOf()]); roofClose(); }; if (q('[data-ov]')) q('[data-ov]').onchange = e => { const v = parseFloat(String(e.target.value).replace(',', '.')); opt.ov = isFinite(v) && v >= 0 ? Math.round(v) : 0; barUpd(); }; num(q('[data-whw]'), v => { opt.hw = Math.round(v); });
    if (q('[data-split]')) q('[data-split]').onclick = split; if (q('[data-del]')) q('[data-del]').onclick = () => key({key: 'Delete'}); if (q('[data-ext]')) q('[data-ext]').onclick = () => { tool = 'predlz'; barUpd(); };
    q('[data-un]').onclick = doUndo; q('[data-re]').onclick = doRedo; selWire(q); q('[data-done]').onclick = () => T.close();
    bar.querySelectorAll('input,select').forEach(el => el.addEventListener('keydown', ev => ev.stopPropagation())); drawAll(); }

  let LE = null;
  Object.assign(T, {
    open() { if (T.on) return; T.on = true; list = JSON.parse(JSON.stringify(SP().drw || [])); undo = []; redo = []; changed = false; CAND = null; sel.clear(); A = null; tb = ''; tool = list.length ? 'vyber' : (((R().pmr || {}).layout || {}).walls || []).length ? 'prut' : 'stena'; setKind(kind);
      G = new THREE.Group(); GP = new THREE.Group(); o.scene.add(G, GP);
      { const z = zDef() / 1000, gr = new THREE.GridHelper(40, 40, 0x8a94a0, 0x8a94a0); gr.rotation.x = Math.PI / 2; gr.position.set(10, 10, z); gr.material.transparent = true; gr.material.opacity = 0.22; gr.material.depthWrite = false; gr.userData.grid = 1; GP.parent.add(gr); T._grid = gr; }      /* pomocná mriežka 1 m vo výške uloženia (orientácia v prázdnom priestore) */ o.hide(new Set(list.map(d => d.wall ? 'W' + d.id : d.mark)), true);
      o.box.classList.add('dw-on');      /* 15. 12. používateľ: lišty statiky sa s kreslením neprekrývajú – počas kreslenia sú skryté */
      bar = document.createElement('div'); bar.className = 'dw-bar'; o.box.appendChild(bar); bar.addEventListener('pointerdown', ev => ev.stopPropagation());
      tip = document.createElement('div'); tip.className = 'dw-tip'; o.box.appendChild(tip); OV = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); OV.setAttribute('class', 'dw-ov'); o.box.appendChild(OV); window.addEventListener('keyup', keyUp); barUpd(); o.dom.style.cursor = 'none'; },
    close() { if (!T.on) return; T.on = false; if (T._grid) { o.scene.remove(T._grid); T._grid.geometry.dispose(); T._grid = null; } [G, GP].forEach(g => { o.scene.remove(g); g.traverse(c => { if (c.geometry) c.geometry.dispose(); }); }); G = GP = null; o.box.classList.remove('dw-on'); if (bar) bar.remove(); if (tip) tip.remove(); if (OV) OV.remove(); bar = tip = OV = null; window.removeEventListener('keyup', keyUp); o.dom.style.cursor = '';
      o.hide(null, false); o.onExit(changed, T._fit); T._fit = false; },
    move(ev) { if (!T.on) return; LE = ev; cur = find(ev); showTip(ev); preview(); },
    click(ev) { if (!T.on) return false; return click(ev); },
    grab(ev) { if (!T.on || tool !== 'vyber' || sel.size !== 1) return false; const f = find(ev); if (!f || !f.end) return false; tool = 'koniec'; mv = f.end; const d = list.find(x => x.id === mv.id); A = d[mv.e === 'A' ? 'B' : 'A'].slice(); plane = {n: [0, 0, 1], p: d[mv.e], nm: 'vodorovne'}; drag = true; barUpd(); return true; },
    drop(ev) { drag = false; LE = ev; click(ev); showTip(null); },
        redraw: () => { if (T.on) overlay(); },
    key, list: () => list, sel: () => sel, setTool: t => { tool = t; barUpd(); }, _find: find, _cands: cands});
  Object.defineProperty(T, 'drag', {get: () => drag}); return T; }
