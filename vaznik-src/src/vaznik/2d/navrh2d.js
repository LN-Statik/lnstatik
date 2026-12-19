// ================================================================== NÁVRH SYMBOLOV V 2D Z MIEST SPOJOV (12. 12. 2026)
// Používateľ: „ak položíš nejaký spoj, musíš vedieť prečo to tam je a musí to mať fixnú polohu… nie že o 200 mm ďalej neosadím, lebo tam už je“.
// Každé miesto z modelu (contacts) → situácia (miesta.js) → detail(y) podľa schválených pravidiel (rovnaké ako v 3D) → symbol na pevnej polohe (SPP.sym2d).
// Symbol nesie kľúč miesta (key) a dôvod (why): „už tam je“ = ten istý kľúč a detail, nie vzdialenosť.
import {contacts, extCross, joinPts, lowBlocked, platesOf, joinExt, tol, zwOn} from '../spoje/spoje.js';
import {situacie} from '../spoje/miesta.js';
import {ruleFor, zwTypeOf} from '../spoje/paleta.js';
import {getR2d, getS2d, getKr, getSt, getAoff, getRo, getSp, getCmb, getSg} from '../spoje/spkat.js';
import {SPP} from '../spoje/spravidla.js';
import {toWorld} from '../3d/geom3d.js';
import {lib} from '../spoje/spkat.js';

// situácie bez symbolu vo výkrese: zavetrenie sa pribíja (126 miest na 26ZK153, používateľ tam nič nekreslí); vv|o = spoj je na druhom kuse (námetku)
const BEZ = new Set(['zv', 'vv|o', 'vv|pnv2']);
export const SIT_N = {'ul|m': 'väzník na pomúrnici – stredná podpora', 'ul|e': 'väzník na pomúrnici – koncová podpora', 'ul|s': 'šikmý väzník na pomúrnici (nárožák, roh)', 'ul|k': 'krátka pomúrnica',
  'vv|r': 'rohový námetok na nárožáku (dvojica z oboch strán)', 'vv|v': 'kus opretý o valbový väzník', 'vv|k': 'kus kolmo na inom kuse', 'vv|s': 'kus šikmo na inom kuse', 'vv|pn': 'nárožák na valbovom väzníku',
  'vv|pnv': 'vrchol nárožáka na väzníku', 'vv|nk': 'nárožná krokva opretá o valbový väzník', 'vv|knk': 'krokva na nárožnej krokve', 'vv|nknk': 'nárožné krokvy vo vrchole',
  kv: 'krokva na väzníku (krokvová spojka)', 'kv|nk': 'nárožná krokva na väzníku', 'zw|v': 'zvislý zavetrovací väzník', 'zw|s': 'šikmý / ležiaci zavetrovací väzník'};
const deg = a => a * 180 / Math.PI;

/* R = model strechy; vráti [{n, x, y, r, m, key, k, why}] */
/* 13. 12. používateľ: Kríženie – prvky (predpony) a dvojica prvkov v mieste spoja; platí pre všetky spoje */
export const KR_E = [['POM', 'pomúrnica'], ['V', 'väzník'], ['N', 'námetok'], ['PN', 'nárožák'], ['K', 'krokva'], ['NK', 'nárožná krokva'], ['UK', 'úžlabová krokva'], ['W', 'zavetrovací väzník'], ['O', 'okapová fošňa'], ['T', 'plochý väzník'], ['GL', 'štítový rebrík']];
const preE = s => { const p = (String(s || '').match(/^\d*x?([A-Za-z]+)/) || [, ''])[1].toUpperCase(); return p === 'OF' ? 'O' : p; };
export const krPair = c => [preE(c.tm), c.kd === 'ul' ? 'POM' : preE(c.host || (c.kd === 'zw' && c.ends && c.ends[0] && c.ends[0].hostTm))].sort().join('×');      /* 14. 12.: zvislý W – druhý prvok = väzník, na ktorom W stojí (pre Kríženie a tlačidlo A) */
/* Stretnutie: spĺňa miesto c podmienky dvojice? (ax = len priesečník osí, pos = koniec / mimo konca) */
/* 14. 12. používateľ (Kríženie → kto končí na kom): či na mieste spoja končí prvok (k) a druhý prvok (o); koniec = koniec osi bližšie ako tolerancia „koniec“ + polovica šírky druhého prvku */
export function whoEnds(R, c) { if (!R || !R.sol || !c.at) return null; const tE = +tol().end || 0, P = c.at;
  const solEnd = (j, hw) => { const S = R.sol[j], F = S && R.byMark[S.tm]; if (!F || !F.box) return null; const lu = Math.hypot(S.u[0], S.u[1]) || 1, x = ((P[0] - S.P0[0]) * S.u[0] + (P[1] - S.P0[1]) * S.u[1]) / (lu * lu) / (S.c || 1), t = tE + (hw || 0); return x - F.box[0] < t || F.box[2] - x < t; };
  const ks = c.key ? String(c.key).split(':') : [], kw = (R.sol[c.k] || {}).w2 || 0;
  let o = null;
  if (c.kd === 'ul') { const pl = platesOf(R).find(q => q.i === c.pi); if (pl) { const d = [pl.B[0] - pl.A[0], pl.B[1] - pl.A[1]], L = Math.hypot(d[0], d[1]) || 1, s = ((P[0] - pl.A[0]) * d[0] + (P[1] - pl.A[1]) * d[1]) / L; o = s < tE + kw || L - s < tE + kw; } return o == null ? null : {k: solEnd(c.k, c.hw || 0), o}; }
  const hj = c.kd === 'kv' ? c.hostK : c.kd === 'vv' ? +ks[3] : c.kd === 'xa' ? +ks[2] : c.hostK; if (hj == null || !R.sol[hj]) return null;
  const k = solEnd(c.k, (R.sol[hj] || {}).w2 || 0); o = solEnd(hj, kw); return k == null || o == null ? null : {k, o}; }
/* 14. 12. používateľ: „len voľný koniec“ – spoj nie tam, kde prvok pokračuje iným prvkom v jeho smere (styk K4 → N5 na väzníku, kde už je spojovací).
   Pokračuje = iný prvok so smerom odchýleným najviac o tol.cont °, jeho os bližšie ako polovice šírok + tol.end a siaha za koniec prvku o viac ako tol.end */
