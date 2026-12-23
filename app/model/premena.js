// Premena vybratých prvkov v pôdoryse: posun, otočenie a zrkadlenie – jedna cesta pre všetky druhy prvkov (21. 12. používateľ: „vytvor mi funkciu posun… nech sa viem chytiť hociakého bodu“, 23. 12.: „dokončiť úpravy“).
//   T = {f: bod → bod, uhol: o koľko sa otočia smery (°), os?: smer osi zrkadlenia (°)} – vyrobia ho posunT([dx, dy]), otocT(stred, uhol), zrkadloT(A, B)
// Stena ide celá so svojou pomúrnicou (aj s vlastnými kusmi); samostatne vybratý kus pomúrnice ide sám (naviazaná ide len so stenou); okno a dvere bez steny idú po svojej stene; plocha strechy = celá strecha; susedné prvky sa nenaťahujú.
// Zrkadlená stena má vymenené konce, preto ľavý líc ostane ľavým lícom (aj posun pomúrnice, okná, stojky a raster – castiSteny.js). Texty ostanú čitateľné.
// Vlastník: tento súbor; zvonka posunT, otocT, zrkadloT, uholOtocenia(stred, odkiaľ, kam) → ° (−180 … 180), premen(prvky, ids, T) – mení prvky na mieste (volá sa vnútri stav.zmen alebo na kópii pre náhľad).
import {poluhol} from './rovina.js';
import {jePom, rozlozId} from './pomurnica.js';
import {JE_KROV} from './dreva.js';
import {jePlocha, rozlozPlochu} from './strecha.js';
import {sirkaTextu} from './kresbaTvary.js';
import {PRVKY} from './prvky.js';
import {obratCasti} from './castiSteny.js';
import {jeOtvor, rozlozOtvor, premenOtvor} from './otvory.js';
import {spojeDriev} from './spoj.js';

const RAD = Math.PI / 180, r = v => Math.round(v * 1000) / 1000 + 0;      // tisícina mm – otočené prvky ostanú presne napojené
export const posunT = ([dx, dy]) => ({uhol: 0, f: p => [r(p[0] + dx), r(p[1] + dy)]});
export const otocT = ([x, y], uhol) => { const c = Math.cos(uhol * RAD), s = Math.sin(uhol * RAD); return {uhol, f: p => [r(x + (p[0] - x) * c - (p[1] - y) * s), r(y + (p[0] - x) * s + (p[1] - y) * c)]}; };
export const zrkadloT = (A, B) => { const e = [B[0] - A[0], B[1] - A[1]], L2 = e[0] * e[0] + e[1] * e[1]; return {uhol: 0, os: Math.atan2(e[1], e[0]) / RAD, f: p => { const t = ((p[0] - A[0]) * e[0] + (p[1] - A[1]) * e[1]) / L2; return [r(2 * (A[0] + e[0] * t) - p[0]), r(2 * (A[1] + e[1] * t) - p[1])]; }}; };

export const uholOtocenia = (S, A, B) => { let u = (Math.atan2(B[1] - S[1], B[0] - S[0]) - Math.atan2(A[1] - S[1], A[0] - S[0])) / RAD; u = ((u % 360) + 360) % 360; return Math.round((u > 180 ? u - 360 : u) * 1000) / 1000; };
const uholT = (T, u) => T.os == null ? u + T.uhol : 2 * T.os - u;      // nový uhol smeru, ktorý mal uhol u (°)
const smerT = (T, v) => { const u = uholT(T, Math.atan2(v[1], v[0]) / RAD) * RAD, c = Math.cos(u), s = Math.sin(u); return [Math.abs(c) < 1e-12 ? 0 : c, Math.abs(s) < 1e-12 ? 0 : s]; };
const bodT = (P, T) => { const q = T.f(P); P[0] = q[0]; P[1] = q[1]; };
const kusT = (k, T) => { bodT(k.a, T); bodT(k.b, T); for (const x of ['ka', 'kb']) if (k[x]) k[x] = smerT(T, k[x]); };

