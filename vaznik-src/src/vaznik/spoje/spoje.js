// ================================================================== SPOJE NA KARTE VÄZNÍK – miesta spojov, osadené spoje, 3D kusy, výpis
// Používateľ 10. 11. 2026: „načítať krov a pekne v 3D urobiť spoje a z toho spraviť montážny výkres, detaily, výpis spojovacích a spájacích prostriedkov“.
// MIESTO SPOJA (contact) = stret dvoch prvkov, z ktorého sa určí rám spoja: počiatok `at` (mm, svet), osi X (smer pripájaného prvku), Y (naprieč), Z (hore):
//   ul = väzník na pomúrnici (rovina väzníka × os pomúrnice, výška = vrch pomúrnice), vv = koniec väzníka na inom väzníku, zv = zavetrenie cez rovinu väzníka.
// OSADENÝ SPOJ = {id, t kód typu, key miesto spoja, n násobok (prepis počtu)} – poloha sa vždy znova dopočíta z miesta → po zmene ide s prvkami, keď miesto zanikne, spoj je „bez miesta“ (červený).
import * as THREE from 'three';
import {vSpan} from '../3d/geom3d.js';
import {braceKind} from '../model/zavetrenie.js';
import {chimneysOf} from '../3d/layer3d.js';
import {SPP} from './spravidla.js';
import {setZwTy, getSp} from './spkat.js';

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], (a[2] || 0) - (b[2] || 0)], dot2 = (a, b) => a[0] * b[0] + a[1] * b[1], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); };

// pomúrnice ako v 3D (os, polovica šírky, vrch) – pre miesta „väzník na pomúrnici“
// ÚPRAVY POMÚRNICE (1. 12.): vrstva nad Pamirom – i (index steny) → {a: predĺženie na začiatku mm, b: na konci mm, cuts: [mm od začiatku], del: 1}; ukladá sa so spojmi zákazky (SPS.SP.pom)
export const POME = {m: {}};
// ÚPRAVY ZAVETRENIA (2. 12.) – vrstva nad Pamirom, ukladá sa so spojmi (SP.zav): mv[i] = {a, b, w, h} zmenená latka, del[i] = zmazaná, add[] = nové latky na konci zoznamu
// (poradie Pamir latiek ostáva – kľúče spojov zv:i:k sa neposunú; zmazaná latka ostane v zozname s del = 1 a všetko ju preskočí)
export const ZAVE = {mv: {}, del: {}, add: []};
export function zavApply(R) { const L = R.pmr.layout; if (!L.braces0) L.braces0 = (L.braces || []).slice(); const O = L.braces0, keep = L.braces || [];
  L.braces = O.map((q, i) => { if (ZAVE.del[i]) return Object.assign({}, q, {del: 1}); const m = ZAVE.mv[i]; if (m) { const k = keep[i]; return k && !k.del && k.a === m.a && k.b === m.b && k.w === (m.w || q.w) && k.h === (m.h || q.h) && k.r === (m.r != null ? m.r : q.r) && k.k === (m.k || q.k) ? k : Object.assign({}, q, {a: m.a, b: m.b, w: m.w || q.w, h: m.h || q.h}, m.r != null ? {r: m.r} : {}, m.k ? {k: m.k} : {}); } return q; })
    .concat((ZAVE.add || []).map((o, j) => { const k = keep[O.length + j]; return k && k.a === o.a && k.b === o.b && k.w === o.w && k.h === o.h && k.r === o.r && k.k === o.k ? k : {a: o.a, b: o.b, w: o.w || 30, h: o.h || 80, r: o.r || 0, k: o.k, add: 1}; })); CC.delete(R); }
export function ccClear(R) { CC.delete(R); }
export function platesOf(R) {
  /* 20. 12.: úprava pomúrnice nakreslenej steny patrí stene (drw), nie poradiu – po zmene poradia stien sa kľúč presunie */
  { const W = R.pmr.layout.walls || [], at = {}; W.forEach((w, i) => { if (w.drw != null) at[w.drw] = i; }); Object.keys(POME.m).forEach(k => { const e = POME.m[k]; if (!e || e.drw == null) return; const i = at[e.drw]; if (i == null) { delete POME.m[k]; return; } if (+k !== i) { const o = POME.m[i]; POME.m[i] = e; delete POME.m[k]; if (o && o !== e && o.drw != null && o.drw !== e.drw) POME.m[k] = o; } }); }
  const CHW = chimneysOf(R.pmr.layout.walls || []);      /* komín nie je pomúrnica */
  return (R.pmr.layout.walls || []).map((w, i) => { if (!w.poly || w.poly.length < 4 || CHW.has(i)) return null; const lay = w.pl != null || w.gap != null; if (!(lay ? (w.pl > 1 && !w.tp && (w.ph || 0) > 0) : w.sup)) return null;
    const pe = POME.m[i] || {}; if (pe.del) return null;
    /* 13. 12.: w.pq = tvar so spojenými rohmi (steny2d pomSpoj), w.pq0 = tvar z Pamiru. Ručná úprava konca (a / b) platí voči Pamiru – na takom konci sa spojenie rohu nepripočíta */
    const Q1 = w.pq || w.poly, Q0 = w.pq0 || Q1, P = [+pe.a ? Q0[0] : Q1[0], +pe.a ? Q0[1] : Q1[1], +pe.b ? Q0[2] : Q1[2], +pe.b ? Q0[3] : Q1[3]];
    const A = [(P[0][0] + P[1][0]) / 2, (P[0][1] + P[1][1]) / 2], B = [(P[3][0] + P[2][0]) / 2, (P[3][1] + P[2][1]) / 2];      /* w.pq: pás pomúrnice z pôdorysu DXF (IFC, 11. 12.) */ const w0 = lay ? w.pl : (w.pw || 145), w1 = +pe.w || w0, n2 = pe.n2 ? 2 : 1;      /* šírka a dvojitá pomúrnica (1. 12.: 120/145/170/195, „dvojmo vedľa seba“) – na stred steny */
    const half = w1 * n2 / 2, LA = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, nA = [-(B[1] - A[1]) / LA, (B[0] - A[0]) / LA];
    /* šikmý koniec (pokos na rohu): bod na čiare pokosu vo VZDIALENOSTI half KOLMO od osi – predtým half po šikmej čiare → konce zúžené, styky „krivé“ (2. 12.) */
    const end = (a, b) => { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], t = half / Math.max(0.5, Math.abs(d[0] * nA[0] + d[1] * nA[1])); return [[m[0] - d[0] * t, m[1] - d[1] * t], [m[0] + d[0] * t, m[1] + d[1] * t]]; };
    const E1 = end(P[0], P[1]), E2 = end(P[3] || P[2], P[2]);      // skutočný tvar pomúrnice (aj šikmé konce na rohoch) – rovnako ako v 3D (vaznik.js), nie obdĺžnik (1. 12.)
    const L0 = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, ux = [(B[0] - A[0]) / L0, (B[1] - A[1]) / L0], sa = +pe.a || 0, sb = +pe.b || 0, mv = (p, k) => [p[0] + ux[0] * k, p[1] + ux[1] * k];
    const Aa = mv(A, -sa), Bb = mv(B, sb), Lp = L0 + sa + sb, quad = [mv(E1[0], -sa), mv(E1[1], -sa), mv(E2[1], sb), mv(E2[0], sb)], nn = [-ux[1], ux[0]];
    /* REZ = dve samostatné pomúrnice (1. 12.): rez je [lo, hi] – koniec ľavého a začiatok pravého kusu; lo < hi = medzera bez pomúrnice */
    const cuts = (pe.cuts || []).map(c => Array.isArray(c) ? [Math.min(c[0], c[1]), Math.max(c[0], c[1])] : [c, c]).filter(c => c[1] > 0 && c[0] < Lp).sort((x, y) => x[0] - y[0]);
    const sg = q => Math.sign((q[0] - Aa[0]) * nn[0] + (q[1] - Aa[1]) * nn[1]) || 1, pt = (t, q) => [Aa[0] + ux[0] * t + nn[0] * sg(q) * half, Aa[1] + ux[1] * t + nn[1] * sg(q) * half];
    const pieces = []; for (let k = 0; k <= cuts.length; k++) { const s0 = k ? cuts[k - 1][1] : 0, s1 = k < cuts.length ? cuts[k][0] : Lp; if (s1 - s0 < 1) continue;
      pieces.push({k, s0, s1, quad: [k ? pt(s0, quad[0]) : quad[0], k ? pt(s0, quad[1]) : quad[1], k < cuts.length ? pt(s1, quad[2]) : quad[2], k < cuts.length ? pt(s1, quad[3]) : quad[3]]}); }
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], ja = ((mid(Q0[0], Q0[1])[0] - mid(Q1[0], Q1[1])[0]) * ux[0] + (mid(Q0[0], Q0[1])[1] - mid(Q1[0], Q1[1])[1]) * ux[1]), jb = ((mid(Q1[3], Q1[2])[0] - mid(Q0[3], Q0[2])[0]) * ux[0] + (mid(Q1[3], Q1[2])[1] - mid(Q0[3], Q0[2])[1]) * ux[1]);      /* koľko spojenie rohu predĺžilo koniec oproti Pamiru (pre plynulé ťahanie) */
    /* 20. 12. používateľ: pomúrnica ako samostatný prvok – odsadenie nabok (off), podloženie (dz), výška (h), trieda (cls); ide so stenou, úpravy ostávajú */
    const off = +pe.off || 0, sh = q => [q[0] + nn[0] * off, q[1] + nn[1] * off], shQ = Q => Q.map(sh);
    return {i, ja: Math.round(ja), jb: Math.round(jb), A: off ? sh(Aa) : Aa, B: off ? sh(Bb) : Bb, A0: A, B0: B, L0, ea: sa, eb: sb, cuts, pieces: off ? pieces.map(q => Object.assign({}, q, {quad: shQ(q.quad)})) : pieces, hw: half, w0, w1, n2, top: (w.zt || 0) - (lay ? (w.gap || 0) : 0) + (+pe.dz || 0), ph: +pe.h || (lay ? w.ph : 45), quad: off ? shQ(quad) : quad, off, dz: +pe.dz || 0, cls: pe.cls || '', drw: w.drw || null}; }).filter(Boolean);
}
// výška dolného pásu väzníka v mieste x (lokálne mm)
const topH = (F, x) => { const D = F.members.filter(m => /Horn/.test(m.kind || '')), v = D.length ? vSpan(D, x) : null; return v ? Math.min(250, v[1] - v[0]) : 120; };
const chordH = (F, x) => { const D = F.members.filter(m => /Doln/.test(m.kind || '')), v = D.length ? vSpan(D, x) : null; return v ? v[1] - v[0] : 120; };

