// Spoj na obrazovke. Nástroj: značka v ruke → pod myšou sa rozsvietia drevá („N5 na V15“) → klik; rovnaké miesta ostanú bledé a Enter ich potvrdí. Kde spoj program nečaká, stačia dva kliky na dve drevá; Shift + klik = ešte ďalšie drevo, Tab = iná dvojica pri myši. Nikdy neodmietne.
//   Spoj po dĺžke (kotvy): klik na hotový rad kotvu vynechá alebo pridá. Rovnako v 2D aj 3D.
//   Nový detail (o.novy): najprv sa ukážu drevá, potom sa vpravo vyberú kusy; kovanie na ploche je hneď vidno.
// Vlastník: tento súbor (nástroj); pravý panel: app/spoje/panel.js, výpočet a ponuka: app/spoje/stav.js, model: app/model/spoj.js.
import {cisloId} from '../model/cisloPrvku.js';
import {najdi, rovnakeSpoje} from '../spoje/hladanie.js';
import {jeCast, rozlozCast} from '../model/liatyBeton.js';
import {panelSpojov, panelKodu, panelNoveho, polozNovy, osadNovy} from '../spoje/panel.js';
import {prazdnyDetail, menoDetailu, kodNoveho} from '../spoje/novy.js';

const DOSAH = 16, KOTVA_PX = 12;      // px: tak ďaleko od spoja ho myš ešte nájde; pri kotve v rade
const DREVA = new Set(['stena', 'vaznik', 'krov', 'vaznica', 'panel', 'stlp', 'nosnik', 'strop', 'prut']);

// ── čo je pod myšou
// miesto v modeli: v pôdoryse kurzor, v 3D bod na prvom telese (strešná rovina a múr pred drevom sa preskočia)
function bodPodMysou(c, K) { if (c.pohlad === '2d') return K; const Z = c.zasahy().filter(x => !x.strecha), z = Z.find(x => !c.m.prvky.some(p => p.id === (jeCast(x.id) ? rozlozCast(x.id).prvok : x.id) && p.typ === 'stena' && !p.tid)) || Z[0]; return z ? z.bod : null; }
function kandidat(c, K) {
  const V = c.spoje.V(), b = bodPodMysou(c, K), o = c.o; if (!V || !b) return null; const h = {tol: c.naMm(DOSAH, [b[0], b[1], b[2] || 0]), kod: o.kod}, L = c.pohlad === '2d' ? [najdi(V, b, {...h, pd: c.pd.id}), najdi(V, b, h)].find(x => x.length) || [] : najdi(V, b, h);
  if (!L.length) return null; if (o.pri !== L[0].id) { o.pri = L[0].id; o.i = 0; } return L[o.i % L.length];
}
// drevo ako odkaz spoja: múr s pomúrnicou = v pôdoryse jeho pomúrnica (múr sám sa dá ukázať v 3D)
function drevoPodMysou(c) { const id = c.teleso(); if (!id) return null; const [a, b] = id.split(':'), p = c.m.prvky.find(q => q.id === a); if (!p || !DREVA.has(p.typ)) return null; return /^m\d+$/.test(b || '') ? id : p.typ === 'stena' && p.pom && c.pohlad === '2d' ? a + ':m0' : a; }
function menoDreva(c, r) { const [a, b] = r.split(':'), p = c.m.prvky.find(q => q.id === a), x = c.dreva().find(q => q.p.id === a); return (b && b[0] === 'm' ? 'pomúrnica ' : p && p.typ === 'stena' && !p.tid ? 'stena ' : '') + (x && x.znacka || cisloId(c.m.prvky, a)); }
// hotový rad (kotvy): spoj toho istého kódu na mieste a kotva pri myši
function vRade(c, g, K) { if (g.tvar !== 'dlzka') return null; const V = c.spoje.V(), P = g.spoje.map(id => c.m.prvky.find(p => p.id === id)).find(p => p && p.kod === c.o.kod), b = bodPodMysou(c, K); if (!P || !V.spoje[P.id]) return null; const B = V.spoje[P.id].body || [], d = q => Math.hypot(q[0] - b[0], q[1] - b[1]), naj = B.reduce((x, q) => !x || d(q) < d(x) ? q : x, null); return {id: P.id, kotva: naj && d(naj) < c.naMm(KOTVA_PX, naj) ? naj : null, b}; }
const uhol = g => { const a = Math.atan2((g.u || [1, 0])[1], (g.u || [1, 0])[0]) * 180 / Math.PI; return a > 90 ? a - 180 : a <= -90 ? a + 180 : a; };