function stena(p, T) {
  bodT(p.a, T); bodT(p.b, T); if (p.pom && p.pom.kusy) p.pom.kusy.forEach(k => kusT(k, T));
  if (T.os != null) { [p.a, p.b] = [p.b, p.a]; obratCasti(p); if (p.pom && p.pom.rohy) p.pom.rohy = Object.fromEntries(Object.entries(p.pom.rohy).map(([k, v]) => [k === 'a' ? 'b' : 'a', v])); }
}
// zrkadlený obrys strechy ide opačným smerom – poradie bodov aj hrán sa otočí (hrana i leží medzi bodmi i a i + 1)
function strecha(p, T) { p.body.forEach(B => bodT(B, T)); if (T.os != null) { p.body.reverse(); p.hrany.reverse(); p.hrany.push(p.hrany.shift()); } }
function kresba(p, T) {
  if (p.vypln) p.vypln = {...p.vypln, uhol: r(poluhol(uholT(T, p.vypln.uhol)))};
  if (p.typ === 'kruh') return bodT(p.s, T);
  if (p.typ === 'text') return text(p, T);
  p.body.forEach(B => bodT(B, T)); (p.diery || []).flat().forEach(B => bodT(B, T));
  if (p.typ === 'srafa') p.uhol = r(poluhol(uholT(T, p.uhol || 0)));
  if (p.typ === 'kota' && (p.smer !== 'z' || p.os)) { const v = smerT(T, p.os || (p.smer === 'v' ? [0, 1] : [1, 0])); delete p.os; if (Math.abs(v[1]) < 1e-6) p.smer = 'h'; else if (Math.abs(v[0]) < 1e-6) p.smer = 'v'; else { p.smer = 'z'; p.os = v; } }      // kóta drží svoj smer aj po otočení
}
// text: jeho obdĺžnik sa premení, písmo v ňom ostane čitateľné zľava doprava
function text(p, T) {
  const u0 = (p.u || 0) * RAD, w = sirkaTextu(p.t, p.vp), roh = (x, y) => [p.body[0][0] + x * Math.cos(u0) - y * Math.sin(u0), p.body[0][1] + x * Math.sin(u0) + y * Math.cos(u0)];
  let u = ((uholT(T, p.u || 0) % 360) + 360) % 360, zac = [0, T.os == null ? 0 : p.vp]; if (u > 90 + 1e-6 && u <= 270 + 1e-6) { u -= 180; zac = [w, T.os == null ? p.vp : 0]; } else if (u > 270) u -= 360;
  p.body[0] = T.f(roh(...zac)); p.u = r(u);
}
export function premen(prvky, ids, T) {
  const cele = new Set(ids.map(id => jePlocha(id) ? rozlozPlochu(id).strecha : id)), kusy = ids.filter(jePom).map(rozlozId).filter(k => !cele.has(k.stena)); spojeDriev(prvky, cele).forEach(id => cele.add(id));      // spoj ide so svojimi drevami
  for (const p of prvky) {
    if (!cele.has(p.id)) continue; const V = PRVKY.get(p.typ);
    if (p.typ === 'stena') stena(p, T);
    else if (p.typ === 'strecha') strecha(p, T);
    else if (V) { V.body(p).forEach(B => bodT(B, T)); if (T.os != null) V.zrkadli && V.zrkadli(p, T.f); else if (T.uhol) V.otoc && V.otoc(p, T.uhol); }
    else if (JE_KROV(p.typ)) { bodT(p.a, T); bodT(p.b, T); for (const k of ['ra', 'rb']) if (p[k] != null) p[k] = r(poluhol(uholT(T, p[k]))); if (T.os != null && p.op) p.op = {...(p.op.p ? {l: p.op.p} : {}), ...(p.op.l ? {p: p.op.l} : {})}; }      // úkosy koncov; dosky na väzníku ostanú na zrkadlovej strane
    else kresba(p, T);
  }
  for (const id of ids) if (jeOtvor(id) && !cele.has(rozlozOtvor(id).stena)) premenOtvor(prvky, id, T.f);
  for (const {stena: id, i} of kusy) { const w = prvky.find(p => p.id === id), k = w && w.pom && w.pom.kusy && w.pom.kusy[i]; if (k) kusT(k, T); }
}
