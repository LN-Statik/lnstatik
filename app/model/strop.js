// Drevený strop a otvor v strope (schodisko, komín, výlez). Strop leží na vrchu stien podlažia; stropnice sa rozložia do obrysu v jednom smere (stropnice.js), otvor v ňom dostane výmeny.
//   strop {id: 'st1', typ: 'strop', pd, hl, body [[x, y]…] (vonkajší obrys nosnej časti), u (smer stropníc, ° v pôdoryse), tid (typ), od? (spodok nad vrchom stien, mm), ro? (posun rastra), rk? (true = raster ide od druhého kraja)}
//   otvor {id: 'so1', typ: 'otvorStropu', pd, hl, a [x, y] (stred), s [dĺžka po smere u, šírka], u (°), d ('schody' | 'komin' | 'vylez')} – patrí stropu, v ktorom má stred; mimo stropu je to výlez medzi väzníkmi (rám medzi dolnými pásmi)
//   typ {id: 'ST1', n, b × h (stropnica), roz (raster osí od kraja), celo (hrúbka čelnej stropnice, 0 = bez nej), kraj (stropnica pri kraji), vym (výmen vedľa seba), uz (najmenšie uloženie dosky na stropnici), uloz (najmenšie uloženie stropnice na podpere), zaklop (hrúbka dosky, 0 = bez nej), skl? (skladba stropu – skladbyProjektu.js)}
// Bez statiky – len tvar a podpery. Predvolené čísla: DREVODOM.md.
// Vlastník: tento súbor (KNOW-HOW, časom na server); rozhranie: prvky.js. Zvonka STROP, OTVOR_STROPU, TYP_STROPU, POLIA_STROPU, DRUHY_OTVOROV, typStropu(typy, id), vsetkyTypyStropov(typy), stropPod(prvky, pd, bod) → strop, lokalne(p) → {u, n, lok, bod}, rozmerOtvoru(p) → obrys,
//   vyskaOtvoru(p, m) → mm (rovina otvoru), vrchStien(pd, p) → mm, navrhVysky(prvky, podlazia, pd, obrys) a smerStropnic(obrys) (návrh pri kreslení), rozlozStrop(p, typ, otvory).
import {odcitaj, jednotkovy, kolmy, plus, skalar, plocha, dlzka, uholPo, poluhol, vObryse} from './rovina.js';
import {rozlozStropnice, miestoNapisu} from './stropnice.js';
import {vazniky} from './vaznik.js';
import {rozsah, podklady} from './podklad.js';
import {obrysyDomu, domPod} from './obrysDomu.js';
import {idSkladby} from './skladba.js';

const RAD = Math.PI / 180, E = 0.5, NAJMENEJ = 200, KUSOK = 700;      // mm: rovnaká poloha; menší strop alebo otvor nemá zmysel; roh stropu bližšie k rohu domu je nakreslený po os alebo vnútorný líc steny
export const TYP_STROPU = {id: 'ST1', n: 'Strop', b: 60, h: 240, roz: 625, celo: 60, kraj: true, vym: 1, uz: 20, uloz: 40, zaklop: 22};
export const POLIA_STROPU = {b: [20, 400], h: [60, 800], roz: [200, 2500], celo: [0, 400], vym: [1, 3], uz: [0, 60], uloz: [0, 300], zaklop: [0, 100]};
export const DRUHY_OTVOROV = [['schody', 'Schodisko', [2600, 900]], ['komin', 'Komín', [500, 500]], ['vylez', 'Výlez', [1200, 700]]];
export const vsetkyTypyStropov = typy => { const M = (typy || []).filter(t => /^ST\d+$/.test(t.id)); return M.some(t => t.id === 'ST1') ? M : [TYP_STROPU, ...M]; };
export const typStropu = (typy, id) => { const T = vsetkyTypyStropov(typy); return T.find(t => t.id === id) || T[0]; };
const platneTypy = T => T.filter(t => /^ST\d+$/.test(t.id)).map(t => {
  const o = {...TYP_STROPU, id: t.id, n: typeof t.n === 'string' && t.n.trim() ? t.n.slice(0, 40) : 'Strop'};
  for (const [k, [min, max]] of Object.entries(POLIA_STROPU)) if (Number.isFinite(t[k]) && t[k] >= min && t[k] <= max) o[k] = t[k];
  if (typeof t.kraj === 'boolean') o.kraj = t.kraj; const skl = idSkladby(t.skl); if (skl) o.skl = skl; return o; });

