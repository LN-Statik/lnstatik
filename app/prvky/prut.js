// Prút na obrazovke: dva body v priestore – výška ide z chyteného bodu, alebo ju určí číslo v paneli. Bez chyteného bodu je druhý koniec v rovnakej výške ako prvý. Model: app/model/prut.js.
import {s} from '../spolocne/ui.js';
import {noveId} from '../projekt/model.js';
import {PRUT0, KONCE, osPruta} from '../model/prut.js';
import {odcitaj, plus, jednotkovy} from '../model/rovina.js';
import {cast, dvojica, pole, seg, spolocne, hodnota, dole, upravy} from '../zakazka/polia.js';

const mm = v => Math.round(v).toLocaleString('sk-SK'), PD0 = {z: 0}, stred = p => [(p.a[0] + p.b[0]) / 2, (p.a[1] + p.b[1]) / 2];
const ik = d => s('svg', {viewBox: '0 0 20 14', width: 20, height: 14, 'aria-hidden': 'true'}, s('path', {d, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.4, 'stroke-linejoin': 'round', 'stroke-linecap': 'round'}));
const IKONY = {k: 'M18 1 8 7.5l3 4.5L20 6M8 7.5l3 4.5', z: 'M18 1 7 8v5.5L19 6', v: 'M16 1 4 11h8l8-7', d: 'M4 1v12M18 1 4 9.5M20 5.5 4 13'}, NAVOD = {k: 'kolmo na prút', z: 'zvislý rez', v: 'vodorovný rez', d: 'po drevo, ktoré mu stojí v ceste'};
const konce = (h, daj) => upravy([['Rez na začiatku', 'ka'], ['Rez na konci', 'kb']].map(([n, k]) => seg(n, h[k], KONCE.map(([z]) => [z, ik(IKONY[z]), NAVOD[z]]), v => daj(p => { p[k] = v; }), 'data-' + k)));
const prierez = (h, daj) => [cast('Výkaz'), dole(dvojica('Šírka × výška', [['šírka', h.s0, v => daj(p => { p.s = [v, p.s[1]]; })], ['výška', h.s1, v => daj(p => { p.s = [p.s[0], v]; })]]), 'miera'), dole(pole('Natočenie', h.u, '°', v => daj(p => { p.u = v; }), {min: -360, max: 360}))];
const hodnoty = f => ({s0: f(p => p.s[0]), s1: f(p => p.s[1]), u: f(p => p.u), ka: f(p => p.ka), kb: f(p => p.kb)});

export const PRUT_UI = {
  typ: 'prut', nazov: 'Prút',
  nastroje: {prut: {
    moznosti: {...PRUT0, za: null, zb: null}, priestor: true, usek: true, vyska: c => c.body.length && c.o.za == null ? c.body[0][2] : c.pd.z + (c.o.za || 0),
    panel(c) { const daj = fn => c.K.nastav(M => fn(M.prut)), vys = (n, k) => pole(n, c.o[k], 'mm', v => daj(p => { p[k] = v; }), {prazdne: true, min: -1e5, placeholder: 'z bodu'}); return [...prierez(hodnoty(f => f(c.o)), daj), ...upravy(vys('Výška začiatku', 'za'), vys('Výška konca', 'zb')), ...konce(c.o, daj)]; },
    navrh(c, body, K) { if (!body.length) return null; const {za, zb, ...o} = JSON.parse(JSON.stringify(c.o)), id = noveId(c.m.prvky, 'pr'), A = body[0], p = {id, typ: 'prut', pd: c.pd.id, hl: c.hl.id, a: A.slice(0, 2).map(Math.round), b: K.slice(0, 2).map(Math.round), za: za == null ? Math.round(A[2] - c.pd.z) : za, zb: zb == null ? Math.round(K[2] - c.pd.z) : zb, ...o}, {L} = osPruta(p, PD0);
      return L < 1 ? null : {prvky: c.m.prvky.concat([p]), ids: [id], hotovo: true, popis: mm(L) + ' mm' + (p.za === p.zb ? '' : ' · ' + mm(p.za) + ' → ' + mm(p.zb))}; },
  }},
  panel(c, P) {
    const ids = new Set(P.map(p => p.id)), daj = fn => c.S.zmen(M => M.prvky.filter(p => ids.has(p.id)).forEach(fn)), sp = f => spolocne(P, f), O = P.map(p => osPruta(p, PD0)), L = spolocne(O, o => Math.round(o.L)), sk = spolocne(O, o => Math.round(o.sklon * 10) / 10), vys = (n, k) => pole(n, sp(p => p[k]), 'mm', v => daj(p => { if (Math.hypot(...odcitaj(p.b, p.a), v - p[k === 'za' ? 'zb' : 'za']) >= 1) p[k] = v; }), {min: -1e5});
    return [...prierez(hodnoty(sp), daj), ...upravy(vys('Výška začiatku', 'za'), vys('Výška konca', 'zb')), hodnota('Dĺžka osi', L == null ? 'rôzna' : mm(L)), hodnota('Sklon', sk == null ? 'rôzny' : String(sk).replace('.', ',') + '°'), ...konce(hodnoty(sp), daj)]; },
  // konce aj s výškou (v 3D ju určí chytený bod), stred posúva celý prút
  vyskaUchopu: (p, pd) => pd.z,
  uchopy: (p, z) => { const S = stred(p); return [['a', p.a, p.b, p.za], ['stred', S, S, (p.za + p.zb) / 2], ['b', p.b, p.a, p.zb]].map(([k, bod, pevny, v]) => ({id: p.id, k, bod: bod.slice(), os: bod, pevny: pevny.slice(), z: z + v, zp: z, priestor: k !== 'stred'})); },
  navrhUchopu(prvky, u, K, L) {
    const P = JSON.parse(JSON.stringify(prvky)), p = P.find(x => x.id === u.id); if (!p || !K) return P; const r = q => q.slice(0, 2).map(Math.round);
    if (u.k === 'stred') { const d = odcitaj(K, u.bod), l = Math.hypot(...d) || 1, k = L != null ? L / l : 1; p.a = r(plus(p.a, d, k)); p.b = r(plus(p.b, d, k)); return P; }
    const von = jednotkovy(odcitaj(K, u.pevny)), q = L != null ? plus(u.pevny, von, L) : K, z = K[2] == null ? p[u.k === 'a' ? 'za' : 'zb'] : Math.round(K[2] - u.zp); if (Math.hypot(...odcitaj(q, u.pevny), z - p[u.k === 'a' ? 'zb' : 'za']) < 1) return P; p[u.k] = r(q); p[u.k === 'a' ? 'za' : 'zb'] = z; return P; },
  popisUchopu(u, novy) { const p = novy.find(x => x.id === u.id); return !p ? '' : u.k === 'stred' ? 'posun ' + mm(Math.hypot(...odcitaj(stred(p), u.bod))) + ' mm' : mm(osPruta(p, PD0).L) + ' mm · výška ' + mm(u.k === 'a' ? p.za : p.zb); },
  ciele(p, pd) { const {A, B} = osPruta(p, pd), S = [0, 1, 2].map(i => (A[i] + B[i]) / 2); return {body: [[...A, 'koncove'], [...B, 'koncove'], [...S, 'stredy']], hrany: Math.hypot(...odcitaj(p.b, p.a)) < 1 ? [] : [[A, B, S[2]]]}; },
};
