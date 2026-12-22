// Panely v rovine strechy (22. 12. používateľ: „zavetrovacie väzníky W… a pri sedlovej streche rebrík – pri štíte, aby sme vedeli spraviť dlhšie prečnievanie strechy“).
//   W zavetrovací väzník: leží naplocho medzi dvomi väzníkmi od steny po hrebeň (šírka = svetlosť medzi nimi), pri stene stojí na pomúrnici malý zvislý rám; GL rebrík: krokvy a priečky postavené na výšku, ide ponad znížený štítový väzník a drží presah.
//   prvok {id, typ:'panel', pd, hl, a, b (os panelu po svahu, a dole), w (šírka v pôdoryse), tid} · typ W1… {t (hrúbka), v (šírka pásov), di (diagonály), zv (zvislý rám pri stene)} · GL1… {t (šírka dreva), v (výška), roz (rozostup priečok)}
//   Drevo panelu má vlastnú rovinu: ram = {P: [x, y, z], U, V, N} (jednotkové vektory), obrys B = [po U, po V], hrúbka k0…k1 po N; doska = to isté drevo ako zvislá doska (dreva.js) pre kontrolu prienikov a pôdorys (diagonály W ju nemajú – sú vnútri rámu).
// Vlastník: tento súbor; zvonka TYP_W, TYP_GL, platneTypyPanelov(T), platnyPanel(p), panely(prvky, typy, podlazia) → [{p, typ, u, n, sirka, znacka, dreva, tvar | chyba}], navrhPanelu({prvky, typy, podlazia, V (väzníky – vaznik.js)}, bod, pd, predpona) → {a, b, w} | {chyba}.
import {odcitaj, jednotkovy, kolmy, plus, skalar, vektorovy, dlzka} from './rovina.js';
import {podklady, rozsah} from './podklad.js';
import {rovinaNad} from './nadvaznost.js';
import {telesaPrutov} from './pruty.js';
import {predpona} from './druhy.js';

export const TYP_W = {t: 45, v: 120, di: 80, zv: true}, TYP_GL = {t: 45, v: 120, roz: 900};
const STLPIK = 70, NAJNIZSI_RAM = 300, PRI_HREBENI = 70;      // mm: koncová priečka W; nižší rám pri stene je plná doska; medzera od hrebeňa a nárožia (nárožná krokvička)
export const platneTypyPanelov = T => T.filter(t => t && /^(W|GL)\d+$/.test(t.id)).map(t => { const o = {id: t.id}; for (const [k, z] of Object.entries(predpona(t.id) === 'W' ? TYP_W : TYP_GL)) o[k] = typeof z === 'boolean' ? (typeof t[k] === 'boolean' ? t[k] : z) : Number.isFinite(t[k]) && t[k] > 0 ? t[k] : z; return o; });
export const platnyPanel = p => Number.isFinite(p.w) && p.w > 0;

// rám dlhý L, široký w: pásy po krajoch, koncové priečky, cik-cak
function drevaW(L, w, {v, di}) {
  const D = [['pás', [[0, 0], [L, 0], [L, v], [0, v]]], ['pás', [[0, w - v], [L, w - v], [L, w], [0, w]]], ['priečka', [[0, v], [STLPIK, v], [STLPIK, w - v], [0, w - v]]], ['priečka', [[L - STLPIK, v], [L, v], [L, w - v], [L - STLPIK, w - v]]]], od = STLPIK, po = L - STLPIK, n = Math.max(1, Math.round((po - od) / w)); if (po - od < 100 || w - 2 * v < 50) return D;
  const s = i => (od + (po - od) * i / n) / L, W = {S0: 0, S1: L, z0: 0, F: [0, L], N: [0, L], zd: () => v / 2, zh: () => w - v / 2, na: {hs: () => w - v, dv: () => v}, orez: B => orezVPasoch(B, od, po, v, w - v)};
  for (const x of telesaPrutov(Array.from({length: n}, (_, i) => ({a: [s(i), i % 2 ? 'dv' : 'hs'], b: [s(i + 1), i % 2 ? 'hs' : 'dv'], v: di})), W)) D.push(['diagonála', x.B]); return D;
}
const orezVPasoch = (B, a, b, c, d) => [[1, 0, -b], [-1, 0, a], [0, 1, -d], [0, -1, c]].reduce((Q, [x, y, z]) => polrovina(Q, x, y, z), B);
const polrovina = (B, a, b, c) => { const f = p => a * p[0] + b * p[1] + c, out = []; B.forEach((P, i) => { const Q = B[(i + 1) % B.length], p = f(P), q = f(Q); if (p <= 1e-9) out.push(P); if (p * q < 0 && Math.abs(p) > 1e-9 && Math.abs(q) > 1e-9) out.push([P[0] + (Q[0] - P[0]) * p / (p - q), P[1] + (Q[1] - P[1]) * p / (p - q)]); }); return out; };
// rebrík: krokvy po krajoch, priečky po rozostupe; stred = poloha štítového väzníka naprieč (tam sú medzi priečkami striedavo kusy na pribitie)
function drevaGL(L, w, {t, roz}, stred) {
  const D = [['krokva', [[0, 0], [L, 0], [L, t], [0, t]]], ['krokva', [[0, w - t], [L, w - t], [L, w], [0, w]]]], n = Math.max(1, Math.ceil((L - t) / roz)), s = i => (L - t) * i / n;
  for (let i = 0; i <= n; i++) D.push(['priečka', [[s(i), t], [s(i) + t, t], [s(i) + t, w - t], [s(i), w - t]]]);
  if (stred != null) for (let i = 0; i < n; i++) { const y = stred + (i % 2 ? t / 2 : -t / 2); D.push(['kus', [[s(i) + t, y - t / 2], [s(i + 1), y - t / 2], [s(i + 1), y + t / 2], [s(i) + t, y + t / 2]]]); }
  return D;
}

