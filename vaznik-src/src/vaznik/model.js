// ================================================================== VÄZNÍK – strecha z podkladov zákazky (bez DOM, rovnaký kód v programe aj v teste)
// vstup: Pamir .pmr (rozmiestnenie, tvary prútov, platne, steny, stuženie) + MXF (mená prútov ako na výrobnom výkrese, úkosy, osadenie)
//        + výrobný výkres PDF (pořezové schéma – dĺžky prútov, výkaz materiálu) + TrussList (počty)
// výstup: typy väzníkov s prútmi (označenie, druh, prierez, celková / stredová dĺžka, úkosy) a KONTROLA proti výrobným podkladom.
import {solidsOf, toWorld} from '../apps/vazniky/geom3d.js';
import {mxfWorld, mxfVerts} from './mxf.js';
import {baseMk} from './vyroba.js';
import {mxSolids} from './mxsol.js';
import {typCheck} from './typy.js';
import {zdroje, vkTimber, planLines} from './zdroje.js';
import {alignVk} from './vkrov.js';

const r1 = v => Math.round(v * 10) / 10;
// os prúta = smer pôvodnej hrany hranola: najdlhšia hrana obrysu, kolmo na ktorú má prút práve výšku prierezu dep (klin K1: spodná hrana, nie šikmý rez);
// bez výšky prierezu najdlhšia hrana
function axisDir(P, dep) { const E = P.map((a, i) => { const b = P[(i + 1) % P.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return {l, d: l ? [(b[0] - a[0]) / l, (b[1] - a[1]) / l] : [1, 0]}; }).sort((x, y) => y.l - x.l);
  const ext = d => { const t = P.map(p => -p[0] * d[1] + p[1] * d[0]); return Math.max(...t) - Math.min(...t); };
  const C = dep ? E.filter(e => e.l >= 0.5 * E[0].l && Math.abs(ext(e.d) - dep) < 1).sort((x, y) => Math.abs(ext(x.d) - dep) - Math.abs(ext(y.d) - dep) || y.l - x.l) : [];
  // krátky kus (stĺpik nižší než jeho prierez – 25ZK076 PN2 „1“: 72 mm pri výške 170) – os = hrana, ku ktorej je šírka = výška prierezu, aj keď je kratšia
  const C2 = dep && !C.length ? E.filter(e => e.l > 5 && Math.abs(ext(e.d) - dep) < 1) : [];
  let d = (C[0] || C2[0] || E[0]).d;
  if (d[0] < -1e-9 || (Math.abs(d[0]) < 1e-9 && d[1] < 0)) d = [-d[0], -d[1]]; return d; }
const hull2 = P => { P = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
  for (const p of P) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 1e-9) lo.pop(); lo.push(p); }
  for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 1e-9) up.pop(); up.push(p); }
  return lo.slice(0, -1).concat(up.slice(0, -1)); };
const haus2 = (A, B) => { const h = (P, Q) => Math.max(...P.map(p => Math.min(...Q.map(q => Math.hypot(p[0] - q[0], p[1] - q[1]))))); return Math.max(h(A, B), h(B, A)); };
const haus3 = (A, B) => { const h = (P, Q) => Math.max(...P.map(p => Math.min(...Q.map(q => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]))))); return Math.max(h(A, B), h(B, A)); };

