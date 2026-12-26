// Stuženie väzníkov na obrazovke: štyri nástroje – pozdĺžne dolného pásu, kríže na diagonálach, pozdĺžne diagonál, pozdĺžne horného pásu. Ukážem na väzník v mieste, kde má latka byť: náhľad ukáže celý rad, Enter ho vloží; dva kliky = len od väzníka po väzník. Model: app/model/stuzenie.js.
//   Diagonála sa vyberie tá, na ktorú ukazujem; na páse latka uhne diagonálam a uzlom, aby sa dala pribiť.
// Vlastník: tento súbor; zvonka STUZ_UI, LATKY [[kľúč, názov, [hrúbka, šírka], trieda dreva]…].
import {noveId} from '../projekt/model.js';
import {STUZ0, DRUHY_STUZENIA, druhStuzenia, uzolPod, radVaznikov, volneMiestoLatky, vypisStuzenia} from '../model/stuzenie.js';
import {poleVaznika} from '../model/dosky.js';
import {drevaModelu} from '../model/dreva.js';
import {miestaDreva} from '../model/miestaDreva.js';
import {odcitaj, jednotkovy, plus, skalar, dlzka, vektorovy, vObryse} from '../model/rovina.js';
import {cast, dvojica, pole, seg, hodnota, spolocne, dalsie, dole} from '../zakazka/polia.js';
import {h} from '../spolocne/ui.js';

