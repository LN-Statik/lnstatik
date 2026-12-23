// Strop a otvor v strope na obrazovke. Strop: klik dovnútra domu (celý dom), dva protiľahlé rohy (šírka, Tab, výška = presný rozmer) alebo klikaný obrys; smer stropníc je najprv kratšia strana. Otvor: jeden klik = stred (Tab ho otočí o 90°); mimo stropu je to výlez, ktorý si sadne do poľa medzi väzníky.
// Vlastník: tento súbor; model: app/model/strop.js. Zvonka STROP_UI, OTVOR_STROPU_UI.
import {h} from '../spolocne/ui.js';
import {noveId} from '../projekt/model.js';
import {cast, dvojica, pole, seg, spolocne, tlacidlo, hodnota, prepinac} from '../zakazka/polia.js';
import {POLIA_STROPU, DRUHY_OTVOROV, typStropu, vsetkyTypyStropov, stropPod, lokalne, rozmerOtvoru, vyskaOtvoru, vrchStien, navrhVysky, smerStropnic, STROP} from '../model/strop.js';
import {jadroTypu, zosuladStropy} from '../model/skladbyProjektu.js';
import {riadokSkladby} from '../zakazka/ponukaSkladieb.js';
import {vazniky} from '../model/vaznik.js';
import {drevaModelu} from '../model/dreva.js';
import {telesaModelu} from '../model/kolizie.js';
import {rozsah} from '../model/podklad.js';
import {plus, odcitaj, jednotkovy, kolmy, skalar, vektorovy, dlzka, plocha, poluhol} from '../model/rovina.js';

const mm = v => Math.round(v).toLocaleString('sk-SK'), r = q => q.map(Math.round), kopia = q => JSON.parse(JSON.stringify(q)), stred = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], veta = t => t[0].toUpperCase() + t.slice(1) + '.';
const obal = B => [0, 1].map(i => { const X = B.map(q => q[i]); return Math.max(...X) - Math.min(...X); }), rozmery = B => { const [w, v] = obal(B); return mm(w) + ' × ' + mm(v); };
let viac = false;      // rozbalené Ďalšie nastavenia
const odkaz = () => h('button', {trieda: 'pk-odkaz rp-viac', type: 'button', 'data-viac': '', onclick: ev => { viac = !viac; const p = ev.target.closest('.rp'); if (p) p.dispatchEvent(new CustomEvent('obnov')); }}, viac ? 'Menej' : 'Ďalšie nastavenia');

// ── typ stropu: zmena platí pre všetky stropy typu
function castTypu(S, typ) {
  const daj = k => v => S.zmen(M => { let t = M.typy.find(q => q.id === typ.id); if (!t) M.typy.push(t = kopia(typ)); t[k] = v; }), medze = k => ({min: POLIA_STROPU[k][0], max: POLIA_STROPU[k][1]});
  const cislo = (n, k, jednotka = 'mm') => pole(n, typ[k], jednotka, daj(k), medze(k)), nula = (n, k) => pole(n, typ[k] || null, 'mm', v => daj(k)(v || 0), {prazdne: true, ...medze(k), placeholder: 'bez'});
  return [dvojica('Stropnica', [['šírka stropnice', typ.b, daj('b'), medze('b')], ['výška stropnice', typ.h, daj('h'), medze('h')]]), cislo('Raster', 'roz'), nula('Čelná stropnica', 'celo'), typ.skl ? null : nula('Záklop', 'zaklop'),
    ...(viac ? [prepinac('Krajná stropnica', typ.kraj, daj('kraj')), cislo('Výmen vedľa seba', 'vym', ''), cislo('Okraj dosky', 'uz'), cislo('Najmenšie uloženie', 'uloz')] : [])];
}
// skladba stropu (platí pre typ); záklop je jej vrstva hneď na stropniciach
const castSkladby = (S, typ, naSkladbu) => [cast('Skladba'), ...riadokSkladby({S, druh: 'strop', id: typ.skl || null, jadro: jadroTypu(typ), uprav: naSkladbu, vyber: (M, id) => { let t = M.typy.find(q => q.id === typ.id); if (!t) M.typy.push(t = kopia(typ)); if (id) t.skl = id; else delete t.skl; zosuladStropy(M); }})];
function vyberTypu(m, tid, vyber) {
  const typy = vsetkyTypyStropov(m.typy).map(t => h('option', {value: t.id, selected: t.id === tid}, t.id + ' · ' + t.b + ' × ' + t.h)), rozne = tid == null ? [h('option', {value: '', selected: true, disabled: true}, 'rôzne')] : [];
  const sel = h('select', {trieda: 'rp-sel', 'aria-label': 'typ stropu', 'data-typ-stropu': '', onchange: () => vyber(sel.value)}, ...rozne, ...typy, h('option', {value: '+'}, '+ nový typ')); return h('div', {trieda: 'rp-r'}, h('span', {}, 'Typ'), sel);
}
function novyTyp(M, vzor) { const n = Math.max(...vsetkyTypyStropov(M.typy).map(t => +t.id.slice(2))) + 1, t = {...kopia(vzor), id: 'ST' + n}; if (!M.typy.some(q => q.id === vzor.id)) M.typy.push(kopia(vzor)); M.typy.push(t); return t.id; }