// rozmery prúta z jeho telesa (súradnice väzníka, mm): celková dĺžka = rozsah po osi, stredová = os v strede výšky a hrúbky vnútri telesa,
// úkosy = steny šikmo cez hrúbku (normála so zložkou z) – uhol od kolmého rezu
export function memberDims(m, dep) {
  const V = m.V, P2 = V.map(v => [v[0], v[1]]), H = hull2(P2), d = axisDir(H, dep), n = [-d[1], d[0]];
  const s = V.map(v => v[0] * d[0] + v[1] * d[1]), t = V.map(v => v[0] * n[0] + v[1] * n[1]), zz = V.map(v => v[2]);
  const s0 = Math.min(...s), s1 = Math.max(...s), tm = (Math.min(...t) + Math.max(...t)) / 2, zm = (Math.min(...zz) + Math.max(...zz)) / 2;
  // stredová dĺžka: priamka p(u) = d·u + n·tm + z·zm orezaná rovinami stien
  //   ÚKOS sa do stredovej dĺžky nepočíta (ako Pamir – overené 25ZK076: K1–K12, N5, NK2 o 24 mm): šikmá stena úkosu sa nahradí kolmým rezom cez jej vonkajšiu hranu (dlhšia strana)
  const flat0 = Math.max(...zz) - Math.min(...zz) > (dep || 0) + 1;
  let u0 = -1e9, u1 = 1e9; (m.F || []).forEach(f => { const L0 = Math.hypot(...f.n), nz0 = Math.abs(f.n[2]) / (L0 || 1), bv = !flat0 && nz0 > 0.02 && nz0 < 0.995, h2 = Math.hypot(f.n[0], f.n[1]) || 1;
    const nn = bv ? [f.n[0] / h2, f.n[1] / h2, 0] : f.n, q = bv ? f.idx.map(k => V[k]).reduce((a, v) => (v[0] * nn[0] + v[1] * nn[1] > a[0] * nn[0] + a[1] * nn[1] ? v : a)) : V[f.idx[0]];
    const dd = nn[0] * q[0] + nn[1] * q[1] + nn[2] * q[2], den = nn[0] * d[0] + nn[1] * d[1], c0 = nn[0] * n[0] * tm + nn[1] * n[1] * tm + nn[2] * zm;
    if (Math.abs(den) < 1e-12) return; const u = (dd - c0) / den; if (den > 0) u1 = Math.min(u1, u); else u0 = Math.max(u0, u); });
  const bev = []; (m.F || []).forEach(f => { const L = Math.hypot(...f.n), nz = Math.abs(f.n[2]) / (L || 1); if (nz > 0.02 && nz < 0.995) { const c = f.idx.reduce((a, k) => a + V[k][0] * d[0] + V[k][1] * d[1], 0) / f.idx.length;
    bev.push({ang: r1(Math.asin(nz) * 180 / Math.PI), end: c - s0 < (s1 - s0) / 2 ? 0 : 1, P: hull2(f.idx.map(k => [V[k][0], V[k][1]]))}); } });
  // uhly rezov v rovine väzníka: hrany obrysu nerovnobežné s osou – ostrý uhol hrany s osou (90 = pravouhlý rez)
  const ang = []; H.forEach((a, k) => { const b = H[(k + 1) % H.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 3) return; const c = Math.abs((b[0] - a[0]) * d[0] + (b[1] - a[1]) * d[1]) / l, g = Math.acos(Math.min(1, c)) * 180 / Math.PI;
    if (g > 0.3 && g < 89.7) ang.push({ang: r1(g), end: ((a[0] + b[0]) / 2 * d[0] + (a[1] + b[1]) / 2 * d[1]) - s0 < (s1 - s0) / 2 ? 0 : 1}); });
  return {len: s1 - s0, lenC: u1 > u0 ? u1 - u0 : null, d, n, s0, s1, out: H, thick: Math.max(...zz) - Math.min(...zz), bev, ang};
}

// strecha: typy väzníkov + kusy v pôdoryse + kontroly
// rám ako v .pmr z rámu MXF (obrys prútov v rovine väzníka, os po najdlhšej strane, výška prierezu, dosky)
function hull(P) { const Q = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
  Q.forEach(p => { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }); Q.slice().reverse().forEach(p => { while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }); return lo.slice(0, -1).concat(up.slice(0, -1)); }