// všetky miesta spojov strechy (raz na načítanú strechu)
const CC = new WeakMap();
/* 14. 12. používateľ: TOLERANCIE – predtým skryté čísla v programe, teraz v Špeciálnych (spj.spg.tol); predvolené = doterajšie hodnoty */
export const TOL0 = {end: 40, ul: 40, kv: 40, ext: 50, low: 100, join: 20, mg: 0, par: 11.5, cont: 10};      /* cont = len voľný koniec (14. 12.) */
export const tol = () => Object.assign({}, TOL0, (getSp() || {}).tol || {});
/* 14. 12. používateľ: rozmiestnenie zavetrovacieho väzníka W ako nastavenie (Spoje → F… → Rozmiestnenie); predvolené = SPP.zw */
const ZW_KEYS = ['step', 'min', 'max', 'top', 'span', 'endOff', 'gapMax'];
export const zwP = () => { const o = Object.assign({}, SPP.zw), u = (getSp() || {}).zw || {}; ZW_KEYS.forEach(k => { if (u[k] != null && isFinite(+u[k])) o[k] = +u[k]; }); return o; };
const tolSig = () => JSON.stringify([tol(), zwP()]);
/* 14. 12.: na ktorý W spoj patrí – 'v' zvislý, 's' ležiaci, 'b' oba; predvolené podľa pravidla z 2. 12. (F01–F06 zvislý, F07/F08 ležiaci) */
export const zwOn = t => { const o = ((getSp() || {}).zwOn || {})[t]; return o || (/^F0[1-6]$/.test(t) ? 'v' : /^F0[78]$/.test(t) ? 's' : 'b'); };
// tvar väzníka pre miesta spojov: s MXF skutočné prúty kusu (výroba), inak .pmr (25ZK046: .pmr starší → uhoľníky mimo väzníka)
const GC = new WeakMap();
function geoOf(S, F) { if (!S.mx) return F; let g = GC.get(S); if (g) return g; const P = S.members.flatMap(m => m.poly || []);
  g = {members: S.members, box: P.length ? [Math.min(...P.map(p => p[0])), Math.min(...P.map(p => p[1])), Math.max(...P.map(p => p[0])), Math.max(...P.map(p => p[1]))] : F.box, brace: F.brace}; GC.set(S, g); return g; }
// VÄZNÍKY NAD POMÚRNICOU (1. 12., nástroj pomúrnice – „ako ďaleko som od väzníka“): poloha osi s po osi pomúrnice od pôvodného začiatku (A0) a polovica šírky po osi;
// aj nad medzerou a za koncom (pre predlžovanie), cache na zákazku
const TOC = new WeakMap();
export function trussOver(R, p) { let M = TOC.get(R); if (!M) { M = new Map(); TOC.set(R, M); } if (M.has(p.i)) return M.get(p.i).map(o => ({s: o.s + p.ea, h: o.h, tm: o.tm}));
  const d = sub(p.B0, p.A0), L = Math.hypot(d[0], d[1]) || 1, e = [d[0] / L, d[1] / L], out = [];
  R.sol.forEach(S => { const F = R.byMark[S.tm]; if (!F || F.brace || S.lie || Math.abs(S.s || 0) > 1e-6 || Math.hypot(S.u[0], S.u[1]) < 0.5 || (F.members || []).length < 2) return; const c = S.c || 1, den = S.u[0] * e[1] - S.u[1] * e[0]; if (Math.abs(den) < 0.05) return;
    const w = sub(p.A0, S.P0), t = (w[0] * e[1] - w[1] * e[0]) / den, s = (w[0] * S.u[1] - w[1] * S.u[0]) / den; if (s < -4000 || s > L + 4000) return;
    const x = t / c; if (x < F.box[0] - tol().ul || x > F.box[2] + tol().ul) return; const v = vSpan(F.members, Math.min(F.box[2] - 1, Math.max(F.box[0] + 1, x))); if (!v || Math.abs(S.z + v[0] - p.top) > 120) return;
    out.push({s, h: (S.w2 || 30) / Math.abs(den), tm: S.tm}); });
  M.set(p.i, out.sort((a, b) => a.s - b.s)); return trussOver(R, p); }
/* ZAVETROVACÍ VÄZNÍK W (2. 12., štandardný detail – SPP.zw, všetko OVERIŤ):
   zw|v = zvislý W medzi dvoma väzníkmi: jedno miesto na celý W (symbol v strede hore); konce = krajné zvislice, hostiteľ = kolmý väzník pri konci;
          nP = THT na zvislicu (každých SPP.zw.step výšky, min–max), nT = všetky THT na W (2·nP + horné), rank = poradie počtu THT (rovnaký počet = rovnaký typ F01/F02/F03)
   zw|s = šikmý / vodorovný (ležiaci) W: jedno miesto na každú skrutku – pás W pri líci väzníka (každých ≤ SPP.zw.span) alebo pás W na hornom páse väzníka (kríženie)
   gab = prvý W od štítu v rade (pod OSB) → dlhšia THT */
