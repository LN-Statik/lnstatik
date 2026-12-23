// Osadenie spoja: z miesta (ktoré drevá a kde sa dotýkajú) a detailu (čo tam príde) vypočíta polohu každého kusu kovania a povie, čo nesadne a prečo. Spoj po dĺžke a po výške rozloží na viac miest.
//   osad(miesto, detail, C, spoj?) → {diely: [{d (diel), t, o, y, z?, l?}…], n (koľkokrát je detail – kotvy v rade, inak 1), s?: [mm…] (polohy po dĺžke), body?: [[x, y, z]…] (tie isté v priestore), preco ('' = sedí)} – výsledok pre obrazovku aj výpis
//   C = kontext(kusy, dotyky): {K, podla (odkaz → kusy), stred ([x, y] stavby), pri (odkaz → dotyky)}; spoj môže mať vlastnú stranu s a rozostup rad: po, od, bez, navyse
//   Situácia S pre plechy.js a tyce.js: {a, b, A, B, K, vsetky, n, c, o, d, stred, strana, body?}
// Vlastník: tento súbor (KNOW-HOW, časom na server); zvonka osad, kontext, radSpoja(detail, miesto, spoj) → {po, od, bez, navyse}.
import {skal, plus3, usecka} from './priestor.js';
import {okolo, podlaOdkazov} from './kusy.js';
import {vyskaKusu, miestoZDotykov} from './miesta.js';
import {PLECHY} from './plechy.js';
import {TYCE} from './tyce.js';
import {polohy, rovnomerne} from './rady.js';
import {diel} from '../diely.js';
import {STANDARD} from '../detaily.js';
import {RAD_NA} from './naco.js';

const DOSAH = 320, OD_KRAJA = 150;      // mm: v okolí sa hľadajú prekážky; prvá a posledná skrutka po výške od konca styku
const PODPERY = new Set(['POM', 'STENA', 'DS', 'ZAKLAD']), VAZNIKY = new Set(['V', 'N', 'PN']), MURIVO = new Set(['STENA', 'ZAKLAD']);