export function contAt(R, c) { if (!R || !R.sol || !c.at) return false; const T = tol(), tE = +T.end || 0, ca = Math.cos((+T.cont || 0) * Math.PI / 180), P = c.at;
  const ends = j => { const S = R.sol[j], F = S && R.byMark[S.tm]; if (!F || !F.box || !S.u) return null; const cc = S.c || 1; return [[S.P0[0] + S.u[0] * F.box[0] * cc, S.P0[1] + S.u[1] * F.box[0] * cc], [S.P0[0] + S.u[0] * F.box[2] * cc, S.P0[1] + S.u[1] * F.box[2] * cc]]; };
  const Ek = ends(c.k); if (!Ek) return false; const d = [Ek[1][0] - Ek[0][0], Ek[1][1] - Ek[0][1]], L = Math.hypot(d[0], d[1]) || 1, u = [d[0] / L, d[1] / L], pr = Q => (Q[0] - P[0]) * u[0] + (Q[1] - P[1]) * u[1];
  const ka = Math.min(pr(Ek[0]), pr(Ek[1])), kb = Math.max(pr(Ek[0]), pr(Ek[1])), side = (ka + kb) / 2 >= 0 ? -1 : 1, kEnd = side < 0 ? ka : kb, wk = (R.sol[c.k] || {}).w2 || 0, hk = String(c.key || '').split(':');
  const host = c.kd === 'kv' ? c.hostK : c.kd === 'vv' ? +hk[3] : c.kd === 'xa' ? +hk[2] : null;
  return R.sol.some((S, j) => { if (j === c.k || j === host || !S || !S.u) return false; const E = ends(j); if (!E) return false; const e = [E[1][0] - E[0][0], E[1][1] - E[0][1]], l = Math.hypot(e[0], e[1]) || 1;
    if (Math.abs((e[0] * u[0] + e[1] * u[1]) / l) < ca) return false; const lat = Math.abs((P[0] - E[0][0]) * e[1] - (P[1] - E[0][1]) * e[0]) / l; if (lat > wk + (S.w2 || 0) + tE) return false;
    const a = Math.min(pr(E[0]), pr(E[1])), b = Math.max(pr(E[0]), pr(E[1])); if (a > tE || b < -tE) return false;      /* os druhého prvku musí siahať k miestu spoja */
    return side < 0 ? a < kEnd - tE : b > kEnd + tE; }); }      /* a za koniec prvku ďalej */
/* wh: '' = kdekoľvek, 'x' = len kríženie (ani jeden nekončí), inak predpona prvku, ktorý končí na druhom (druhý ide ďalej) */
export const whoOk = (R, c, wh) => { if (!wh) return true; const w = whoEnds(R, c); if (!w) return false; if (wh === 'x') return !w.k && !w.o;
  const pk = preE(c.tm), po = c.kd === 'ul' ? 'POM' : preE(c.host); return (pk === wh && w.k && !w.o) || (po === wh && w.o && !w.k); };
export const stOk = (c, s, j) => { const e = c.endS != null ? c.endS : !!c.end; return !s || ((!s.ax || (j && c.axJ != null ? c.axJ : c.ax) !== false) && (!s.pos || (s.pos === 'e' ? e : !e))); };
/* 14. 12. používateľ (Špeciálne → Čo je koncová podpora): c.endS podľa nastavenia – 'first' = prvá a posledná podpora prvku po jeho osi,
   'dist' = podpora do X mm od konca prvku; endOnHost = prvok, ktorý končí na inom, je vždy koncová. Predvolené = ako doteraz (do 600 mm, áno). */
export function markEnds(R, C) { const sp = getSp(), mode = sp.endMode || 'dist', X = sp.endX != null ? +sp.endX : 600, onH = sp.endOnHost != null ? !!sp.endOnHost : true, G = {};
  const loc = c => { const S = R.sol[c.k], F = S && R.byMark[S.tm]; if (!F || !F.box) return null; const lu = Math.hypot(S.u[0], S.u[1]) || 1, cc = (S.c || 1);
    return {x: ((c.at[0] - S.P0[0]) * S.u[0] + (c.at[1] - S.P0[1]) * S.u[1]) / (lu * lu) / cc, b: F.box}; };
  const xE = sp.extEnd != null ? !!sp.extEnd : true;      /* bod na predĺženej osi = podpora prvku (nový koniec) – nastavenie */
  C.forEach(c => { if (!['ul', 'vv', 'kv', 'xa'].includes(c.kd) || (c.kd === 'xa' && !xE)) return; const l = loc(c); if (!l) return; c._x = l.x; c._b = l.b; (G[c.k] = G[c.k] || []).push(c); });
  /* 14. 12. používateľ: koniec prvku = posledný bod, kde os prvku pretína os iného prvku (aj keď sa v modeli nedotýkajú) – pri „prvá a posledná podpora“ */
  const AX = []; if (mode === 'first') { (R.sol || []).forEach((S, k) => { const F = R.byMark[S.tm]; if (!F || !F.box || S.lie || Math.abs(S.s || 0) > 1e-6) return; const cc = S.c || 1; AX.push({k, P: S.P0, u: S.u, a: F.box[0] * cc, b: F.box[2] * cc}); });
    platesOf(R).forEach(p => { const d = [p.B[0] - p.A[0], p.B[1] - p.A[1]], L = Math.hypot(d[0], d[1]) || 1; AX.push({k: 'p' + p.i, P: p.A, u: [d[0] / L, d[1] / L], a: 0, b: L}); }); }
  const xing = k => { const S = R.sol[k], F = S && R.byMark[S.tm]; if (!F || !F.box) return []; const cc = S.c || 1, out = [];
    AX.forEach(o => { if (o.k === +k) return; const D = S.u[0] * o.u[1] - S.u[1] * o.u[0]; if (Math.abs(D) / ((Math.hypot(S.u[0], S.u[1]) * Math.hypot(o.u[0], o.u[1])) || 1) < 0.2) return;
      const w = [o.P[0] - S.P0[0], o.P[1] - S.P0[1]], ta = (w[0] * o.u[1] - w[1] * o.u[0]) / D, tb = (w[0] * S.u[1] - w[1] * S.u[0]) / D, lo = Math.hypot(o.u[0], o.u[1]) ** 2;
      if (ta / cc >= F.box[0] && ta / cc <= F.box[2] && tb * lo >= o.a - 1 && tb * lo <= o.b + 1) out.push(ta / cc); }); return out; };
  Object.entries(G).forEach(([k, L]) => { const xs = L.map(c => c._x).concat(mode === 'first' ? xing(+k) : []), mn = Math.min(...xs), mx = Math.max(...xs);
    L.forEach(c => { if ((c.kd === 'vv' || c.kd === 'xa') && onH) { c.endS = sp.endOuter ? (c._x - mn < 1 || mx - c._x < 1) : true; return; }      /* endOuter (nastavenie): len ak je to krajný bod prvku */      /* koniec na inom prvku = koncová, len ak je to krajný bod prvku (námetok cez V15 až po NK2: V15 je stredná) */
      c.endS = mode === 'first' ? (c._x - mn < 1 || mx - c._x < 1) : (c._x - c._b[0] < X || c._b[2] - c._x < X); }); }); }
      /* j = Špeciálne: spojené osi pomúrnic */