function zwContacts(R, stand, fr) { const Z = zwP(), isW = S => SPP.kv.noHost.test(S.tm || ''), out = [];
  const host = stand.filter(o => !o.F.brace && !isW(o.S) && o.F.members.length >= 2);
  const cen = host.reduce((a, o) => { const xm = (o.F.box[0] + o.F.box[2]) / 2 * (o.S.c || 1); return [a[0] + o.S.P0[0] + o.S.u[0] * xm, a[1] + o.S.P0[1] + o.S.u[1] * xm]; }, [0, 0]).map(v => v / Math.max(1, host.length));
  const ext = (P, f) => { const v = P.map(f); return [Math.min(...v), Math.max(...v)]; };
  // zvislý W
  stand.forEach(({S, k, F}) => { if (!isW(S) || !F.brace) return; const c = S.c || 1, u = [S.u[0], S.u[1]];
    const posts = F.members.filter(m => /Koncov|Svisl|Zvisl|vertik/i.test(m.kind || '')).map(m => { const [x0, x1] = ext(m.poly, q => q[0]), [z0, z1] = ext(m.poly, q => q[1]); return {x0, x1, z0, z1}; });
    const ends = [0, 1].map(j => { const x = j ? F.box[2] : F.box[0], E = [S.P0[0] + u[0] * x * c, S.P0[1] + u[1] * x * c]; let best = null;
      host.forEach(o => { if (Math.abs(dot2(o.S.u, u)) > 0.3) return; const rel = sub(E, o.S.P0), lat = dot2(rel, o.S.n), al = dot2(rel, o.S.u) / (o.S.c || 1);
        if (Math.abs(lat) > o.S.w2 + tol().end || al < o.F.box[0] - 20 || al > o.F.box[2] + 20) return; if (!best || Math.abs(lat) < Math.abs(best.lat)) best = {o, lat}; });
      const post = posts.filter(p => j ? F.box[2] - p.x1 < 30 : p.x0 - F.box[0] < 30).sort((a, b) => (b.z1 - b.z0) - (a.z1 - a.z0))[0];
      if (!best || !post) return null; const nP = Math.max(Z.min, Math.min(Z.max, Math.round((post.z1 - post.z0) / Z.step)));
      const H = F.members.filter(m => /Horn/.test(m.kind || '')), tv = H.length ? vSpan(H, (post.x0 + post.x1) / 2) : null;
      return {j, x, host: best.o.k, hostTm: best.o.S.tm, hw2: best.o.S.w2, post, nP, top: tv ? [tv[0], tv[1]] : null}; }).filter(Boolean);
    if (!ends.length) return; const xm = (F.box[0] + F.box[2]) / 2, at = [S.P0[0] + u[0] * xm * c, S.P0[1] + u[1] * xm * c, S.z + F.box[3]], f = fr([u[0], u[1], 0], at);
    const sg = dot2(sub(cen, at), f.Y) >= 0 ? 1 : -1, nT = ends.reduce((a, e) => a + e.nP + (e.top ? Z.top : 0), 0);
    out.push(Object.assign(f, {key: `zw:${k}`, kd: 'zw', sub: 'v', k, tm: S.tm, w2: S.w2, hB: 120, hw: 35, ends, nT, sg, ax: u, lc: dot2(at, [Math.abs(u[0]), Math.abs(u[1])]), ln: Math.round(dot2(at, [Math.abs(u[1]), Math.abs(u[0])]) / 1000)})); });
  // ležiaci (šikmý / vodorovný) W
  R.sol.forEach((S, k) => { if (!S.lie || !S.mx || !isW(S)) return; const {o, ex, ey, ez} = S.mx, W = v => [0, 1, 2].map(i => o[i] + v[0] * ex[i] + v[1] * ey[i] + v[2] * ez[i]);
    const eh = norm([ex[0], ex[1], 0]), yh = norm([ey[0], ey[1], 0]); 
    const ctr = W([(R.byMark[S.tm].box[0] + R.byMark[S.tm].box[2]) / 2, (R.byMark[S.tm].box[1] + R.byMark[S.tm].box[3]) / 2, 0]), lcW = dot2(ctr, [Math.abs(yh[0]), Math.abs(yh[1])]);
    /* pás z viacerých kusov (styk) = jeden pás: kusy s rovnakým druhom a polohou naprieč sa spoja */
    const CH = {}; S.members.forEach(m => { if (!/pás/i.test(m.kind || '') || !m.V || !m.V.length) return; const yy = m.V.map(v => v[1]), kk = m.kind + ':' + Math.round(Math.min(...yy) / 20) + ':' + Math.round(Math.max(...yy) / 20); (CH[kk] = CH[kk] || {kind: m.kind, V: []}).V.push(...m.V); });
    Object.values(CH).forEach((m, mi) => { const P = m.V.map(W), [s0, s1] = ext(P, p => dot2(p, eh)), [zl0, zl1] = ext(m.V, v => v[2]), [yl0, yl1] = ext(m.V, v => v[1]);
      const xl = ext(m.V, v => v[0]), mid = W([(xl[0] + xl[1]) / 2, (yl0 + yl1) / 2, (zl0 + zl1) / 2]), zAt = s => mid[2] + (s - dot2(mid, eh)) * (ex[2] / (Math.hypot(ex[0], ex[1]) || 1));
      host.forEach(h => { const H = h.S, hc = H.c || 1, par = Math.abs(dot2(H.u, eh));
        if (par > 0.97) {      /* pás pri líci väzníka: skrutka z vonkajšieho líca väzníka cez jeho pás do pásu W (vodorovne), každých ≤ span */
          const lats = [yl0, yl1].map(y => dot2(sub(W([(xl[0] + xl[1]) / 2, y, (zl0 + zl1) / 2]), H.P0), H.n)), li = Math.abs(lats[0]) < Math.abs(lats[1]) ? 0 : 1, lat = lats[li];
          if (Math.abs(lat) - H.w2 > Z.gapMax || Math.abs(lat) < H.w2 - 5) return; const Xh = lat > 0 ? [-H.n[0], -H.n[1], 0] : [H.n[0], H.n[1], 0];      /* smer od pásu W do väzníka */
          const al = s => { const p = [mid[0] + eh[0] * (s - dot2(mid, eh)), mid[1] + eh[1] * (s - dot2(mid, eh))]; return dot2(sub(p, H.P0), H.u) / hc; };
          const ins = s => { const a = al(s); return a >= h.F.box[0] && a <= h.F.box[2]; };
          let a = null, b = null; for (let s = s0; s <= s1; s += 50) if (ins(s)) { if (a == null) a = s; b = s; } if (a == null || b - a < 2 * Z.endOff) return;
          const L0 = b - a - 2 * Z.endOff, cnt = Math.max(2, Math.ceil(L0 / Z.span) + 1);
          for (let i = 0; i < cnt; i++) { const s = a + Z.endOff + L0 * i / (cnt - 1), xs = al(s), v = vSpan(h.F.members, Math.max(h.F.box[0] + 1, Math.min(h.F.box[2] - 1, xs))); if (!v) continue;
            const zc = zAt(s), z0 = Math.max(H.z + v[0], zc - (zl1 - zl0) / 2), z1 = Math.min(H.z + v[1], zc + (zl1 - zl0) / 2); if (z1 - z0 < 20) continue;
            const pl = [mid[0] + eh[0] * (s - dot2(mid, eh)), mid[1] + eh[1] * (s - dot2(mid, eh))], ll = dot2(sub(pl, H.P0), H.n), Pe = [pl[0] - H.n[0] * ll + Xh[0] * H.w2, pl[1] - H.n[1] * ll + Xh[1] * H.w2, (z0 + z1) / 2];      /* hlava na vonkajšom líci väzníka */
            out.push(Object.assign(fr(Xh, Pe), {key: `zw:${k}:${mi}:${h.k}:${i}`, kd: 'zw', sub: 's', k, tm: S.tm, host: H.tm, hostK: h.k, w2: H.w2, hB: 45, hw: 30, hd: 2 * H.w2, D: [-Xh[0], -Xh[1], 0], ax: yh, lc: lcW, wk: k})); } }
        else if (par < 0.3) {      /* pás na hornom páse väzníka (kríženie): 1 THT zhora do horného pásu */
          const den = eh[0] * H.n[0] + eh[1] * H.n[1]; if (Math.abs(den) < 1e-6) return; const t = dot2(sub(H.P0, mid), H.n) / den, p = [mid[0] + eh[0] * t, mid[1] + eh[1] * t], s = dot2(p, eh); if (s < s0 + 30 || s > s1 - 30) return;
          const xs = dot2(sub(p, H.P0), H.u) / hc; if (xs < h.F.box[0] || xs > h.F.box[2]) return; const v = vSpan(h.F.members, xs); if (!v) return; const zb = zAt(s) - (zl1 - zl0) / 2; if (Math.abs(zb - (H.z + v[1])) > 60) return;
          out.push(Object.assign(fr([H.u[0], H.u[1], 0], [p[0], p[1], zb + (zl1 - zl0)]), {key: `zw:${k}:${mi}:${h.k}:x`, kd: 'zw', sub: 's', k, tm: S.tm, host: H.tm, hostK: h.k, w2: H.w2, hB: 45, hw: 30, hd: zl1 - zl0, D: [0, 0, -1], ax: yh, lc: lcW, wk: k})); } }); }); });
  // prvý W od štítu v rade (pod OSB): krajný W v skupine (rovnaký druh, rovnaká os, zvislé aj rovnaký rad)
  const G = {}; out.forEach(c => { if (c.sub === 'v') return; const g = c.sub + ':' + (Math.abs(c.ax[0]) > Math.abs(c.ax[1]) ? 'x' : 'y') + ':' + (c.sub === 'v' ? c.ln : ''); (G[g] = G[g] || []).push(c); });
  Object.values(G).forEach(L => { const lo = Math.min(...L.map(c => c.lc)), hi = Math.max(...L.map(c => c.lc)); L.forEach(c => { c.gab = Math.abs(c.lc - lo) < 300 || Math.abs(c.lc - hi) < 300 ? 1 : 0; }); });
  const NS = [...new Set(out.filter(c => c.sub === 'v').map(c => c.nT))].sort((a, b) => a - b); out.forEach(c => { if (c.sub === 'v') c.rank = Math.min(2, NS.indexOf(c.nT)); });
  return out; }