function mxStub(mark, fr) {
  const members = fr.members.map(q => { const P = hull(mxfVerts(q).map(v => [v[0], v[1]])), dep = q.flat ? q.b : q.h;
    let best = null; P.forEach((a, i) => { const b = P[(i + 1) % P.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (!best || l > best.l) best = {l, u: [(b[0] - a[0]) / (l || 1), (b[1] - a[1]) / (l || 1)]}; });
    const u = best ? best.u : [1, 0], n = [-u[1], u[0]], s = P.map(p => p[0] * u[0] + p[1] * u[1]), t = P.map(p => p[0] * n[0] + p[1] * n[1]), s0 = Math.min(...s), s1 = Math.max(...s), tc = (Math.min(...t) + Math.max(...t)) / 2;
    const c = [u[0] * s0 + n[0] * tc, u[1] * s0 + n[1] * tc, u[0] * s1 + n[0] * tc, u[1] * s1 + n[1] * tc];
    return {poly: P, c, depth: dep, len: s1 - s0, kind: q.kind, label: q.name}; });
  const xs = members.flatMap(m => m.poly.map(p => p[0])), ys = members.flatMap(m => m.poly.map(p => p[1])), th = fr.members.length ? Math.min(...fr.members.map(q => q.flat ? q.h : q.b)) * (fr.ply || 1) : 45;
  return {mark, name: mark, th, ply: fr.ply > 1 ? fr.ply : undefined, box: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)], members, plates: (fr.plates || []).map(p => ({type: p.pt.name, at: p.P})), brace: /brace|wind/i.test(fr.family + fr.type) || undefined, fromMxf: true};
}
export function buildRoof({pmr, mxf = null, vyr = null, tl = null, vk = null, mat = null, plr = null}) {
  // rezivo podľa poznámok výkresu krovu (prierez, jeden kus) – výkres krovu je pevný zdroj (3. 12.)
  const vt = vkTimber(pmr, vk); pmr = vt.pmr;
  // typ, ktorý je vo výrobe (MXF), ale v .pmr nie (25ZK027: .pmr je starší návrh, výroba má V4a, V4b, V5–V7…): rám sa doplní z MXF, inak by sa vyrobený väzník zahodil
  if (mxf && mxf.frames && mxf.inst) { const have = new Set(pmr.frames.map(F => F.mark)), add = [];
    [...new Set(mxf.inst.map(I => baseMk(I.name)))].filter(m => !have.has(m)).forEach(m => { const fr = mxf.frames[m] || Object.values(mxf.frames).find(f => baseMk(f.name) === m); if (fr) add.push(mxStub(m, fr)); });
    // typ je aj v .pmr, ale výroba má iný sklon (návrh 16°, výroba 19,5°) → rám podľa výroby
    const topDeg = F => Math.max(0, ...F.members.filter(m => /Horn/.test(m.kind || '') && m.c).map(m => { const [x1, y1, x2, y2] = m.c; return x2 !== x1 ? Math.atan(Math.abs((y2 - y1) / (x2 - x1))) * 180 / Math.PI : 0; }));
    const rep = new Map(); pmr.frames.forEach(F => { const fr = mxf.frames[F.mark] || Object.values(mxf.frames).find(f => baseMk(f.name) === F.mark); if (fr && fr.pitch > 1 && Math.abs(topDeg(F) - fr.pitch) > 0.5 && mxf.inst.some(I => baseMk(I.name) === F.mark)) rep.set(F.mark, mxStub(F.mark, fr)); });
    if (add.length || rep.size) pmr = {...pmr, frames: pmr.frames.map(F => rep.get(F.mark) || F).concat(add), mxAdded: add.map(F => F.mark).concat([...rep.keys()])}; }
  // s MXF: väzníky presne podľa výroby (mxsol.js); kusy z .pmr (sol0) ostávajú na porovnanie „projekt ↔ výroba“
  // steny z MXF, keď .pmr je iný návrh (25ZK027: obrys stien .pmr o ~10 m inde ako výroba) → steny, uloženie a súradnice podľa výroby; roviny a stuženie z návrhu neplatia
  let zBear = null; if (mxf && mxf.walls && mxf.walls.length && pmr.layout.walls && pmr.layout.walls.length) { const bb = P => [Math.min(...P.map(p => p[0])), Math.min(...P.map(p => p[1])), Math.max(...P.map(p => p[0])), Math.max(...P.map(p => p[1]))];
    const A = bb(pmr.layout.walls.flatMap(w => w.poly)), B = bb(mxf.walls.flatMap(w => w.poly));
    if (A.some((v, i) => Math.abs(v - B[i]) > 300)) { const zt = Math.min(...mxf.inst.flatMap(I => (mxf.frames[I.name] || {members: []}).members.filter(q => /Doln/.test(q.kind || '')).flatMap(q => mxfVerts(q).map(v => mxfWorld(I, v, v[2])[2]))));
      const ph = (mxf.walls.find(w => w.plate) || {plate: {h: 45}}).plate.h, tops = mxf.walls.map(w => w.top).filter(t => t <= zt - ph + 1).sort((a, b) => b - a), wtop = tops.length ? tops[0] : Math.max(...mxf.walls.map(w => w.top)); zBear = wtop + ph;      // väzník leží na pomúrnici: najvyšší vrch steny pod dolným pásom − pomúrnica
      const walls = mxf.walls.map(w => ({poly: w.poly, pw: (w.plate && w.plate.w) || 145, zb: -zBear, zt: w.top - wtop, pl: w.plate && w.top > wtop - 500 ? w.plate.w : 0,      /* pomúrnica len na stenách pod strechou (nie na stenách prízemia) */ ph: w.plate ? w.plate.h : 45, gap: ph, tp: w.tp ? w.tp.map(p => [p[0], p[1], p[2] - zBear]) : undefined, src: 'mxf'}));
      pmr = {...pmr, layout: {...pmr.layout, walls, rfaces: [], braces: [], frames: []}, wallsMx: true}; } }
  const sol0 = solidsOf(pmr), byMark = Object.fromEntries(pmr.frames.map(F => [F.mark, F])), cnt = {}, cnt0 = {};
  pmr.layout.frames.forEach(L => { cnt0[L.tm] = (cnt0[L.tm] || 0) + 1; });
  let sol = sol0; if (mxf && mxf.inst && mxf.inst.length) { try { const r = mxSolids(mxf, sol0, byMark, zBear); if (r.sol.some(S => byMark[S.tm])) sol = r.sol.filter(S => byMark[S.tm]); } catch (e) { console.warn('MXF', e); } }
  const useMx = sol !== sol0;
  // poradie kusov ako v .pmr (index kusu je v kľúči miesta spoja „ul:k:stena“ – uložené spoje zákazky musia ostať na tom istom väzníku)
  /* kus z .pmr bez páru v MXF: vyrobené väzníky (sú vo výrobnom výkrese) idú podľa MXF – výroba ich mohla vyhodiť (25ZK046 V3: .pmr 12, výroba 10);
     prvky, ktoré výroba nerobí (krokvy, výmeny z reziva – vo výrobnom výkrese nie sú), ostávajú podľa .pmr; bez výrobného výkresu len typy, ktoré v MXF úplne chýbajú */
  const mxT = new Set(sol.filter(S => S.mx).map(S => S.tm)), keepT = tm => vyr && vyr.trusses ? !vyr.trusses[tm] : !mxT.has(tm);
  /* 25ZK027 (3. 12.): .pmr je starý návrh (16°, iné typy V9–V15, GL, W4, W5), výroba MXF 19,5° – kus z návrhu, ktorý výroba nemá:
     väzník s doskami sa nevyrobil → nepatrí do strechy; rezivo bez dosiek ostáva, len ak ho na tom mieste ukazuje výkres krovu (popis rovnakého označenia na jeho osi) */
  let vkPts = null; if (vk && useMx) { try { const A = alignVk(vk, planLines(sol.filter(S => S.mx))); if (A && A.ok) vkPts = A.match.concat(A.free).map(o => ({b: o.label.base, q: o.q})); } catch (e) { /* bez výkresu */ } }
  const onVk = S0 => { const l = planLines([S0])[0]; if (!l) return false; const [a, b] = l.ends, d = [b[0] - a[0], b[1] - a[1]], L = Math.hypot(d[0], d[1]) || 1, e = [d[0] / L, d[1] / L];
    return vkPts.some(o => { if (o.b !== S0.tm) return false; const w = [o.q[0] - a[0], o.q[1] - a[1]], s = w[0] * e[0] + w[1] * e[1]; return Math.abs(w[0] * e[1] - w[1] * e[0]) - l.wide < 450 && s > -2500 && s < L + 2500; }); };
  const keep0 = S0 => { const F = byMark[S0.tm], truss = F && F.plates.length >= 2; if (truss && useMx && !mxT.has(S0.tm) && (!vyr || !vyr.trusses || !vyr.trusses[S0.tm])) return false; if (!keepT(S0.tm)) return false; return vkPts ? onVk(S0) : true; };
  if (useMx) { const cen = S => { const P = S.members.flatMap(m => m.V.map(v => toWorld(S, v))); return [0, 1].map(i => P.reduce((a, p) => a + p[i], 0) / (P.length || 1)); };
    const left = sol.map(S => ({S, c: cen(S)})), ord = [], extra = [];      /* doplnené kusy z .pmr až na koniec – indexy kusov MXF (kľúče uložených spojov) sa nemenia */ sol0.forEach(S0 => { const c0 = cen(S0); let best = null; left.forEach((o, j) => { if (o.S.tm !== S0.tm) return; const d = Math.hypot(o.c[0] - c0[0], o.c[1] - c0[1]); if (!best || d < best.d) best = {d, j}; });
      if (best && best.d < 3000) ord.push(left.splice(best.j, 1)[0].S); else if (keep0(S0)) extra.push(S0); });      /* kus z .pmr, ktorý vo výrobe (MXF) nie je – napr. krokvy K2/K3/K4/K11/K12 v 25WW22 – NESMIE zmiznúť: ostáva podľa .pmr (používateľ 3. 12.) */
    sol = ord.concat(left.map(o => o.S), extra); }
  sol.forEach((S, i) => { S.k = i; }); if (useMx) sol.forEach(S => { cnt[S.tm] = (cnt[S.tm] || 0) + 1; }); else Object.assign(cnt, cnt0);
  const types = pmr.frames.filter(F => cnt[F.mark]).map(F => {
    const S = sol.find(x => x.tm === F.mark && x.mx) || sol.find(x => x.tm === F.mark), PV = vyr && vyr.trusses[F.mark];
    if (useMx && S && S.mx) { const MX = mxf.frames[S.variant], mem = S.members.map((m, i) => { const q = m.mxq; return {i, m, ply: 0, src: m.label, label: m.label, kind: m.kind, b: q.b, h: q.h, dep: q.flat ? q.b : q.h, flat: q.flat, grade: q.grade, mxB: false, mir: m.mir}; });
      mem.forEach(x => { x.dim = memberDims(x.m, x.dep); x.ukos = x.flat ? x.dim.ang.map(a => ({ang: a.ang, end: a.end, flat: true})) : x.dim.bev; x.rez = x.flat ? x.dim.bev.map(b => ({ang: b.ang, end: b.end})) : x.dim.ang; });
      return {mark: F.mark, F, S, MX, PV, count: cnt[F.mark], count0: cnt0[F.mark] || 0, mem, plates: S.plates, box: F.box, lie: !!S.lie, brace: !!F.brace,
        span: F.box[2] - F.box[0], height: F.box[3] - F.box[1], tlc: tl && tl[F.mark] ? tl[F.mark].count : null, fromMx: true}; }
    // MXF: väzník môže mať vo výrobe varianty (N1.1, N1.2 – zrkadlový / inak orezaný kus, 2xV5 – viacvrstvový) → variant najbližší tvarom k nášmu kusu
    let MX = mxf && mxf.frames[F.mark]; if (mxf && S) { const cand = Object.values(mxf.frames).filter(fr => baseMk(fr.name) === F.mark); if (cand.length > 1 || (!MX && cand.length)) { let best = null;
      cand.forEach(fr => { const MV = fr.members.map(q => mxfVerts(q).map(v => [v[0], v[1]])); let tot = 0; S.members.forEach(m => { const P = m.V.map(v => [v[0], v[1]]); tot += Math.min(...MV.map(Q => haus2(P, Q))); }); if (!best || tot < best.t) best = {fr, t: tot}; }); MX = best.fr; } }
    const mem = S ? S.members.map((m, i) => ({i, m, ply: m.ply || 0, src: m.label, kind: m.kind})) : [];
    // mená a druhy prútov z MXF (ako na výrobnom výkrese): prút MXF s najbližším obrysom v rovine väzníka
    if (MX) { const MV = MX.members.map(q => ({q, P: mxfVerts(q).map(v => [v[0], v[1]])}));
      mem.forEach(x => { let best = null; MV.forEach(o => { const h = haus2(x.m.V.map(v => [v[0], v[1]]), o.P); if (!best || h < best.h) best = {h, o}; });
        if (best && best.h < 30) { const q = best.o.q; Object.assign(x, {label: q.name, kind: q.kind, b: q.b, h: q.h, dep: q.flat ? q.b : q.h, flat: q.flat, grade: q.grade, mxB: !!q.B, dev2: best.h}); } }); }
    mem.forEach(x => { if (!x.label) { const fm = F.members.find(q => q.label === x.src); x.label = x.src; const d0 = fm ? fm.depth : 0, d5 = Math.round(d0 / 5) * 5, d = Math.abs(d0 - d5) < 1 ? d5 : d0, th = 0;      // výška prierezu z obrysu (klin: 69,3 → 70)
      const tk = (() => { const z = x.m.V.map(v => v[2]); return Math.max(...z) - Math.min(...z); })();
      x.b = Math.round(Math.min(d, tk)); x.h = Math.round(Math.max(d, tk)); x.dep = d; x.grade = F.mat || ''; void th; } });
    mem.forEach(x => { x.dim = memberDims(x.m, x.dep);
      // ÚKOS = rez šikmo cez hrúbku b prúta (ako na pořezovej schéme – šrafovaný koniec): prút na hranu (výška v rovine väzníka) → steny šikmo cez hrúbku väzníka;
      // prút naplocho (štítový rebrík 45 × 120: výška 120 je hrúbka väzníka) → šikmý rez v rovine väzníka; druhý druh rezu je bežný uhol rezu
      if (x.flat == null) x.flat = x.dim.thick > (x.dep || 0) + 1;
      x.ukos = x.flat ? x.dim.ang.map(a => ({ang: a.ang, end: a.end, flat: true})) : x.dim.bev; x.rez = x.flat ? x.dim.bev.map(b => ({ang: b.ang, end: b.end})) : x.dim.ang; });
    // bez MXF: mená z pořezového schémy – prút s rovnakou celkovou (a stredovou) dĺžkou a prierezom, pri zhode prednosť rovnaký druh (pás / výplň)
    if (!MX && PV && PV.cut.length) { const cat = k => /Horn/.test(k || '') ? 'O' : /Doln/.test(k || '') ? 'U' : 'W', left = PV.cut.map(c => ({c, n: c.total != null ? c.total / Math.max(1, cnt[F.mark]) : 99}));
      mem.filter(x => !x.ply).sort((a, b) => b.dim.len - a.dim.len).forEach(x => { const L = Math.round(x.dim.len), LC = x.dim.lenC == null ? null : Math.round(x.dim.lenC);
        const C = left.filter(o => o.n > 0 && o.c.len != null && Math.abs(o.c.len - L) <= 1 && (!o.c.b || (o.c.b === x.b && o.c.h === x.h)) && (o.c.lenC == null || LC == null || Math.abs(o.c.lenC - LC) <= 1))
          .sort((p, q) => (cat(q.c.kind) === cat(x.kind)) - (cat(p.c.kind) === cat(x.kind)) || Math.abs(p.c.len - L) - Math.abs(q.c.len - L));
        if (!C.length) return; const o = C[0]; o.n--; x.label = o.c.label; x.kind = o.c.kind; x.byPdf = true;
        mem.filter(y => y.ply && y.i !== x.i && y.m.V === x.m.V).forEach(y => { y.label = x.label; y.kind = x.kind; }); }); }
    const plates = (F.plates || []).filter(p => p.at).map(p => ({type: p.type, gauge: p.gauge, w: p.w, l: p.l, at: p.at, a: p.a || 0}));
    return {mark: F.mark, F, S, MX, PV, count: cnt[F.mark], mem, plates, box: F.box, lie: !!(S && S.lie), brace: !!F.brace,
      span: F.box[2] - F.box[0], height: F.box[3] - F.box[1], tlc: tl && tl[F.mark] ? tl[F.mark].count : null};
  }).sort((a, b) => a.mark.localeCompare(b.mark, 'sk', {numeric: true}));
  const R = {job: (pmr.meta && pmr.meta.JobNo) || '', meta: pmr.meta || {}, pmr, sol, sol0, useMx, types, byMark, mxf, vyr, tl};
  R.chk = checkAll(R);
  // podklady navzájom (výkres krovu, materiál, výroba, TrussList, MXF, .pmr) – zdroje.js
  R.vk = vk; R.mat = mat; R.plr = plr; R.vkFix = vt.fix; try { R.zdr = zdroje(R, {vk, mat, plr}); } catch (e) { console.warn('zdroje', e); R.zdr = {checks: [{co: 'Podklady navzájom', ok: false, det: 'chyba porovnania: ' + e.message}]}; }
  return R;
}