// ── strop
const SMER = [['kratsia', 'Kratšia', 'stropnice idú po kratšej strane'], ['0', 'Vodorovne'], ['90', 'Zvislo']];
function navrhStropu({m, o, pd, hl}, B, hotovo) {
  const typ = typStropu(m.typy, o.tid), body = B.map(r), id = noveId(m.prvky, 'st'), od = navrhVysky(m.prvky, m.podlazia, pd, body);
  const p = {id, typ: 'strop', pd: pd.id, hl: hl.id, body, u: o.smer === 'kratsia' ? smerStropnic(body) : +o.smer, tid: typ.id, ...(od ? {od} : {})}; if (!STROP.platny(p)) return null;
  return {prvky: m.prvky.concat([p]), ...(m.typy.some(t => t.id === typ.id) ? {} : {typy: m.typy.concat([kopia(typ)])}), ids: [id], hotovo, popis: rozmery(body)};
}
function panelNastroja(c) {
  const daj = k => v => c.K.nastav(M => { M.strop[k] = v; }), typ = typStropu(c.m.typy, c.o.tid);
  return [cast('Strop'), seg('Kreslí sa', c.o.sposob, [['obdl', 'Dva rohy'], ['obrys', 'Obrys']], daj('sposob'), 'data-sposob'), seg('Smer stropníc', c.o.smer, SMER, daj('smer'), 'data-smer-stropu'),
    cast('Typ'), vyberTypu(c.m, typ.id, id => { if (id === '+') c.S.zmen(M => { id = novyTyp(M, typ); }); daj('tid')(id); }), ...castTypu(c.S, typ), odkaz(), ...castSkladby(c.S, typ, c.naSkladbu)].filter(Boolean);
}
// čo je s týmto stropom a jeho otvormi zle (hlásenia bez začiatku Strop ST1)
function hlasenia(m, p) {
  const z = id => (m.podlazia.find(x => x.id === id) || m.podlazia[0]).z, V = drevaModelu(m.prvky, m.typy, m.podlazia).filter(x => x.p.typ !== 'strop' || x.p.id === p.id);
  return STROP.kontrola(m, V, telesaModelu(m.prvky, z)).map(q => h('div', {trieda: 'rp-kol'}, veta(q.text.split(': ').slice(1).join(': '))));
}
// podlaha vyššieho podlažia patrí na vrch stropu; keď je inde, tlačidlo ju tam posunie (s ňou aj všetky podlažia nad ňou)
function podlazieNadStropom(c, p, typ) {
  const pd = c.m.podlazia.find(x => x.id === p.pd) || c.m.podlazia[0], nad = c.m.podlazia.filter(x => x.z > pd.z).sort((a, b) => a.z - b.z)[0], d = nad ? vrchStien(pd, p) + typ.h + (typ.zaklop || 0) - nad.z : 0; if (!nad || Math.abs(d) < 1 || Math.abs(d) > 1500) return [];
  return [tlacidlo('Podlahu ' + nad.n + ' na vrch stropu (' + (d > 0 ? '+' : '−') + mm(Math.abs(d)) + ')', 'data-podlahu-na-strop', () => c.S.zmen(M => M.podlazia.filter(x => x.z >= nad.z).forEach(x => { x.z = Math.round(x.z + d); })))];
}
function panelStropu(c, P, zmiesane) {
  const ids = new Set(P.map(p => p.id)), m = c.m, vsetky = (M, fn) => M.prvky.filter(p => ids.has(p.id)).forEach(fn), daj = fn => c.S.zmen(M => vsetky(M, fn)), sp = f => spolocne(P, f), nepovinne = k => v => daj(p => { if (v) p[k] = v; else delete p[k]; });
  const jeden = P.length === 1 ? P[0] : null, tid = sp(p => p.tid), typ = tid && typStropu(m.typy, tid), u = sp(p => p.u), m2 = P.reduce((s, p) => s + Math.abs(plocha(p.body)), 0) / 1e6;
  return [cast(zmiesane || !jeden ? 'Stropy (' + P.length + ')' : 'Strop'), ...(jeden ? hlasenia(m, jeden) : []),
    seg('Smer stropníc', u === 0 || u === 90 ? String(u) : null, SMER.slice(1), v => daj(p => { p.u = +v; }), 'data-smer-stropu'), pole('Spodok nad stenou', sp(p => p.od || 0), 'mm', nepovinne('od'), {min: -1e4}), hodnota('Plocha', m2.toFixed(1).replace('.', ',') + ' m²'), ...(jeden && typ ? podlazieNadStropom(c, jeden, typ) : []),
    cast('Typ'), vyberTypu(m, tid, id => c.S.zmen(M => { if (id === '+') id = novyTyp(M, typ || typStropu(M.typy, P[0].tid)); vsetky(M, p => { p.tid = id; }); })), ...(typ ? castTypu(c.S, typ) : []),
    ...(viac ? [pole('Uhol stropníc', u, '°', v => daj(p => { p.u = poluhol(v); }), {min: -360, max: 360}), pole('Posun rastra', sp(p => p.ro || 0) || null, 'mm', nepovinne('ro'), {prazdne: true, min: -5000, max: 5000, placeholder: '0'}), prepinac('Raster od druhého kraja', sp(p => !!p.rk), nepovinne('rk'))] : []), odkaz(), ...(typ ? castSkladby(c.S, typ, c.naSkladbu) : [])].filter(Boolean);
}
export const STROP_UI = {
  typ: 'strop', nazov: 'Strop', panel: panelStropu,
  nastroje: {strop: {
    moznosti: {tid: 'ST1', sposob: 'obdl', smer: 'kratsia'}, bezCiary: o => o.sposob === 'obdl', obdlznik: o => o.sposob === 'obdl', vyska: c => c.pd.z + c.pd.h, panel: panelNastroja,
    navrh(c, body, K) {
      if (c.o.sposob === 'obdl') { const a = body[0], dom = !a && c.dom(); return a ? navrhStropu(c, [a, [K[0], a[1]], K, [a[0], K[1]]], true) : dom ? navrhStropu(c, dom, true) : null; }
      const konci = body.length > 2 && dlzka(odcitaj(K, body[0])) < 1, B = konci ? body : body.concat([K]); return B.length < 3 ? null : navrhStropu(c, B, konci);
    },
    enter: (c, body) => c.o.sposob === 'obrys' && body.length > 2 ? navrhStropu(c, body, true) : null,
  }},
  // rohy (r0…) a stredy hrán (h0…)
  uchopy: (p, z) => p.body.flatMap((q, i, B) => { const w = B[(i + 1) % B.length], S = stred(q, w); return [{id: p.id, k: 'r' + i, bod: q.slice(), os: q, pevny: B[(i + B.length - 1) % B.length].slice(), z}, {id: p.id, k: 'h' + i, bod: S, os: S.slice(), pevny: S.slice(), z}]; }),
  vyskaUchopu: (p, pd) => vrchStien(pd, p),
  navrhUchopu(prvky, u, K, L) {
    const P = kopia(prvky), p = P.find(x => x.id === u.id); if (!p || !K) return P; const i = +u.k.slice(1), j = (i + 1) % p.body.length;
    if (u.k[0] === 'r') { p.body[i] = r(L != null ? plus(u.pevny, jednotkovy(odcitaj(K, u.pevny)), L) : K); return P; }
    const [a, b] = [p.body[i], p.body[j]], v = kolmy(jednotkovy(odcitaj(b, a))), d0 = skalar(odcitaj(K, u.bod), v), d = L != null ? (Math.sign(d0) || 1) * L : d0; p.body[i] = r(plus(a, v, d)); p.body[j] = r(plus(b, v, d)); return P;
  },
  popisUchopu(u, novy) { const p = novy.find(x => x.id === u.id); return p ? rozmery(p.body) : ''; },
  ciele(p, pd) { const z = vrchStien(pd, p), H = p.body.map((q, i, B) => [q, B[(i + 1) % B.length], z]); return {body: H.flatMap(([q, w]) => [[...q, z, 'koncove'], [...stred(q, w), z, 'stredy']]), hrany: H}; },
};

