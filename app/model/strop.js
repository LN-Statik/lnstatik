// Drevený strop a otvor v strope (schodisko, komín, výlez). Strop leží na vrchu stien podlažia; stropnice sa rozložia do obrysu v jednom smere, otvor v ňom dostane výmeny a jeho stropnice sa skrátia.
//   strop {id: 'st1', typ: 'strop', pd, hl, body [[x, y]…] (vonkajší obrys nosnej časti), u (smer stropníc, ° v pôdoryse), tid (typ), od? (spodok nad vrchom stien, mm), ro? (posun rastra), rk? (true = raster ide od druhého kraja)}
//   otvor {id: 'so1', typ: 'otvorStropu', pd, hl, a [x, y] (stred), s [dĺžka po smere u, šírka], u (°), d ('schody' | 'komin' | 'vylez')} – patrí stropu, v ktorom má stred; mimo stropu je to výlez medzi väzníkmi (rám medzi dolnými pásmi)
//   typ {id: 'ST1', n, b × h (stropnica), roz (raster osí od kraja), celo (hrúbka čelnej stropnice, 0 = bez nej), kraj (stropnica pri kraji), vym (výmen vedľa seba), uz (najmenšie uloženie dosky na stropnici), uloz (najmenšie uloženie stropnice na podpere), zaklop (hrúbka dosky, 0 = bez nej)}
//   Poradie: čelá → krajné stropnice → stropnice pri otvoroch → raster (os musí byť podopretá, inak stropnica tesne vedľa) → výmeny a skrátenie. Bez statiky – len tvar a podpery. Predvolené čísla: DREVODOM.md.
// Vlastník: tento súbor (KNOW-HOW, časom na server); rozhranie: prvky.js. Zvonka STROP, OTVOR_STROPU, TYP_STROPU, POLIA_STROPU, DRUHY_OTVOROV, typStropu(typy, id), vsetkyTypyStropov(typy), stropPod(prvky, pd, bod) → strop, lokalne(p) → {u, n, lok, bod}, rozmerOtvoru(p) → obrys, vyskaOtvoru(p, m) → mm (rovina otvoru), vrchStien(pd, p) → mm, navrhVysky(prvky, podlazia, pd, obrys) a smerStropnic(obrys) (návrh pri kreslení), rozlozStrop(p, typ, otvory).
import {odcitaj, jednotkovy, kolmy, plus, skalar, vektorovy, priesecnik, plocha, dlzka, uholPo} from './rovina.js';
import {vazniky} from './vaznik.js';
import {rozsah, podklady} from './podklad.js';

const RAD = Math.PI / 180, E = 0.5, KRATKY = 100, NAJMENEJ = 200;      // mm: rovnaká poloha; kratší zvyšok stropnice sa nerobí; menší strop alebo otvor nemá zmysel
export const TYP_STROPU = {id: 'ST1', n: 'Strop', b: 60, h: 240, roz: 625, celo: 60, kraj: true, vym: 1, uz: 20, uloz: 40, zaklop: 22};
export const POLIA_STROPU = {b: [20, 400], h: [60, 800], roz: [200, 2500], celo: [0, 400], vym: [1, 3], uz: [0, 60], uloz: [0, 300], zaklop: [0, 100]};
export const DRUHY_OTVOROV = [['schody', 'Schodisko', [2600, 900]], ['komin', 'Komín', [500, 500]], ['vylez', 'Výlez', [1200, 700]]];
export const vsetkyTypyStropov = typy => { const M = (typy || []).filter(t => /^ST\d+$/.test(t.id)); return M.some(t => t.id === 'ST1') ? M : [TYP_STROPU, ...M]; };
export const typStropu = (typy, id) => { const T = vsetkyTypyStropov(typy); return T.find(t => t.id === id) || T[0]; };
const platneTypy = T => T.filter(t => /^ST\d+$/.test(t.id)).map(t => { const o = {...TYP_STROPU, id: t.id, n: typeof t.n === 'string' && t.n.trim() ? t.n.slice(0, 40) : 'Strop'}; for (const [k, [a, b]] of Object.entries(POLIA_STROPU)) if (Number.isFinite(t[k]) && t[k] >= a && t[k] <= b) o[k] = t[k]; if (typeof t.kraj === 'boolean') o.kraj = t.kraj; return o; });

