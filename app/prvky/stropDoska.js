// Murovaný strop na obrazovke: železobetónová doska alebo keramický strop z nosníkov a vložiek. Klik dovnútra domu, dva rohy alebo obrys (plocha.js); leží na stenách pod sebou, smer nosníkov je najprv kratšia strana.
//   Pomúrnice stien, na ktoré strop dosadne, sa pri vložení zrušia (sú pre krov) a veniec stien nahradí veniec v hrúbke stropu – náhľad to napíše.
// Vlastník: tento súbor; model: app/model/stropDoska.js. Zvonka SDOSKA_UI.
import {h} from '../spolocne/ui.js';
import {noveId} from '../projekt/model.js';
import {SDOSKA, SDOSKA0, HRUBKY_KER, vyskyDosky, podlahaNadDoskou, posunPodlahy, poleNosnikov} from '../model/stropDoska.js';
import {smerStropnic} from '../model/strop.js';
import {plus, odcitaj, plocha, poluhol, vObryse} from '../model/rovina.js';
import {cast, pole, seg, hodnota, spolocne, tlacidlo, dalsie} from '../zakazka/polia.js';
import {izolaciaVenca, riadkyVystuze, hodnotyVenca} from '../zakazka/pravyMurivo.js';
import {vyberBetonu} from './material.js';
import {rozmery, kreslenieObrysu, sposobKreslenia, UCHOPY_OBRYSU, cieleObrysu} from './plocha.js';

const mm = v => Math.round(v).toLocaleString('sk-SK'), kopia = q => JSON.parse(JSON.stringify(q)), SMER = [['kratsia', 'Kratšia', 'nosníky idú po kratšej strane'], ['0', 'Vodorovne'], ['90', 'Zvislo']], DRUHY = [['zb', 'Železobetón'], ['ker', 'Keramický']];
const podDoskou = (p, prvky) => prvky.filter(w => w.typ === 'stena' && w.pd === p.pd && vObryse(p.body, plus(w.a, odcitaj(w.b, w.a), 0.5)));
function postav(c, B, hotovo) {
  const {sposob, smer, ...o} = kopia(c.o), body = B.map(q => q.map(Math.round)), p = {id: noveId(c.m.prvky, 'sd'), typ: 'sdoska', pd: c.pd.id, hl: c.hl.id, body, ...o, u: smer === 'kratsia' ? smerStropnic(body) : +smer, vs: c.pd.h}; if (!SDOSKA.platny(p)) return null;
  const vrch = vyskyDosky(p, c.m.prvky)[0], W = podDoskou(p, c.m.prvky), pom = new Set(W.filter(w => w.pom && w.v + w.pom.v > vrch)), ven = new Set(p.ven ? W.filter(w => w.ven && w.v === vrch) : []);
  const bez = w => { const q = {...w}; if (pom.has(w)) q.pom = null; if (ven.has(w)) delete q.ven; return q; }; return {prvky: c.m.prvky.map(w => pom.has(w) || ven.has(w) ? bez(w) : w).concat([p]), ids: [p.id], hotovo, popis: rozmery(B) + (pom.size ? ' · pomúrnice pod ním zrušiť' : '') + (ven.size ? ' · veniec zo stien do stropu' : '')};
}
// riadky spoločné pre nástroj aj vybraté stropy
function riadky(o, daj) {
  const ker = o.d === 'ker', hr = v => h('option', {value: v, selected: v === o.v}, mm(v)), sel = ker ? h('select', {trieda: 'rp-sel', 'aria-label': 'hrúbka stropu', 'data-hrubka-stropu': '', onchange: () => { const [v, nad] = HRUBKY_KER.find(q => q[0] === +sel.value) || []; if (v) daj(p => { p.v = v; p.nad = nad; }); }}, ...(HRUBKY_KER.some(q => q[0] === o.v) ? [] : [h('option', {value: '', selected: true, disabled: true}, o.v == null ? 'rôzne' : mm(o.v))]), ...HRUBKY_KER.map(q => hr(q[0]))) : null;
  return [seg('Druh', o.d, DRUHY, v => daj(p => { if (p.d === v) return; for (const k of ['nad', 'roz', 'ven']) delete p[k]; Object.assign(p, kopia(SDOSKA0[v]), {u: p.u}); }), 'data-druh-stropu'), ker ? h('div', {trieda: 'rp-r'}, h('span', {}, 'Hrúbka'), sel) : pole('Hrúbka', o.v, 'mm', v => daj(p => { p.v = v; }), {min: 50, max: 1000}),
    ker ? seg('Rozstup nosníkov', o.roz == null ? null : String(o.roz), [['500', '500'], ['625', '625']], v => daj(p => { p.roz = +v; }), 'data-roz-nosnikov') : null, vyberBetonu(o.c, v => daj(p => { p.c = v; }))].filter(Boolean);
}
const hodnoty = f => Object.fromEntries(['d', 'v', 'roz', 'c'].map(k => [k, f(p => p[k])])),
  // veniec v hrúbke stropu: izolácia hneď, výstuž medzi zriedkavými
  veniec = (ven, daj, co) => ven ? co(hodnotyVenca(f => f(ven)), fn => daj(p => { if (p.ven) fn(p.ven); })) : [];