// ── otvor v strope
// kóty od bokov otvoru po kraj stropu: [bod na boku, bod na kraji, poloha čiary]
function kotyKuKraju(p, S) {
  const {u, n, bod} = lokalne(p), [l, w] = p.s;
  return [[u, l / 2, 0], [u, -l / 2, 0], [n, 0, w / 2], [n, 0, -w / 2]].flatMap(([v, s, k]) => { const q = bod(s, k), smer = plus([0, 0], v, Math.sign(s + k)), R = rozsah(q, smer, 0, 1e6, S.body); return R && R[1] < 1e6 ? [[q, plus(q, smer, R[1]), q]] : []; });
}
// výlez mimo stropu: smer podľa najbližšieho väzníka, stred do poľa medzi dva susedné → krátky popis, alebo null (väzník tu nie je)
function doPola(p, K, m) {
  const V = vazniky(m.prvky, m.typy, m.podlazia).filter(x => x.tvar && x.p.pd === p.pd), kolmo = (x, n) => skalar(odcitaj(x.p.a, K), n); if (!V.length) return null;
  const {n, u} = V.reduce((a, b) => Math.abs(kolmo(b, b.n)) < Math.abs(kolmo(a, a.n)) ? b : a), R = V.filter(x => Math.abs(vektorovy(x.u, u)) < 0.02).map(x => kolmo(x, n)), l = Math.max(...R.filter(k => k <= 0)), q = Math.min(...R.filter(k => k > 0));
  p.u = poluhol(Math.atan2(u[1], u[0]) * 180 / Math.PI); if (Number.isFinite(l) && Number.isFinite(q)) p.a = r(plus(K, n, (l + q) / 2)); return ' · medzi väzníkmi';
}
function navrhOtvoru({m, o, pd, hl}, K) {
  const S = stropPod(m.prvky, pd.id, K), id = noveId(m.prvky, 'so'), p = {id, typ: 'otvorStropu', pd: pd.id, hl: hl.id, a: r(K), s: o.s.slice(), u: S ? (S.u + (o.otoc ? 90 : 0)) % 180 : 0, d: o.d}, kde = S ? '' : doPola(p, K, m);
  if (kde == null) return {chyba: 'Ukáž na strop alebo medzi väzníky.'}; return {prvky: m.prvky.concat([p]), ids: [id], hotovo: true, koty: S ? kotyKuKraju(p, S) : [], popis: mm(p.s[1]) + ' × ' + mm(p.s[0]) + kde};
}
const zakladnyRozmer = d => DRUHY_OTVOROV.find(q => q[0] === d)[2].slice(), VELKOST = {min: 200, max: 2e4};
const riadkyOtvoru = (d, s, daj) => [seg('Druh', d, DRUHY_OTVOROV.map(q => [q[0], q[1]]), v => daj(p => { p.d = v; p.s = zakladnyRozmer(v); }), 'data-druh-otvoru'),
  dvojica('Šírka × dĺžka', [['šírka otvoru', s[1], v => daj(p => { p.s = [p.s[0], v]; }), VELKOST], ['dĺžka otvoru', s[0], v => daj(p => { p.s = [v, p.s[1]]; }), VELKOST]])];