/* Natočenie (13. 12.): nastavené pri spoji → os zvoleného prvku (prvok hore = c.X, druhý = c.hu) + uhol; inak ako doteraz */
/* 14. 12. používateľ (Špeciálne → smer prvkov, ktoré sa nedajú určiť): „od odkvapu smerom dnu“ = k tomu koncu, ktorým prvok leží na inom prvku (napr. krokva k nárožnej krokve), inak k stredu pôdorysu */
let UPD = {};
const upOf = (c, X) => { const d = UPD[c.k]; let A = X; if (d) { const s = X[0] * d[0] + X[1] * d[1]; if (s < 0) A = [-X[0], -X[1]]; return deg(Math.atan2(A[1], A[0])); } let b = deg(Math.atan2(X[1], X[0])); if (b <= -90) b += 180; else if (b > 90) b -= 180; return b; };
function upDirs(R, C) { UPD = {}; if (!getSp().dirUp) return; const G = {};
  C.forEach(c => { if (c.kd === 'vv') (G[c.k] = G[c.k] || []).push(c.at); });
  /* náhradne: smerom dnu = k stredu pôdorysu (ťažisko pomúrnic) */
  const PL = platesOf(R), cx = PL.length ? [PL.reduce((s, p) => s + p.A[0] + p.B[0], 0) / (2 * PL.length), PL.reduce((s, p) => s + p.A[1] + p.B[1], 0) / (2 * PL.length)] : null;
  C.forEach(c => { if (c.kd !== 'kv' || G[c.k] || UPD[c.k] || !cx) return; const S = R.sol[c.k]; if (!S) return; const d = [cx[0] - c.at[0], cx[1] - c.at[1]], l = Math.hypot(d[0], d[1]) || 1; UPD[c.k] = [d[0] / l, d[1] / l]; });
  Object.entries(G).forEach(([k, P]) => { if (P.length !== 1) return; const S = R.sol[+k], F = S && R.byMark[S.tm]; if (!F || !F.box) return; const cc = S.c || 1, m = (F.box[0] + F.box[2]) / 2 * cc, M = [S.P0[0] + S.u[0] * m, S.P0[1] + S.u[1] * m], d = [P[0][0] - M[0], P[0][1] - M[1]], l = Math.hypot(d[0], d[1]) || 1; UPD[k] = [d[0] / l, d[1] / l]; }); }
const rotOf = (t, c, pr, X, o) => { const s = ((getRo()[t] || {})[pr]) || {ref: preE(c.tm), r: 0};      /* 13. 12. používateľ: bez „ako doteraz“ – nenastavené = podľa osi prvku, ktorý leží na druhom, 0° */
  /* 13. 12. používateľ: SMER OSI „smerom k prvku, ktorý na ňom leží“ – pri prvku, ktorý končí na inom (vv, predĺžená os):
     os ležiaceho prvku smeruje k prvku, na ktorom leží; os nosného prvku je otočená tak, že ležiaci prvok je vľavo (symbol 0° = smerom k nemu).
     Platí aj pri predĺženej osi. Kde prvok cez druhý prechádza (pomúrnica, krokvová spojka), smer nie je daný – berie sa doprava / nahor. */
  const kd = c.kd, norm = A => { let b = deg(Math.atan2(A[1], A[0])); if (b <= -90) b += 180; else if (b > 90) b -= 180; return b; };
  let b; if ((s.ref || preE(c.tm)) === preE(c.tm)) { b = kd === 'vv' || kd === 'xa' ? deg(Math.atan2(X[1], X[0])) : upOf(c, X); }
  else { const A = c.hu || X; if (kd === 'vv' || kd === 'xa') { const bd = [-X[0], -X[1]], cr = A[0] * bd[1] - A[1] * bd[0]; b = deg(Math.atan2(cr >= 0 ? A[1] : -A[1], cr >= 0 ? A[0] : -A[0])); } else b = norm(A); }
  return {b, s}; };
/* 13. 12. používateľ: odsadenie symbolu od bodu – po zvolenej osi (dx) a kolmo na ňu (dy, + = vľavo od osi), mm */
/* 13. 12. používateľ: pri šikmom napojení (prvok nie je kolmo na nosný) sa odsadenie po osi zväčší – s.ang % z geometrického 1/sin(uhol): 0 % = nič, 100 % = rovnaký odstup od nosného prvku ako pri kolmom */
const angF = (c, X, p) => { if (!(+p)) return 1; const H = c.hu || X, lh = Math.hypot(H[0], H[1]) || 1, lx = Math.hypot(X[0], X[1]) || 1, sn = Math.max(0.2, Math.abs(X[0] * H[1] - X[1] * H[0]) / lh / lx); return 1 + (+p / 100) * (1 / sn - 1); };
const posOf = (t, c, pr, X, o) => { const {b, s} = rotOf(t, c, pr, X, o), a = b * Math.PI / 180, A = [Math.cos(a), Math.sin(a)], N = [-A[1], A[0]], dx = (+s.dx || 0) * angF(c, X, s.ang), dy = +s.dy || 0;
  return {x: c.at[0] + A[0] * dx + N[0] * dy, y: c.at[1] + A[1] * dx + N[1] * dy, r: b + (+s.r || 0)}; };
/* SEGMENT (13. 12. používateľ): hlavný prvok sa pretínajúcimi prvkami rozdelí na úseky; do úsekov sa kladie spoj podľa nastavenia.
   Úseky: pomúrnica (os, kus po kuse) alebo prvok krovu (os v jeho dĺžke). Body rezu = miesta spojov s vybranými prvkami. */
function segMains(R, C, m, X) { const out = [], Xs = new Set(X || []); if (!Xs.size) return out; C = C || contacts(R);
  if (m === 'POM' && getSp().join) return pomChains(R, C, Xs);
  if (m === 'POM') platesOf(R).forEach(p => { const d = [p.B[0] - p.A[0], p.B[1] - p.A[1]], L = Math.hypot(d[0], d[1]) || 1, e = [d[0] / L, d[1] / L];
      /* 13. 12. používateľ: pri „Spojiť osi pomúrnic“ je os súvislá aj cez roh – úsek siaha po spojený bod a rez je aj prvok, ktorý v rohu leží na druhej pomúrnici (napr. nárožák) */
      const J = getSp().join ? (joinExt(R)[p.i] || [0, 0]) : [0, 0], PC = p.pieces && p.pieces.length ? p.pieces : [{s0: 0, s1: L}];
      const cut = J[0] || J[1] ? C.filter(c => c.kd === 'ul' && Xs.has(preE(c.tm))).map(c => { const r = [c.at[0] - p.A[0], c.at[1] - p.A[1]], s = r[0] * e[0] + r[1] * e[1], lat = Math.abs(r[0] * e[1] - r[1] * e[0]); return c.pi === p.i ? c.sP : lat <= p.hw + 5 && s >= -J[0] - 5 && s <= L + J[1] + 5 ? s : null; }).filter(s => s != null)
        : C.filter(c => c.kd === 'ul' && c.pi === p.i && Xs.has(preE(c.tm))).map(c => c.sP);
      PC.forEach((pc, pi) => { const s0 = pi === 0 ? pc.s0 - J[0] : pc.s0, s1 = pi === PC.length - 1 ? pc.s1 + J[1] : pc.s1; out.push({A: p.A, e, s0, s1, cut: cut.filter(s => s >= s0 - 1 && s <= s1 + 1), id: 'p' + p.i + '.' + (pc.k || 0), gapEnd: [pi > 0, pi < PC.length - 1], hw: p.hw, top: p.top}); }); });
  else (R.sol || []).forEach((S, k) => { if (preE(S.tm) !== m || S.lie || Math.abs(S.s || 0) > 1e-6) return; const F = R.byMark[S.tm]; if (!F || !F.box) return; const lu = Math.hypot(S.u[0], S.u[1]) || 1, e = [S.u[0] / lu, S.u[1] / lu], cc = (S.c || 1) * lu;
      const pr = c => ((c.at[0] - S.P0[0]) * e[0] + (c.at[1] - S.P0[1]) * e[1]);
      const cut = C.filter(c => { const hk = c.kd === 'vv' ? +c.key.split(':')[3] : c.kd === 'kv' ? c.hostK : null; return (c.k === k && Xs.has(c.kd === 'ul' ? 'POM' : preE(c.host))) || (hk === k && Xs.has(preE(c.tm))); }).map(pr);
      out.push({A: S.P0, e, s0: F.box[0] * cc, s1: F.box[2] * cc, cut, id: 'e' + k}); });
  return out; }