const bodOk = b => Array.isArray(b) && b.length === 2 && b.every(Number.isFinite), uhol = u => ((u % 180) + 180) % 180, mm = v => Math.round(v).toLocaleString('sk-SK');
export function lokalne(p, O = p.a || p.body[0]) { const u = [Math.cos(p.u * RAD), Math.sin(p.u * RAD)], n = kolmy(u); return {u, n, lok: q => { const e = odcitaj(q, O); return [skalar(e, u), skalar(e, n)]; }, bod: (s, k) => plus(plus(O, u, s), n, k)}; }
export const rozmerOtvoru = p => { const {bod} = lokalne(p), [l, w] = p.s; return [bod(-l / 2, -w / 2), bod(l / 2, -w / 2), bod(l / 2, w / 2), bod(-l / 2, w / 2)]; };
export const vrchStien = (pd, p) => pd.z + pd.h + (p.od || 0);
const vnutri = (B, p) => { let d = false; for (let i = 0, j = B.length - 1; i < B.length; j = i++) if ((B[i][1] > p[1]) !== (B[j][1] > p[1]) && p[0] < (B[j][0] - B[i][0]) * (p[1] - B[i][1]) / (B[j][1] - B[i][1]) + B[i][0]) d = !d; return d; };
export const stropPod = (prvky, pd, bod) => prvky.find(p => p.typ === 'strop' && p.pd === pd && vnutri(p.body, bod)) || null;

// úseky [od, do], kde je celý pás k0…k1 vnútri obrysu L (v súradniciach stropu)
function useky(L, k0, k1) {
  const na = k => { const S = []; L.forEach((a, i) => { const b = L[(i + 1) % L.length]; if ((a[1] > k) !== (b[1] > k)) S.push(a[0] + (b[0] - a[0]) * (k - a[1]) / (b[1] - a[1])); }); S.sort((a, b) => a - b); return S.flatMap((s, i) => i % 2 ? [[S[i - 1], s]] : []); }, prienik = (A, B) => A.flatMap(a => B.map(b => [Math.max(a[0], b[0]), Math.min(a[1], b[1])]).filter(([p, q]) => q - p > E));
  const K = [k0 + 0.01, k1 - 0.01, ...L.flatMap(q => [q[1] - 0.01, q[1] + 0.01]).filter(k => k > k0 && k < k1)]; return K.map(na).reduce(prienik);
}
// obrys odsadený dnu: hrana i o D[i]
function odsad(L, D) { const zn = Math.sign(plocha(L)) || 1, H = L.map((a, i) => { const e = jednotkovy(odcitaj(L[(i + 1) % L.length], a)); return {P: plus(a, kolmy(e), zn * D[i]), e}; }); return H.map((h, i) => { const g = H[(i + L.length - 1) % L.length]; return priesecnik(g.P, g.e, h.P, h.e) || h.P; }); }