export function contacts(R) {
  const TS = tolSig(); if (CC.has(R) && CC.get(R).sig === TS) return CC.get(R).out; const T_ = tol();
  const out = [], PL = platesOf(R), stand = R.sol.map((S, k) => ({S, k, F: R.byMark[S.tm] && geoOf(S, R.byMark[S.tm])})).filter(o => o.F && !o.S.lie && Math.abs(o.S.s || 0) < 1e-6 && Math.hypot(o.S.u[0], o.S.u[1]) > 0.5);
  const fr = (X, at) => { const Z = [0, 0, 1], Y = norm(cross(Z, X)); return {at, X, Y, Z}; };
  /* 13. 12. používateľ (Špeciálne → spojiť osi pomúrnic): koniec pomúrnice, ktorý sa hranou dotýka inej pomúrnice, má os predĺženú po os tej druhej (p.xa / p.xb, mm) */
  const PJ = [];
  PL.forEach(p => { const d = sub(p.B, p.A), L = Math.hypot(d[0], d[1]) || 1, e = [d[0] / L, d[1] / L]; p.xa = 0; p.xb = 0;
    [[p.A, -1], [p.B, 1]].forEach(([E, sg]) => PL.forEach(q => { if (q === p) return; const dq = sub(q.B, q.A), Lq = Math.hypot(dq[0], dq[1]) || 1, eq = [dq[0] / Lq, dq[1] / Lq];
      const r = sub(E, q.A), al = dot2(r, eq), lat = Math.abs(r[0] * eq[1] - r[1] * eq[0]); if (al < -q.hw - 5 || al > Lq + q.hw + 5 || lat > q.hw + p.hw + 5) return;      /* koniec p je pri páse q */
      const den = e[0] * eq[1] - e[1] * eq[0]; if (Math.abs(den) < 0.2) return; const w = sub(q.A, p.A), s = (w[0] * eq[1] - w[1] * eq[0]) / den, ex = sg > 0 ? s - L : -s;
      if (ex > 0 && ex <= q.hw + p.hw + T_.join) { if (sg > 0) p.xb = Math.max(p.xb, ex); else p.xa = Math.max(p.xa, ex); PJ.push([p.A[0] + e[0] * s, p.A[1] + e[1] * s, Math.max(p.hw, q.hw)]); } })); });
  JP.set(R, PJ); PXM.set(R, Object.fromEntries(PL.map(p => [p.i, [p.xa || 0, p.xb || 0]])));
  // ul: väzník na pomúrnici
  stand.forEach(({S, k, F}) => { if (F.brace || F.members.length < 2) return; const c = S.c || 1;
    PL.forEach(p => { const d = sub(p.B, p.A), L = Math.hypot(d[0], d[1]); if (L < 1) return; const e = [d[0] / L, d[1] / L], den = S.u[0] * e[1] - S.u[1] * e[0]; if (Math.abs(den) < 0.05) return;
      const w = sub(p.A, S.P0), t = (w[0] * e[1] - w[1] * e[0]) / den, s = (w[0] * S.u[1] - w[1] * S.u[0]) / den; if (s < -Math.max(p.hw, p.xa || 0) || s > L + Math.max(p.hw, p.xb || 0)) return; if (p.cuts.some(c => s > c[0] + 1 && s < c[1] - 1)) return;      /* nad medzerou pomúrnice nie je uloženie */
      const x = t / c; if (x < F.box[0] - T_.ul || x > F.box[2] + T_.ul) return; const v = vSpan(F.members, Math.min(F.box[2] - 1, Math.max(F.box[0] + 1, x))); if (!v) return;
      if (Math.abs(S.z + v[0] - p.top) > 120) return;
      const at = [S.P0[0] + S.u[0] * t, S.P0[1] + S.u[1] * t, p.top], f = fr([S.u[0], S.u[1], 0], at), end = x - F.box[0] < 600 || F.box[2] - x < 600;
      // skutočná šírka dreva v mieste uloženia (viacvrstvový väzník: na podpere môže byť len jedna vrstva – 25ZK046 V5) → stred a polovica šírky miesta
      let w2 = S.w2; if (S.mx) { const {o, ex, ey, ez} = S.mx, ys = []; S.members.forEach(m => m.V.forEach(v => { const w = [0, 1, 2].map(i => o[i] + v[0] * ex[i] + v[1] * ey[i] + v[2] * ez[i]), r = sub(w, at);
          if (Math.abs(dot2(r, f.X)) < p.hw + 30 && r[2] < 400) ys.push(dot2(r, f.Y)); }));
        if (ys.length) { const y0 = Math.min(...ys), y1 = Math.max(...ys); w2 = (y1 - y0) / 2; const cy = (y0 + y1) / 2; if (Math.abs(cy) > 0.5) { at[0] += f.Y[0] * cy; at[1] += f.Y[1] * cy; } } }
      const pc = p.pieces.find(q => s >= q.s0 - p.hw && s <= q.s1 + p.hw), pL = pc ? pc.s1 - pc.s0 : L;      /* dĺžka kusu pomúrnice pod väzníkom (krátke pomúrnice pod štítovým – 2. 12.) */
      out.push(Object.assign(f, {key: `ul:${k}:${p.i}`, kd: 'ul', k, tm: S.tm, w2, hB: chordH(F, x), hw: p.hw, he: Math.abs(dot2(S.u, e)) < 0.3 ? 'k' : 's', end, pL, hu: [e[0], e[1]], sP: s, pi: p.i,
        ax: s >= 0 && s <= L && x >= F.box[0] && x <= F.box[2], axJ: s >= -(p.xa || 0) && s <= L + (p.xb || 0) && x >= F.box[0] && x <= F.box[2]})); }); });      /* ax (13. 12.): osi sa naozaj pretínajú v dĺžke oboch prvkov (Spoje → Stretnutie) */
  // kotva medzi väzníkmi: c.mid = posun naprieč (os Y) do polovice medzery k susednému väzníku na tej istej pomúrnici (používateľ: „kotvu na stred medzi dvoma nosníkmi“)
  const byW = {}; out.filter(c => c.kd === 'ul').forEach(c => { const w = c.key.split(':')[2]; (byW[w] = byW[w] || []).push(c); });
  Object.values(byW).forEach(L => { const p = PL.find(q => q.i === +L[0].key.split(':')[2]); if (!p) return; const d = sub(p.B, p.A), l = Math.hypot(d[0], d[1]) || 1, e = [d[0] / l, d[1] / l];
    const sv = L.map(c => ({c, s: dot2(sub(c.at, p.A), e)})).sort((a, b) => a.s - b.s);
    sv.forEach((o, i) => { const nx = sv[i + 1], pv = sv[i - 1], sg = dot2(o.c.Y, e) >= 0 ? 1 : -1; let ds = nx && nx.s - o.s > 2 * (o.c.w2 || 22) + 60 ? (nx.s - o.s) / 2 : pv && o.s - pv.s > 2 * (o.c.w2 || 22) + 60 ? -(o.s - pv.s) / 2 : null;
      if (ds != null && Math.abs(ds) > 900) ds = Math.sign(ds) * 500; if (ds != null) o.c.mid = Math.round(ds * sg);
      // kotva po OSI POMÚRNICE (aj pri šikmom nárožnom väzníku), najďalej 80 mm od konca pomúrnice → posun v ráme miesta (midXY)
      if (ds != null) { const t = Math.max(80, Math.min(l - 80, o.s + ds)), M = [p.A[0] + e[0] * t, p.A[1] + e[1] * t], r = [M[0] - o.c.at[0], M[1] - o.c.at[1]]; o.c.midXY = [Math.round(r[0] * o.c.X[0] + r[1] * o.c.X[1]), Math.round(r[0] * o.c.Y[0] + r[1] * o.c.Y[1])]; } }); });
  // vv: koniec väzníka na inom väzníku (námetok na nosnom, nárožák…)
  stand.forEach(({S, k, F}) => { if (SPP.kv.noHost.test(S.tm || '')) return;      /* zavetrovací väzník (W) ani neleží na inom so spojom (2. 12.: bez krokvovej spojky aj uholníka) */ const c = S.c || 1;
    [0, 1].forEach(j => { const DB = F.members.filter(m => /Doln/.test(m.kind || '')).flatMap(m => m.poly.map(q => q[0])), xb = DB.length ? (j ? Math.max(...DB) : Math.min(...DB)) : null;
      /* koniec námetku = koniec obrysu; keď horný pás prečnieva cez nosník (námetok sa oň opiera – 1. 12.: námetky na prvom valbovom nosníku chýbali), skúsi sa aj koniec spodného pásu */
      const ends = [j ? F.box[2] : F.box[0]]; if (xb != null && Math.abs(xb - ends[0]) > 30) ends.push(xb);
      ends.forEach((x, ei) => { const E = [S.P0[0] + S.u[0] * x * c, S.P0[1] + S.u[1] * x * c];
      stand.forEach(o => { if (SPP.kv.noHost.test(o.S.tm || '')) return;      /* na zavetrovací vertikálny väzník (W) sa nič neukladá ani nespája – ani uholník dole (2. 12.) */ if (o.k === k || Math.abs(dot2(o.S.u, S.u)) > 0.97 || out.some(q => q.key === `vv:${k}:${j}:${o.k}`)) return;
        const oc = o.S.c || 1, pf = [o.F.box[0], o.F.box[2]].some(xx => Math.hypot(o.S.P0[0] + o.S.u[0] * xx * oc - E[0], o.S.P0[1] + o.S.u[1] * xx * oc - E[1]) < 150);      /* aj druhý prvok končí v tom istom bode = pravdepodobne partner, nie hostiteľ (1. 12.: 2 spoje na jednom konci = 4 THT v páse) */ const H = o.S, rel = sub(E, H.P0), lat = dot2(rel, H.n), al = dot2(rel, H.u) / (H.c || 1);
        if (Math.abs(lat) > H.w2 + T_.end || al < o.F.box[0] - 20 || al > o.F.box[2] + 20) return;
        const v = vSpan(F.members, j ? x - 30 : x + 30); if (!v) return; const at = [E[0], E[1], S.z + v[0]], X = j ? [S.u[0], S.u[1], 0] : [-S.u[0], -S.u[1], 0];
        const dn = S.u[0] * H.u[1] - S.u[1] * H.u[0], sg = Math.abs(dn) > 1e-6 ? -((E[0] - H.P0[0]) * S.u[1] - (E[1] - H.P0[1]) * S.u[0]) / dn / (H.c || 1) : al;      /* 13. 12.: opravené znamienko (osi K × NK sa „nestretli“) */      /* kde os prvku pretne os hostiteľa */
        out.push(Object.assign(fr(X, at), {key: `vv:${k}:${j}:${o.k}`, kd: 'vv', ph: pf, lat: Math.abs(lat), k, tm: S.tm, host: o.S.tm, w2: S.w2, hB: chordH(F, j ? x - 30 : x + 30), hw: H.w2, end: true, ax: sg >= o.F.box[0] && sg <= o.F.box[2], hu: [H.u[0], H.u[1]]}, ei ? {bEnd: 1} : {}));
        // horný pás námetku (pre detaily „horný pás“ / „spodný aj horný“): výška spodku horného pásu nad miestom (zT) a jeho výška (hT) – ten istý uzol, ako na pôvodnom výkrese
        { const xx = j ? x - 30 : x + 30, hT = topH(F, xx), hBo = chordH(F, xx), c0 = out[out.length - 1]; if (v[1] - v[0] > hBo + hT + 20) { c0.zT = Math.round(v[1] - v[0] - hT); c0.hT = hT; } } }); }); }); });
  // zv: zavetrenie cez rovinu väzníka
  (R.pmr.layout.braces || []).forEach((q, bi) => { if (q.del) return; const d = sub(q.b, q.a); const bk = braceKind(R, q);
    stand.forEach(({S, k, F}) => { if (F.brace) return; const den = d[0] * S.n[0] + d[1] * S.n[1]; if (Math.abs(den) < 1e-6) return; const t = ((S.P0[0] - q.a[0]) * S.n[0] + (S.P0[1] - q.a[1]) * S.n[1]) / den; if (t < -0.01 || t > 1.01) return;
      const P = [q.a[0] + d[0] * t, q.a[1] + d[1] * t, q.a[2] + d[2] * t], x = dot2(sub(P, S.P0), S.u) / (S.c || 1); if (x < F.box[0] - 30 || x > F.box[2] + 30) return;
      out.push(Object.assign(fr([S.u[0], S.u[1], 0], P), {key: `zv:${bi}:${k}`, kd: 'zv', k, tm: S.tm, bk, w2: S.w2, hB: Math.min(q.w, q.h), hw: Math.max(q.w, q.h) / 2, bd: norm(d)})); }); });
  // koniec prvku s viacerými „hostiteľmi“: ak má aj skutočného hostiteľa, partner (prvok končiaci v tom istom bode) sa zahodí; inak ostane (jediné uloženie)
  { const byEnd = {}; out.forEach(c => { if (c.kd === 'vv') { const e = c.key.split(':').slice(0, 3).join(':') + (c.bEnd ? 'b' : ''); (byEnd[e] = byEnd[e] || []).push(c);      /* spodný pás pri nosníku a horný pás na inom prvku = dve rôzne uloženia (1. 12.: N5 – na jednej strane uholník bol, na druhej nie) */ } });
    const drop = new Set(); Object.values(byEnd).forEach(L => { if (L.length < 2) return; const pool = L.some(c => !c.ph) ? L.filter(c => !c.ph) : L, keep = pool.slice().sort((a, b) => (a.lat || 0) - (b.lat || 0))[0]; L.forEach(c => { if (c !== keep) drop.add(c); }); });      /* JEDEN koniec = JEDNO uloženie: skutočný hostiteľ, ktorého os je najbližšie ku koncu (1. 12.: na rohu pomúrnice 2 hostitelia → 4 THT) */
    if (drop.size) { const keep = out.filter(c => !drop.has(c)); out.length = 0; keep.forEach(c => out.push(c)); } }
  // kv: KROKVA NA VÄZNÍKU (1. 12.) – samostatná krokva (jeden prvok) leží na hornom páse väzníka v mieste krížení; krokvová spojka STRIEDAVO ľavá / pravá
  // (pri jednej krokve: 1. väzník ľavá, 2. pravá, 3. ľavá…) – c.idx = poradie krížení pozdĺž krokvy
  { const KK = stand.filter(o => o.F.members.length === 1), TT = stand.filter(o => !o.F.brace && o.F.members.length >= 2), byK = {};
    KK.forEach(K => { const cK = K.S.c || 1;
      TT.forEach(T => { if (SPP.kv.noHost.test(T.S.tm || '')) return;      /* zavetrovací vertikálny väzník (W) sa s krokvou nespája (2. 12., 25ZK050) */ const cT = T.S.c || 1, den = K.S.u[0] * T.S.u[1] - K.S.u[1] * T.S.u[0]; if (Math.abs(den) < 0.2) return;
        const w = sub(T.S.P0, K.S.P0), sK = (w[0] * T.S.u[1] - w[1] * T.S.u[0]) / den, sT = (w[0] * K.S.u[1] - w[1] * K.S.u[0]) / den, xk = sK / cK, xt = sT / cT;
        if (xk < K.F.box[0] + T_.kv || xk > K.F.box[2] - T_.kv || xt < T.F.box[0] || xt > T.F.box[2]) return;
        const vk = vSpan(K.F.members, xk), vt = vSpan(T.F.members.filter(m => /Horn/.test(m.kind || '')).length ? T.F.members.filter(m => /Horn/.test(m.kind || '')) : T.F.members, xt); if (!vk || !vt) return;
        const zK = K.S.z + vk[0], zT = T.S.z + vt[1]; if (Math.abs(zK - zT) > 80) return;
        const at = [K.S.P0[0] + K.S.u[0] * sK, K.S.P0[1] + K.S.u[1] * sK, zT], f = fr([K.S.u[0], K.S.u[1], 0], at);
        const c = Object.assign(f, {key: `kv:${K.k}:${T.k}`, kd: 'kv', k: K.k, tm: K.S.tm, host: T.S.tm, hostK: T.k, w2: K.S.w2, w2T: T.S.w2, nT: [T.S.n[0], T.S.n[1], 0], uT: [T.S.u[0], T.S.u[1], 0], hu: [T.S.u[0], T.S.u[1]], xk, hB: 120});
        out.push(c); (byK[K.k] = byK[K.k] || []).push(c); }); });
    Object.values(byK).forEach(L => L.sort((a, b) => a.xk - b.xk).forEach((c, i) => { c.idx = i; c.lr = i % 2 ? 'P' : 'L'; })); }
  { const ZW = zwContacts(R, stand, fr), Z = zwP(), m = {}; ZW.forEach(c => { out.push(c); if (c.sub !== 'v') return; const id = 'F0' + (1 + (c.rank || 0))      /* 12. 12. používateľ: v knižnici len F01, vo výkrese sa číslo dá samo podľa počtu THT */, nU = c.ends.length;      /* zvislý W nie je pod OSB – vždy Ø6×120 (Ø6×180 by prešla cez V o 65 mm) */
      m[id] = {it: [{pr: Z.tht, n: c.nT}, {pr: Z.uhol, n: nU}, {pr: 'KONVEX4-40', n: 2 * Z.kl * nU}], sk: `zvislý zavetrovací väzník – ${c.nT}× THT + ${nU}× KPL 4`}; }); setZwTy(m); }
  CC.set(R, {sig: TS, out}); return out;
}
/* 13. 12. používateľ: PREDĹŽENÁ OS – prvky, ktoré sa v pôdoryse nespájajú, ale ich osi by sa po predĺžení (najviac maxL mm) pretli
   (napr. dva námetky pri nárožáku). Vráti miesta v priesečníku osí; dvojice, ktoré už spoj majú, sa vynechajú. */