/* 13. 12. používateľ: pri „Spojiť osi pomúrnic“ je os súvislá – pomúrnice, ktoré na seba nadväzujú (v jednej línii), sú jedna os;
   so Špeciálne „Os ide zalomene cez roh“ aj cez rohy (hranice úsekov sú len pretínajúce prvky, nie roh). Vráti reťaze (aj uzavreté) s dĺžkou po osi. */
function pomChains(R, C, Xs) { const PL = platesOf(R), JX = joinExt(R), out = [], cen = PL.length ? [PL.reduce((s, p) => s + p.A[0] + p.B[0], 0) / (2 * PL.length), PL.reduce((s, p) => s + p.A[1] + p.B[1], 0) / (2 * PL.length)] : [0, 0];
  const P = PL.map(p => { const d = [p.B[0] - p.A[0], p.B[1] - p.A[1]], L = Math.hypot(d[0], d[1]) || 1, e = [d[0] / L, d[1] / L], j = JX[p.i] || [0, 0];
    return {p, e, L, xa: j[0], xb: j[1], E: [[p.A[0] - e[0] * j[0], p.A[1] - e[1] * j[0]], [p.B[0] + e[0] * j[1], p.B[1] + e[1] * j[1]]], gaps: (p.pieces || []).length > 1}; });
  const link = [];      /* link[i][end] = [k, end] */
  P.forEach((a, i) => { link[i] = [null, null]; });
  P.forEach((a, i) => P.forEach((b, k) => { if (k <= i || a.gaps || b.gaps) return; [0, 1].forEach(ea => [0, 1].forEach(eb => { const A = a.E[ea], B = b.E[eb], dd = Math.hypot(A[0] - B[0], A[1] - B[1]), par = Math.abs(a.e[0] * b.e[1] - a.e[1] * b.e[0]) < 0.2;
      if (dd > Math.max(a.p.hw, b.p.hw) + 10) return; if (link[i][ea] || link[k][eb]) return; link[i][ea] = [k, eb]; link[k][eb] = [i, ea]; })); }));
  /* koniec časti = bod, kde sa osi stretnú (aj keď pomúrnica siaha cez roh ďalej) – inak by vznikol krátky úsek navyše v rohu */
  P.forEach(a => { a.sa = -a.xa; a.sb = a.L + a.xb; });
  P.forEach((a, i) => [0, 1].forEach(ea => { const l = link[i][ea]; if (!l) return; const b = P[l[0]], D = a.e[0] * b.e[1] - a.e[1] * b.e[0]; if (Math.abs(D) < 0.2) return;
    const w = [b.p.A[0] - a.p.A[0], b.p.A[1] - a.p.A[1]], s = (w[0] * b.e[1] - w[1] * b.e[0]) / D; if (ea === 0) a.sa = s; else a.sb = s; }));
  const seen = new Set();
  const walk = (i0, e0) => { const seq = []; let i = i0, ein = e0; while (i != null && !seen.has(i)) { seen.add(i); const eout = 1 - ein; seq.push({i, rev: ein === 1}); const nx = link[i][eout]; if (!nx) break; i = nx[0]; ein = nx[1]; } return seq; };
  const chains = []; P.forEach((a, i) => { if (seen.has(i)) return; if (a.gaps) { seen.add(i); return; } if (!link[i][0]) chains.push(walk(i, 0)); else if (!link[i][1]) chains.push(walk(i, 1)); });
  P.forEach((a, i) => { if (!seen.has(i) && !a.gaps) { const s = walk(i, 0); s.loop = true; chains.push(s); } });
  chains.forEach((seq, ci) => { let off = 0; const parts = seq.map(({i, rev}) => { const a = P[i], len = a.sb - a.sa, o = {a, rev, off, len}; off += len; return o; }), tot = off;
    const cutM = new Map(), cut = [];      /* jedno miesto spoja = jeden rez (prednosť má vlastná pomúrnica miesta) */
    parts.forEach(({a, rev, off: o, len}) => { const proj = c => { const r = [c.at[0] - a.p.A[0], c.at[1] - a.p.A[1]], s = r[0] * a.e[0] + r[1] * a.e[1], lat = Math.abs(r[0] * a.e[1] - r[1] * a.e[0]); return {s, lat}; };
      C.forEach(c => { if (c.kd !== 'ul' || !Xs.has(preE(c.tm))) return; const {s, lat} = proj(c), sl = c.pi === a.p.i ? c.sP : s; if (c.pi !== a.p.i && lat > a.p.hw + 5) return; const ia = P.indexOf(a), tl0 = link[ia][0] ? 5 : a.p.hw + 5, tl1 = link[ia][1] ? 5 : a.p.hw + 5; if (sl < a.sa - tl0 || sl > a.sb + tl1) return;      /* voľný koniec: miesto spoja smie byť do polovice šírky za koncom */
        const u = Math.max(0, Math.min(len, sl - a.sa)), v = o + (rev ? len - u : u), own = c.pi === a.p.i; if (!cutM.has(c.key) || (own && !cutM.get(c.key).own)) cutM.set(c.key, {v, own}); }); });
    cutM.forEach(z => cut.push(z.v));
    const at = s => { s = ((s % tot) + tot) % tot; const q = parts.find(z => s >= z.off - 1e-6 && s <= z.off + z.len + 1e-6) || parts[parts.length - 1], u = s - q.off, w = (q.rev ? q.len - u : u) + q.a.sa; return {x: q.a.p.A[0] + q.a.e[0] * w, y: q.a.p.A[1] + q.a.e[1] * w, e: q.a.e}; };
    /* rohy (14. 12. používateľ): uhlové napojenie dvoch častí = roh; vonkajší / vnútorný podľa toho, na ktorú stranu je stred pôdorysu; T = koniec reťaze, ktorý končí na boku inej pomúrnice */
    const dirOf = z => z.rev ? [-z.a.e[0], -z.a.e[1]] : z.a.e, corners = [];
    const mkC = (z1, z2, s) => { const da = dirOf(z1), db = dirOf(z2); if (Math.abs(da[0] * db[1] - da[1] * db[0]) < 0.2) return; const J = at(s), bi = [-da[0] + db[0], -da[1] + db[1]], v = [cen[0] - J.x, cen[1] - J.y], cosI = -(da[0] * db[0] + da[1] * db[1]);
      corners.push({s, type: bi[0] * v[0] + bi[1] * v[1] > 0 ? 'out' : 'in', phi: Math.acos(Math.max(-1, Math.min(1, cosI))) * 180 / Math.PI}); };
    for (let i = 1; i < parts.length; i++) mkC(parts[i - 1], parts[i], parts[i].off); if (seq.loop && parts.length > 1) mkC(parts[parts.length - 1], parts[0], 0);
    const endJ = z => { const ia = P.indexOf(z.a); return z.rev ? [z.a.xb > 0 && !link[ia][1], z.a.xa > 0 && !link[ia][0]] : [z.a.xa > 0 && !link[ia][0], z.a.xb > 0 && !link[ia][1]]; };
    const tEnd = seq.loop ? [false, false] : [endJ(parts[0])[0], endJ(parts[parts.length - 1])[1]];
    out.push({A: [0, 0], e: [1, 0], s0: 0, s1: tot, cut, loop: !!seq.loop, at, id: 'c' + ci, mg: Math.max(...parts.map(z => 2 * z.a.p.hw), 20), corners, tEnd, hw: Math.min(...parts.map(z => z.a.p.hw)), top: parts[0].a.p.top}); });
  /* pomúrnice s medzerou (rez) ostávajú samostatne */
  P.filter(a => a.gaps).forEach(a => a.p.pieces.forEach((pc, pi) => out.push({A: a.p.A, e: a.e, s0: pc.s0, s1: pc.s1, gapEnd: [pi > 0, pi < a.p.pieces.length - 1], cut: C.filter(c => c.kd === 'ul' && c.pi === a.p.i && Xs.has(preE(c.tm))).map(c => c.sP).filter(s => s >= pc.s0 - 1 && s <= pc.s1 + 1), id: 'p' + a.p.i + '.' + (pc.k || 0), hw: a.p.hw, top: a.p.top})));
  return out; }
