// Spoj na obrazovke. Nástroj: značka v ruke → pod myšou sa rozsvietia drevá („N5 na V15“) → klik; rovnaké miesta ostanú bledé a Enter ich potvrdí. Kde spoj program nečaká, stačia dva kliky na dve drevá; Shift + klik = ešte ďalšie drevo, Tab = iná dvojica pri myši. Nikdy neodmietne.
//   Spoj po dĺžke (kotvy): klik na hotový rad kotvu vynechá alebo pridá. Rovnako v 2D aj 3D.
// Pravý panel: čo spája, prečo nesedí, kovanie (počet, veľkosť, klince), strana, rozostup. Zmena obsahu platí pre celý kód, alebo len pre vybraté – tie dostanú ďalšie číslo.
// Vlastník: tento súbor; model: app/model/spoj.js, výpočet a ponuka: app/spoje/stav.js.
import {h} from '../spolocne/ui.js';
import {cast, pole, hodnota, tlacidlo, seg, spolocne} from '../zakazka/polia.js';
import {najdi, rovnakeSpoje} from '../spoje/hladanie.js';
import {ikonaZnacky} from '../spoje/ikona.js';
import {VYBER, diel} from '../spoje/diely.js';

const DOSAH = 16, KOTVA_PX = 12;      // px: tak ďaleko od spoja ho myš ešte nájde; pri kotve v rade
const DREVA = new Set(['stena', 'vaznik', 'krov', 'vaznica', 'panel', 'stlp', 'nosnik', 'strop', 'prut']);

// ── čo je pod myšou
// miesto v modeli: v pôdoryse kurzor, v 3D bod na prvom telese (strešná rovina a múr pred drevom sa preskočia)
function bodPodMysou(c, K) { if (c.pohlad === '2d') return K; const Z = c.zasahy().filter(x => !x.strecha), z = Z.find(x => !c.m.prvky.some(p => p.id === x.id && p.typ === 'stena' && !p.tid)) || Z[0]; return z ? z.bod : null; }
function kandidat(c, K) {
  const V = c.spoje.V(), b = bodPodMysou(c, K), o = c.o; if (!V || !b) return null; const h = {tol: c.naMm(DOSAH, [b[0], b[1], b[2] || 0]), kod: o.kod}, L = c.pohlad === '2d' ? [najdi(V, b, {...h, pd: c.pd.id}), najdi(V, b, h)].find(x => x.length) || [] : najdi(V, b, h);
  if (!L.length) return null; if (o.pri !== L[0].id) { o.pri = L[0].id; o.i = 0; } return L[o.i % L.length];
}
// drevo ako odkaz spoja: múr s pomúrnicou = v pôdoryse jeho pomúrnica (múr sám sa dá ukázať v 3D)
function drevoPodMysou(c) { const id = c.teleso(); if (!id) return null; const [a, b] = id.split(':'), p = c.m.prvky.find(q => q.id === a); if (!p || !DREVA.has(p.typ)) return null; return /^m\d+$/.test(b || '') ? id : p.typ === 'stena' && p.pom && c.pohlad === '2d' ? a + ':m0' : a; }
function menoDreva(c, r) { const [a, b] = r.split(':'), p = c.m.prvky.find(q => q.id === a), x = c.dreva().find(q => q.p.id === a); return (b && b[0] === 'm' ? 'pomúrnica ' : p && p.typ === 'stena' && !p.tid ? 'stena ' : '') + (x && x.znacka || a.toUpperCase()); }
// hotový rad (kotvy): spoj toho istého kódu na mieste a kotva pri myši
function vRade(c, g, K) { if (g.tvar !== 'dlzka') return null; const V = c.spoje.V(), P = g.spoje.map(id => c.m.prvky.find(p => p.id === id)).find(p => p && p.kod === c.o.kod), b = bodPodMysou(c, K); if (!P || !V.spoje[P.id]) return null; const B = V.spoje[P.id].body || [], d = q => Math.hypot(q[0] - b[0], q[1] - b[1]), naj = B.reduce((x, q) => !x || d(q) < d(x) ? q : x, null); return {id: P.id, kotva: naj && d(naj) < c.naMm(KOTVA_PX, naj) ? naj : null, b}; }
const uhol = g => { const a = Math.atan2((g.u || [1, 0])[1], (g.u || [1, 0])[0]) * 180 / Math.PI; return a > 90 ? a - 180 : a <= -90 ? a + 180 : a; };

