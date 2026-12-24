// Stĺp na obrazovke: jeden klik = jeden stĺp (ďalší klik ďalší); číslo, Tab, číslo = presné vzdialenosti od stien (mieryKladenia.js), Tab bez čísla ho otočí o 90°, pri šikmej stene stojí rovnobežne s ňou. V pravom paneli rozmer, otočenie a výška. Pod nosníkom alebo väznicou sa v náhľade ponúkne výška po ich spodok; hotový stĺp dosadne tlačidlom. Model: app/model/stlp.js.
import {noveId} from '../projekt/model.js';
import {vyskaStlpa} from '../model/stlp.js';
import {nadStlpom} from '../model/podopretie.js';
import {drevaModelu} from '../model/dreva.js';
import {PRVKY} from '../model/prvky.js';
import {riadkyMaterialu} from './material.js';
import {uchopyObdlznika} from './obdlznik.js';
import {cast, pole, spolocne, tlacidlo, riadokBodu} from '../zakazka/polia.js';
import {stredZBodu, BODY} from '../model/bodVlozenia.js';
import {poluhol} from '../model/rovina.js';
import {uholOkolia} from '../model/vzdialenosti.js';
import {riadokMerania} from '../zakazka/okolieVybrateho.js';

const mm = v => Math.round(v).toLocaleString('sk-SK');
// výška stĺpa po spodok dreva nad ním: {v, meno (pod čo)} alebo null, keď tam už siaha
const POD = {vaznica: 'väznicu', krov: 'krov', vaznik: 'väzník'};
function podNosnik(V, p, pd) { const z0 = pd.z + (p.od || 0), n = nadStlpom(V, p, z0); return n && Math.abs(n.z - z0 - vyskaStlpa(p, pd)) > 1 ? {v: Math.round(n.z - z0), meno: POD[n.x.p.typ] || (PRVKY.get(n.x.p.typ) || {}).meno || 'drevo'} : null; }
// riadky spoločné pre nástroj aj vybraté stĺpy: h = hodnoty (null = rôzne), daj(fn) zapíše zmenu
const riadky = (h, daj, vPodlazi) => [cast('Stĺp'), ...riadkyMaterialu(h, daj, false),
  pole('Otočenie', h.u, '°', v => daj(p => { p.u = v; }), {min: -360, max: 360}),
  pole('Výška', h.v, 'mm', v => daj(p => { if (v) p.v = v; else delete p.v; }), {prazdne: true, placeholder: vPodlazi ? mm(vPodlazi) : ''}),
  pole('Spodok nad podlahou', h.od, 'mm', v => daj(p => { if (v) p.od = v; else delete p.od; }), {prazdne: true, min: -1e5, placeholder: '0'})];

const hodnoty = f => ({s0: f(p => p.s[0]), s1: f(p => p.s[1]), mat: f(p => p.mat || 'drevo'), pf: f(p => p.pf), c: f(p => p.c), kruh: f(p => !!p.kruh)});

export const STLP_UI = {
  typ: 'stlp', nazov: 'Stĺp',
  nastroje: {stlp: {
    moznosti: {s: [140, 140], u: 0}, miery: true, tab: o => { o.u = poluhol(o.u + 90); },
    panel(c) { const daj = fn => c.K.nastav(M => fn(M.stlp)), R = riadky({...hodnoty(f => f(c.o)), u: c.o.u, v: c.o.v, od: c.o.od}, daj, c.pd.h); return [R[0], riadokBodu(c.o, daj), riadokMerania('stlp', () => daj(() => {})), ...R.slice(1)]; },
    navrh(c, body, K) { const id = noveId(c.m.prvky, 'sl'), {bod, ...o} = JSON.parse(JSON.stringify(c.o)); o.u = poluhol(o.u + uholOkolia(c.m, c.pd.id, K)); const p = {id, typ: 'stlp', pd: c.pd.id, hl: c.hl.id, a: stredZBodu(K, o.s, o.u, bod).map(v => Math.round(v * 10) / 10), ...o}, n = p.v ? null : podNosnik(c.dreva(), p, c.pd); if (n) p.v = n.v; return {prvky: c.m.prvky.concat([p]), ids: [id], hotovo: true, popis: (p.pf || mm(p.s[0]) + ' × ' + mm(p.s[1])) + (bod == null ? '' : ' · ' + BODY.find(q => q[0] === bod)[1]) + (n ? ' · pod ' + n.meno + ' ' + mm(n.v) : '')}; },
  }},
  panel(c, P) { const ids = new Set(P.map(p => p.id)), daj = fn => c.S.zmen(M => M.prvky.filter(p => ids.has(p.id)).forEach(fn)), sp = f => spolocne(P, f), pd = sp(p => p.pd), x = c.m.podlazia.find(q => q.id === pd);
    const V = drevaModelu(c.m.prvky, c.m.typy, c.m.podlazia), N = P.map(p => podNosnik(V, p, c.m.podlazia.find(q => q.id === p.pd) || c.m.podlazia[0])), n = N.find(Boolean);
    const [nadpis, ...R] = riadky({...hodnoty(sp), u: sp(p => p.u), v: sp(p => p.v == null ? undefined : p.v), od: sp(p => p.od == null ? undefined : p.od)}, daj, x && x.h);
    return [nadpis, P.length === 1 ? riadokMerania('stlp', () => c.K.vyber(c.K.vybrane())) : null, ...R, n ? tlacidlo('Dosadnúť pod ' + n.meno + (P.length === 1 ? ' (' + mm(n.v) + ')' : ''), 'data-dosadnut-stlp', () => c.S.zmen(M => P.forEach((p, i) => { if (N[i]) M.prvky.find(q => q.id === p.id).v = N[i].v; }))) : null]; },
  ...uchopyObdlznika({stred: 'bod', min: 40, boky: p => p.mat !== 'ocel' && !p.kruh}),
  ciele: (p, pd) => ({body: [[p.a[0], p.a[1], pd.z, 'koncove']], hrany: []}),
};