// rozloženie: {J: [{k0, k1, s0, s1, kluc, meno, v0?, v1? (koniec visí na výmene)}], W: [výmeny {s0, s1, k0, k1, kluc}], C: [čelá {a, e, L, zn, kluc}], chyby: [{o? (id otvoru), t}]}
export function rozlozStrop(p, t, otvory) {
  const {u, lok} = lokalne(p, p.body[0]), L = p.body.map(lok), n = L.length, zn = Math.sign(plocha(L)) || 1, H = L.map((a, i) => { const e = jednotkovy(odcitaj(L[(i + 1) % n], a)); return {a, e, dl: dlzka(odcitaj(L[(i + 1) % n], a)), rovno: Math.abs(e[1]) < 0.035}; }), J = [], W = [], C = [], chyby = [];
  const dnu = odsad(L, H.map(h => h.rovno ? 0 : t.celo)), b = t.b, cez = (x, k0, k1, s0, s1) => Math.min(x.k1, k1) - Math.max(x.k0, k0) > E && Math.min(x.s1, s1) - Math.max(x.s0, s0) > E, volne = (k0, k1, s0, s1) => !J.some(x => cez(x, k0, k1, s0, s1));
  if (t.celo) H.forEach((h, i) => { if (h.rovno) return; const pred = H[(i + n - 1) % n], s = !pred.rovno ? t.celo * (1 + Math.abs(skalar(h.e, pred.e))) / Math.max(0.2, Math.abs(vektorovy(h.e, pred.e))) : 0; C.push({a: h.a, e: h.e, od: s, po: h.dl, zn, kluc: 'c' + i}); });
  if (t.kraj) H.forEach((h, i) => { if (!h.rovno) return; const ke = h.a[1], von = zn * Math.sign(h.e[0]), [k0, k1] = von > 0 ? [ke, ke + b] : [ke - b, ke], sa = Math.min(h.a[0], h.a[0] + h.e[0] * h.dl), sb = sa + h.dl; useky(dnu, k0, k1).filter(([a, c]) => Math.min(c, sb) - Math.max(a, sa) > 10).forEach(([s0, s1], j) => { if (volne(k0, k1, s0, s1)) J.push({k0, k1, s0, s1, kluc: 'k' + i + '.' + j, meno: 'stropnica'}); }); });
  // otvory v súradniciach stropu; stropnica tesne pri každom boku
  const vv = t.vym * b, O = otvory.map(o => { const S = rozmerOtvoru(o).map(lok), X = S.map(q => q[0]), K = S.map(q => q[1]); return {o, s0: Math.min(...X), s1: Math.max(...X), k0: Math.min(...K), k1: Math.max(...K), sikmy: Math.min(...[0, 90, 180].map(a => Math.abs(uhol(o.u - p.u) - a))) > 0.5}; });
  for (const o of O) { if (o.sikmy) { chyby.push({o: o.o.id, t: 'otvor nie je rovnobežný so stropnicami'}); continue; } for (const [k0, k1, z] of [[o.k0 - b, o.k0, 'l'], [o.k1, o.k1 + b, 'p']]) { const q = useky(dnu, k0, k1).find(([a, c]) => a <= o.s0 + E && c >= o.s1 - E); if (q && volne(k0, k1, ...q)) J.push({k0, k1, s0: q[0], s1: q[1], kluc: o.o.id + ':' + z, meno: 'stropnica'}); } }
  // raster osí od kraja; os, ktorú už kryje iná stropnica, sa preskočí, inak dosadne tesne vedľa
  const kM = Math.min(...L.map(q => q[1])), kX = Math.max(...L.map(q => q[1])); for (let i = 1; i < 400; i++) { const d = i * t.roz + (p.ro || 0), a = p.rk ? kX - d : kM + d; if (d >= kX - kM) break; if (d <= 0) continue; const U = useky(dnu, a - b / 2, a + b / 2); (U.length ? U : useky(dnu, a - 1, a + 1)).forEach(([s0, s1], j) => {
    const pri = J.filter(x => cez(x, a - b / 2, a + b / 2, s0, s1)); if (pri.some(x => a - x.k0 >= t.uz - E && x.k1 - a >= t.uz - E)) return; const k = [a - b / 2, ...pri.flatMap(x => p.rk ? [x.k0 - b, x.k1] : [x.k1, x.k0 - b])].filter(q => Math.abs(q - a + b / 2) <= b + E).sort((x, y) => Math.abs(x - a + b / 2) - Math.abs(y - a + b / 2)).map(q => [q, useky(dnu, q, q + b).find(([c, d]) => Math.min(d, s1) - Math.max(c, s0) > KRATKY)]).find(([q, S]) => S && volne(q, q + b, ...S)); if (k) J.push({k0: k[0], k1: k[0] + b, s0: k[1][0], s1: k[1][1], kluc: 'r' + i + '.' + j, meno: 'stropnica'}); }); }
  for (const o of O) { if (o.sikmy) continue; const cela = x => x.s0 <= o.s0 - vv + E && x.s1 >= o.s1 + vv - E, l = Math.max(...J.filter(x => x.k1 <= o.k0 + E && cela(x)).map(x => x.k1)), r = Math.min(...J.filter(x => x.k0 >= o.k1 - E && cela(x)).map(x => x.k0)); if (!Number.isFinite(l) || !Number.isFinite(r)) { chyby.push({o: o.o.id, t: 'otvor zasahuje na kraj stropu – výmena nemá na čom visieť'}); continue; }
    for (const x of J.slice()) { if (!cez(x, o.k0, o.k1, o.s0 - vv, o.s1 + vv)) continue; J.splice(J.indexOf(x), 1); if (o.s0 - vv - x.s0 >= KRATKY) J.push({...x, s1: o.s0 - vv, kluc: x.kluc + 'a', v1: true}); if (x.s1 - o.s1 - vv >= KRATKY) J.push({...x, s0: o.s1 + vv, kluc: x.kluc + 'b', v0: true}); }
    for (let j = 0; j < t.vym; j++) W.push({s0: o.s0 - (j + 1) * b, s1: o.s0 - j * b, k0: l, k1: r, kluc: o.o.id + ':v' + j}, {s0: o.s1 + j * b, s1: o.s1 + (j + 1) * b, k0: l, k1: r, kluc: o.o.id + ':w' + j}); }
  return {J, W, C, chyby, u};
}