export const LATKY = [['30x80', '30 × 80', [30, 80], 'C14'], ['25x100', '25 × 100', [25, 100], 'C24'], ['40x100', '40 × 100', [40, 100], 'C24']];
const mm = v => Math.round(v).toLocaleString('sk-SK'), kopia = q => JSON.parse(JSON.stringify(q)), VEDLA = 1500, CO = {dp: 'dolný pás', dd: 'diagonála', pd: 'diagonála', hp: 'horný pás'};      // mm: v pôdoryse stačí ukázať medzi väzníky
let zaciatok = null;      // {kluc, h}: diagonála vybraná prvým bodom platí aj pre druhý
// väzník a miesto na ňom pod kurzorom: v 3D kam vidno (aj medzi prútmi), v pôdoryse najbližší
function podKurzorom(c, K) {
  const L = c.pohlad === '3d' && c.luc(); let naj = null; for (const x of c.dreva()) { if (x.p.typ !== 'vaznik' || !x.tvar || !c.Z.viditelny(x.p, 'vaznik')) continue; const n = [-x.u[1], x.u[0]], [s0, s1] = x.tvar.S;
    if (L) { const dn = skalar(L.d, n); if (Math.abs(dn) < 0.02) continue; const t = skalar(odcitaj(x.p.a, L.o), n) / dn; if (t <= 0 || naj && t >= naj.t) continue; const X = L.o.map((v, i) => v + L.d[i] * t), s = skalar(odcitaj(X, x.p.a), x.u); if (vObryse(poleVaznika(x), [s, X[2] - x.tvar.z0])) naj = {x, s, z: X[2], t}; continue; }
    if (x.p.pd !== c.pd.id) continue; const e = odcitaj(K, x.p.a), s = skalar(e, x.u), t = Math.abs(skalar(e, n)); if (s >= s0 && s <= s1 && t < VEDLA && (!naj || t < naj.t)) naj = {x, s, z: null, t}; }
  return naj;
}
function navrh(d, c, body, K, cely = !body.length) {
  const X = podKurzorom(c, K); if (!X) return {chyba: 'Ukáž na väzník.'}; const n = [-X.x.u[1], X.x.u[0]]; let s = X.s, z = X.z, h0 = null;
  if (body.length) { const kl = body[0].join(); s = skalar(odcitaj(plus(body[0], n, skalar(odcitaj(X.x.p.a, body[0]), n)), X.x.p.a), X.x.u); if (zaciatok && zaciatok.kluc === kl) { h0 = zaciatok.h; z = c.pd.z + h0; } }
  const U = uzolPod(X.x, d, s, z); if (!U) return {chyba: 'Tu nie je ' + CO[d] + '.'}; const rad = v => radVaznikov(c.dreva(), X.x, plus(X.x.p.a, X.x.u, v), d); let R = rad(s); if (!body.length) { const s1 = d === 'dd' || d === 'pd' ? U.s : volneMiestoLatky(X.x, d, s, c.o.s, R.length > 1 && R[R.length - 1].t - R[0].t > c.o.dl - 200); if (s1 !== s) R = rad(s = s1); }
  const h1 = h0 == null ? Math.round(U.z - c.pd.z) : h0, bod = plus(X.x.p.a, X.x.u, s); let [od, po] = [0, R.length - 1]; if (!cely) { const T = R.map(q => Math.abs(skalar(odcitaj(q.bod, body[0]), n))), i = T.indexOf(Math.min(...T)), j = R.findIndex(q => q.x === X.x); [od, po] = [Math.min(i, j), Math.max(i, j)]; }
  if (po - od < 1) return body.length ? {chyba: 'Ukáž na ďalší väzník.'} : {chyba: 'Vedľa nie je ďalší väzník.'}; const a = R[od].bod.map(Math.round), b = R[po].bod.map(Math.round), zn = druhStuzenia(d)[1]; if (!body.length) zaciatok = {kluc: bod.map(Math.round).join(), h: h1};
  if (c.m.prvky.some(p => p.typ === 'stuz' && p.d === d && p.pd === c.pd.id && [[a, b], [b, a]].some(([q, r]) => dlzka(odcitaj(p.a, q)) < 60 && dlzka(odcitaj(p.b, r)) < 60) && (d === 'dp' || d === 'hp' || Math.abs((p.h || 0) - h1) < 100))) return {chyba: zn + ' tu už je.', bod: bod.map(Math.round)};
  const p = {id: noveId(c.m.prvky, 'zs'), typ: 'stuz', pd: c.pd.id, hl: c.hl.id, d, a, b, h: h1, ...kopia(c.o)}; if (d !== 'pd') delete p.str; return {prvky: c.m.prvky.concat([p]), ids: [p.id], bod: bod.map(Math.round), hotovo: !!body.length, popis: zn + ' ' + p.s.join(' × ') + ' · ' + (po - od + 1) + ' väzníkov' + (body.length ? '' : ' · Enter = celý rad')};
}
const riadky = (o, daj, d) => { const L = LATKY.find(q => o.s0 === q[2][0] && o.s1 === q[2][1]); return [cast('Latka'), dole(seg('Prierez', L ? L[0] : null, LATKY.map(([k, n]) => [k, n]), v => { const q = LATKY.find(x => x[0] === v); daj(p => { p.s = q[2].slice(); p.tr = q[3]; }); }, 'data-latka'), 'miera'), d === 'pd' ? dole(seg('Strana', o.str == null ? null : o.str ? 'dole' : 'hore', [['hore', 'Zvrchu'], ['dole', 'Zospodu']], v => daj(p => { if (v === 'dole') p.str = true; else delete p.str; }), 'data-strana-latky'), 'drz') : null,
  ...dalsie('stuzenie', [dvojica('Hrúbka × šírka', [['hrúbka latky', o.s0, v => daj(p => { p.s = [v, p.s[1]]; }), {min: 10, max: 200}], ['šírka latky', o.s1, v => daj(p => { p.s = [p.s[0], v]; }), {min: 20, max: 400}]]), h('div', {trieda: 'rp-r'}, h('span', {}, 'Trieda dreva'), triedy(o.tr, v => daj(p => { p.tr = v; }))), d === 'dd' ? null : pole('Najdlhšia latka', o.dl, 'mm', v => daj(p => { p.dl = v; }), {min: 1000, max: 20000})].filter(Boolean))].filter(Boolean); };