const castVen = (ven, daj) => ven ? [cast('Veniec v strope'), ...veniec(ven, daj, (h0, d) => [izolaciaVenca(h0, d)])] : [];
export const SDOSKA_UI = {
  typ: 'sdoska', nazov: 'Murovaný strop',
  nastroje: {sdoska: {
    moznosti: {sposob: 'obdl', smer: 'kratsia', ...kopia(SDOSKA0.ker)}, ukaz: ['sdoska'], vyska: c => c.pd.z + c.pd.h, ...kreslenieObrysu(postav),
    panel(c) { const daj = fn => c.K.nastav(M => fn(M.sdoska)); return [cast('Strop'), sposobKreslenia(c.o.sposob, v => daj(o => { o.sposob = v; })), ...riadky(hodnoty(f => f(c.o)), daj), seg('Smer nosníkov', c.o.smer, SMER, v => daj(o => { o.smer = v; }), 'data-smer-stropu'), ...castVen(c.o.ven, daj), ...(c.o.ven ? dalsie('sdoska', veniec(c.o.ven, daj, riadkyVystuze)) : [])]; },
  }},
  panel(c, P) {
    const ids = new Set(P.map(p => p.id)), daj = fn => c.S.zmen(M => M.prvky.filter(p => ids.has(p.id)).forEach(fn)), sp = f => spolocne(P, f), u = sp(p => p.u), p = P[0], jeden = P.length === 1, N = jeden && poleNosnikov(p, c.m.prvky), nad = jeden && podlahaNadDoskou(c.m, p);
    return [cast(jeden ? 'Strop' : 'Stropy (' + P.length + ')'), ...riadky(hodnoty(sp), daj), seg('Smer nosníkov', u === 0 || u === 90 ? String(u) : null, SMER.slice(1), v => daj(q => { q.u = +v; }), 'data-smer-stropu'), hodnota('Plocha', (P.reduce((s, q) => s + Math.abs(plocha(q.body)), 0) / 1e6).toFixed(1).replace('.', ',') + ' m²'),
      N && N.nosniky.length ? hodnota('Nosníkov', N.nosniky.length + ' · vložiek ' + mm(N.vlozky)) : null, nad && Math.abs(nad.d) > 1 && Math.abs(nad.d) < 1500 ? tlacidlo('Podlahu ' + nad.nad.n + ' na vrch stropu (' + (nad.d > 0 ? '+' : '−') + mm(Math.abs(nad.d)) + ')', 'data-podlahu-na-strop', () => c.S.zmen(M => posunPodlahy(M, nad.nad.id, nad.d))) : null,
      ...castVen(jeden ? p.ven : null, daj), ...dalsie('sdoska', [...veniec(jeden ? p.ven : null, daj, riadkyVystuze), pole('Uhol nosníkov', u, '°', v => daj(q => { q.u = poluhol(v); }), {min: -360, max: 360}), pole('Spodok nad stenou', sp(q => q.od || 0), 'mm', v => daj(q => { if (v) q.od = v; else delete q.od; }), {min: -1e4})])].filter(Boolean);
  },
  ...UCHOPY_OBRYSU, vyskaUchopu: (p, pd, m) => pd.z + vyskyDosky(p, m.prvky)[1], ciele: (p, pd) => cieleObrysu(p, pd.z + p.vs + (p.od || 0)),
};