const NASTROJ = {
  n: 'Spoj', volny: true, vod: true, moznosti: {kod: null, s: null, rad: null, i: 0, pri: null}, tab(o) { o.i++; },
  panel: c => c.o.kod ? panelKodu(c, c.o.kod, []) : [],
  navrh(c, body, K) {
    const SP = c.spoje, kod = c.o.kod; if (!kod) return null; if (!SP.V()) return {popis: 'počítam spoje…'}; const drzi = body.map(b => b.drevo), mena = r => r.map(x => menoDreva(c, x)).join(' + ');
    const g = !body.length && kandidat(c, K); if (g) { const x = vRade(c, g, K), r = SP.skus(g.id, kod), uz = !x && g.spoje.some(id => (c.m.prvky.find(p => p.id === id) || {}).kod === kod);
      return {nad: SP.dreva(g.k), nahlad: x || uz ? null : {g: {c: g.c}, kod, uhol: uhol(g), r}, popis: [g.popis, x ? (x.kotva ? 'vynechať' : 'pridať') : !uz && r && r.preco].filter(Boolean).join(' · ')}; }
    const d = drevoPodMysou(c), L = d && !drzi.includes(d) ? drzi.concat([d]) : drzi; return L.length ? {nad: SP.dreva(L), popis: mena(L)} : null;
  },
  klik(c, body, K) {
    const SP = c.spoje, {kod, s, rad} = c.o; SP.zahod(); if (!kod || !SP.V()) return []; const b = bodPodMysou(c, K), daj = (r, q) => Object.assign([q[0], q[1], q[2] || 0], {drevo: r}), g = !body.length && kandidat(c, K);
    if (g && c.shift) return g.k.map(r => daj(r, g.c)); if (g) { const x = vRade(c, g, K); if (x) upravRad(SP, x); else SP.poloz(g, kod, {s, rad}); return []; }
    const d = drevoPodMysou(c); if (!d || !b || body.some(q => q.drevo === d)) return body; const z = c.pohlad === '2d' ? (c.zasahy()[0] || {bod: [0, 0, 0]}).bod[2] : b[2], D = body.concat([daj(d, [b[0], b[1], z])]); if (D.length < 2 || c.shift) return D;
    SP.polozNaDreva(D.map(q => q.drevo), [b[0], b[1], z], kod, {s, rad}); return [];
  },
};
// klik na kotvu ju vynechá, klik medzi kotvy ju pridá; čo bolo ručne pridané alebo vynechané, sa tým zruší
const blizko = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 150;
function upravRad(SP, {id, kotva, b}) { const bod = (kotva || b).slice(0, 2).map(Math.round); SP.uprav([id], p => { const r = p.rad = {...(p.rad || {})}, bez = r.bez || [], nav = r.navyse || [], preco = kotva ? nav : bez; if (preco.some(q => blizko(q, bod))) { r[kotva ? 'navyse' : 'bez'] = preco.filter(q => !blizko(q, bod)); } else r[kotva ? 'bez' : 'navyse'] = (kotva ? bez : nav).concat([bod]); for (const k of ['bez', 'navyse']) if (r[k] && !r[k].length) delete r[k]; if (!Object.keys(r).length) delete p.rad; }, true); }