export function kontext(K, D) {
  const pri = new Map(), daj = (r, d) => (pri.get(r) || pri.set(r, []).get(r)).push(d); for (const d of D) { daj(d.a.id, d); daj(d.b.id, d); }
  const L = K.filter(k => k.skup !== 'ZAKLAD'), stred = [0, 1].map(i => (Math.min(...L.map(k => k.o[i][0])) + Math.max(...L.map(k => k.o[i][1]))) / 2); return {K, podla: podlaOdkazov(K), stred, pri};
}
// líce druhého dreva, na ktorom sa prvé opiera, a stred dotyku na ňom
function lico(k, n, c) { const r = k.R.reduce((p, q) => skal(q, n) > skal(p, n) ? q : p), m = [r[0], r[1], r[2]]; return {n: m, c: plus3(c, [m, -(skal(r, c) + r[3])])}; }
const spolu = (a, b) => a.map((q, i) => [Math.min(q[0], b[i][0]), Math.max(q[1], b[i][1])]), stredO = o => o.map(q => (q[0] + q[1]) / 2);
const patri = (k, r) => k.jed === r || k.id === r || k.ref === r, otoceny = d => ({...d, a: d.b, b: d.a, n: [-d.n[0], -d.n[1], -d.n[2]]});
function situacia(g, D, C, spoj, bod) {
  const prve = g.k.find(r => patri(g.kusy[0], r)), T = D.map(d => patri(d.a, prve) ? d : otoceny(d)), H = T.reduce((p, d) => d.r[0] * d.r[1] > p.r[0] * p.r[1] ? d : p), {n} = lico(H.b, H.n, H.c);
  const rovnake = T.filter(d => skal(d.n, H.n) > 0.95 && Math.abs(skal(n, [d.c[0] - H.c[0], d.c[1] - H.c[1], d.c[2] - H.c[2]])) < 5), o = rovnake.map(d => d.o).reduce(spolu), {c} = lico(H.b, H.n, bod || stredO(o));
  const K = okolo(C.K, c.map(v => [v - DOSAH, v + DOSAH]), 0), z = R => K.filter(k => R.some(r => patri(k, r))), alebo = (L, k) => L.length ? L : [k];      // drevá cez seba (kolízia): líce môže byť ďaleko od dotyku – vtedy platí len samotné drevo
  return {a: H.a, b: H.b, A: alebo(z([prve]), H.a), B: alebo(z(g.k.filter(r => r !== prve)), H.b).map(k => H.b.zvyseny && k.nad || k), vsetky: z(g.k), K, n, c, o, d: H, stred: C.stred, strana: spoj && Math.abs(spoj.s) === 1 ? spoj.s : 0};
}
// dotyky v žiadanej výške; keď o výške nemá zmysel hovoriť (krokvy medzi sebou, stena, nosník, stĺp), platia všetky
function uroven(g, v) {
  if (!v || g.kusy.some(k => !vyskaKusu(k)) || !g.kusy.some(k => VAZNIKY.has(k.skup))) return g.D;
  const ma = d => [vyskaKusu(d.a), vyskaKusu(d.b)], obe = g.D.filter(d => ma(d).includes(v) && ma(d).every(q => q === v || !q)); return obe.length ? obe : g.D.filter(d => ma(d).includes(v));
}
// tri a viac driev: kovanie sa rozdelí na dvojice, ktoré sa dotýkajú; oporu z viacerých kusov (roh pomúrnic) a dvojicu klieština–krokva–klieština drží ako jeden celok
function dvojice(g) {
  if (g.k.length < 3 || g.kl.includes(' roh ') || g.kl.includes(' pár ') || g.k.slice(1).every(r => g.D.some(d => (d.a.jed === r && PODPERY.has(d.a.skup)) || (d.b.jed === r && PODPERY.has(d.b.skup))))) return [g];
  const G = new Map(); for (const d of g.D) { const q = [d.a.jed, d.b.jed].sort().join('|'); (G.get(q) || G.set(q, []).get(q)).push(d); } return [...G.values()].map(D => miestoZDotykov(D));
}
const deleno = (n, k) => Array.from({length: k}, (_, i) => Math.floor(n / k) + (i < n % k ? 1 : 0));
// rozostup: čo má spoj sám, inak čo má detail (nezmenený detail z knižnice má na niektorých miestach iný bežný rozostup)
const bezny = det => { const s = STANDARD.find(d => d.kod === det.kod); return s && s.rad && det.rad && s.rad.po === det.rad.po && s.rad.od === det.rad.od; };
export const radSpoja = (det, g, spoj) => { const r = (spoj && spoj.rad) || {}, z = (bezny(det) && RAD_NA[g.druh]) || det.rad || {po: 1000, od: 200}; return {po: r.po || z.po, od: r.od == null ? z.od : r.od, bez: r.bez || [], navyse: r.navyse || []}; };