// ------------------------------------------------------------------ KONTROLA proti výrobným podkladom
// 1) MXF – každý kus v budove: vrcholy všetkých prútov (aj úkosy) proti 3D prútom MXF; 2) pořezové schéma – dĺžky prútov podľa označenia;
// 3) výkaz materiálu – styčníkové dosky (typ, rozmer, ks); 4) počty kusov (pôdorys ↔ výkres ↔ TrussList)
const cntOk = (v, c) => v == null || v === c.plan || v === c.plan * (c.ply || 1);
export function checkAll(R) {
  const out = {};
  R.types.forEach(T => { out[T.mark] = {mxf: null, cut: [], plates: null, count: {plan: T.count, ply: (T.S && T.S.ply) || 1, pdf: T.PV ? T.PV.count : null, tl: T.tlc}}; });
  // 1) MXF v priestore (výška: MXF absolútne, náš model od spodku väzníkov → posun podľa najnižšieho bodu)
  if (R.mxf) { const ours = (R.sol0 || R.sol).map(S => ({S, V: S.members.map(m => m.V.map(v => toWorld(S, v)))}));
    const zm = Math.min(...R.mxf.inst.flatMap(I => (R.mxf.frames[I.name] || {members: []}).members.flatMap(q => mxfVerts(q).map(v => mxfWorld(I, v, v[2])[2])))), zo = Math.min(...ours.flatMap(o => o.V.flat().map(p => p[2]))), dz = zm - zo;
    const cen = A => [0, 1, 2].map(i => A.reduce((t, p) => t + p[i], 0) / (A.length || 1)), used = new Set();
    R.mxf.inst.forEach(I => { const fr = R.mxf.frames[I.name], bm = baseMk(I.name); if (!fr || !out[bm]) return; const C = out[bm].mxf = out[bm].mxf || {n: 0, max: 0, bad: [], miss: 0};
      const MV = fr.members.map(q => ({q, V: mxfVerts(q).map(v => mxfWorld(I, v, v[2]))})), c = cen(MV.flatMap(x => x.V));
      let best = null; ours.forEach((o, k) => { if (used.has(k) || o.S.tm !== bm) return; const cc = cen(o.V.flat()), dd = Math.hypot(cc[0] - c[0], cc[1] - c[1], cc[2] + dz - c[2]); if (!best || dd < best.d) best = {o, k, d: dd}; });
      C.n++; if (!best) { C.miss++; return; } used.add(best.k);
      const OV = best.o.V.map(A => A.map(p => [p[0], p[1], p[2] + dz]));
      MV.forEach(x => { let h = Infinity; OV.forEach(A => { h = Math.min(h, haus3(x.V, A)); }); C.max = Math.max(C.max, h); if (h > 1.5) C.bad.push({label: x.q.name, dev: r1(h), bev: !!x.q.B}); }); });
    Object.values(out).forEach(o => { if (o.mxf) { o.mxf.max = r1(o.mxf.max); const seen = new Set(); o.mxf.bad = o.mxf.bad.filter(b => { const k = b.label; if (seen.has(k)) return false; seen.add(k); return true; }); } }); }
  // 2) pořezové schéma: každé označenie – dĺžky VŠETKÝCH kusov v budove (každý osadený väzník má vlastné orezanie; výroba ho delí na varianty N1.1 / N1.2,
  //    zrkadlový prút je „O1/“) ↔ riadky PDF s tým označením (súčet ks, každá dĺžka musí sedieť na niektorý náš kus a naopak)
  R.types.forEach(T => { const PV = T.PV, C = out[T.mark]; if (!PV || !PV.cut.length) return; const ply = T.S ? (T.S.ply || 1) : 1;
    const labOf = {}; T.mem.forEach(x => { labOf[x.i] = x; });
    const all = []; R.sol.filter(S => S.tm === T.mark && (!T.fromMx || S.mx)).forEach(S => S.members.forEach((m, i) => { const x = S.mx ? (() => { const q = m.mxq; return {label: m.label, kind: m.kind, b: q.b, h: q.h, dep: q.flat ? q.b : q.h, ukos: null, np: q.ply}; })() : labOf[i]; if (!x || x.ply) return; const d = S === T.S && !S.mx ? x.dim : memberDims(m, x.dep); all.push({label: x.label, kind: x.kind, b: x.b, h: x.h, dim: d, ukos: x.ukos, np: x.np}); }));
    const groups = {}; all.forEach(x => { (groups[x.label] = groups[x.label] || []).push(x); });
    const rows = {}; PV.cut.forEach(c => { (rows[c.label] = rows[c.label] || []).push(c); });
    Object.entries(rows).forEach(([lab, RR]) => { const G = groups[lab] || [], L = G.map(x => Math.round(x.dim.len)), LC = G.map(x => x.dim.lenC == null ? null : Math.round(x.dim.lenC));
      const pl = RR.map(c => c.len).filter(v => v != null), near = (A, v) => A.some(a => a != null && Math.abs(a - v) <= 1);
      const okL = G.length && pl.length && L.every(v => near(pl, v)) && pl.every(v => near(L, v));
      const pc = RR.map(c => c.lenC).filter(v => v != null), okC = !pc.length || (G.length && pc.every(v => near(LC, v)));
      const tot = RR.some(c => c.total == null) ? null : RR.reduce((a, c) => a + c.total, 0), okN = !G.length || tot == null || (T.fromMx ? G.reduce((a, x) => a + (x.np || 1), 0) : G.length * ply) === tot;      // MXF: vrstvy podľa prúta (2xV5: U4 len v jednej vrstve)
      const c0 = RR[0], okS = !G.length || !c0.b || G.every(x => x.b === c0.b && x.h === c0.h);
      const oa = [...new Set(G.flatMap(x => x.dim.ang.map(a => a.ang).concat(x.dim.bev.map(b => b.ang))))], okA = !G.length || RR.every(c => (c.ang || []).every(a => oa.some(o => Math.abs(o - a) <= 0.25 || Math.abs(90 - o - a) <= 0.25)));
      C.cut.push({label: lab, kind: c0.kind, pdf: {len: [...new Set(pl)].join('/') || null, lenC: [...new Set(pc)].join('/') || null, b: c0.b, h: c0.h, total: tot, ang: [...new Set(RR.flatMap(c => c.ang || []))]}, our: {n: G.length, len: [...new Set(L)], lenC: [...new Set(LC)], b: G[0] && G[0].b, h: G[0] && G[0].h, bev: [...new Set(G.flatMap(x => (x.ukos || []).map(b => b.ang)))], ang: oa},
        ok: !!(okL && okC && okN && okS), okL, okC, okN, okS, okA}); });
    Object.keys(groups).forEach(l => { if (!rows[l]) C.cut.push({label: l, kind: groups[l][0].kind, pdf: null, our: {n: groups[l].length, len: [...new Set(groups[l].map(x => Math.round(x.dim.len)))]}, ok: false, miss: 'pdf'}); }); });
  // 3) styčníkové dosky: náš počet (2 strany × kusy) ↔ výkaz materiálu
  R.types.forEach(T => { const PV = T.PV; if (!PV) return; const ours = {}, r5 = v => Math.round(v / 5) * 5, dk = (g, w, l) => `${g}|${r5(Math.min(w, l))}×${r5(Math.max(w, l))}`, nm = {};
    // s MXF: kľúč = hrúbka + rozmer (MXF a výkres píšu typ dosky inak – 0812 ↔ 813), viacvrstvový väzník (2xV5) má dosky na každej vrstve
    if (T.fromMx) R.sol.filter(S => S.tm === T.mark && S.mx).forEach(S => (S.plates || []).forEach(p => { const k = dk(p.gauge, p.w, p.l); nm[k] = nm[k] || p.type; ours[k] = (ours[k] || 0) + 2 * (S.ply || 1); })); else T.plates.forEach(p => { const k = `${p.gauge}|${p.type}`; ours[k] = (ours[k] || 0) + 2 * T.count; });
    const pdf = {}; PV.plates.forEach(p => { const k = T.fromMx ? dk(p.gauge, p.w, p.l) : `${p.gauge}|${p.name}`; if (T.fromMx) nm[k] = p.name; pdf[k] = (pdf[k] || 0) + p.qty; });
    const keys = [...new Set([...Object.keys(ours), ...Object.keys(pdf)])].sort();
    out[T.mark].plates = {rows: keys.map(k => ({k: nm[k] ? k.split('|')[0] + '|' + nm[k] : k, our: ours[k] || 0, pdf: pdf[k] || 0})), ok: keys.every(k => (ours[k] || 0) === (pdf[k] || 0))}; });
  // s MXF sú väzníky z výroby → odchýlka .pmr od MXF nie je chyba modelu, len upozornenie „projekt (.pmr) ≠ výroba“ (iný počet kusov, iné tvary)
  if (R.useMx) R.types.filter(T => T.fromMx).forEach(T => { const o = out[T.mark]; o.count.pmr = T.count0; o.pmrDiff = (o.mxf && o.mxf.max > 1.5) || T.count0 !== T.count ? {n: T.count0, max: o.mxf ? o.mxf.max : null, bad: o.mxf ? o.mxf.bad : []} : null; o.mxf0 = o.mxf; o.mxf = null; });
  Object.values(out).forEach(o => { o.ok = (!o.mxf || o.mxf.max <= 1.5) && o.cut.every(c => c.ok) && (!o.plates || o.plates.ok) && cntOk(o.count.pdf, o.count) && cntOk(o.count.tl, o.count); });
  // tvar podľa typu (archív 2025 – VAZNIKY_TYPY.md): sklon N/K/PN/NK k sklonu strechy, vodorovný dolný pás, koncová zvislica… – len upozornenie, ✓ nemení
  const TC = typCheck(R.pmr.frames, R.pmr.layout && R.pmr.layout.frames); Object.entries(TC.out).forEach(([mk, a]) => { if (out[mk]) out[mk].typ = a; });
  // počet: výrobné podklady pri viacvrstvových väzníkoch (2×) uvádzajú buď väzníky, alebo jednotlivé vrstvy

  return out;
}
