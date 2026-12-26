// Komín na obrazovke: jeden klik = jeden komín; číslo, Tab, číslo = presné vzdialenosti od stien, Tab bez čísla ho otočí o 90°, pri šikmej stene stojí rovnobežne s ňou. Výška nad strechou, odstup od dreva a výmena sú v pravom paneli. Model: app/model/komin.js.
import {noveId} from '../projekt/model.js';
import {KOMIN0, NAD, vyskaKomina} from '../model/komin.js';
import {obrysKomina} from '../model/otvorStrechy.js';
import {drevaModelu} from '../model/dreva.js';
import {drevaPri} from '../model/odstup.js';
import {podklady} from '../model/podklad.js';
import {cast, dvojica, pole, seg, spolocne, hodnota, riadokBodu, dole, upravy} from '../zakazka/polia.js';
import {riadkyVymeny} from './vymena.js';
import {uchopyObdlznika} from './obdlznik.js';
import {stredZBodu} from '../model/bodVlozenia.js';
import {uholOkolia} from '../model/vzdialenosti.js';
import {poluhol} from '../model/rovina.js';
import {riadokMerania} from '../zakazka/okolieVybrateho.js';

const mm = v => Math.round(v).toLocaleString('sk-SK'), pdOf = (m, p) => m.podlazia.find(q => q.id === p.pd) || m.podlazia[0];
// riadky spoločné pre nástroj aj vybraté komíny: h = hodnoty (null = rôzne), plati = {nad, v} výška, ktorá platí pri prázdnom poli (null = podľa sklonu)
const riadky = (h, daj, plati) => [cast('Rozmery'), dole(dvojica('Rozmer', [['šírka', h.s0, v => daj(p => { p.s = [v, p.s[1]]; })], ['hĺbka', h.s1, v => daj(p => { p.s = [p.s[0], v]; })]]), 'miera'), dole(pole('Otočenie', h.u, '°', v => daj(p => { p.u = v; }), {min: -360, max: 360})), pole('Odstup od dreva', h.odstup, 'mm', v => daj(p => { p.odstup = v; }), {min: 0}),
  ...upravy(seg('Výška od', h.nad, [['auto', 'Auto', 'strecha nad 20°: od hrebeňa, inak od strechy pri komíne'], ['h', 'Hrebeň'], ['s', 'Strecha', 'od strechy pri komíne']], v => daj(p => { if (v === 'auto') delete p.nad; else p.nad = v; }), 'data-nad'),
  pole(plati ? 'Nad ' + (plati.nad === 'h' ? 'hrebeňom' : 'strechou') : 'O koľko vyššie', h.v, 'mm', v => daj(p => { if (v == null) delete p.v; else p.v = v; }), {prazdne: true, min: -1e4, placeholder: plati ? mm(NAD[plati.nad]) : h.nad === 'auto' ? 'podľa sklonu' : mm(NAD[h.nad] || 0)}), pole('Nad podlahou', h.od, 'mm', v => daj(p => { if (v) p.od = v; else delete p.od; }), {prazdne: true, min: -1e5, placeholder: '0'}))];
const hodnoty = f => ({s0: f(p => p.s[0]), s1: f(p => p.s[1]), u: f(p => p.u), odstup: f(p => p.odstup), nad: f(p => p.nad || 'auto'), v: f(p => p.v == null ? undefined : p.v), od: f(p => p.od == null ? undefined : p.od)});

export const KOMIN_UI = {
  typ: 'komin', nazov: 'Komín',
  nastroje: {komin: {
    moznosti: KOMIN0, miery: true, tab: o => { o.u = poluhol(o.u + 90); },
    panel(c) { const daj = fn => c.K.nastav(M => fn(M.komin)), [nadpis, ...R] = riadky(hodnoty(f => f(c.o)), daj, null); return [nadpis, riadokBodu(c.o, daj), riadokMerania('komin', () => daj(() => {})), ...R]; },
    navrh(c, body, K) { const id = noveId(c.m.prvky, 'ko'), {bod, ...o} = JSON.parse(JSON.stringify(c.o)); o.u = poluhol(o.u + uholOkolia(c.m, c.pd.id, K)); const p = {id, typ: 'komin', pd: c.pd.id, hl: c.hl.id, a: stredZBodu(K, o.s, o.u, bod).map(Math.round), ...o}, D = drevaPri(p, c.dreva()).some(q => q.krokva); return {prvky: c.m.prvky.concat([p]), ids: [id], hotovo: true, popis: mm(p.s[0]) + ' × ' + mm(p.s[1]) + (D ? ' · v ceste je krokva' : '')}; },
  }},
  panel(c, P) {
    const ids = new Set(P.map(p => p.id)), daj = fn => c.S.zmen(M => M.prvky.filter(p => ids.has(p.id)).forEach(fn)), Pk = podklady(c.m.prvky, c.m.podlazia), Z = P.map(p => vyskaKomina(p, pdOf(c.m, p), Pk)), nad = spolocne(Z, z => z.nad), celkom = spolocne(Z, z => Math.round(z.z1 - z.z0)), V = drevaModelu(c.m.prvky, c.m.typy, c.m.podlazia);
    const [nadpis, ...R] = riadky(hodnoty(f => spolocne(P, f)), daj, nad && {nad}); return [nadpis, P.length === 1 ? riadokMerania('komin', () => c.K.vyber(c.K.vybrane())) : null, ...R, hodnota('Celá výška', celkom == null ? 'rôzna' : mm(celkom)), ...riadkyVymeny(c, P, P.some(p => drevaPri(p, V).some(q => q.krokva)))]; },
  ...uchopyObdlznika({stred: 'bod', min: 100}),
  ciele(p, pd) { const B = obrysKomina(p), z = pd.z + (p.od || 0); return {body: [...B, p.a].map(q => [q[0], q[1], z, 'koncove']), hrany: B.map((q, i) => [q, B[(i + 1) % 4], z])}; },
};