// ── pravý panel
const vyberDielu = (k, naZmenu, velkosti) => h('select', {trieda: 'rp-sel', 'aria-label': 'diel', 'data-diel': '', onchange: ev => naZmenu(ev.target.value)}, (VYBER[diel(k.d).t] || [k.d]).map(id => { const v = velkosti && velkosti.find(q => q.d === id); return h('option', {value: id, selected: id === k.d}, diel(id).n + (v && v.preco ? ' – ' + v.preco : '')); }));
// obsah detailu: každý diel veľkosť a počet, k nemu klince; uprav(fn) zmení kód alebo len vybraté
function kovanie(d, uprav) {
  return d.kov.flatMap((k, i) => [h('div', {trieda: 'spj-diel'}, vyberDielu(k, v => uprav(x => { x.kov[i].d = v; })), Object.assign(h('input', {value: k.n, inputmode: 'numeric', 'aria-label': 'kusov na spoj', title: 'kusov na spoj', 'data-pocet': i, onkeydown: ev => { if (ev.key === 'Enter') ev.target.blur(); ev.stopPropagation(); }, onchange: ev => { const v = Math.round(+ev.target.value); if (v >= 1 && v <= 99) uprav(x => { x.kov[i].n = v; }); else ev.target.value = k.n; }}))),
    ...(k.s || []).map(([id, n], j) => diel(id).t === 'klinec' ? h('div', {trieda: 'spj-diel spj-klince'}, vyberDielu({d: id}, v => uprav(x => { x.kov[i].s[j][0] = v; })), h('input', {value: n, inputmode: 'numeric', 'aria-label': 'klincov na jeden kus', title: 'klincov na jeden kus', 'data-klince': i, onkeydown: ev => { if (ev.key === 'Enter') ev.target.blur(); ev.stopPropagation(); }, onchange: ev => { const v = Math.round(+ev.target.value); if (v >= 0 && v <= 200) uprav(x => { x.kov[i].s[j][1] = v; }); else ev.target.value = n; }})) : null)]).filter(Boolean);
}
let lenVybrate = true;      // kam ide zmena obsahu: len vybraté (dostanú ďalšie číslo), alebo celý kód; drží sa, kým je appka otvorená
function panelKodu(c, kod, P) {
  const SP = c.spoje, d = SP.detail(kod), ids = P.map(p => p.id), vsetkych = c.m.prvky.filter(p => p.typ === 'spoj' && p.kod === kod).length, cast2 = P.length > 0 && P.length < vsetkych; if (!d) return [];
  const uprav = fn => { if (cast2 && lenVybrate) SP.zmenVybrate(ids, fn); else SP.zmenKod(kod, fn); }, nazov = h('input', {trieda: 'spj-nazov', value: d.n, maxlength: 60, spellcheck: 'false', 'aria-label': 'názov detailu', onkeydown: ev => { if (ev.key === 'Enter') ev.target.blur(); ev.stopPropagation(); }, onchange: ev => { const t = ev.target.value.trim(); if (t) SP.zmenKod(kod, x => { x.n = t; }); else ev.target.value = d.n; }});
  return [h('div', {trieda: 'spj-h'}, ikonaZnacky(d, 24), nazov), cast('Kovanie'), cast2 ? seg('Zmeniť', lenVybrate ? 'v' : 'k', [['v', 'Vybraté'], ['k', 'Všetky ' + kod]], v => { lenVybrate = v === 'v'; c.K.nastav(() => {}); }, 'data-rozsah') : null, ...kovanie(d, uprav)];
}
function panel(c, P) {
  const SP = c.spoje, V = SP.V(), ids = P.map(p => p.id), kod = spolocne(P, p => p.kod), R = P.map(p => ({p, r: V && V.spoje[p.id]})).filter(x => x.r), zle = new Map(); for (const {p, r} of R) if (r.preco) (zle.get(r.preco) || zle.set(r.preco, []).get(r.preco)).push(p.id);
  const vyber = L => c.K.vyber(L), kody = [...new Set(P.map(p => p.kod))].sort(), d = kod && SP.detail(kod), rady = R.filter(x => x.r.tvar === 'dlzka'), jednostranny = d && d.kov.some(k => k.n % 2 && ['uholnik', 'spojka', 'pas'].includes(k.t)), poRade = d && d.tvar === 'dlzka' && rady.length === P.length;
  const rucne = P.flatMap(p => [...((p.rad || {}).bez || []), ...((p.rad || {}).navyse || [])]).length, rad = k => (v => SP.uprav(ids, p => { const r = {...(p.rad || {})}; if (v == null) delete r[k]; else r[k] = v; if (Object.keys(r).length) p.rad = r; else delete p.rad; }));
  return [P.length === 1 && R.length ? h('div', {trieda: 'spj-co', 'data-spaja': ''}, R[0].r.popis) : null, ...[...zle].map(([t, L]) => h('button', {type: 'button', trieda: 'spj-zle', 'data-dovod': '', onclick: () => vyber(L)}, (P.length > 1 ? L.length + '× ' : '') + t)),
    ...(kod ? panelKodu(c, kod, P) : kody.map(k => h('button', {type: 'button', trieda: 'spj-kod', onclick: () => vyber(P.filter(p => p.kod === k).map(p => p.id))}, ikonaZnacky(SP.detail(k), 20), h('span', {}, (SP.detail(k) || {n: k}).n), h('b', {}, P.filter(p => p.kod === k).length + '×')))),
    jednostranny || poRade ? cast('Umiestnenie') : null, jednostranny ? tlacidlo('Na druhú stranu', 'data-strana', () => { const S = new Map(R.map(({p, r}) => [p.id, r.s || 1])); SP.uprav(ids, p => { p.s = -(p.s || S.get(p.id) || 1); }); }) : null,
    ...(poRade ? [pole('Rozostup', spolocne(P, p => (p.rad || {}).po || null) || (P.some(p => (p.rad || {}).po) ? null : d.rad.po), 'mm', rad('po'), {min: 100, max: 20000, prazdne: true}), pole('Od konca', P.every(p => (p.rad || {}).od == null) ? d.rad.od : spolocne(P, p => (p.rad || {}).od), 'mm', rad('od'), {min: 0, max: 5000, prazdne: true}), hodnota('Kusov', String(R.reduce((a, x) => a + x.r.n, 0))),
      rucne ? tlacidlo('Zrušiť ručné zmeny (' + rucne + ')', 'data-rad-vratit', () => SP.uprav(ids, p => { if (p.rad) { delete p.rad.bez; delete p.rad.navyse; if (!Object.keys(p.rad).length) delete p.rad; } })) : null] : []),
    P.length === 1 && R.length && R[0].r.m ? tlacidlo('Tu spoj netreba', 'data-netreba', () => { c.K.vyber([]); SP.netreba(ids[0]); }) : null].filter(Boolean);
}
// miesto bez spoja (krúžok na ploche): čo sa tu stretáva, návrh a „netreba“
export function panelMiesta(c, g) { const SP = c.spoje; return [h('div', {trieda: 'spj-co', 'data-spaja': ''}, g.popis), ...g.navrh.map(x => h('button', {type: 'button', trieda: 'spj-kod', 'data-poloz': x.kod, onclick: () => SP.poloz(g, x.kod, {rad: x.rad, novy: x.novy})}, ikonaZnacky(x.novy || SP.detail(x.kod), 20), h('span', {}, (x.novy || SP.detail(x.kod)).n), h('b', {}, x.kod))), g.netreba ? null : tlacidlo('Tu spoj netreba', 'data-netreba', () => SP.netreba(g.id))]; }

export const SPOJ_UI = {
  typ: 'spoj', nazov: 'Spoj', bezPodlazia: true, znacka: p => p.kod, nastroje: {spoj: NASTROJ}, panel,
  dvojklik(c, p) { const V = c.spoje.V(); if (V) c.K.vyber([p.id, ...rovnakeSpoje(V, c.m.prvky, p.id)]); },      // všetky rovnaké: ten istý kód na rovnakých miestach
};
