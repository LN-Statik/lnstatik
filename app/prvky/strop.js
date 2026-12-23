// Strop a otvor v strope na obrazovke. Strop: dva protiľahlé rohy (šírka, Tab, výška = presný rozmer) alebo klikaný obrys; smer stropníc je najprv kratšia strana. Otvor: jeden klik = stred (Tab ho otočí o 90°); mimo stropu je to výlez, ktorý si sadne do poľa medzi väzníky.
// Vlastník: tento súbor; model: app/model/strop.js. Zvonka STROP_UI, OTVOR_STROPU_UI.
import {h} from '../spolocne/ui.js';
import {noveId} from '../projekt/model.js';
import {cast, dvojica, pole, seg, spolocne, tlacidlo, hodnota, prepinac} from '../zakazka/polia.js';
import {POLIA_STROPU, DRUHY_OTVOROV, typStropu, vsetkyTypyStropov, stropPod, lokalne, rozmerOtvoru, vyskaOtvoru, vrchStien, navrhVysky, smerStropnic, STROP} from '../model/strop.js';
import {vazniky} from '../model/vaznik.js';
import {drevaModelu} from '../model/dreva.js';
import {telesaModelu} from '../model/kolizie.js';
import {rozsah} from '../model/podklad.js';
import {plus, odcitaj, jednotkovy, kolmy, skalar, vektorovy, dlzka, plocha} from '../model/rovina.js';

const mm = v => Math.round(v).toLocaleString('sk-SK'), r = q => q.map(Math.round), kopia = q => JSON.parse(JSON.stringify(q)), stred = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], obal = B => { const X = B.map(q => q[0]), Y = B.map(q => q[1]); return [Math.max(...X) - Math.min(...X), Math.max(...Y) - Math.min(...Y)]; };
let viac = false; const obnov = ev => { const p = ev.target.closest('.rp'); if (p) p.dispatchEvent(new CustomEvent('obnov')); }, odkaz = () => h('button', {trieda: 'pk-odkaz rp-viac', type: 'button', 'data-viac': '', onclick: ev => { viac = !viac; obnov(ev); }}, viac ? 'Menej' : 'Ďalšie nastavenia');

// ── typ stropu: zmena platí pre všetky stropy typu
function castTypu(S, typ) {
  const zmen = fn => S.zmen(M => { let t = M.typy.find(q => q.id === typ.id); if (!t) M.typy.push(t = kopia(typ)); fn(t); }), daj = k => v => zmen(t => { t[k] = v; }), M = k => ({min: POLIA_STROPU[k][0], max: POLIA_STROPU[k][1]}), nula = (n, k) => pole(n, typ[k] || null, 'mm', v => zmen(t => { t[k] = v || 0; }), {prazdne: true, ...M(k), placeholder: 'bez'});
  return [dvojica('Stropnica', [['šírka stropnice', typ.b, daj('b'), M('b')], ['výška stropnice', typ.h, daj('h'), M('h')]]), pole('Raster', typ.roz, 'mm', daj('roz'), M('roz')), nula('Čelná stropnica', 'celo'), nula('Záklop', 'zaklop'),
    ...(viac ? [prepinac('Krajná stropnica', typ.kraj, daj('kraj')), pole('Výmen vedľa seba', typ.vym, '', daj('vym'), M('vym')), pole('Okraj dosky', typ.uz, 'mm', daj('uz'), M('uz')), pole('Najmenšie uloženie', typ.uloz, 'mm', daj('uloz'), M('uloz'))] : [])];
}
function vyberTypu(m, tid, vyber) { const sel = h('select', {trieda: 'rp-sel', 'aria-label': 'typ stropu', 'data-typ-stropu': '', onchange: () => vyber(sel.value)}, ...(tid == null ? [h('option', {value: '', selected: true, disabled: true}, 'rôzne')] : []), ...vsetkyTypyStropov(m.typy).map(t => h('option', {value: t.id, selected: t.id === tid}, t.id + ' · ' + t.b + ' × ' + t.h)), h('option', {value: '+'}, '+ nový typ')); return h('div', {trieda: 'rp-r'}, h('span', {}, 'Typ'), sel); }
const novyTyp = (M, vzor) => { const n = Math.max(...vsetkyTypyStropov(M.typy).map(t => +t.id.slice(2))) + 1, t = {...kopia(vzor), id: 'ST' + n}; if (!M.typy.some(q => q.id === vzor.id)) M.typy.push(kopia(vzor)); M.typy.push(t); return t.id; };