// rozsah obalu po osi dl
const poOsi = (o, {P, u}) => { const T = [0, 1].flatMap(i => [0, 1].map(j => (o[0][i] - P[0]) * u[0] + (o[1][j] - P[1]) * u[1])); return [Math.min(...T), Math.max(...T)]; };
// prah pod dverami sa vyreže – kotva tam nesmie prísť
const bezDveri = (U, dvere) => dvere.reduce((L, [a, b]) => L.flatMap(([c, d]) => [[c, Math.min(d, a)], [Math.max(c, b), d]].filter(([x, y]) => y - x > 1)), U);
function radom(g, det, C, spoj) {
  const {nosny, P, u} = g.dl, naOs = q => (q[0] - P[0]) * u[0] + (q[1] - P[1]) * u[1], r = radSpoja(det, g, spoj), z = g.o[2][1], pom = nosny.skup === 'POM', L = nosny.skup === 'DS' && nosny.jed === g.k[0] ? (C.podla.get(nosny.id) || []).filter(k => k.zvisly && k.o[2][0] < z + 150 && k.o[2][1] > z + 150).map(k => k.o) : pom ? (C.pri.get(nosny.id) || []).filter(d => d.b.id === nosny.id && d.a.skup !== 'POM').map(d => d.o) : [];
  return polohy({useky: bezDveri(g.D.map(d => poOsi(d.o, g.dl)), nosny.dvere || []), prekazky: L.map(o => poOsi(o, g.dl)), rad: r, bez: r.bez.map(naOs), navyse: r.navyse.map(naOs)});
}
// bod dotyku vo vzdialenosti s po dĺžke: v strede styku naprieč, pri zvislom styku v strede spoločnej výšky
function bodNa(g, s) {
  const {P, u} = g.dl, m = [-u[1], u[0]], D = g.D.filter(d => { const r = poOsi(d.o, g.dl); return s >= r[0] - 1 && s <= r[1] + 1; }); if (!D.length) return null; const d = D.reduce((p, q) => q.r[0] * q.r[1] > p.r[0] * p.r[1] ? q : p), k = (d.c[0] - P[0]) * m[0] + (d.c[1] - P[1]) * m[1], q = [P[0] + u[0] * s + m[0] * k, P[1] + u[1] * s + m[1] * k, d.c[2]];
  if (Math.abs(d.n[2]) < 0.5) { const V = [[d.a, 2], [d.b, -2]].map(([t, e]) => usecka(t.R, plus3(q, [d.n, e]), [0, 0, 1])); if (V.every(Boolean)) q[2] += (Math.max(V[0][0], V[1][0]) + Math.min(V[0][1], V[1][1])) / 2; return {d, q}; }
  return {d, q: lico(d.b, d.n, q).c};
}

export function osad(g, det, C, spoj = {}) {
  const dl = det.tvar === 'dlzka' && g.dl ? radom(g, det, C, spoj) : null, vysl = [], zle = [], body = []; const daj = (S, k, n) => { const x = diel(k.d), f = PLECHY[x.t] || TYCE[x.t] || (x.t === 'tyc' ? TYCE.kotva : null); if (!f || !n) return; const r = f(S, x, n, k.ako); vysl.push(...r.diely);
    const doMuriva = MURIVO.has(S.b.skup) && PLECHY[x.t] && !(k.s || []).some(([q]) => ['kotva', 'hmozdinka', 'tyc'].includes(diel(q).t)) ? 'klince v murive nedržia' : ''; const m = (S.d.medzera < 0 ? 'drevá idú cez seba' : '') || r.preco || doMuriva || (S.d.medzera > 0 ? `medzi drevami je medzera ${S.d.medzera} mm` : ''); if (m) zle.push(m); };
  if (dl) for (const s of dl) { const x = bodNa(g, s); if (!x) continue; body.push(x.q.map(v => Math.round(v * 10) / 10)); for (const k of det.kov) daj(situacia(g, [x.d], C, spoj, x.q), k, k.n); }
  else for (const k of det.kov) { const P = dvojice(g), N = k.t === 'svornik' ? P.map((_, i) => i ? 0 : k.n) : deleno(k.n, P.length);
    P.forEach((p, i) => { const v = det.v || '', U = v === 'hd' ? ['d', 'h'].map(q => [q, uroven(p, q)]) : [[v, uroven(p, v)]], jedna = U.length > 1 && U[0][1] === U[1][1] ? [U[0]] : U, M = deleno(N[i], jedna.length);
      jedna.forEach(([q, D], j) => { if (!M[j]) return; if (!D.length) { zle.push((q === 'h' ? 'hore' : 'dole') + ' sa nedotýkajú'); return; } const S = situacia(p, D, C, spoj); if (p !== g) S.vsetky = S.K.filter(x => g.k.some(r => patri(x, r))); if (det.tvar === 'vyska' && p.z) S.body = rovnomerne([p.z[0] + OD_KRAJA, p.z[1] - OD_KRAJA], M[j]).map(z => [S.c[0], S.c[1], z]); daj(S, k, M[j]); }); }); }
  return {diely: vysl, n: dl ? dl.length : 1, ...(dl ? {s: dl.map(Math.round), body} : {}), preco: dl && !dl.length ? 'na toto miesto sa kotva nezmestí' : zle[0] || ''};
}