/* 13. 12. používateľ (Špeciálne → spodný pás): os prvku, ktorý končí na inom (vv, predĺžená os), cestou od svojho druhého konca k bodu spoja
   pretne iný väzník (napr. prvý valbový) → spodný pás tam skončil, k nosnému prvku ide len horný pás. Len z osí v pôdoryse. */
const BLC = new WeakMap();
export function lowBlocked(R, c) { if (!R || !R.sol || !(c.kd === 'vv' || c.kd === 'xa')) return false; const TS = tolSig(); let M = BLC.get(R); if (!M || M.__s !== TS) { BLC.set(R, M = new Map()); M.__s = TS; } if (M.has(c.key)) return M.get(c.key);
  const ks = c.key.split(':'), k = +ks[1], hk = c.kd === 'vv' ? +ks[3] : +ks[2], S = R.sol[k], F = S && R.byMark[S.tm] && geoOf(S, R.byMark[S.tm]); if (!F) { M.set(c.key, false); return false; }
  const cs = S.c || 1, xj = ((c.at[0] - S.P0[0]) * S.u[0] + (c.at[1] - S.P0[1]) * S.u[1]) / (Math.hypot(S.u[0], S.u[1]) ** 2) / cs, far = Math.abs(xj - F.box[0]) > Math.abs(xj - F.box[2]) ? F.box[0] : F.box[2];
  const lo = Math.min(far, xj), hi = Math.max(far, xj);
  const hit = R.sol.some((O, ok) => { if (ok === k || ok === hk || O.lie || Math.abs(O.s || 0) > 1e-6) return false; const G = R.byMark[O.tm] && geoOf(O, R.byMark[O.tm]); if (!G || G.brace || G.members.length < 2) return false;
    const D = S.u[0] * O.u[1] - S.u[1] * O.u[0]; if (Math.abs(D) / (Math.hypot(S.u[0], S.u[1]) * Math.hypot(O.u[0], O.u[1]) || 1) < 0.2) return false;
    const w = [O.P0[0] - S.P0[0], O.P0[1] - S.P0[1]], ta = (w[0] * O.u[1] - w[1] * O.u[0]) / D, tb = (w[0] * S.u[1] - w[1] * S.u[0]) / D, xa = ta / cs, xb = tb / (O.c || 1);
    const TL = tol().low; return xa > lo + TL && xa < hi - TL && xb >= G.box[0] && xb <= G.box[2]; });
  M.set(c.key, hit); return hit; }