const SMER = [['kratsia', 'Kratšia', 'stropnice idú po kratšej strane'], ['0', 'Vodorovne'], ['90', 'Zvislo']];
function navrhStropu(c, B, hotovo) {
  const {m, o, pd} = c, typ = typStropu(m.typy, o.tid), body = B.map(r), id = noveId(m.prvky, 'st'), od = navrhVysky(m.prvky, m.podlazia, pd, body), p = {id, typ: 'strop', pd: pd.id, hl: c.hl.id, body, u: o.smer === 'kratsia' ? smerStropnic(body) : +o.smer, tid: typ.id, ...(od ? {od} : {})}; if (!STROP.platny(p)) return null;
  const typy = m.typy.some(t => t.id === typ.id) ? null : m.typy.concat([kopia(typ)]), prvky = m.prvky.concat([p]), [w, v] = obal(body); return {prvky, ...(typy ? {typy} : {}), ids: [id], hotovo, popis: mm(w) + ' × ' + mm(v)};
}
export const STROP_UI = {
  typ: 'strop', nazov: 'Strop',
  nastroje: {strop: {
    moznosti: {tid: 'ST1', sposob: 'obdl', smer: 'kratsia'}, bezCiary: o => o.sposob === 'obdl', obdlznik: o => o.sposob === 'obdl', vyska: c => c.pd.z + c.pd.h,
    panel: c => { const daj = k => v => c.K.nastav(M => { M.strop[k] = v; }), typ = typStropu(c.m.typy, c.o.tid); return [cast('Strop'), seg('Kreslí sa', c.o.sposob, [['obdl', 'Dva rohy'], ['obrys', 'Obrys']], daj('sposob'), 'data-sposob'), seg('Smer stropníc', c.o.smer, SMER, daj('smer'), 'data-smer-stropu'), cast('Typ'), vyberTypu(c.m, typ.id, id => { if (id === '+') c.S.zmen(M => { id = novyTyp(M, typ); }); daj('tid')(id); }), ...castTypu(c.S, typ), odkaz()]; },
    navrh(c, body, K) { if (c.o.sposob === 'obdl') { const a = body[0]; return a ? navrhStropu(c, [a, [K[0], a[1]], K, [a[0], K[1]]], true) : null; }
      const konci = body.length > 2 && dlzka(odcitaj(K, body[0])) < 1; return body.length + (konci ? 0 : 1) < 3 ? null : navrhStropu(c, konci ? body : body.concat([K]), konci); },
    enter: (c, body) => c.o.sposob === 'obrys' && body.length > 2 ? navrhStropu(c, body, true) : null,
  }},
  panel(c, P, zmiesane) {
    const ids = new Set(P.map(p => p.id)), m = c.m, daj = fn => c.S.zmen(M => M.prvky.filter(p => ids.has(p.id)).forEach(fn)), sp = f => spolocne(P, f), tid = sp(p => p.tid), typ = tid && typStropu(m.typy, tid), u = sp(p => p.u), out = [cast(zmiesane || P.length > 1 ? 'Stropy (' + P.length + ')' : 'Strop')], T = P.length === 1 ? telesaModelu(m.prvky, id => (m.podlazia.find(x => x.id === id) || m.podlazia[0]).z) : [];
    if (P.length === 1) for (const k of STROP.kontrola(m, drevaModelu(m.prvky, m.typy, m.podlazia), T).filter(q => q.ids.includes(P[0].id) || q.ids.some(i => i.startsWith('so')))) out.push(h('div', {trieda: 'rp-kol'}, (t => t[0].toUpperCase() + t.slice(1))(k.text.split(': ').slice(1).join(': ')) + '.'));
    out.push(seg('Smer stropníc', u === 0 || u === 90 ? String(u) : null, SMER.slice(1), v => daj(p => { p.u = +v; }), 'data-smer-stropu'), pole('Spodok nad stenou', sp(p => p.od || 0), 'mm', v => daj(p => { if (v) p.od = v; else delete p.od; }), {min: -1e4}), hodnota('Plocha', (P.reduce((s, p) => s + Math.abs(plocha(p.body)), 0) / 1e6).toFixed(1).replace('.', ',') + ' m²'));
    if (P.length === 1) out.push(...podlazieNadStropom(c, P[0], typ)); out.push(cast('Typ'), vyberTypu(m, tid, id => c.S.zmen(M => { if (id === '+') id = novyTyp(M, typ || typStropu(M.typy, P[0].tid)); M.prvky.filter(p => ids.has(p.id)).forEach(p => { p.tid = id; }); }))); if (typ) out.push(...castTypu(c.S, typ));
    if (viac) out.push(pole('Uhol stropníc', u, '°', v => daj(p => { p.u = ((v % 180) + 180) % 180; }), {min: -360, max: 360}), pole('Posun rastra', sp(p => p.ro || 0) || null, 'mm', v => daj(p => { if (v) p.ro = v; else delete p.ro; }), {prazdne: true, min: -5000, max: 5000, placeholder: '0'}), prepinac('Raster od druhého kraja', sp(p => !!p.rk), v => daj(p => { if (v) p.rk = true; else delete p.rk; }))); out.push(odkaz()); return out;
  },
  uchopy: (p, z) => p.body.flatMap((q, i) => { const w = p.body[(i + 1) % p.body.length]; return [{id: p.id, k: 'r' + i, bod: q.slice(), os: q, pevny: p.body[(i + p.body.length - 1) % p.body.length].slice(), z}, {id: p.id, k: 'h' + i, bod: stred(q, w), os: stred(q, w), pevny: stred(q, w), z}]; }),
  vyskaUchopu: (p, pd) => vrchStien(pd, p),
  navrhUchopu(prvky, u, K, L) { const P = kopia(prvky), p = P.find(x => x.id === u.id); if (!p || !K) return P; const i = +u.k.slice(1), n = p.body.length; if (u.k[0] === 'r') p.body[i] = r(L != null ? plus(u.pevny, jednotkovy(odcitaj(K, u.pevny)), L) : K); else { const a = p.body[i], b = p.body[(i + 1) % n], v = kolmy(jednotkovy(odcitaj(b, a))), d0 = skalar(odcitaj(K, u.bod), v), d = L != null ? (Math.sign(d0) || 1) * L : d0; p.body[i] = r(plus(a, v, d)); p.body[(i + 1) % n] = r(plus(b, v, d)); } return P; },
  popisUchopu(u, novy) { const p = novy.find(x => x.id === u.id); if (!p) return ''; const [w, v] = obal(p.body); return mm(w) + ' × ' + mm(v); },
  ciele: (p, pd) => { const z = vrchStien(pd, p); return {body: p.body.flatMap((q, i) => [[q[0], q[1], z, 'koncove'], [...stred(q, p.body[(i + 1) % p.body.length]), z, 'stredy']]), hrany: p.body.map((q, i) => [q, p.body[(i + 1) % p.body.length], z])}; },
};
// podlaha vyššieho podlažia patrí na vrch stropu; keď je nižšie, tlačidlo ju tam posunie (s ňou aj všetky podlažia nad ňou)
function podlazieNadStropom(c, p, typ) {
  if (!typ) return []; const pd = c.m.podlazia.find(x => x.id === p.pd) || c.m.podlazia[0], vrch = vrchStien(pd, p) + typ.h + (typ.zaklop || 0), nad = c.m.podlazia.filter(x => x.z > pd.z).sort((a, b) => a.z - b.z)[0], d = nad ? vrch - nad.z : 0; if (!nad || Math.abs(d) < 1 || Math.abs(d) > 1500) return [];
  return [tlacidlo('Podlahu ' + nad.n + ' na vrch stropu (' + (d > 0 ? '+' : '−') + mm(Math.abs(d)) + ')', 'data-podlahu-na-strop', () => c.S.zmen(M => M.podlazia.filter(x => x.z >= nad.z).forEach(x => { x.z = Math.round(x.z + d); })))];
}

