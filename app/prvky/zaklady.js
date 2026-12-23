// Základová pätka a základová doska na obrazovke. Pätka: jeden klik = jedna; na stĺpe si sadne na jeho os, Enter = pod všetky stĺpy podlažia. Doska: klik dovnútra domu, dva rohy alebo obrys (plocha.js). Základový pás je časť steny (murivo.js).
// Vlastník: tento súbor; model: app/model/zaklady.js. Zvonka PATKA_UI, ZDOSKA_UI.
import {noveId} from '../projekt/model.js';
import {PATKA0, ZDOSKA0, ZDOSKA, skara, zalozenie} from '../model/zaklady.js';
import {obdlznikPrvku} from '../model/otoceny.js';
import {plus, odcitaj, jednotkovy, dlzka, plocha} from '../model/rovina.js';
import {cast, dvojica, pole, hodnota, spolocne, dalsie} from '../zakazka/polia.js';
import {vyberBetonu} from './material.js';
import {rozmery, kreslenieObrysu, sposobKreslenia, UCHOPY_OBRYSU, cieleObrysu} from './plocha.js';

const mm = v => Math.round(v).toLocaleString('sk-SK'), kopia = q => JSON.parse(JSON.stringify(q)), uprava = (c, P) => { const ids = new Set(P.map(p => p.id)); return fn => c.S.zmen(M => M.prvky.filter(p => ids.has(p.id)).forEach(fn)); };
const hlbka = (m, o) => o.z == null || o.v == null ? [] : [hodnota('Hĺbka pod terénom', mm(skara(o) - zalozenie(m).teren))];

// ── pätka
const riadkyPatky = (o, daj, m) => [cast('Pätka'), dvojica('Rozmer', [['šírka', o.s0, v => daj(p => { p.s = [v, p.s[1]]; })], ['dĺžka', o.s1, v => daj(p => { p.s = [p.s[0], v]; })]]), pole('Výška', o.v, 'mm', v => daj(p => { p.v = v; })), ...hlbka(m, o),
  ...dalsie('patka', [pole('Vrch pod podlahou', o.z, 'mm', v => daj(p => { p.z = v; }), {min: -5000, max: 1e4}), pole('Otočenie', o.u, '°', v => daj(p => { p.u = v; }), {min: -360, max: 360}), vyberBetonu(o.c, v => daj(p => { p.c = v; }))])];
const hodnotyPatky = f => ({s0: f(p => p.s[0]), s1: f(p => p.s[1]), ...Object.fromEntries(['v', 'z', 'u', 'c'].map(k => [k, f(p => p[k])]))});
const nova = (c, prvky, a, u) => ({id: noveId(prvky, 'pa'), typ: 'patka', pd: c.pd.id, hl: c.hl.id, a: a.map(Math.round), ...kopia(c.o), u}), stlpy = c => c.m.prvky.filter(p => p.typ === 'stlp' && (c.m.podlazia.find(x => x.id === p.pd) || c.m.podlazia[0]) === c.pd);
export const PATKA_UI = {
  typ: 'patka', nazov: 'Základová pätka',
  nastroje: {patka: {
    moznosti: kopia(PATKA0), ukaz: ['patka'], panel: c => riadkyPatky(hodnotyPatky(f => f(c.o)), fn => c.K.nastav(M => fn(M.patka)), c.m),
    navrh(c, body, K) { const s = stlpy(c).find(p => dlzka(odcitaj(p.a, K)) <= Math.max(...p.s) / 2 + c.naMm(10)), p = nova(c, c.m.prvky, s ? s.a : K, s ? s.u : c.o.u); return {prvky: c.m.prvky.concat([p]), ids: [p.id], hotovo: true, popis: p.s.map(mm).join(' × ') + ' × ' + mm(p.v) + (s ? ' · pod ' + s.id.toUpperCase() : '')}; },
    enter(c) { const maju = c.m.prvky.filter(p => p.typ === 'patka'), prvky = c.m.prvky.slice(), ids = []; for (const s of stlpy(c)) { if (s.od || maju.some(p => dlzka(odcitaj(p.a, s.a)) < 50)) continue; const p = nova(c, prvky, s.a, s.u); prvky.push(p); ids.push(p.id); } return ids.length ? {prvky, ids, hotovo: true, popis: ''} : {chyba: stlpy(c).length ? 'Všetky stĺpy už pätku majú.' : 'Na podlaží nie je žiadny stĺp.'}; },
  }},
  panel: (c, P) => riadkyPatky(hodnotyPatky(f => spolocne(P, f)), uprava(c, P), c.m),
  uchopy: (p, z) => [{id: p.id, k: 'bod', bod: p.a.slice(), os: p.a, pevny: p.a.slice(), z}], vyskaUchopu: (p, pd) => pd.z - p.z,
  navrhUchopu(prvky, u, K, L) { const P = kopia(prvky), p = P.find(x => x.id === u.id); if (p && K) p.a = (L != null ? plus(u.pevny, jednotkovy(odcitaj(K, u.pevny)), L) : K).map(Math.round); return P; },
  popisUchopu(u, novy) { const p = novy.find(x => x.id === u.id); return p ? 'posun ' + mm(dlzka(odcitaj(p.a, u.pevny))) + ' mm' : ''; },
  ciele(p, pd) { const z = pd.z - p.z, B = obdlznikPrvku(p); return {body: [[...p.a, z, 'stredy'], ...B.map(q => [...q, z, 'koncove'])], hrany: B.map((q, i) => [q, B[(i + 1) % 4], z])}; },
};

// ── doska
const riadkyDosky = (o, daj) => [pole('Hrúbka', o.v, 'mm', v => daj(p => { p.v = v; })), pole('Vrch pod podlahou', o.z, 'mm', v => daj(p => { p.z = v || 0; }), {min: -5000, max: 1e4}), vyberBetonu(o.c, v => daj(p => { p.c = v; }))], hodnotyDosky = f => Object.fromEntries(['v', 'z', 'c'].map(k => [k, f(p => p[k])]));
function postavDosku(c, B, hotovo) { const {sposob, ...o} = kopia(c.o), p = {id: noveId(c.m.prvky, 'zd'), typ: 'zdoska', pd: c.pd.id, hl: c.hl.id, body: B.map(q => q.map(Math.round)), ...o}; return ZDOSKA.platny(p) ? {prvky: c.m.prvky.concat([p]), ids: [p.id], hotovo, popis: rozmery(B)} : null; }
export const ZDOSKA_UI = {
  typ: 'zdoska', nazov: 'Základová doska',
  nastroje: {zdoska: {moznosti: {sposob: 'obdl', ...ZDOSKA0}, ukaz: ['zdoska'], ...kreslenieObrysu(postavDosku), panel(c) { const daj = fn => c.K.nastav(M => fn(M.zdoska)); return [cast('Základová doska'), sposobKreslenia(c.o.sposob, v => daj(o => { o.sposob = v; })), ...riadkyDosky(hodnotyDosky(f => f(c.o)), daj)]; }}},
  panel: (c, P) => [cast('Základová doska'), ...riadkyDosky(hodnotyDosky(f => spolocne(P, f)), uprava(c, P)), hodnota('Plocha', (P.reduce((s, p) => s + Math.abs(plocha(p.body)), 0) / 1e6).toFixed(1).replace('.', ',') + ' m²')],
  ...UCHOPY_OBRYSU, vyskaUchopu: (p, pd) => pd.z - p.z, ciele: (p, pd) => cieleObrysu(p, pd.z - p.z),
};
