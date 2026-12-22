// Stĺp na obrazovke: jeden klik = jeden stĺp (ďalší klik ďalší), v pravom paneli rozmer, otočenie a výška. Model: app/model/stlp.js.
import {noveId} from '../projekt/model.js';
import {cast, dvojica, pole, spolocne} from '../zakazka/polia.js';
import {plus, odcitaj, jednotkovy} from '../model/rovina.js';

const mm = v => Math.round(v).toLocaleString('sk-SK');
// riadky spoločné pre nástroj aj vybraté stĺpy: h = hodnoty (null = rôzne), daj(fn) zapíše zmenu
const riadky = (h, daj, vPodlazi) => [cast('Stĺp'), dvojica('Rozmer', [['šírka', h.s0, v => daj(p => { p.s = [v, p.s[1]]; })], ['hĺbka', h.s1, v => daj(p => { p.s = [p.s[0], v]; })]]),
  pole('Otočenie', h.u, '°', v => daj(p => { p.u = v; }), {min: -360, max: 360}),
  pole('Výška', h.v, 'mm', v => daj(p => { if (v) p.v = v; else delete p.v; }), {prazdne: true, placeholder: vPodlazi ? mm(vPodlazi) : ''}),
  pole('Spodok nad podlahou', h.od, 'mm', v => daj(p => { if (v) p.od = v; else delete p.od; }), {prazdne: true, min: -1e5, placeholder: '0'})];

export const STLP_UI = {
  typ: 'stlp', nazov: 'Stĺp',
  nastroje: {stlp: {
    moznosti: {s: [140, 140], u: 0},
    panel: c => riadky({s0: c.o.s[0], s1: c.o.s[1], u: c.o.u, v: c.o.v, od: c.o.od}, fn => c.K.nastav(M => fn(M.stlp)), c.pd.h),
    navrh(c, body, K) { const id = noveId(c.m.prvky, 'sl'), p = {id, typ: 'stlp', pd: c.pd.id, hl: c.hl.id, a: K, ...JSON.parse(JSON.stringify(c.o))}; return {prvky: c.m.prvky.concat([p]), ids: [id], hotovo: true, popis: mm(p.s[0]) + ' × ' + mm(p.s[1])}; },
  }},
  panel(c, P) { const ids = new Set(P.map(p => p.id)), daj = fn => c.S.zmen(M => M.prvky.filter(p => ids.has(p.id)).forEach(fn)), sp = f => spolocne(P, f), pd = sp(p => p.pd), x = c.m.podlazia.find(q => q.id === pd);
    return riadky({s0: sp(p => p.s[0]), s1: sp(p => p.s[1]), u: sp(p => p.u), v: sp(p => p.v == null ? undefined : p.v), od: sp(p => p.od == null ? undefined : p.od)}, daj, x && x.h); },
  uchopy: (p, z) => [{id: p.id, k: 'bod', bod: p.a.slice(), os: p.a, pevny: p.a.slice(), z}],
  navrhUchopu(prvky, u, K, L) { const P = JSON.parse(JSON.stringify(prvky)), p = P.find(x => x.id === u.id); if (p && K) p.a = (L != null ? plus(u.pevny, jednotkovy(odcitaj(K, u.pevny)), L) : K).map(Math.round); return P; },
  popisUchopu(u, novy) { const p = novy.find(x => x.id === u.id); return p ? 'posun ' + mm(Math.hypot(...odcitaj(p.a, u.pevny))) + ' mm' : ''; },
  ciele: (p, pd) => ({body: [[p.a[0], p.a[1], pd.z, 'koncove']], hrany: []}),
};