const triedy = (tr, zmen) => { const s = h('select', {trieda: 'rp-sel', 'aria-label': 'trieda dreva', 'data-trieda-dreva': '', onchange: () => zmen(s.value)}, ...(tr == null ? [h('option', {value: '', selected: true, disabled: true}, 'rôzne')] : []), ...['C14', 'C16', 'C18', 'C24'].map(t => h('option', {value: t, selected: t === tr}, t))); return s; };
const hodnoty = f => ({s0: f(p => p.s[0]), s1: f(p => p.s[1]), tr: f(p => p.tr), dl: f(p => p.dl), str: f(p => !!p.str)});
const nastroj = (kluc, d) => ({moznosti: {...kopia(STUZ0)}, volny: true, bezCiary: true, ukaz: ['stuz'], panel: c => riadky(hodnoty(f => f(c.o)), fn => c.K.nastav(M => fn(M[kluc])), d), navrh: (c, body, K) => navrh(d, c, body, K), enter(c, body, K) { const N = navrh(d, c, body, K); return N.chyba ? N : {...N, hotovo: true}; }, tab: o => { if (d !== 'pd') return; if (o.str) delete o.str; else o.str = true; }});
export const STUZ_UI = {
  typ: 'stuz', nazov: 'Stuženie', znacka: p => druhStuzenia(p.d)[1], nastroje: {stuzDp: nastroj('stuzDp', 'dp'), stuzDd: nastroj('stuzDd', 'dd'), stuzPd: nastroj('stuzPd', 'pd'), stuzHp: nastroj('stuzHp', 'hp')},
  panel(c, P) {
    const ids = new Set(P.map(p => p.id)), daj = fn => c.S.zmen(M => M.prvky.filter(p => ids.has(p.id)).forEach(fn)), sp = f => spolocne(P, f), d = sp(p => p.d), V = drevaModelu(c.m.prvky, c.m.typy, c.m.podlazia).filter(x => ids.has(x.p.id)), Q = vypisStuzenia(V), zle = [...new Set(V.flatMap(x => x.chyby.map(q => q.t)))];
    return [cast('Umiestnenie'), seg('Druh', d, DRUHY_STUZENIA.map(([k, zn, n]) => [k, zn, n]), v => daj(p => { p.d = v; if (v !== 'pd') delete p.str; }), 'data-druh-stuzenia'), ...zle.map(t => h('div', {trieda: 'rp-kol'}, t[0].toUpperCase() + t.slice(1) + '.')), ...riadky(hodnoty(sp), daj, d),
      cast('Výpis'), hodnota('Väzníkov', String(V.reduce((s, x) => s + (x.vaznikov || 0), 0))), ...Q.map(q => h('div', {trieda: 'rp-r'}, h('span', {}, q.znacka), h('b', {trieda: 'rp-hodn'}, q.kusy.map(([L, n]) => n + ' × ' + mm(L)).join(', '))))].filter(Boolean);
  },
  // konce idú po rade (sadnú na najbližší väzník), stred po dĺžke väzníkov
  uchopy: (p, z, x) => { const M = miestaDreva(x), S = [(p.a[0] + p.b[0]) / 2, (p.a[1] + p.b[1]) / 2]; return [['a', p.a, p.b, 'a'], ['b', p.b, p.a, 'b'], ['s', S, S, 'stred']].map(([k, bod, pevny, m]) => ({id: p.id, k, bod: bod.slice(), ...(M ? {vid: M[m].slice(0, 2)} : {}), os: bod.slice(), pevny: pevny.slice(), z: M ? M[m][2] : z})); },
  vyskaUchopu: (p, pd) => pd.z + (p.h || 0),
  navrhUchopu(prvky, u, K, L) {
    const P = kopia(prvky), p = P.find(x => x.id === u.id); if (!p || !K) return P; const e = jednotkovy(odcitaj(p.b, p.a)), n = [-e[1], e[0]]; if (u.k === 's') { const d0 = skalar(odcitaj(K, u.bod), n), v = L != null ? (Math.sign(d0) || 1) * L : d0; p.a = plus(p.a, n, v).map(Math.round); p.b = plus(p.b, n, v).map(Math.round); return P; }
    const t = skalar(odcitaj(K, u.pevny), e), T = prvky.filter(q => q.typ === 'vaznik' && q.pd === p.pd).map(q => { const f = odcitaj(q.b, q.a), m = vektorovy(e, f); return Math.abs(m) < 1 ? null : vektorovy(odcitaj(q.a, u.pevny), f) / m; }).filter(v => v != null && Math.abs(v) > 100 && Math.sign(v) === Math.sign(u.k === 'b' ? 1 : -1)); if (!T.length) return P; p[u.k] = plus(u.pevny, e, T.reduce((a, b) => Math.abs(b - t) < Math.abs(a - t) ? b : a)).map(Math.round); return P;
  },
  popisUchopu(u, novy) { const p = novy.find(x => x.id === u.id); return p ? mm(dlzka(odcitaj(p.b, p.a))) + ' mm' : ''; },
};