export function panely(prvky, typy, podlazia) {
  const P = prvky.filter(p => p.typ === 'panel'); if (!P.length) return []; const Pk = podklady(prvky, podlazia), stity = prvky.filter(p => p.typ === 'vaznik' && predpona(p.tid) === 'V');
  return P.map(p => { const u = jednotkovy(odcitaj(p.b, p.a)), n = kolmy(u), l = dlzka(odcitaj(p.b, p.a)), gl = predpona(p.tid) === 'GL', typ = typy.find(t => t.id === p.tid) || {id: p.tid, ...(gl ? TYP_GL : TYP_W)}, zaklad = {p, typ, u, n, sirka: p.w, znacka: typ.id};
    const nad = Pk.strechaNad(p.pd, p.a, u, 0, l), r = nad && rovinaNad(nad.plochy, plus(p.a, u, l / 2)); if (!r) return {...zaklad, chyba: 'Nad panelom nie je strešná rovina.'};
    const k = r[0] * u[0] + r[1] * u[1], h = Math.hypot(1, k), z = q => r[0] * q[0] + r[1] * q[1] + r[2], roh = plus(p.a, n, -p.w / 2), ram = {P: [...roh, z(p.a)], U: [u[0] / h, u[1] / h, k / h], V: [n[0], n[1], 0], N: [-k * u[0] / h, -k * u[1] / h, 1 / h]}, L = l * h, hr = gl ? typ.v : typ.t;
    const os = gl && stity.map(v => { const w = jednotkovy(odcitaj(v.b, v.a)); return Math.abs(vektorovy(u, w)) < 0.01 ? skalar(odcitaj(v.a, roh), n) : null; }).find(y => y != null && y > 2 * typ.t && y < p.w - 2 * typ.t);
    const dreva = (gl ? drevaGL(L, p.w, typ, os == null || os === false ? null : os) : drevaW(L, p.w, typ)).map(([meno, B]) => ({ram, B, k0: -hr, k1: 0, meno, ...(meno === 'diagonála' ? {} : {doska: lezata(p, u, n, B, k, h, hr, z(p.a))})}));
    if (!gl && typ.zv) { const o = Pk.opory(Pk.pd(p.pd).id).filter(q => q.pom || q.drevena).map(q => ({...q, r: rozsah(p.a, u, -400, 400, q.B)})).find(q => q.r && q.r[1] - q.r[0] > 1); if (o) { const s = (o.r[0] + o.r[1]) / 2 - typ.t / 2, vrch = z(p.a) + k * s - hr * h - 1; dreva.push(...ramPriStene(p.w, vrch - o.z, typ).map(([meno, B]) => ({ram: {P: [...plus(roh, u, s), o.z], U: [n[0], n[1], 0], V: [0, 0, 1], N: [u[0], u[1], 0]}, B, k0: 0, k1: typ.t, meno, doska: {P: plus(roh, u, s), u: n, n: [-u[0], -u[1]], B: B.map(q => [q[0], q[1] + o.z]), k0: -typ.t, k1: 0}}))); } }
    return {...zaklad, dreva, tvar: {S: [0, l], z0: z(p.a) - hr * h, H: [[0, z(p.a)], [l, z(p.b)]], opory: [], L, sklon: Math.atan(k) * 180 / Math.PI}}; });
}
// obdĺžnik v rovine strechy ako zvislá doska pozdĺž svahu
function lezata(p, u, n, B, k, h, hr, z0) { const S = B.map(q => q[0]), Y = B.map(q => q[1] - p.w / 2), b = (s, d) => [s / h + k / h * d, z0 + s * k / h - d / h], a = Math.min(...S), c = Math.max(...S); return {P: p.a, u, n, B: [b(a, hr), b(c, hr), b(c, 0), b(a, 0)], k0: Math.min(...Y), k1: Math.max(...Y)}; }
// zvislý rám na pomúrnici medzi väzníkmi: široký w, vysoký v
function ramPriStene(w, v, typ) { if (v < 60) return []; if (v < NAJNIZSI_RAM) return [['rám', [[0, 0], [w, 0], [w, v], [0, v]]]]; const p = Math.min(typ.v, v / 3), s = STLPIK, d = typ.v / 2, a = [s, p], b = [w - s, v - p], u = jednotkovy(odcitaj(b, a)), n = kolmy(u), X = plus(a, u, -200), Y = plus(b, u, 200);
  return [['rám', [[0, 0], [w, 0], [w, p], [0, p]]], ['rám', [[0, v - p], [w, v - p], [w, v], [0, v]]], ['rám', [[0, p], [s, p], [s, v - p], [0, v - p]]], ['rám', [[w - s, p], [w, p], [w, v - p], [w - s, v - p]]], ['rám', orezVPasoch([plus(X, n, -d), plus(Y, n, -d), plus(Y, n, d), plus(X, n, d)], s, w - s, p, v - p)]]; }