/* bod, kde sa spojili osi dvoch pomúrnic [x, y, polomer] (Špeciálne → jeden spoj v tom bode) */
const JP = new WeakMap();
const PXM = new WeakMap();
/* predĺženie osi pomúrnice na koncoch, ktoré sa dotýkajú inej pomúrnice {i: [xa, xb]} (Špeciálne → spojiť osi) */
export const joinExt = R => { if (!R || !R.sol) return {}; contacts(R); return PXM.get(R) || {}; };
export const joinPts = R => { if (!R || !R.sol) return []; contacts(R); return JP.get(R) || []; };
const XC = new WeakMap();
export function extCross(R, maxL) {
  if (!R || !R.sol || !(maxL > 0)) return []; const TS = tolSig(); let M = XC.get(R); if (!M || M.__s !== TS) XC.set(R, M = {__s: TS}); if (M[maxL]) return M[maxL];
  const st = R.sol.map((S, k) => ({S, k, F: R.byMark[S.tm] && geoOf(S, R.byMark[S.tm])})).filter(o => o.F && !o.F.brace && !o.S.lie && Math.abs(o.S.s || 0) < 1e-6 && Math.hypot(o.S.u[0], o.S.u[1]) > 0.5);
  const C = contacts(R), has = new Set(C.map(c => c.kd === 'vv' ? [c.k, +c.key.split(':')[3]].sort().join('-') : c.kd === 'kv' ? [c.k, c.hostK].sort().join('-') : '').filter(Boolean)), out = [];
  for (let i = 0; i < st.length; i++) for (let j = i + 1; j < st.length; j++) { const A = st[i], B = st[j];
    if (has.has([A.k, B.k].sort().join('-'))) continue;
    const ua = A.S.u, ub = B.S.u, la = Math.hypot(ua[0], ua[1]), lb = Math.hypot(ub[0], ub[1]), den = (ua[0] * ub[1] - ua[1] * ub[0]) / la / lb; if (Math.abs(den) < 0.2) continue;
    const w = [B.S.P0[0] - A.S.P0[0], B.S.P0[1] - A.S.P0[1]], D = ua[0] * ub[1] - ua[1] * ub[0], ta = (w[0] * ub[1] - w[1] * ub[0]) / D, tb = (w[0] * ua[1] - w[1] * ua[0]) / D;
    const ca = A.S.c || 1, cb = B.S.c || 1, xa = ta / ca, xb = tb / cb;
    const da = Math.max(0, A.F.box[0] - xa, xa - A.F.box[2]) * ca * la, db = Math.max(0, B.F.box[0] - xb, xb - B.F.box[2]) * cb * lb;
    if (!da && !db) continue; if (Math.max(da, db) > maxL || Math.min(da, db) > tol().ext) continue;      /* predlžuje sa len jeden prvok, druhý musí bod obsahovať */
    const E = da >= db ? A : B, H = E === A ? B : A, at = [A.S.P0[0] + ua[0] * ta, A.S.P0[1] + ua[1] * ta, Math.max(A.S.z || 0, B.S.z || 0)], le = Math.hypot(E.S.u[0], E.S.u[1]), sx = (E === A ? xa : xb) > E.F.box[2] ? 1 : -1, X = [sx * E.S.u[0] / le, sx * E.S.u[1] / le, 0];      /* X = od prvku k priesečníku (smer osi pri natočení) */
    out.push({key: `xa:${E.k}:${H.k}`, kd: 'xa', syn: 1, d: Math.round(Math.max(da, db)), k: E.k, tm: E.S.tm, host: H.S.tm, at, X, Y: [-X[1], X[0], 0], Z: [0, 0, 1], ax: true, end: true, hu: [H.S.u[0], H.S.u[1]]}); }
  M[maxL] = out; return out; }