// ── otvor v strope
function navrhOtvoru(c, K) {
  const {m, o, pd} = c, S = stropPod(m.prvky, pd.id, K), [, , zaklad] = DRUHY_OTVOROV.find(d => d[0] === o.d), id = noveId(m.prvky, 'so'), p = {id, typ: 'otvorStropu', pd: pd.id, hl: c.hl.id, a: r(K), s: (o.s || zaklad).slice(), u: 0, d: o.d}; let koty = [], kde = '';
  if (S) { p.u = (S.u + (o.otoc ? 90 : 0)) % 180; const L = lokalne(p), B = rozmerOtvoru(p), kon = (q, v, naj) => { const R = rozsah(q, v, 0, 1e6, S.body); return R && R[1] < naj ? plus(q, v, R[1]) : null; }; for (const [v, a, b, kam] of [[L.u, B[1], B[2], L.n], [L.n, B[2], B[3], L.u]]) for (const zn of [1, -1]) { const w = [v[0] * zn, v[1] * zn], q = zn > 0 ? stred(a, b) : plus(stred(a, b), v, -(v === L.u ? p.s[0] : p.s[1])), X = kon(q, w, 1e6); if (X) koty.push([q, X, plus(q, kam, 0)]); } }
  else { const V = vazniky(m.prvky, m.typy, m.podlazia).filter(x => x.tvar && x.p.pd === pd.id), blizko = V.map(x => ({x, k: skalar(odcitaj(x.p.a, K), x.n)})).sort((a, b) => Math.abs(a.k) - Math.abs(b.k))[0]; if (!blizko) return {chyba: 'ukáž na strop alebo medzi väzníky'}; const {n, u} = blizko.x, R = V.filter(x => Math.abs(vektorovy(x.u, u)) < 0.02).map(x => skalar(odcitaj(x.p.a, K), n)), l = Math.max(...R.filter(k => k <= 0)), q = Math.min(...R.filter(k => k > 0));
    p.u = ((Math.atan2(u[1], u[0]) * 180 / Math.PI) % 180 + 180) % 180; if (Number.isFinite(l) && Number.isFinite(q)) p.a = r(plus(K, n, (l + q) / 2)); kde = ' · medzi väzníkmi'; }
  return {prvky: m.prvky.concat([p]), ids: [id], hotovo: true, koty, popis: mm(p.s[1]) + ' × ' + mm(p.s[0]) + kde};
}
const riadkyOtvoru = (d, s, daj) => [seg('Druh', d, DRUHY_OTVOROV.map(q => [q[0], q[1]]), v => daj(p => { p.d = v; p.s = DRUHY_OTVOROV.find(q => q[0] === v)[2].slice(); }), 'data-druh-otvoru'), dvojica('Šírka × dĺžka', [['šírka otvoru', s[1], v => daj(p => { p.s = [p.s[0], v]; }), {min: 200, max: 2e4}], ['dĺžka otvoru', s[0], v => daj(p => { p.s = [v, p.s[1]]; }), {min: 200, max: 2e4}]])];
const nastrojOtvoru = (kluc, d) => ({moznosti: {d, s: DRUHY_OTVOROV.find(q => q[0] === d)[2].slice(), otoc: false}, vyska: c => c.pd.z + c.pd.h, panel: c => [cast('Rozmer'), ...riadkyOtvoru(c.o.d, c.o.s, fn => c.K.nastav(M => fn(M[kluc]))), prepinac('Otočiť o 90°', c.o.otoc, v => c.K.nastav(M => { M[kluc].otoc = v; }))], navrh: (c, body, K) => navrhOtvoru(c, K), tab: o => { o.otoc = !o.otoc; }});
export const OTVOR_STROPU_UI = {
  typ: 'otvorStropu', nazov: 'Otvor v strope', nastroje: {otvorStropu: nastrojOtvoru('otvorStropu', 'schody'), vylez: nastrojOtvoru('vylez', 'vylez')},
  panel(c, P) { const ids = new Set(P.map(p => p.id)), daj = fn => c.S.zmen(M => M.prvky.filter(p => ids.has(p.id)).forEach(fn)), sp = f => spolocne(P, f), X = drevaModelu(c.m.prvky, c.m.typy, c.m.podlazia).filter(x => ids.has(x.p.id));
    return [cast('Rozmer'), ...[...new Set(X.flatMap(x => x.chyby.map(q => q.t)))].map(t => h('div', {trieda: 'rp-kol'}, t[0].toUpperCase() + t.slice(1) + '.')), ...riadkyOtvoru(sp(p => p.d), [sp(p => p.s[0]), sp(p => p.s[1])], daj), tlacidlo('Otočiť o 90°', 'data-otocit', () => daj(p => { p.u = (p.u + 90) % 180; }))]; },
  uchopy: (p, z) => { const {u, n} = lokalne(p), [l, w] = p.s, b = (s, k) => plus(plus(p.a, u, s), n, k); return [['stred', p.a, p.a], ['s1', b(l / 2, 0), b(-l / 2, 0)], ['s0', b(-l / 2, 0), b(l / 2, 0)], ['k1', b(0, w / 2), b(0, -w / 2)], ['k0', b(0, -w / 2), b(0, w / 2)]].map(([k, bod, pevny]) => ({id: p.id, k, bod: bod.slice(), os: bod, pevny: pevny.slice(), z})); },
  vyskaUchopu: (p, pd, m) => vyskaOtvoru(p, m),
  navrhUchopu(prvky, u, K, L) { const P = kopia(prvky), p = P.find(x => x.id === u.id); if (!p || !K) return P; if (u.k === 'stred') { p.a = r(L != null ? plus(u.pevny, jednotkovy(odcitaj(K, u.pevny)), L) : K); return P; }
    const v = jednotkovy(odcitaj(u.bod, u.pevny)), d = Math.max(200, Math.round(L != null ? L : skalar(odcitaj(K, u.pevny), v))); p.s[u.k[0] === 's' ? 0 : 1] = d; p.a = r(plus(u.pevny, v, d / 2)); return P; },
  popisUchopu(u, novy) { const p = novy.find(x => x.id === u.id); return !p ? '' : u.k === 'stred' ? 'posun ' + mm(dlzka(odcitaj(p.a, u.pevny))) + ' mm' : mm(p.s[1]) + ' × ' + mm(p.s[0]); },
  ciele: (p, pd) => { const z = vrchStien(pd, p), B = rozmerOtvoru(p); return {body: [...B.map(q => [q[0], q[1], z, 'koncove']), [p.a[0], p.a[1], z, 'stredy']], hrany: B.map((q, i) => [q, B[(i + 1) % 4], z])}; },
};