const nastrojOtvoru = (kluc, d) => ({
  moznosti: {d, s: zakladnyRozmer(d), otoc: false}, vyska: c => c.pd.z + c.pd.h, navrh: (c, body, K) => navrhOtvoru(c, K), tab: o => { o.otoc = !o.otoc; },
  panel: c => { const daj = fn => c.K.nastav(M => fn(M[kluc])); return [cast('Rozmer'), ...riadkyOtvoru(c.o.d, c.o.s, daj), prepinac('Otočiť o 90°', c.o.otoc, v => daj(M => { M.otoc = v; }))]; },
});
export const OTVOR_STROPU_UI = {
  typ: 'otvorStropu', nazov: 'Otvor v strope', nastroje: {otvorStropu: nastrojOtvoru('otvorStropu', 'schody'), vylez: nastrojOtvoru('vylez', 'vylez')},
  panel(c, P) {
    const ids = new Set(P.map(p => p.id)), daj = fn => c.S.zmen(M => M.prvky.filter(p => ids.has(p.id)).forEach(fn)), sp = f => spolocne(P, f), chyby = new Set(drevaModelu(c.m.prvky, c.m.typy, c.m.podlazia).filter(x => ids.has(x.p.id)).flatMap(x => x.chyby.map(q => q.t)));
    return [cast('Rozmer'), ...[...chyby].map(t => h('div', {trieda: 'rp-kol'}, veta(t))), ...riadkyOtvoru(sp(p => p.d), [sp(p => p.s[0]), sp(p => p.s[1])], daj), tlacidlo('Otočiť o 90°', 'data-otocit', () => daj(p => { p.u = (p.u + 90) % 180; }))];
  },
  // stred a stredy štyroch bokov
  uchopy(p, z) { const {bod} = lokalne(p), [l, w] = p.s; return [['stred', bod(0, 0), bod(0, 0)], ...[['s1', l / 2, 0], ['s0', -l / 2, 0], ['k1', 0, w / 2], ['k0', 0, -w / 2]].map(([k, s, q]) => [k, bod(s, q), bod(-s, -q)])].map(([k, bod, pevny]) => ({id: p.id, k, bod, os: bod.slice(), pevny, z})); },
  vyskaUchopu: (p, pd, m) => vyskaOtvoru(p, m),
  navrhUchopu(prvky, u, K, L) {
    const P = kopia(prvky), p = P.find(x => x.id === u.id); if (!p || !K) return P; if (u.k === 'stred') { p.a = r(L != null ? plus(u.pevny, jednotkovy(odcitaj(K, u.pevny)), L) : K); return P; }
    const v = jednotkovy(odcitaj(u.bod, u.pevny)), d = Math.max(200, Math.round(L != null ? L : skalar(odcitaj(K, u.pevny), v))); p.s[u.k[0] === 's' ? 0 : 1] = d; p.a = r(plus(u.pevny, v, d / 2)); return P;
  },
  popisUchopu(u, novy) { const p = novy.find(x => x.id === u.id); return !p ? '' : u.k === 'stred' ? 'posun ' + mm(dlzka(odcitaj(p.a, u.pevny))) + ' mm' : mm(p.s[1]) + ' × ' + mm(p.s[0]); },
  ciele(p, pd) { const z = vrchStien(pd, p), B = rozmerOtvoru(p); return {body: [...B.map(q => [...q, z, 'koncove']), [...p.a, z, 'stredy']], hrany: B.map((q, i) => [q, B[(i + 1) % 4], z])}; },
};
