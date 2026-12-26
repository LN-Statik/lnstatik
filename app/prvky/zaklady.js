// Základy na obrazovke. Pätka: jeden klik = jedna; na stĺpe si sadne na jeho os, Enter = pod všetky stĺpy podlažia. Doska: klik dovnútra domu, dva rohy alebo obrys (plocha.js). Základový pás: pod stenou je časť steny, voľný (odpojený alebo kreslený dvoma bodmi) je prvok sám; nástroj je v murivo.js.
// Vlastník: tento súbor; model: app/model/zaklady.js. Zvonka ZPAS_UI, PATKA_UI, ZDOSKA_UI.
import {cisloPrvku} from '../model/cisloPrvku.js';
import {noveId} from '../projekt/model.js';
import {PATKA0, ZDOSKA0, ZDOSKA, skara, zalozenie, vrchZakladu, stenaNadPasom, naviazZaklad} from '../model/zaklady.js';
import {obdlznikPrvku} from '../model/otoceny.js';
import {odcitaj, dlzka, plocha, poluhol} from '../model/rovina.js';
import {uholOkolia} from '../model/vzdialenosti.js';
import {riadokMerania} from '../zakazka/okolieVybrateho.js';
import {cast, dvojica, pole, hodnota, spolocne, tlacidlo, riadokBodu, dole, upravy} from '../zakazka/polia.js';
import {stredZBodu} from '../model/bodVlozenia.js';
import {riadkyPasu, hodnotyPasu, poleVrchu, vyskaVrchu, vrchVybratych} from '../zakazka/pravyMurivo.js';
import {vyberBetonu} from './material.js';
import {usecka, riadokDlzky} from './usecka.js';
import {uchopyObdlznika} from './obdlznik.js';
import {rozmery, kreslenieObrysu, sposobKreslenia, UCHOPY_OBRYSU, cieleObrysu} from './plocha.js';

const mm = v => Math.round(v).toLocaleString('sk-SK'), kopia = q => JSON.parse(JSON.stringify(q)), uprava = (c, P) => { const ids = new Set(P.map(p => p.id)); return fn => c.S.zmen(M => M.prvky.filter(p => ids.has(p.id)).forEach(fn)); };
const hlbka = (m, o, P) => { const h1 = vrchVybratych(o.z, m, P); return h1 == null || o.v == null ? [] : [hodnota('Hĺbka pod terénom', mm(skara(o, h1) - zalozenie(m).teren))]; };

// ── voľný základový pás
export const ZPAS_UI = {
  typ: 'zpas', nazov: 'Základový pás',
  panel(c, P) { return [...riadkyPasu(hodnotyPasu(f => spolocne(P, f)), uprava(c, P), c.m, P), riadokDlzky(P, uprava(c, P)),
    P.some(p => stenaNadPasom(c.m.prvky, p)) ? dole(tlacidlo('Naviazať na stenu', 'data-naviaz-zaklad', () => { let N = []; c.S.zmen(M => { N = P.map(p => naviazZaklad(M, p.id)); }); c.K.vyber(P.map((p, i) => N[i] ? N[i] + ':zak' : p.id)); })) : null].filter(Boolean); },
  ...usecka((p, pd, prvky) => pd.z - vrchZakladu(prvky, p)),
};

// ── pätka
const riadkyPatky = (o, daj, m, P = null) => [cast('Materiál'), dole(dvojica('Rozmer', [['šírka', o.s0, v => daj(p => { p.s = [v, p.s[1]]; })], ['dĺžka', o.s1, v => daj(p => { p.s = [p.s[0], v]; })]]), 'miera'), dole(pole('Výška', o.v, 'mm', v => daj(p => { p.v = v; }))),
  ...upravy(poleVrchu(o.z, daj), pole('Otočenie', o.u, '°', v => daj(p => { p.u = v; }), {min: -360, max: 360})), vyberBetonu(o.c, v => daj(p => { p.c = v; })), ...hlbka(m, o, P)];