const pd = (podlazia, p) => podlazia.find(x => x.id === p.pd) || podlazia[0], obd = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]];
function drevaStropu(p, prvky, typy, podlazia) {
  const t = typStropu(typy, p.tid), {u, n, bod} = lokalne(p, p.body[0]), z0 = vrchStien(pd(podlazia, p), p), z1 = z0 + t.h, otvory = prvky.filter(o => o.typ === 'otvorStropu' && o.pd === p.pd && vnutri(p.body, o.a)), R = rozlozStrop(p, t, otvory), roz = (a, L) => ({a: Math.min(a, t.h), b: Math.max(a, t.h), L: Math.round(L)});
  const dreva = [...R.J.map(x => ({meno: x.meno, kluc: x.kluc, P: bod(0, x.k0), u, n, B: obd(x.s0, x.s1, z0, z1), k0: 0, k1: x.k1 - x.k0, visi: [!!x.v0, !!x.v1], rozmer: roz(t.b, x.s1 - x.s0)})),
    ...R.W.map(x => ({meno: 'výmena', kluc: x.kluc, P: bod(x.s0, x.k0), u: n, n: [-u[0], -u[1]], B: obd(0, x.k1 - x.k0, z0, z1), k0: x.s0 - x.s1, k1: 0, rozmer: roz(t.b, x.k1 - x.k0)})),
    ...R.C.map(x => { const e = plus([u[0] * x.e[0], u[1] * x.e[0]], n, x.e[1]), P = bod(...x.a); return {meno: 'čelná stropnica', kluc: x.kluc, P, u: e, n: kolmy(e), B: obd(x.od, x.po, z0, z1), k0: x.zn > 0 ? 0 : -t.celo, k1: x.zn > 0 ? t.celo : 0, rozmer: roz(t.celo, x.po - x.od)}; })];
  const S = p.body.map(lokalne(p, p.body[0]).lok), X = S.map(q => q[0]), K = S.map(q => q[1]), stred = bod((Math.min(...X) + Math.max(...X)) / 2, (Math.min(...K) + Math.max(...K)) / 2);
  return {p, typ: t, u, n, sirka: t.b, obrys: p.body, priesvitne: true, dreva, otvory, chyby: R.chyby, popis: {p: stred, u, t: t.b + ' × ' + t.h + ' / ' + mm(t.roz)}, tvar: {S: [Math.min(...X), Math.max(...X)], H: [[Math.min(...X), z1], [Math.max(...X), z1]], z0, vrch: z1}};
}
// otvor: plocha bez dreva (dá sa vybrať); výlez mimo stropu má rám medzi dolnými pásmi susedných väzníkov
function drevaOtvoru(p, prvky, typy, podlazia) {
  const L = lokalne(p), {u, n, bod} = L, [l, w] = p.s, x = {p, u, n, sirka: w, obrys: rozmerOtvoru(p), dreva: [], chyby: []}, s = stropPod(prvky, p.pd, p.a); let z = pd(podlazia, p).z + pd(podlazia, p).h;
  if (s) z = vrchStien(pd(podlazia, s), s) + typStropu(typy, s.tid).h; else { const R = susedneVazniky(p, prvky, typy, podlazia); if (!R.length) x.chyby.push({t: 'otvor nie je v strope ani medzi väzníkmi'}); else if (R.some(r => Math.abs(r.k) < w / 2 + r.t / 2 - E)) { x.chyby.push({t: 'otvor zasahuje do väzníka – posuň ho do poľa medzi nimi'}); z = R[0].z0 + R[0].h; }
    else { const vl = R.filter(r => r.k < 0).pop(), vp = R.find(r => r.k > 0), q = vl || vp, k0 = vl && vl.k + vl.t / 2, k1 = vp && vp.k - vp.t / 2; z = q.z0 + q.h; if (!vl || !vp) x.chyby.push({t: 'výlez nie je medzi dvoma väzníkmi'}); else { const b = q.t, z0 = Math.max(vl.z0, vp.z0), z1 = Math.min(vl.z0 + vl.h, vp.z0 + vp.h), roz = d => ({a: Math.min(b, z1 - z0), b: Math.max(b, z1 - z0), L: Math.round(d)}), v = (a, c, kluc) => ({meno: 'výmena', kluc, P: bod(a, k0), u: n, n: [-u[0], -u[1]], B: obd(0, k1 - k0, z0, z1), k0: a - c, k1: 0, rozmer: roz(k1 - k0)}); x.dreva.push(v(-l / 2 - b, -l / 2, 'v0'), v(l / 2, l / 2 + b, 'v1'));
      for (const [a, c, kluc] of [[-w / 2 - b, -w / 2, 'l'], [w / 2, w / 2 + b, 'p']]) if (a >= k0 - E && c <= k1 + E) x.dreva.push({meno: 'bočnica výlezu', kluc, P: bod(0, a), u, n, B: obd(-l / 2, l / 2, z0, z1), k0: 0, k1: b, rozmer: roz(l)}); } } }
  return {...x, plocha: {B: x.obrys, z: z + 2}, tvar: {S: [-l / 2, l / 2], H: [[-l / 2, z], [l / 2, z]], z0: z}};
}
// vrchná plocha dreva v pôdoryse, na ktorej môže stropnica ležať
const lozisko = d => { const S = d.B.map(q => q[0]), a = Math.min(...S), b = Math.max(...S), q = (s, k) => plus(plus(d.P, d.u, s), d.n, k); return [q(a, d.k0), q(b, d.k0), q(b, d.k1), q(a, d.k1)]; };
// návrh pri kreslení: spodok stropu na najvyššiu podperu pod obrysom (vrch steny alebo pomúrnice) – od vrchu stien podlažia; smer stropníc po kratšej strane obrysu (podľa jeho najdlhšej hrany)
export function navrhVysky(prvky, podlazia, pd, body) { const Z = podklady(prvky, podlazia).opory(pd.id).filter(o => body.some(q => vnutri(o.B, q)) || o.B.some(q => vnutri(body, q))).map(o => o.z); return Z.length ? Math.round(Math.max(...Z) - pd.z - pd.h) : 0; }
export function smerStropnic(body) { let naj = null; body.forEach((a, i) => { const e = odcitaj(body[(i + 1) % body.length], a), l = dlzka(e); if (!naj || l > naj.l + 1) naj = {l, a: Math.atan2(e[1], e[0]) / RAD}; }); const sirka = a => { const {lok} = lokalne({u: a}, body[0]), S = body.map(q => lok(q)[0]); return Math.max(...S) - Math.min(...S); }, a = uhol(Math.round(naj.a * 100) / 100); return sirka(a) <= sirka(a + 90) + 1 ? a : uhol(a + 90); }
export const vyskaOtvoru = (p, m) => drevaOtvoru(p, m.prvky, m.typy, m.podlazia).plocha.z;
// najbližší väzník z každej strany otvoru, rovnobežný s ním (tvar sa ráta len im): k = vzdialenosť osi od stredu otvoru
function susedneVazniky(p, prvky, typy, podlazia) {
  const {lok} = lokalne(p), V = prvky.filter(q => q.typ === 'vaznik' && q.pd === p.pd).map(q => ({id: q.id, A: lok(q.a), B: lok(q.b)})).filter(({A, B}) => Math.abs(A[1] - B[1]) < 0.02 * Math.abs(A[0] - B[0]) && A[0] * B[0] < 0).sort((x, y) => x.A[1] - y.A[1]), K = new Map([V.filter(x => x.A[1] <= 0).pop(), V.find(x => x.A[1] > 0)].filter(Boolean).map(x => [x.id, x.A[1]]));
  return K.size ? vazniky(prvky.filter(q => q.typ !== 'vaznik' || K.has(q.id)), typy, podlazia).filter(x => x.tvar).map(x => ({k: K.get(x.p.id), t: x.sirka, z0: x.tvar.z0, h: x.typ.dp})).sort((a, b) => a.k - b.k) : [];
}