// kam sa panel zmestí v mieste kliknutia: W medzi dva susedné väzníky, GL od okraja štítu po bok prvého väzníka za štítom; po svahu od steny (GL od odkvapu) po hrebeň alebo nárožie
export function navrhPanelu({prvky, podlazia, V}, bod, pd, pred) {
  const Pk = podklady(prvky, podlazia), nad = Pk.strechaNad(pd, bod, [1, 0], -1, 1), r = nad && rovinaNad(nad.plochy, bod); if (!r || Math.hypot(r[0], r[1]) < 0.01) return {chyba: 'Klikni na šikmú plochu strechy medzi väzníkmi.'};
  const u0 = jednotkovy([r[0], r[1]]), W = V.filter(x => x.tvar && x.p.pd === pd && predpona(x.p.tid) === 'V' && Math.abs(vektorovy(x.u, u0)) < 0.02), u = W.length ? (skalar(W[0].u, u0) < 0 ? [-W[0].u[0], -W[0].u[1]] : W[0].u) : u0, n = kolmy(u);
  const Y = W.map(x => ({y: skalar(odcitaj(x.p.a, bod), n), t: x.sirka / 2})).sort((a, b) => a.y - b.y); let od = Y.filter(q => q.y <= 0).pop(), po = Y.find(q => q.y > 0);
  const E = 1e5, X = nad.plochy.filter(f => f.rov === r || (Math.abs(f.rov[0] - r[0]) < 1e-9 && Math.abs(f.rov[1] - r[1]) < 1e-9)), po2 = q => X.map(f => rozsah(q, u, -E, E, f.body)).filter(Boolean).reduce((a, b) => a ? [Math.min(a[0], b[0]), Math.max(a[1], b[1])] : b, null), po1 = X.map(f => rozsah(bod, n, -E, E, f.body)).filter(Boolean).reduce((a, b) => a ? [Math.min(a[0], b[0]), Math.max(a[1], b[1])] : b, null);
  if (!po1) return {chyba: 'Klikni na šikmú plochu strechy medzi väzníkmi.'}; let y0, y1;
  if (pred === 'GL') { const vlavo = -po1[0] < po1[1], I = vlavo ? Y : Y.slice().reverse(); if (I.length < 2) return {chyba: 'Rebrík potrebuje štítový väzník a prvý väzník za ním.'}; const v = I[1]; [y0, y1] = vlavo ? [po1[0], v.y - v.t] : [v.y + v.t, po1[1]]; }
  else { if (!od || !po) return {chyba: 'Klikni medzi dva väzníky.'}; y0 = od.y + od.t; y1 = po.y - po.t; }
  if (y1 - y0 < 200 || y1 - y0 > 4000) return {chyba: 'Medzi väzníkmi nie je pre panel vhodné miesto.'};
  const S = plus(bod, n, (y0 + y1) / 2), kraje = [y0 + 1, y1 - 1].map(y => po2(plus(bod, n, y))); if (kraje.some(q => !q)) return {chyba: 'Panel by prešiel cez okraj strechy.'}; let s0 = Math.max(...kraje.map(q => q[0])), s1 = Math.min(...kraje.map(q => q[1])) - PRI_HREBENI;
  if (pred !== 'GL') { const O = Pk.opory(pd).map(o => rozsah(S, u, s0, s1, o.B)).filter(Boolean).sort((a, b) => a[0] - b[0])[0]; if (O && O[0] - s0 < 3000) s0 = O[0]; }
  if (s1 - s0 < 500) return {chyba: 'Plocha strechy je na panel krátka.'};
  return {a: plus(S, u, s0).map(Math.round), b: plus(S, u, s1).map(Math.round), w: Math.round((y1 - y0) * 10) / 10 - 1};
}