/* SEGMENT – rozmiestnenie (14. 12. používateľ: každý prípad úseku, ukončenia a rohu má viditeľné nastavenie v karte Segment):
   úseky medzi pretínajúcimi prvkami; UKONČENIE = úsek od posledného prvku po voľný koniec; ROH = uhlové napojenie pomúrnic (len pri Spojiť osi). */
/* 14. 12. používateľ: UKONČENIE podľa prípadu – free (voľný koniec), T (T-styk), gap (prerušenie), cor (pri rohu „ako voľný koniec“); každý má vlastné nastavenie.
   Staré spoločné nastavenie (ends, endPos…) sa použije ako predvolené pre všetky prípady. */
export function endCfg(g, cs) { const o = (g.eC || {})[cs]; if (o) return o;
  const base = {mode: g.ends ? (g.endPos || 'mid') : 'none', d: g.endD, min: g.endMin, join: g.endJoin, maxOwn: g.endMaxOwn, max: g.endMax, eo: g.eo, type: g.endType};
  if (cs === 'T' && g.cT === 'corner') base.mode = 'corner'; return base; }
/* 14. 12. používateľ: kotvy v Segmente ako v 3D – všetko nastaviteľné v karte Segment (g.every, g.kN, g.evLast, g.al, g.alR, g.edD; ukončenie E.lo, E.nr, E.nrX, E.near).
   krytina: ťažká = vlastná tiaž strechy z exportu (DEAD_LOAD_ROOF) nad g.kN kN/m²; neznáma = null (ako ľahká) */
export const kryHeavy = (R, g) => { const r = R && R.load && R.load.roof; return r == null ? null : r / 1000 > (+(g && g.kN) || 0.45); };
/* väzníky položené pozdĺž osi (štítový / bočný): obrys v pôdoryse, aby kotva išla vedľa nich (3D: genA01) */
function alignedEls(R) { if (R._alE) return R._alE; const out = []; (R.sol || []).forEach(S => { if (!S.members || !S.u) return; const lu = Math.hypot(S.u[0], S.u[1]) || 1, u = [S.u[0] / lu, S.u[1] / lu], P = [];
    let zb = 1e9; S.members.forEach(m => (m.V || []).forEach(v => { const w = toWorld(S, v); P.push(w); zb = Math.min(zb, w[2]); })); if (P.length) out.push({u, P, zb}); });
  try { Object.defineProperty(R, '_alE', {value: out, configurable: true}); } catch (e) { /* nič */ } return out; }
/* posun kotvy naprieč osou, keď na mieste leží väzník pozdĺž pomúrnice: kotva vedľa neho s rezervou na uholník (g.alR), najmenej g.edD·d od okraja; null = nedá sa */
function alShift(R, g, t, Q, e, N, hw, top) { const Lb = lib(), ty = Lb.ty[t]; const its = ty ? (ty.it || []).map(q => Lb.pr[q.pr]).filter(Boolean) : [], kp = its.find(p => p.k === 'kotva' || p.k === 'tyc') || {d: 12}, d = kp.d || 12, wsh = its.find(p => p.k === 'pod'), rW = ((wsh && wsh.w) || d * 4) / 2;
  const eSh = Math.max(0, Math.max((g.edD != null ? +g.edD : SPP.a01.edgeD) * d, rW + 5) - rW - 5), res = g.alR != null ? +g.alR : 75, F2 = [];
  alignedEls(R).forEach(A => { if (Math.abs(A.u[0] * e[0] + A.u[1] * e[1]) < 0.97) return; if (top != null && Math.abs(A.zb - top) > 150) return; let s0 = 1e9, s1 = -1e9, v0 = 1e9, v1 = -1e9;
    A.P.forEach(w => { const rx = w[0] - Q.x, ry = w[1] - Q.y, ss = rx * e[0] + ry * e[1], vv = rx * N[0] + ry * N[1]; s0 = Math.min(s0, ss); s1 = Math.max(s1, ss); v0 = Math.min(v0, vv); v1 = Math.max(v1, vv); });
    if (s0 > 30 || s1 < -30 || v1 < -hw - 5 || v0 > hw + 5) return; F2.push({v0, v1}); });
  if (!F2.length) return {v: 0};
  let free = [[-hw + eSh, hw - eSh]]; F2.forEach(f => { free = free.flatMap(([a, b]) => { const o = []; if (f.v0 - 3 > a) o.push([a, Math.min(b, f.v0 - 3)]); if (f.v1 + 3 < b) o.push([Math.max(a, f.v1 + 3), b]); return o.filter(x => x[1] - x[0] > 0); }); });
  let best = null; free.forEach(([a, b]) => { const w = b - a; if (w < 2 * rW + 10) return; const nearT = F2.some(f => Math.abs(f.v1 + 3 - a) < 1) ? a : F2.some(f => Math.abs(f.v0 - 3 - b) < 1) ? b : null; let v, ok = true;
    if (nearT != null) { const want = nearT === a ? a + res + rW : b - res - rW; v = Math.max(a + rW + 5, Math.min(b - rW - 5, want)); ok = Math.abs(v - want) < 1; } else v = (a + b) / 2;
    const sc = (ok ? 0 : 100) - w; if (!best || sc < best.sc) best = {sc, v, ok}; });
  return best ? {v: best.v, side: 1, ok: best.ok} : null; }