const otocOtvor = (p, a) => { p.u = uhol(p.u + a); }, zrkadliOtvor = (p, f) => { p.u = uhol(uholPo(p.u, f)); };
// smer sa drží v 0–180°; keď sa tým alebo zrkadlením vymenia strany, raster ide od druhého kraja – v dome ostane na svojom mieste
const smerStropu = (p, u, zrkadlo) => { p.u = uhol(u); if ((Math.round((u - p.u) / 180) % 2 !== 0) === zrkadlo) return; if (p.rk) delete p.rk; else p.rk = true; };
export const STROP = {
  typ: 'strop', pred: 'st', meno: 'strop', druhy: [['strop', 'stropy', 'Stavba', 'strop']], typy: platneTypy,
  platny(p) { if (!Array.isArray(p.body) || p.body.length < 3 || !p.body.every(bodOk) || Math.abs(plocha(p.body)) < NAJMENEJ * NAJMENEJ) return false; p.u = Number.isFinite(p.u) ? uhol(p.u) : 0; if (typeof p.tid !== 'string') p.tid = 'ST1'; for (const k of ['od', 'ro']) if (!Number.isFinite(p[k]) || !p[k]) delete p[k]; if (p.rk !== true) delete p.rk; return true; },
  body: p => p.body, otoc: (p, a) => smerStropu(p, p.u + a, false), zrkadli: (p, f) => smerStropu(p, uholPo(p.u, f), true),
  dreva: (prvky, typy, podlazia) => prvky.filter(p => p.typ === 'strop').map(p => drevaStropu(p, prvky, typy, podlazia)),
  // na čom stropnice ležia: vrch stien, pomúrnic a dreva v rovnakej výške; koniec na výmene je podopretý
  kontrola(m, V, T) { return V.filter(x => x.p.typ === 'strop').flatMap(x => { const z = x.tvar.z0, zac = 'Strop ' + x.p.id.toUpperCase() + ': ', podpery = [...T.filter(k => Math.abs(k.z1 - z) <= 2).map(k => k.B), ...V.filter(y => y.p.typ !== 'strop' && y.p.typ !== 'otvorStropu' && y.dreva).flatMap(y => y.dreva.filter(d => !d.ram && Math.abs(Math.max(...d.B.map(q => q[1])) - z) <= 2).map(lozisko))];
    const zle = x.dreva.filter(d => d.meno === 'stropnica').filter(d => { const S = d.B.map(q => q[0]), a = Math.min(...S), b = Math.max(...S), P = plus(d.P, d.n, d.k1 / 2), R = podpery.map(B => rozsah(P, d.u, a, b, B)).filter(r => r && r[1] - r[0] >= x.typ.uloz - 1), M = [...(d.visi[0] ? [a] : []), ...(d.visi[1] ? [b] : []), ...R.flat()]; return !M.length || Math.max(...M) - Math.min(...M) < (b - a) / 2; });
    return [...x.chyby.map(c => ({ids: [c.o || x.p.id], text: zac + c.t})), ...(zle.length ? [{ids: [x.p.id], text: zac + (zle.length === 1 ? 'stropnica nemá' : zle.length + ' stropníc nemá') + ' na čom ležať (treba dve podpery)'}] : [])]; }); },
};
export const OTVOR_STROPU = {
  typ: 'otvorStropu', pred: 'so', meno: 'rám otvoru v strope', druhy: [['otvorStropu', 'otvory v strope', 'Stavba', 'otvorStropu']],
  platny(p) { if (!bodOk(p.a) || !bodOk(p.s) || p.s.some(v => v < NAJMENEJ || v > 2e4)) return false; p.u = Number.isFinite(p.u) ? uhol(p.u) : 0; if (!DRUHY_OTVOROV.some(d => d[0] === p.d)) p.d = 'schody'; return true; },
  body: p => [p.a], otoc: otocOtvor, zrkadli: zrkadliOtvor,
  dreva: (prvky, typy, podlazia) => prvky.filter(p => p.typ === 'otvorStropu').map(p => drevaOtvoru(p, prvky, typy, podlazia)),
  kontrola: (m, V) => V.filter(x => x.p.typ === 'otvorStropu').flatMap(x => x.chyby.map(c => ({ids: [x.p.id], text: 'Otvor v strope ' + x.p.id.toUpperCase() + ': ' + c.t}))),
};