const bodOk = b => Array.isArray(b) && b.length === 2 && b.every(Number.isFinite), mm = v => Math.round(v).toLocaleString('sk-SK');
const medze = L => [Math.min(...L), Math.max(...L)], os = (B, i) => B.map(q => q[i]), stred = ([a, b]) => (a + b) / 2;
const pdOf = (podlazia, p) => podlazia.find(x => x.id === p.pd) || podlazia[0];

// súradnice prvku: s po smere u, k kolmo (doľava); počiatok v strede otvoru alebo v prvom bode stropu
export function lokalne(p, O = p.a || p.body[0]) {
  const u = [Math.cos(p.u * RAD), Math.sin(p.u * RAD)], n = kolmy(u);
  return {u, n, lok: q => { const e = odcitaj(q, O); return [skalar(e, u), skalar(e, n)]; }, bod: (s, k) => plus(plus(O, u, s), n, k)};
}
export const rozmerOtvoru = p => { const {bod} = lokalne(p), [l, w] = p.s; return [bod(-l / 2, -w / 2), bod(l / 2, -w / 2), bod(l / 2, w / 2), bod(-l / 2, w / 2)]; };
export const vrchStien = (pd, p) => pd.z + pd.h + (p.od || 0);
export const stropPod = (prvky, pd, bod) => prvky.find(p => p.typ === 'strop' && p.pd === pd && vObryse(p.body, bod)) || null;
export function rozlozStrop(p, typ, otvory) {
  const {lok} = lokalne(p), sikmy = o => [0, 90, 180].every(a => Math.abs(poluhol(o.u - p.u) - a) > 0.5);
  const O = otvory.map(o => { const B = rozmerOtvoru(o).map(lok), [s0, s1] = medze(os(B, 0)), [k0, k1] = medze(os(B, 1)); return {id: o.id, s0, s1, k0, k1, sikmy: sikmy(o)}; });
  return rozlozStropnice({L: p.body.map(lok), typ, otvory: O, ro: p.ro, rk: p.rk});
}

// drevo stropu: doska od z0 po z1, po dĺžke a…b v smere u od bodu P, hrubá k0…k1 v smere n
const drevo = (meno, kluc, P, u, n, [a, b], [k0, k1], [z0, z1]) => { const hr = k1 - k0, v = z1 - z0; return {meno, kluc, P, u, n, B: [[a, z0], [b, z0], [b, z1], [a, z1]], k0, k1, rozmer: {a: Math.min(hr, v), b: Math.max(hr, v), L: Math.round(b - a)}}; };
const opacny = u => [-u[0], -u[1]];
const okolieSteny = w => { const n = kolmy(jednotkovy(odcitaj(w.b, w.a))), h = w.t / 2 + 350; return [plus(w.a, n, h), plus(w.b, n, h), plus(w.b, n, -h), plus(w.a, n, -h)]; };      // stena aj s miestom na jej značku
function drevaStropu(p, prvky, typy, podlazia) {
  const t = typStropu(typy, p.tid), {u, n, lok, bod} = lokalne(p), z0 = vrchStien(pdOf(podlazia, p), p), Z = [z0, z0 + t.h], otvory = prvky.filter(o => o.typ === 'otvorStropu' && o.pd === p.pd && vObryse(p.body, o.a)), R = rozlozStrop(p, t, otvory);
  const dreva = [
    ...R.J.map(x => ({...drevo('stropnica', x.kluc, bod(0, x.k0), u, n, [x.s0, x.s1], [0, t.b], Z), visi: [!!x.v0, !!x.v1]})),
    ...R.W.map(x => drevo('výmena', x.kluc, bod(x.s0, x.k0), n, opacny(u), [0, x.k1 - x.k0], [-t.b, 0], Z)),
    ...R.C.map(x => { const e = odcitaj(bod(...x.e), bod(0, 0)); return drevo('čelná stropnica', x.kluc, bod(...x.a), e, kolmy(e), [x.od, x.po], x.zn > 0 ? [0, t.celo] : [-t.celo, 0], Z); })];
  const L = p.body.map(lok), S = medze(os(L, 0)), K = medze(os(L, 1)), prekazky = [...otvory.map(rozmerOtvoru), ...prvky.filter(w => w.typ === 'stena' && w.pd === p.pd).map(okolieSteny)].map(B => B.map(lok));
  return {p, typ: t, u, n, sirka: t.b, obrys: p.body, priesvitne: true, dreva, otvory, chyby: R.chyby, popis: {p: bod(...miestoNapisu(R.J, prekazky, [stred(S), stred(K)])), u, t: t.b + ' × ' + t.h + ' / ' + mm(t.roz)}, tvar: {S, H: S.map(s => [s, Z[1]]), z0, vrch: Z[1]}};
}

