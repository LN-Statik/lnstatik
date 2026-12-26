// Čo ukáže kruh s obrázkom v strede spodnej lišty pri ktorom prvku: tvar, rozmery a látka toho, čo sa kreslí alebo čo je vybraté. Kreslí to obrazokMiery.js.
//   Prvok, pri ktorom by obrázok nič nepovedal, ho nemá („dole musia byť len také veci, čo mi k niečomu pomôžu“).
// Vlastník: tento súbor; zvonka udajeObrazka(druh prvku alebo nástroja, hodnoty (voľby nástroja alebo sám prvok), model) → {d, …} (samé čísla a slová, aby sa dalo zistiť, či sa niečo zmenilo) | null.
import {MURIVO} from '../model/tvarnice.js';
import {typSteny} from '../model/typSteny.js';
import {vsetkyTypyStropov} from '../model/strop.js';

const LATKA = {drevo: 'drevoPriecne', beton: 'zelezobeton', ocel: null};
const prierez = (o, bod) => ({d: 'prierez', a: o.s[0], b: o.s[1], srafa: LATKA[o.mat || 'drevo'], kruh: !!o.kruh, ...(o.mat === 'ocel' && o.pf ? {pf: o.pf} : {}), bod}), sada = o => o.kde === 'dnu' ? o.dnu : o, liaty = (s, v) => ({d: 'prierez', a: s, b: v, srafa: 'zelezobeton', bod: false});
const UDAJE = {
  stena: (o, m) => o.tid ? UDAJE.dstena(o, m) : {d: 'pas', w: o.t, srafa: (MURIVO[o.mat] || {srafa: 'sikma'}).srafa}, dstena: (o, m) => ({d: 'pas', w: typSteny(m.typy, o.tid).h, srafa: 'drevoPriecne'}),
  stlp: o => prierez(o, true), nosnik: o => prierez(o, false), prut: o => prierez({s: o.s}, false), stuz: o => prierez({s: [o.s[1], o.s[0]]}, false), komin: o => ({d: 'prierez', a: o.s[0], b: o.s[1], duty: true, bod: true}), patka: o => ({d: 'prierez', a: o.s[0], b: o.s[1], srafa: 'beton', bod: true}),
  otvorStropu: o => ({d: 'prierez', a: o.s[1], b: o.s[0], otvor: true, bod: true}), sdoska: o => ({d: 'doska', v: o.v, srafa: o.d === 'zb' ? 'zelezobeton' : 'tehla'}), strop: (o, m) => { const t = vsetkyTypyStropov(m.typy).find(q => q.id === o.tid); return t && {d: 'doska', v: t.h, srafa: 'drevoPriecne'}; }, zdoska: o => ({d: 'doska', v: o.v, srafa: 'zelezobeton', zem: true}),
  veniec: o => o.sposob === 'volny' ? liaty(o.volny.s, o.volny.v) : liaty(300, o.v.v), zven: o => liaty(o.s, o.v), zaklad: o => liaty(o.v.s, o.v.v), zpas: o => liaty(o.s, o.v),
  okno: o => { const q = sada(o); return {d: 'okno', w: q.w, h: q.h, p: q.p, kr: o.kr}; }, dvere: o => ({d: 'dvere', w: sada(o).w, ruka: o.ruka || 'l', kr: o.kr}), stresneOkno: o => ({d: 'okno', w: o.s[0], h: o.s[1], p: 0, kr: 1, svah: true}), strecha: o => o.u == null ? null : {d: 'strecha', u: o.u, presah: o.presah || 0},
  ...Object.fromEntries(['vaznik', 'krov', 'vaznica'].map(k => [k, o => ({d: 'rad', rad: !!o.rad})])), ...Object.fromEntries(['ciara', 'obdlznik', 'kruh', 'obluk'].map(k => [k, o => ({d: 'ciara', typ: o.ciara, w: o.hrubka})])), srafa: o => ({d: 'srafa', vzor: o.vzor, roz: o.roz}), oplast: o => ({d: 'plast', t: o.v.t}), kopia: o => ({d: 'kopia', n: o.n}),
};
UDAJE.vylez = UDAJE.otvorStropu; for (const k of ['stuzDp', 'stuzDd', 'stuzPd', 'stuzHp']) UDAJE[k] = UDAJE.stuz;
export const udajeObrazka = (druh, o, m) => UDAJE[druh] ? UDAJE[druh](o, m) || null : null;