function segPlace(R, C) { const SG = getSg(), AO = getAoff(), out = [], legacyBend = !!getSp().bend;
  Object.entries(SG).forEach(([t, L]) => { if (AO[t]) return; (L || []).forEach((g, gi) => { if (!g.m || !(g.x || []).length) return;
    const cm = ty => g['c' + ty] || (legacyBend ? 'through' : 'free');      /* spôsob v rohu: through | bound | at | both | free | none */
    segMains(R, C, g.m, g.x).forEach(M => { const mg = +tol().mg > 0 ? +tol().mg : (M.mg || 20), cuts = [...new Set(M.cut.map(s => Math.round(s)))].sort((a, b) => a - b).filter((s, i, A) => !i || s - A[i - 1] > mg), eo = +g.eo || 0, tot = M.s1 - M.s0;
      const angK = phi => { const p = +g.cAng || 0; if (!p || !phi) return 1; const sn = Math.max(0.2, Math.sin(phi * Math.PI / 180)); return 1 + p / 100 * (1 / sn - 1); };
      /* rohy: typ (T-styk podľa nastavenia), prvok v rohu */
      const CR = (M.corners || []).map(c => ({...c, elem: cuts.some(x => Math.abs(x - c.s) <= mg || (M.loop && Math.abs(Math.abs(x - c.s) - tot) <= mg))})).filter(c => cm(c.type) !== 'through');
      /* hranice: rezy + rohy (nie cez roh) + konce */
      const B = cuts.map(s => ({s, k: 'cut'})).concat(CR.map(c => ({s: c.s, k: 'cor', c}))).sort((a, b) => a.s - b.s).filter((b, i, A) => !(b.k === 'cut' && A.some(o => o.k === 'cor' && Math.abs(o.s - b.s) <= mg)));
      const tE = M.tEnd || [false, false], tMode = g.cT || 'free';
      const endB = i => { const s = i ? M.s1 : M.s0, cs = tE[i] ? 'T' : (M.gapEnd || [])[i] ? 'gap' : 'free'; if (cs === 'T' && endCfg(g, 'T').mode === 'corner') return {s, k: 'cor', c: {s, type: 'in', phi: 90, elem: false, T: true}}; return {s, k: 'end', cs}; };
      let segs = []; for (let i = 0; i + 1 < B.length; i++) segs.push({a: B[i], b: B[i + 1]});
      if (M.loop && B.length) segs.push({a: B[B.length - 1], b: {...B[0], s: B[0].s + tot}});
      if (!M.loop) { if (!B.length) segs.push({a: endB(0), b: endB(1)}); else { if (B[0].s - M.s0 > 1) segs.unshift({a: endB(0), b: B[0]}); if (M.s1 - B[B.length - 1].s > 1) segs.push({a: B[B.length - 1], b: endB(1)}); } }
      segs.forEach(z => { z.L = z.b.s - z.a.s; z.end = z.a.k === 'end' ? 0 : z.b.k === 'end' ? 1 : -1; z.cor = z.a.k === 'cor' ? z.a.c : z.b.k === 'cor' ? z.b.c : null; z.corSide = z.a.k === 'cor' ? 0 : 1; });
      /* krátke ukončenie / krátky úsek pri rohu → pripojiť k susednému úseku */
      const merge = (i, side) => { const z = segs[i], nb = segs[side ? i + 1 : i - 1]; if (!nb || nb.end !== -1 || nb.cor) return false; if (side) nb.a = z.a; else nb.b = z.b; nb.L = nb.b.s - nb.a.s; nb.ext = 1; z.skip = 1; return true; };
      segs.forEach((z, i) => { if (z.end >= 0) { const E = endCfg(g, (z.end === 0 ? z.a : z.b).cs || 'free'); if (E.mode !== 'none' && +E.join > 0 && z.L < +E.join) merge(i, z.end === 0 ? 1 : 0); }
        if (z.cor && +g.cShort > 0 && z.L < +g.cShort) { if ((g.cShortM || 'none') === 'merge') merge(i, z.corSide === 0 ? 1 : 0); else z.skip = 1; } });
      const P = [], put = (s, ty, why) => P.push({s, ty: ty || t, why}), FL = [], FB = [];
      const place = (a, b, max, pos, d) => { const L0 = b - a, n = +max > 0 ? Math.max(1, Math.ceil(L0 / +max)) : 1, r = []; if (pos === 'a') { for (let s = a + (+d || 0); s <= b - 1 && r.length < n; s += (+max || 1e9)) r.push(s); } else for (let i = 0; i < n; i++) r.push(a + L0 * (i + 1) / (n + 1)); return r; };
      const endSeg = (z, E, cs) => { const md = E.mode || 'none'; if (md === 'none' || md === 'corner') return; if (+E.min > 0 && z.L < +E.min) return;
        const fr = z.end === 0 ? z.a.s : z.b.s, lc0 = z.end === 0 ? z.b.s : z.a.s, dir = z.end === 0 ? 1 : -1, eo2 = +E.eo || 0, lo2 = md === 'at' ? 0 : +E.lo || 0, ty = E.type || t, nm = {free: 'voľný koniec', T: 'T-styk', gap: 'prerušenie', cor: 'pri rohu'}[cs];
        /* 14. 12.: od prvku najmenej (E.lo) – keď sa medzi koniec a prvok kotva nezmestí: nekotviť, alebo kotva v susednom poli pri prvku (E.nr = 'in', E.nrX), ak tam už nie je kotva do E.near od konca */
        if (lo2 > 0 && z.L - eo2 - lo2 < 0) { if (E.nr === 'in') FB.push(() => { const s = lc0 + dir * (+E.nrX || 150), nr = +E.near || 0; if (nr > 0 && P.some(q => Math.abs(q.s - fr) <= nr && (q.s - lc0) * dir > 0)) return; put(s, ty, 'ukončenie – ' + nm + ': v krajnom poli pri prvku'); }); return; }
        const lc = lc0 - dir * lo2, lo = Math.min(fr + dir * eo2, lc), hi = Math.max(fr + dir * eo2, lc);
        let S2; if (md === 'at') S2 = [fr]; else if (md === 'fromEnd') S2 = [fr + dir * (+E.d || 0)]; else if (md === 'fromLast') S2 = [lc - dir * (+E.d || 0)]; else S2 = place(Math.min(fr, lc), Math.max(fr, lc), E.maxOwn ? E.max : g.max, 'm');
        S2.forEach(s => put(md === 'at' ? s : Math.max(Math.min(lo, hi), Math.min(Math.max(lo, hi), s)), ty, 'ukončenie – ' + nm)); };
      const cDone = new Set();
      segs.forEach(z => { if (z.skip) return;
        if (z.end >= 0) {      /* UKONČENIE – podľa prípadu */
          const eb = z.end === 0 ? z.a : z.b, E = endCfg(g, eb.cs || 'free'); endSeg(z, E, eb.cs || 'free'); return; }
        if (z.cor) { const c = z.cor, mode = c.T ? (cm('in') === 'through' ? 'bound' : cm('in')) : cm(c.type);
          if (c.elem && (g.cElem || 'normal') === 'skip') return;
          if (mode === 'none') return;
          if (mode === 'free') { endSeg({...z, end: z.corSide}, endCfg(g, 'cor'), 'cor'); return; }
          if (mode === 'at') { const k = Math.round(c.s); if (!cDone.has(k)) { cDone.add(k); put(c.s, t, 'v rohu'); } return; }
          if (mode === 'both') { const X = (+g.cX || 0) * angK(c.phi); put(z.corSide === 0 ? Math.min(z.b.s, c.s + X) : Math.max(z.a.s, c.s - X), t, 'z oboch strán rohu'); return; } }
        if (!z.ext && +g.min > 0 && z.L < +g.min) return;
        FL.push(z); });
      /* 14. 12.: ktoré polia – každé / každé druhé od začiatku / podľa krytiny (ľahká každé, ťažká každé druhé); pri párnom počte voliteľne aj posledné */
      const ev = g.every || 'all', half = ev === 'odd' || (ev === 'kryt' && kryHeavy(R, g) === true);
      FL.forEach((z, i) => { if (half && i % 2 && !(g.evLast && FL.length % 2 === 0 && i === FL.length - 1)) return; place(z.a.s, z.b.s, g.max, g.pos, g.d).forEach(s => put(s, t, half ? 'úsek – každé druhé pole' : 'úsek')); });
      FB.forEach(f => f());
      /* najmenší odstup od rohu (aj pri „cez roh“) */
      const allC = (M.corners || []).map(c => c.s); if (+g.cMin > 0) P.forEach(q => { allC.forEach(cs => { const dd = q.s - cs; if (Math.abs(dd) < +g.cMin * angK(90)) q.s = cs + Math.sign(dd || 1) * +g.cMin; }); });
      /* dve kotvy bližšie ako X = jedna */
      P.sort((a, b) => a.s - b.s); const K = []; P.forEach(q => { if (+g.dupD > 0 && K.length && Math.abs(q.s - K[K.length - 1].s) < +g.dupD && q.ty === K[K.length - 1].ty) return; K.push(q); });
      K.forEach((q, pi) => { const s = q.s, Q = M.at ? M.at(s) : null, E2 = Q ? Q.e : M.e, an = Math.atan2(E2[1], E2[0]) * 180 / Math.PI, b0 = an <= -90 ? an + 180 : an > 90 ? an - 180 : an, ra = b0 * Math.PI / 180, N = [-Math.sin(ra), Math.cos(ra)], dy = +g.dy || 0, dx = +g.dx || 0;
        const B0 = Q ? M.at(s + dx) : {x: M.A[0] + M.e[0] * (s + dx), y: M.A[1] + M.e[1] * (s + dx)};
        let dyA = 0, whyA = ''; if (g.m === 'POM' && g.al && g.al !== 'under' && M.hw) { const e2 = [Math.cos(ra), Math.sin(ra)], A = alShift(R, g, q.ty, B0, e2, N, M.hw, M.top);
          if (!A || (A.side && g.al === 'skip')) return; if (A.side) { dyA = A.v; whyA = A.ok ? ' – vedľa väzníka' : ' – vedľa väzníka, málo miesta na uholník'; } }
        out.push({n: q.ty, x: B0.x + N[0] * (dy + dyA), y: B0.y + N[1] * (dy + dyA), r: b0 + (+g.r || 0), m: false, key: `sg:${t}:${gi}:${M.id}:${pi}`, k: 'sg', pr: g.m, why: `segment ${g.m}: ${q.why}${whyA}`}); }); }); }); });
  return out; }