// „rovnaké miesto“ (Shift+klik): rovnaký druh, rovnaký typ väzníka, rovnaký vzťah
export const sameKey = c => c.kd === 'ul' ? `ul|${c.tm}|${c.end ? 'e' : 'm'}|${c.he}` : c.kd === 'vv' ? `vv|${c.tm}|${c.host}` : `zv|${c.tm}|${c.bk}`;

// ------------------------------------------------------------------ 3D kusy spoja (v ráme miesta; mm → m)
const PO = {polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4};      // kovanie vždy nad plochou dreva (bez blikania)
// vylisované písmo na kovaní (KPL 4): kreslené na plátno – reliéf cez svetlo/tieň, priehľadné pozadie
const MARKT = {}, markTex = (k) => { if (MARKT[k]) return MARKT[k]; const cv = document.createElement('canvas'); cv.width = 600; cv.height = 160; const x = cv.getContext('2d');
  const emb = (fn) => { [[2, 2, 'rgba(38,46,54,.55)'], [-1.5, -1.5, 'rgba(255,255,255,.85)'], [0, 0, '#D3DAE0']].forEach(([dx, dy, c]) => { x.save(); x.translate(dx, dy); x.fillStyle = c; x.strokeStyle = c; fn(); x.restore(); }); };
  const F = (w, sz) => `${w} ${sz}px "Geist", "Arial", sans-serif`;
  if (k === 'A') { emb(() => { x.lineWidth = 5; x.beginPath(); x.roundRect(8, 8, 584, 144, 26); x.stroke(); });
    emb(() => { x.font = F(800, 64); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('DMX SYSTEM', 300, 52); x.font = F(700, 54); x.fillText('KPL 4', 300, 114); }); }
  else if (k === 'C') { x.font = F(800, 92); x.textAlign = 'center'; x.textBaseline = 'middle'; [[2, 2, 'rgba(255,255,255,.55)'], [0, 0, 'rgba(40,46,52,.75)']].forEach(([dx, dy, c]) => { x.fillStyle = c; x.fillText('PBK M12×180', 300 + dx, 82 + dy); }); }
  else { emb(() => { x.font = F(800, 74); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('CE  1488', 300, 54); x.font = F(600, 44); x.fillText('70×70×55×2,0', 300, 120); }); }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return (MARKT[k] = t); };
const markMat = k => () => new THREE.MeshStandardMaterial({map: markTex(k), transparent: true, depthWrite: false, side: THREE.DoubleSide, metalness: 0.3, roughness: 0.4, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8});
const MAT = {yz: () => new THREE.MeshStandardMaterial(Object.assign({color: 0xD8C890, metalness: 0.3, roughness: 0.42}, PO)), dark: () => new THREE.MeshBasicMaterial({color: 0x2B2418}), brass: () => new THREE.MeshStandardMaterial(Object.assign({color: 0xD4B456, metalness: 0.35, roughness: 0.35}, PO)), chem: () => new THREE.MeshStandardMaterial(Object.assign({color: 0x8E9A6A, roughness: 0.9, transparent: true, opacity: 0.55}, PO)), zinc: () => new THREE.MeshStandardMaterial(Object.assign({color: 0xB9C2CA, metalness: 0.5, roughness: 0.5, envMapIntensity: 0.8}, PO)), steel: () => new THREE.MeshStandardMaterial(Object.assign({color: 0xA3ACB3, metalness: 0.6, roughness: 0.4, envMapIntensity: 0.9}, PO)),
  nail: () => new THREE.MeshStandardMaterial(Object.assign({color: 0x5E666E, metalness: 0.6, roughness: 0.38, envMapIntensity: 0.9}, PO)),      /* tmavšia oceľová sivá – klince sa odlíšia od zinkových tvaroviek (1. 12.) */
  markA: markMat('A'), markB: markMat('B'), markC: markMat('C'),
  hl: () => new THREE.MeshStandardMaterial(Object.assign({color: 0xB8475E, metalness: 0.3, roughness: 0.45, emissive: 0x3A0F18}, PO)), bad: () => new THREE.MeshStandardMaterial(Object.assign({color: 0xC62828, metalness: 0.2, roughness: 0.5}, PO))};
function rod(d, l, p, dir) { const g = new THREE.CylinderGeometry(d / 2, d / 2, l, 10); g.rotateX(Math.PI / 2); return orient(g, p, dir, l / 2); }
function disc(D, t, p, dir, six) { const g = new THREE.CylinderGeometry(D / 2, D / 2, t, six ? 6 : 16); g.rotateX(Math.PI / 2); return orient(g, p, dir, t / 2); }
function orient(g, p, dir, off) { const Z = new THREE.Vector3(...dir).normalize(), ref = Math.abs(Z.z) < 0.9 ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(1, 0, 0), X = new THREE.Vector3().crossVectors(ref, Z).normalize(), Y = new THREE.Vector3().crossVectors(Z, X);
  g.applyMatrix4(new THREE.Matrix4().makeBasis(X, Y, Z)); g.translate(p[0] + Z.x * off, p[1] + Z.y * off, p[2] + Z.z * off); return g; }
const box = (x0, x1, y0, y1, z0, z1) => { const g = new THREE.BoxGeometry(Math.max(0.5, x1 - x0), Math.max(0.5, y1 - y0), Math.max(0.5, z1 - z0)); g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); return g; };