const NASTROJ = {
  n: 'Spoj', volny: true, vod: true, moznosti: {kod: null, novy: null, s: null, rad: null, i: 0, pri: null}, tab(o) { o.i++; },
  nadpis: (o, m) => o.novy ? ['Nový detail', o.novy.d && o.novy.d.kov.length ? kodNoveho(m, o.novy.d) : null] : ['Spoj', o.kod], panel: c => c.o.novy ? panelNoveho(c) : c.o.kod ? panelKodu(c, c.o.kod) : [], enter: c => polozNovy(c),
  navrh(c, body, K) {
    const SP = c.spoje, {kod, novy} = c.o; if (!kod && !novy) return null; if (!SP.V()) return {popis: 'počítam spoje…'};
    if (novy && novy.ciel) { const r = osadNovy(SP, novy), g = SP.V().miesta.find(q => q.id === novy.ciel.id) || (r && r.miesto) || {c: novy.ciel.b}; const iny = !body.length && kandidat(c, K); return {nad: SP.dreva(novy.ciel.k), popis: iny && iny.id !== novy.ciel.id ? iny.popis : null, nahlad: novy.d.kov.length ? {g: {c: g.c}, kod: kodNoveho(c.m, novy.d), d: novy.d, uhol: uhol(g), r} : null}; } const drzi = body.map(b => b.drevo), mena = r => r.map(x => menoDreva(c, x)).join(' + ');
    const g = !body.length && kandidat(c, K); if (g) { if (novy) return {nad: SP.dreva(g.k), popis: g.popis}; const x = vRade(c, g, K), r = SP.skus(g.id, kod), uz = !x && g.spoje.some(id => (c.m.prvky.find(p => p.id === id) || {}).kod === kod);
      return {nad: SP.dreva(g.k), nahlad: x || uz ? null : {g: {c: g.c}, kod, uhol: uhol(g), r}, popis: [g.popis, x ? (x.kotva ? 'vynechať' : 'pridať') : !uz && r && r.preco].filter(Boolean).join(' · ')}; }
    const d = drevoPodMysou(c), L = d && !drzi.includes(d) ? drzi.concat([d]) : drzi; return L.length ? {nad: SP.dreva(L), popis: mena(L)} : null;
  },
  klik(c, body, K) {
    const SP = c.spoje, {kod, novy, s, rad} = c.o; SP.zahod(); if ((!kod && !novy) || !SP.V()) return []; const ciel = x => { c.K.nastav(M => { const n = M.spoj.novy, P = prazdnyDetail(SP.V().miesta.find(q => q.id === x.id) || {}); n.ciel = x; n.d = n.d && n.d.tvar === P.tvar ? {...n.d, v: P.v} : P; if (!n.meno) n.d.n = menoDetailu(n.d); }); return []; }; const b = bodPodMysou(c, K), daj = (r, q) => Object.assign([q[0], q[1], q[2] || 0], {drevo: r}), g = !body.length && kandidat(c, K);
    if (g && c.shift) return g.k.map(r => daj(r, g.c)); if (g && novy) return ciel({id: g.id, k: g.k, popis: g.popis}); if (g) { const x = vRade(c, g, K); if (x) upravRad(SP, x); else SP.poloz(g, kod, {s, rad}); return []; }
    const d = drevoPodMysou(c); if (!d || !b || body.some(q => q.drevo === d)) return body; const z = c.pohlad === '2d' ? (c.zasahy()[0] || {bod: [0, 0, 0]}).bod[2] : b[2], D = body.concat([daj(d, [b[0], b[1], z])]); if (D.length < 2 || c.shift) return D;
    const R = D.map(q => q.drevo), kam = [b[0], b[1], z]; if (novy) return ciel({k: R, b: kam, popis: R.map(r => menoDreva(c, r)).join(' + ')}); SP.polozNaDreva(R, kam, kod, {s, rad}); return [];
  },
};
// klik na kotvu ju vynechá, klik medzi kotvy ju pridá; čo bolo ručne pridané alebo vynechané, sa tým zruší
const blizko = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 150;
function upravRad(SP, {id, kotva, b}) { const bod = (kotva || b).slice(0, 2).map(Math.round); SP.uprav([id], p => { const r = p.rad = {...(p.rad || {})}, bez = r.bez || [], nav = r.navyse || [], preco = kotva ? nav : bez; if (preco.some(q => blizko(q, bod))) { r[kotva ? 'navyse' : 'bez'] = preco.filter(q => !blizko(q, bod)); } else r[kotva ? 'bez' : 'navyse'] = (kotva ? bez : nav).concat([bod]); for (const k of ['bez', 'navyse']) if (r[k] && !r[k].length) delete r[k]; if (!Object.keys(r).length) delete p.rad; }, true); }

export const SPOJ_UI = {
  typ: 'spoj', nazov: 'Spoj', bezPodlazia: true, znacka: p => p.kod, nastroje: {spoj: NASTROJ}, panel: panelSpojov,
  dvojklik(c, p) { const V = c.spoje.V(); if (V) c.K.vyber([p.id, ...rovnakeSpoje(V, c.m.prvky, p.id)]); },      // všetky rovnaké: ten istý kód na rovnakých miestach
};