// otvor: plocha bez dreva (dá sa vybrať); výlez mimo stropu má rám medzi dolnými pásmi susedných väzníkov
function drevaOtvoru(p, prvky, typy, podlazia) {
  const {u, n} = lokalne(p), pd = pdOf(podlazia, p), s = stropPod(prvky, p.pd, p.a), S = [-p.s[0] / 2, p.s[0] / 2], obrys = rozmerOtvoru(p);
  const {z = pd.z + pd.h, dreva = [], chyba} = s ? {z: vrchStien(pd, s) + typStropu(typy, s.tid).h} : ramVylezu(p, susedneVazniky(p, prvky, typy, podlazia));
  return {p, u, n, sirka: p.s[1], obrys, dreva, chyby: chyba ? [{t: chyba}] : [], plocha: {B: obrys, z: z + 2}, tvar: {S, H: S.map(q => [q, z]), z0: z}};
}
export const vyskaOtvoru = (p, m) => drevaOtvoru(p, m.prvky, m.typy, m.podlazia).plocha.z;
// najbližší väzník z každej strany otvoru, rovnobežný s ním (tvar sa ráta len im): [{k (os od stredu otvoru), t (hrúbka), z0, h (dolný pás)}] zľava
function susedneVazniky(p, prvky, typy, podlazia) {
  const {lok} = lokalne(p), popri = ({A, B}) => Math.abs(A[1] - B[1]) < 0.02 * Math.abs(A[0] - B[0]) && A[0] * B[0] < 0;
  const V = prvky.filter(q => q.typ === 'vaznik' && q.pd === p.pd).map(q => ({id: q.id, A: lok(q.a), B: lok(q.b)})).filter(popri).sort((x, y) => x.A[1] - y.A[1]);
  const K = new Map([V.filter(x => x.A[1] <= 0).pop(), V.find(x => x.A[1] > 0)].filter(Boolean).map(x => [x.id, x.A[1]])); if (!K.size) return [];
  return vazniky(prvky.filter(q => q.typ !== 'vaznik' || K.has(q.id)), typy, podlazia).filter(x => x.tvar).map(x => ({k: K.get(x.p.id), t: x.sirka, z0: x.tvar.z0, h: x.typ.dp})).sort((a, b) => a.k - b.k);
}
// výmeny cez celé pole medzi väzníkmi a bočnice, keď je otvor užší ako pole
function ramVylezu(p, V) {
  if (!V.length) return {chyba: 'otvor nie je v strope ani medzi väzníkmi'};
  const {u, n, bod} = lokalne(p), [l, w] = p.s, [vl, vp] = V, z = vl.z0 + vl.h, b = vl.t;
  if (V.some(x => Math.abs(x.k) < w / 2 + x.t / 2 - E)) return {z, chyba: 'otvor zasahuje do väzníka – posuň ho do poľa medzi nimi'};
  if (!vp) return {z, chyba: 'výlez nie je medzi dvoma väzníkmi'};
  const k0 = vl.k + b / 2, k1 = vp.k - vp.t / 2, Z = [Math.max(vl.z0, vp.z0), Math.min(z, vp.z0 + vp.h)];
  const vymena = (s, kluc) => drevo('výmena', kluc, bod(s, k0), n, opacny(u), [0, k1 - k0], [-b, 0], Z), bocnica = (k, kluc) => k >= k0 - E && k + b <= k1 + E ? [drevo('bočnica výlezu', kluc, bod(0, k), u, n, [-l / 2, l / 2], [0, b], Z)] : [];
  return {z, dreva: [vymena(-l / 2 - b, 'v0'), vymena(l / 2, 'v1'), ...bocnica(-w / 2 - b, 'l'), ...bocnica(w / 2, 'p')]};
}