export function navrh2d(R, noKr) {
  if (!R || !R.sol) return [];
  const C = contacts(R), S = situacie(R, C), out = [], pre = s => (String(s || '').match(/^\d*x?([A-Za-z]+)/) || [, ''])[1].toUpperCase();
  // štítový väzník: leží nad štítovou stenou (pod ním nie je pomúrnica, len stena) – os väzníka je v páse rovnobežnej steny
  const WL = (R.pmr && R.pmr.layout && R.pmr.layout.walls || []).map(w => { const P = w.poly; if (!P || P.length < 4) return null; const A = [(P[0][0] + P[1][0]) / 2, (P[0][1] + P[1][1]) / 2], B = [(P[3][0] + P[2][0]) / 2, (P[3][1] + P[2][1]) / 2]; return {A, B, hw: Math.hypot(P[1][0] - P[0][0], P[1][1] - P[0][1]) / 2}; }).filter(Boolean);
  // stena môže byť v modeli rozdelená na viac kúskov → porovnáva sa os väzníka (priamka cez bod uloženia v smere väzníka) s osou rovnobežnej steny a ich prekrytie;
  // len stredná podpora (ul|m): väzník leží na stene po dĺžke. Koniec väzníka nad stenou (V9 vo vnútornom rohu: D02 + D04) nie je štítový – OVERIŤ s používateľom.
  const stit = c => { if (c.kd !== 'ul' || c.end) return false; const T = R.sol[c.k]; if (!T || !T.u) return false; const lu = Math.hypot(T.u[0], T.u[1]) || 1, u = [T.u[0] / lu, T.u[1] / lu];
    const span = C.filter(o => o.kd === 'ul' && o.k === c.k).map(o => o.at[0] * u[0] + o.at[1] * u[1]), s0 = Math.min(...span), s1 = Math.max(...span);
    return WL.some(p => { const d = [p.B[0] - p.A[0], p.B[1] - p.A[1]], L = Math.hypot(...d) || 1; if (Math.abs((d[0] * u[0] + d[1] * u[1]) / L) < 0.98) return false;
      const dist = Math.abs((p.A[0] - c.at[0]) * u[1] - (p.A[1] - c.at[1]) * u[0]); if (dist > p.hw + SPP.stit.tol) return false;
      const a = p.A[0] * u[0] + p.A[1] * u[1], b = p.B[0] * u[0] + p.B[1] * u[1]; return Math.max(a, b) > s0 + 100 && Math.min(a, b) < s1 - 100; }); };
  /* 13. 12. používateľ: tlačidlo A kladie spoje LEN podľa pravidiel nastavených pri spojoch (Kríženie); spoj bez pravidla A nekladie.
     Staré pravidlá (situácie, isté) ostávajú len pre porovnanie: navrh2d(R, true). */
  const AO = getAoff(), KR = noKr ? {} : Object.fromEntries(Object.entries(getKr()).filter(([k]) => !AO[k]).map(([k, v]) => [k, (v || []).map(x => x.split('×')).filter(p => p[0] && p[1]).map(p => p.sort().join('×')).filter((p, i, L) => L.indexOf(p) === i)]).filter(([, v]) => v.length)), KRt = Object.keys(KR);
  /* predĺžená os (13. 12.): miesta, kde by sa osi pretli po predĺžení – len pre dvojice, kde je to pri spoji zapnuté */
  const STx = noKr ? {} : getSt(), mx = Math.max(0, ...Object.entries(STx).filter(([t]) => KR[t]).flatMap(([, o]) => Object.values(o).map(v => +v.ext || 0)));
  const CX = mx > 0 ? C.concat(extCross(R, mx)) : C;
  if (!noKr) markEnds(R, CX); if (!noKr) upDirs(R, C);
  CX.forEach(c => { const k = c.syn ? 'xa' : S.kind(c), pr = krPair(c);
    let kk = k; if (c.kd === 'ul' && stit(c)) kk = 'ul|stit';
    let T;
    if (!noKr) { if (k === 'vv|o' || k === 'vv|pnv2') return;      /* to isté miesto nájdené z druhej strany */
      const ST2 = getSt(); T = KRt.filter(t => { const s = (ST2[t] || {})[pr]; return KR[t].includes(pr) && (c.syn ? s && +s.ext >= c.d && (!s.exA || s.exA === preE(c.tm)) : stOk(c, s, getSp().join)); }); if (T.length) T = T.filter(t => { const s = (ST2[t] || {})[pr]; return (!(s && s.low) || (+s.low === 2 ? lowBlocked(R, c) : !lowBlocked(R, c))) && whoOk(R, c, s && s.who) && !(s && s.free && contAt(R, c)); });      /* 1 = len ak os NEpretne iný väzník, 2 = len ak PRETNE */      /* Kríženie: „len ak os cestou nepretne iný väzník“ (spodný pás končí na prvom väzníku) */
      if (c.kd === 'zw') T = T.filter(t => zwOn(t) === 'b' || zwOn(t) === c.sub); if (!T.length) return; T = T.map(t => c.kd === 'zw' && c.sub === 'v' ? zwTypeOf(c, t) : t); }      /* 14. 12.: aj pri A číslo zvislého W podľa počtu THT (12. 12.) */
    else { if (BEZ.has(k)) return;
    const ov = SPP.det2d[kk] || SPP.det2d[k + '|' + pre(c.tm) + '→' + pre(c.host)], r = ov ? {t: ov} : ruleFor(k); if (!r || !r.t || !r.t.length) return;
    T = r.t.map(t => c.kd === 'zw' && c.sub === 'v' ? zwTypeOf(c, t) : t)      /* ležiaci W: F07 všade (výkres 26ZK153: 40×; „prvý od štítu“ = F08 je zatiaľ OVERIŤ) */.map(t => /^E0[34]$/.test(t) ? 'E01' : t);      /* 11. 12.: krokvová spojka vo výkrese len E01 (ľavá/pravá až vo výpise) */
    T = [...new Set(T)].filter(t => t !== 'A01');      /* kotvy pomúrnice nie sú spojom väzníka – majú vlastné pravidlo (stred poľa) */
    { const R2 = getR2d(); Object.keys(R2).forEach(x => { const [ty, s] = x.split('@'); if (s === kk && R2[x] && !T.includes(ty)) T.push(ty); }); T = T.filter(t => { const v = R2[t + '@' + kk]; return v != null ? v : SPP.isty.includes(t + '@' + kk); }); } }
    let ost = false; if (k === 'vv|r') { const H = R.sol[+c.key.split(':')[3]]; if (H && H.u && c.X) { const lu = Math.hypot(H.u[0], H.u[1]) || 1; ost = Math.acos(Math.min(1, Math.abs((H.u[0] * c.X[0] + H.u[1] * c.X[1]) / lu))) * 180 / Math.PI < SPP.ostry; } }
    if (!noKr) getCmb().forEach(z => { if (z.a && z.b && z.c && T.includes(z.a) && T.includes(z.b)) T = T.filter(x => x !== z.a && x !== z.b).concat(T.includes(z.c) ? [] : [z.c]); });      /* zlúčenie spojov na jednom mieste (Špeciálne) */
    const S2 = getS2d(); T.forEach(t => { const o = S2[t + '@' + kk] || (ost && SPP.sym2d[t + '@' + k + '|ostry']) || SPP.sym2d[t + '@' + kk] || SPP.sym2d[t + '@' + k] || {dx: 0, dy: 0, r: 0}, X = c.X || [1, 0, 0], Y = c.Y || [0, 1, 0];
      let dy = o.dy, m = false;
      if (k === 'vv|r') { const q = S.partner(c); if (q && C.indexOf(q) < C.indexOf(c)) m = true; }      /* dvojica z oboch strán: druhý zrkadlovo */
      const P = noKr ? {x: c.at[0] + X[0] * o.dx + Y[0] * dy, y: c.at[1] + X[1] * o.dx + Y[1] * dy, r: deg(Math.atan2(X[1], X[0])) + o.r} : posOf(t, c, pr, X, o);
      out.push({n: t, x: P.x, y: P.y, r: P.r, m, key: c.key, k, pr, el: c.k,
        why: `${c.tm}${c.host ? ' → ' + c.host : ''}: ${SIT_N[k] || k}` }); }); });
  /* to isté miesto dvakrát (napr. nárožák na rohu leží na dvoch pomúrniciach v jednom bode) = jeden spoj */
  /* Špeciálne – jeden spoj v bode spojenia osí (13. 12. používateľ): ten istý spoj na tom istom prvku pri bode, kde sa spojili osi dvoch pomúrnic = jeden, presne v tom bode; inde sa nič nezlučuje */
  const SP = noKr ? {} : getSp(), JPs = SP.dup ? joinPts(R) : [], jAt = q => JPs.find(([x, y, r]) => Math.hypot(q.x - x, q.y - y) <= r + 5);
  /* 14. 12. používateľ (Špeciálne → rovnaký spoj na jednom mieste): 'each' = každý prvok svoj (zlúči sa len ten istý prvok nájdený dvakrát), 'one' = jeden spoj; vzdialenosť sameD mm (predvolené 5) */
  const SQ = noKr ? {} : getSp(), sMode = SQ.sameMode || 'each', sD = SQ.sameD != null ? +SQ.sameD : 5;
  const o2 = out.filter((q, i) => !out.some((o, j) => j < i && o.n === q.n && Math.hypot(o.x - q.x, o.y - q.y) < sD && (sMode === 'one' || o.el == null || o.el === q.el)));
  const keep = []; o2.forEach(q => { if (!SP.dup) { keep.push(q); return; } const J = jAt(q); if (!J) { keep.push(q); return; }
    const o = keep.find(z => z.n === q.n && z.el === q.el && z.jp === J); if (o) return; keep.push(Object.assign(q, {x: J[0], y: J[1], jp: J})); });
  /* 14. 12. používateľ (Špeciálne → Symboly cez seba): symboly bližšie ako spreadD sa odsunú po osi vlastného prvku smerom od bodu (k stredu prvku), kým sú od ostatných ďalej ako spreadD; najviac 3× spreadD. Len značka v 2D – kľúč miesta (3D) sa nemení. */
  if (!noKr && SQ.spread === 'el') { const D = SQ.spreadD != null ? +SQ.spreadD : 250, mid = {};
    C.forEach(c => { if (c.k == null) return; const m = mid[c.k] || (mid[c.k] = [0, 0, 0]); m[0] += c.at[0]; m[1] += c.at[1]; m[2]++; });
    const dirOf = q => { const S = R.sol[q.el]; if (!S || !S.u) return null; const lu = Math.hypot(S.u[0], S.u[1]) || 1, u = [S.u[0] / lu, S.u[1] / lu], m = mid[q.el], v = m && m[2] ? [m[0] / m[2] - q.x, m[1] / m[2] - q.y] : u; return v[0] * u[0] + v[1] * u[1] >= 0 ? u : [-u[0], -u[1]]; };
    const near = (q, A) => A.some(o => o !== q && Math.hypot(o.x - q.x, o.y - q.y) < D);
    if (D > 0) for (let it = 0; it < 6; it++) { let moved = false; keep.forEach(q => { if (!near(q, keep) || q.el == null) return; q.sp = q.sp || 0; if (q.sp >= 3 * D) return; const d = dirOf(q); if (!d) return; const st = D / 2; q.x += d[0] * st; q.y += d[1] * st; q.sp += st; moved = true; }); if (!moved) break; } }
  if (!noKr) segPlace(R, C).forEach(q => keep.push(q));
  return keep;
}