const hodnotyPatky = f => ({s0: f(p => p.s[0]), s1: f(p => p.s[1]), z: f(vyskaVrchu), ...Object.fromEntries(['v', 'u', 'c'].map(k => [k, f(p => p[k])]))});
const nova = (c, prvky, a, u) => { const {bod, ...o} = kopia(c.o); return {id: noveId(prvky, 'pa'), typ: 'patka', pd: c.pd.id, hl: c.hl.id, a: a.map(Math.round), ...o, u}; }, stlpy = c => c.m.prvky.filter(p => p.typ === 'stlp' && (c.m.podlazia.find(x => x.id === p.pd) || c.m.podlazia[0]) === c.pd);
export const PATKA_UI = {
  typ: 'patka', nazov: 'Základová pätka',
  nastroje: {patka: {
    moznosti: kopia(PATKA0), ukaz: ['patka'], miery: true, tab: o => { o.u = poluhol(o.u + 90); }, panel(c) { const daj = fn => c.K.nastav(M => fn(M.patka)), R = riadkyPatky(hodnotyPatky(f => f(c.o)), daj, c.m); return [R[0], riadokBodu(c.o, daj), riadokMerania('patka', () => daj(() => {})), ...R.slice(1)]; },
    navrh(c, body, K) { const s = stlpy(c).find(p => dlzka(odcitaj(p.a, K)) <= Math.max(...p.s) / 2 + c.naMm(10)), u = s ? s.u : poluhol(c.o.u + uholOkolia(c.m, c.pd.id, K)), p = nova(c, c.m.prvky, s ? s.a : stredZBodu(K, c.o.s, u, c.o.bod), u); return {prvky: c.m.prvky.concat([p]), ids: [p.id], hotovo: true, popis: p.s.map(mm).join(' × ') + ' × ' + mm(p.v) + (s ? ' · pod ' + cisloPrvku(s) : '')}; },
    enter(c) { const maju = c.m.prvky.filter(p => p.typ === 'patka'), prvky = c.m.prvky.slice(), ids = []; for (const s of stlpy(c)) { if (s.od || maju.some(p => dlzka(odcitaj(p.a, s.a)) < 50)) continue; const p = nova(c, prvky, s.a, s.u); prvky.push(p); ids.push(p.id); } return ids.length ? {prvky, ids, hotovo: true, popis: ''} : {chyba: stlpy(c).length ? 'Všetky stĺpy už pätku majú.' : 'Na podlaží nie je žiadny stĺp.'}; },
  }},
  panel(c, P) { const [nadpis, ...R] = riadkyPatky(hodnotyPatky(f => spolocne(P, f)), uprava(c, P), c.m, P); return [nadpis, P.length === 1 ? riadokMerania('patka', () => c.K.vyber(c.K.vybrane())) : null, ...R].filter(Boolean); },
  ...uchopyObdlznika({stred: 'bod', min: 100}), vyskaUchopu: (p, pd, m) => pd.z - vrchZakladu(m.prvky, p),
  ciele(p, pd, prvky) { const z = pd.z - vrchZakladu(prvky, p), B = obdlznikPrvku(p); return {body: [[...p.a, z, 'stredy'], ...B.map(q => [...q, z, 'koncove'])], hrany: B.map((q, i) => [q, B[(i + 1) % 4], z])}; },
};

// ── doska
const riadkyDosky = (o, daj) => [dole(pole('Hrúbka', o.v, 'mm', v => daj(p => { p.v = v; })), 'miera'), dole(pole('Vrch pod podlahou', o.z, 'mm', v => daj(p => { p.z = v || 0; }), {min: -5000, max: 1e4})), vyberBetonu(o.c, v => daj(p => { p.c = v; }))], hodnotyDosky = f => Object.fromEntries(['v', 'z', 'c'].map(k => [k, f(p => p[k])]));
function postavDosku(c, B, hotovo) { const {sposob, ...o} = kopia(c.o), p = {id: noveId(c.m.prvky, 'zd'), typ: 'zdoska', pd: c.pd.id, hl: c.hl.id, body: B.map(q => q.map(Math.round)), ...o}; return ZDOSKA.platny(p) ? {prvky: c.m.prvky.concat([p]), ids: [p.id], hotovo, popis: rozmery(B)} : null; }
export const ZDOSKA_UI = {
  typ: 'zdoska', nazov: 'Základová doska',
  nastroje: {zdoska: {moznosti: {sposob: 'obdl', ...ZDOSKA0}, ukaz: ['zdoska'], ...kreslenieObrysu(postavDosku), panel(c) { const daj = fn => c.K.nastav(M => fn(M.zdoska)); return [cast('Materiál'), sposobKreslenia(c.o.sposob, v => daj(o => { o.sposob = v; })), ...riadkyDosky(hodnotyDosky(f => f(c.o)), daj)]; }}},
  panel: (c, P) => [cast('Materiál'), ...riadkyDosky(hodnotyDosky(f => spolocne(P, f)), uprava(c, P)), hodnota('Plocha', (P.reduce((s, p) => s + Math.abs(plocha(p.body)), 0) / 1e6).toFixed(1).replace('.', ',') + ' m²')],
  ...UCHOPY_OBRYSU, vyskaUchopu: (p, pd) => pd.z - p.z, ciele: (p, pd) => cieleObrysu(p, pd.z - p.z),
};