// návrh pri kreslení: spodok stropu na najvyššiu podperu pod obrysom (vrch steny alebo pomúrnice), meraný od vrchu stien podlažia
export function navrhVysky(prvky, podlazia, pd, body) {
  const Z = podklady(prvky, podlazia).opory(pd.id).filter(o => body.some(q => vObryse(o.B, q)) || o.B.some(q => vObryse(body, q))).map(o => o.z);
  return Z.length ? Math.round(Math.max(...Z) - pd.z - pd.h) : 0;
}
// smer stropníc po kratšej strane obrysu (rovnobežne s jeho najdlhšou hranou alebo kolmo na ňu)
export function smerStropnic(body) {
  const hrany = body.map((a, i) => odcitaj(body[(i + 1) % body.length], a)), naj = hrany.reduce((m, e) => dlzka(e) > dlzka(m) + 1 ? e : m), a = poluhol(Math.round(Math.atan2(naj[1], naj[0]) / RAD * 100) / 100);
  const dlzkaV = u => { const {lok} = lokalne({u}, body[0]), [od, po] = medze(body.map(q => lok(q)[0])); return po - od; };
  return dlzkaV(a) <= dlzkaV(a + 90) + 1 ? a : poluhol(a + 90);
}

// smer sa drží v 0–180°; keď sa tým alebo zrkadlením vymenia strany, raster ide od druhého kraja – v dome ostane na svojom mieste
const smerStropu = (p, u, zrkadlo) => { p.u = poluhol(u); if ((Math.round((u - p.u) / 180) % 2 !== 0) === zrkadlo) return; if (p.rk) delete p.rk; else p.rk = true; };
// čo stropnicu podopiera: telesá a drevá s vrchom vo výške jej spodku (pôdorysy)
const lozisko = d => { const S = medze(os(d.B, 0)), q = (s, k) => plus(plus(d.P, d.u, s), d.n, k); return [q(S[0], d.k0), q(S[1], d.k0), q(S[1], d.k1), q(S[0], d.k1)]; };
const podpery = (z, V, T) => [...T.filter(k => Math.abs(k.z1 - z) <= 2).map(k => k.B), ...V.filter(y => y.p.typ !== 'strop' && y.p.typ !== 'otvorStropu' && y.dreva).flatMap(y => y.dreva.filter(d => !d.ram && Math.abs(Math.max(...os(d.B, 1)) - z) <= 2).map(lozisko))];
// dve podpery (alebo koniec na výmene) od seba aspoň polovicu dĺžky stropnice
function podopreta(d, P, uloz) {
  const [a, b] = medze(os(d.B, 0)), M = [...(d.visi[0] ? [a] : []), ...(d.visi[1] ? [b] : []), ...P.map(B => rozsah(plus(d.P, d.n, d.k1 / 2), d.u, a, b, B)).filter(r => r && r[1] - r[0] >= uloz - 1).flat()];
  return M.length > 0 && Math.max(...M) - Math.min(...M) >= (b - a) / 2;
}
// strop nakreslený po os alebo vnútorný líc stien: obrys domu, ku ktorému patrí (všetky rohy sú pri rohoch domu), inak null
function poSteny(m, p) {
  const X = p.body.reduce((s, q) => plus(s, q, 1 / p.body.length), [0, 0]), B = domPod(obrysyDomu(m.prvky.filter(w => w.typ === 'stena' && w.pd === p.pd)), X); if (!B || B.length !== p.body.length) return null;
  const pri = (q, L) => L.some(r => dlzka(odcitaj(q, r)) <= KUSOK); return p.body.every(q => pri(q, B)) && B.every(q => pri(q, p.body)) ? B : null;
}
export const STROP = {
  typ: 'strop', pred: 'st', meno: 'strop', druhy: [['strop', 'stropy', 'Stavba', 'strop']], typy: platneTypy,
  platny(p) {
    if (!Array.isArray(p.body) || p.body.length < 3 || !p.body.every(bodOk) || Math.abs(plocha(p.body)) < NAJMENEJ * NAJMENEJ) return false;
    p.u = Number.isFinite(p.u) ? poluhol(p.u) : 0; if (typeof p.tid !== 'string') p.tid = 'ST1'; for (const k of ['od', 'ro']) if (!Number.isFinite(p[k]) || !p[k]) delete p[k]; if (p.rk !== true) delete p.rk; return true;
  },
  body: p => p.body, otoc: (p, a) => smerStropu(p, p.u + a, false), zrkadli: (p, f) => smerStropu(p, uholPo(p.u, f), true),
  dreva: (prvky, typy, podlazia) => prvky.filter(p => p.typ === 'strop').map(p => drevaStropu(p, prvky, typy, podlazia)),
  kontrola: (m, V, T) => V.filter(x => x.p.typ === 'strop').flatMap(x => {
    const zac = 'Strop ' + x.p.id.toUpperCase() + ': ', P = podpery(x.tvar.z0, V, T), zle = x.dreva.filter(d => d.meno === 'stropnica' && !podopreta(d, P, x.typ.uloz)).length;
    const B = zle && poSteny(m, x.p), oprava = B ? {oprava: {n: 'Natiahnuť po steny', fn: M => { M.prvky.find(q => q.id === x.p.id).body = B; }}} : {};
    return [...x.chyby.map(c => ({ids: [c.o || x.p.id], text: zac + c.t})), ...(zle ? [{ids: [x.p.id], text: zac + (zle === 1 ? 'stropnica nemá' : zle + ' stropníc nemá') + ' na čom ležať (treba dve podpery)', ...oprava}] : [])]; }),
};
export const OTVOR_STROPU = {
  typ: 'otvorStropu', pred: 'so', meno: 'rám otvoru v strope', druhy: [['otvorStropu', 'otvory v strope', 'Stavba', 'otvorStropu']],
  platny(p) { if (!bodOk(p.a) || !bodOk(p.s) || p.s.some(v => v < NAJMENEJ || v > 2e4)) return false; p.u = Number.isFinite(p.u) ? poluhol(p.u) : 0; if (!DRUHY_OTVOROV.some(d => d[0] === p.d)) p.d = 'schody'; return true; },
  body: p => [p.a], otoc(p, a) { p.u = poluhol(p.u + a); }, zrkadli(p, f) { p.u = poluhol(uholPo(p.u, f)); },
  dreva: (prvky, typy, podlazia) => prvky.filter(p => p.typ === 'otvorStropu').map(p => drevaOtvoru(p, prvky, typy, podlazia)),
  kontrola: (m, V) => V.filter(x => x.p.typ === 'otvorStropu').flatMap(x => x.chyby.map(c => ({ids: [x.p.id], text: 'Otvor v strope ' + x.p.id.toUpperCase() + ': ' + c.t}))),
};