// kusy typu v mieste c (lokálne mm): {g: geometria, m: 'zinc' | 'steel'}
export function pieces(c, ty, L) {
  const out = [], it = (ty.it || []).map(q => ({q, p: L.pr[q.pr]})).filter(o => o.p), w2 = c.w2 || 22.5, hB = c.hB || 120, G = ty.g;
  const has = k => it.find(o => o.p.k === k), pod = it.find(o => o.p.k === 'pod'), mat = it.find(o => o.p.k === 'mat');
  let side = 0;
  it.forEach(({q, p}) => { const n = Math.max(0, Math.min(40, q.n || 0));
    if (p.k === 'tht' || p.k === 'skr' || p.k === 'klin' && n <= 4) {
      for (let i = 0; i < n; i++) { const row = n > 2 ? (i % 2 ? -1 : 1) * Math.min(w2 * 0.45, 10) : 0, x = ((n > 2 ? Math.floor(i / 2) : i) - ((n > 2 ? Math.ceil(n / 2) : n) - 1) / 2) * Math.max(25, p.d * 5);
        if (c.kd === 'zv') { const y0 = -(w2 + (c.hB || 30)); out.push({g: rod(p.d, p.l, [x, y0 + 2, 0], [0, 1, 0]), m: 'steel'}); out.push({g: disc(p.d * 2.4, 2.5, [x, y0, 0], [0, -1, 0]), m: 'steel'}); continue; }
        const top = c.kd === 'vv' ? hB : hB; out.push({g: rod(p.d, p.l, [x, row, top - p.l], [0, 0, 1]), m: 'steel'}); out.push({g: disc(p.d * (p.k === 'skr' ? 1.8 : 2.4), p.k === 'skr' ? p.d * 0.65 : 2.5, [x, row, top], [0, 0, 1], p.k === 'skr'), m: 'steel'}); } }
    else if (p.k === 'kotva' || p.k === 'tyc' || p.k === 'hmoz') { if (p.k === 'hmoz' && has('tyc')) return;
      for (let i = 0; i < n; i++) { const y = (c.hw || 72) + 0 + (has('tyc') || p.k === 'kotva' ? 0 : 0), x = (i - (n - 1) / 2) * 60, yy = c.kd === 'ul' ? (c.mid != null ? c.mid : w2 + 160) : 0, l = p.k === 'tyc' ? 400 : p.l, pz = c.kd === 'ul' ? 0 : hB; void y;
        out.push({g: rod(p.d, l, [x, yy, pz + p.d * 1.8 - l], [0, 0, 1]), m: 'steel'});
        if (pod) out.push({g: disc(pod.p.w || p.d * 3, 3, [x, yy, pz], [0, 0, 1]), m: 'zinc'});
        if (mat || p.k === 'kotva') out.push({g: disc(p.d * 1.75, p.d * 0.8, [x, yy, pz + 3], [0, 0, 1], true), m: 'steel'}); } }
    else if (p.k === 'uhol' || p.k === 'spojka') { const a = p.a || 70, b = p.b || 70, w = p.w || 55, t = p.t || 2;
      for (let i = 0; i < n; i++) { const sg = (side++ % 2) ? -1 : 1, x = (Math.floor(i / 2) - (Math.ceil(n / 2) - 1) / 2) * (w + 30), yf = sg * w2;
        if (c.kd === 'ul') { out.push({g: box(x - w / 2, x + w / 2, sg > 0 ? yf : yf - t, sg > 0 ? yf + t : yf, 0, a), m: 'zinc'}); out.push({g: box(x - w / 2, x + w / 2, sg > 0 ? yf : yf - b, sg > 0 ? yf + b : yf, 0, t), m: 'zinc'}); }
        else { out.push({g: box(x - w / 2, x + w / 2, sg > 0 ? yf : yf - t, sg > 0 ? yf + t : yf, 0, a), m: 'zinc'}); out.push({g: box(-t, b, sg > 0 ? yf : yf - t, sg > 0 ? yf + t : yf, 0, w), m: 'zinc'}); } } }
    else if (p.k === 'pas') { const w = p.w || 40, t = p.t || 2;
      for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * (w + 40);
        out.push({g: box(x - w / 2, x + w / 2, -w2 - t, -w2, 0, hB), m: 'zinc'}); out.push({g: box(x - w / 2, x + w / 2, -w2 - t, w2 + t, hB, hB + t), m: 'zinc'}); out.push({g: box(x - w / 2, x + w / 2, w2, w2 + t, 0, hB), m: 'zinc'});
        out.push({g: box(x - w / 2, x + w / 2, -w2 - 70, -w2, 0, t), m: 'zinc'}); out.push({g: box(x - w / 2, x + w / 2, w2, w2 + 70, 0, t), m: 'zinc'}); } }
    else if (p.k === 'strm') { const w = Math.max(p.w || 50, 2 * w2), h = p.h || 135, t = p.t || 2;
      for (let i = 0; i < n; i++) { out.push({g: box(-60, 0, -w / 2 - t, -w / 2, 0, h), m: 'zinc'}); out.push({g: box(-60, 0, w / 2, w / 2 + t, 0, h), m: 'zinc'}); out.push({g: box(-60, 0, -w / 2 - t, w / 2 + t, -t, 0), m: 'zinc'}); } }
    else if (p.k === 'patka') { for (let i = 0; i < n; i++) out.push({g: box(-(p.w || 140) / 2, (p.w || 140) / 2, -(p.w || 140) / 2 + i * 0, (p.w || 140) / 2, -(p.t || 4), 0), m: 'steel'}); } });
  void G; return out;
}
// kusy → svet (m): rám miesta

export {MAT};

// ------------------------------------------------------------------ výpis (montáž: typ × počet; sklad: súčty prostriedkov)
// rezerva kotiev na styky pomúrníc (styky nepoznáme – reže sa na stavbe): Σ dĺžka pomúrníc / 5 m × 2 (odporúčanie zo stavby, používateľ 30. 11.)
function pomRezerva(R, SP) { const t = 'A01'; if (!R || !(SP.list || []).some(s => s.t === t)) return null; const Ltot = platesOf(R).reduce((a, p) => a + p.pieces.reduce((b, q) => b + q.s1 - q.s0, 0), 0); if (!Ltot) return null;
  return {t, n: Math.ceil(Ltot / 5000) * 2, L: Ltot}; }
export function vypis(SP, L, R) { const RZ = pomRezerva(R, SP);
  const cnt = {}, loose = {}; (SP.list || []).forEach(s => { if (s.pr) { if (!s.sub) { const k = Math.max(1, Math.round(+((s.rn || [])[0]) || 1)) * Math.max(1, Math.round(+((s.rn || [])[1]) || 1)), p = L.pr[s.pr]; loose[s.pr] = (loose[s.pr] || 0) + k; (s.acc || []).forEach(a => { loose[a.pr] = (loose[a.pr] || 0) + (a.n || 1) * k; });
      if (p && (p.k === 'uhol' || p.k === 'spojka')) { const kp = Object.values(L.pr).find(x => x.k === 'klin'), kl = s.kl != null ? s.kl : 4; if (kp && kl) loose[kp.id] = (loose[kp.id] || 0) + kl * 2 * k; } } return; } cnt[s.t] = (cnt[s.t] || 0) + (s.n || 1) * (s.lv ? 0.5 : 1); });
  const mont = Object.entries(cnt).map(([t, n]) => ({t, n, ty: L.ty[t]})).sort((a, b) => a.t.localeCompare(b.t, 'sk', {numeric: true}));
  if (RZ && L.ty[RZ.t]) { const i = mont.findIndex(r => r.t === RZ.t); mont.splice(i + 1, 0, {t: RZ.t, n: RZ.n, ty: L.ty[RZ.t], rez: RZ}); }
  const sk = {}; mont.forEach(r => (r.ty ? r.ty.it : []).forEach(q => { const p = L.pr[q.pr]; if (!p) return; sk[q.pr] = sk[q.pr] || {p, n: 0}; sk[q.pr].n += q.n * r.n; }));
  Object.entries(loose).forEach(([id, n]) => { const p = L.pr[id]; if (!p) return; sk[id] = sk[id] || {p, n: 0}; sk[id].n += n; });
  /* 11. 12. používateľ: „krokvová spojka je vždy ľavá alebo pravá – vo výkrese jedna neutrálna, vo výpise polovica ľavých a polovica pravých“ (20 → 10 + 10; nepárny počet: o jednu viac ľavých) */
  /* 12. 12.: aj E03 (LK, pol napol) – všetky krokvové spojky spolu: polovica LK 1 ľavých, polovica LK 2 pravých (nepárne = o jednu viac ľavých) */
  { const g = sk['SPOJKA05-31'], pl = L.pr['SPOJKA05-31L'], pp = L.pr['SPOJKA05-31P'], N = (g ? g.n : 0) + (sk['SPOJKA05-31L'] ? sk['SPOJKA05-31L'].n : 0) + (sk['SPOJKA05-31P'] ? sk['SPOJKA05-31P'].n : 0);
    if (N && pl && pp) { const nl = Math.ceil(N / 2), np = N - nl; delete sk['SPOJKA05-31']; delete sk['SPOJKA05-31L']; delete sk['SPOJKA05-31P']; if (nl) sk['SPOJKA05-31L'] = {p: pl, n: nl}; if (np) sk['SPOJKA05-31P'] = {p: pp, n: np}; } }
  const rows = Object.values(sk).sort((a, b) => a.p.g.localeCompare(b.p.g) || a.p.sk.localeCompare(b.p.sk, 'sk', {numeric: true}));
  const konv = rows.filter(r => /konvex/i.test(r.p.sk)).reduce((a, r) => a + r.n, 0);
  return {mont, loose: Object.entries(loose).map(([id, n]) => ({p: L.pr[id], id, n})).filter(r => r.p), rows, plyn: konv ? Math.ceil(konv / 1250) : 0, konv};
}
