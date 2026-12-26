// Pravý panel – murovaná stavba: pevnosť a malta, preklady, veniec, základ a výmera steny (z čoho stena je, vyberá pravyStena.js). Tie isté riadky má vybratá stena aj nástroj, ktorý ich vkladá (app/prvky/veniec.js, zaklad.js).
// Vlastník: tento súbor; zvonka castPrekladov({mat, pk}, zmen(áno / nie)) → časť s prepínačom | null, castVenca, castZakladu (S, vybraté steny) → riadky s prepínačom, vyberCasti({S, K}, ids, viac), nadpisCasti(prvky, ids) → [názov, čo] (vybratý veniec alebo základ sám), riadkyVenca(h, daj), izolaciaVenca(h, daj), riadkyVystuze(h, daj), riadkyPasu(h, daj, m, vybraté?), poleVrchu(z, daj), vyskaVrchu(údaje), vrchVybratych(z, m, vybraté) – h = hodnoty (null = rôzne), daj(fn) zapíše zmenu; radyMuriva(steny) → riadok s počtom radov, pevnostMuriva(steny, daj), funkciaMuriva(steny, m, zmen(fn(stena, prvky))) → časť Funkcia, vymeraMuriva(m, steny) → časť Výkaz.
import {h} from '../spolocne/ui.js';
import {cast, dvojica, pole, poleTextu, prepinac, hodnota, spolocne, dalsie, tlacidlo, rozdelenie, dole} from './polia.js';
import {MURIVO, MALTY, rady} from '../model/tvarnice.js';
import {VENIEC0, PRUTY, spodokVenca} from '../model/veniec.js';
import {ZAKLAD0, POD_PODLAHOU, skara, zalozenie, vrchZakladu, odpojZaklad} from '../model/zaklady.js';
import {vyberBetonu} from '../prvky/material.js';
import {CASTI, rozlozCast, najdiCast, rozdelCast} from '../model/liatyBeton.js';
import {casti, posunHranicu} from '../model/castiPoStene.js';
import {odcitaj, dlzka} from '../model/rovina.js';
import {odpojVeniec} from '../model/murivo.js';
import {rolaSteny} from '../model/rolaSteny.js';
import {vymeraStien} from '../model/vykazMuriva.js';
import {cisloId} from '../model/cisloPrvku.js';

const mm = v => Math.round(v).toLocaleString('sk-SK'), kopia = q => JSON.parse(JSON.stringify(q)), volba = (k, n, akt) => h('option', {value: k, selected: String(k) === String(akt)}, n);
const vyber = (nazov, data, volby, zmen) => { const sel = h('select', {trieda: 'rp-sel', 'aria-label': nazov, [data]: '', onchange: () => zmen(sel.value)}, ...volby); return h('div', {trieda: 'rp-r'}, h('span', {}, nazov), sel); };

export const castPrekladov = ({mat, pk}, zmen) => MURIVO[mat] && MURIVO[mat].preklad ? cast('Preklady', {zap: pk === null ? null : !!pk, zmen}) : null;
// koľko celých radov tvárnic je pod vencom; zvyšok treba dorezať
export function radyMuriva(W) { const R = spolocne(W, w => { const r = rady(w.mat, w.ven ? spodokVenca(w) : w.v); return r ? r.n + (r.zvysok ? ' + dorezať ' + mm(r.zvysok) : '') : ''; }); return R ? [hodnota('Radov na výšku', R)] : []; }

// pevnosť a malta len do označenia na výkrese
export const pevnostMuriva = (W, daj) => W.every(w => w.mat && w.mat !== 'zb') ? [pole('Pevnosť', spolocne(W, w => w.fb || 0) || null, 'N/mm²', v => daj(w => { if (v) w.fb = v; else delete w.fb; }), {prazdne: true, max: 100, placeholder: W.some(w => w.fb) ? 'rôzne' : '–'}),
  vyber('Malta', 'data-malta', [volba('', '–', spolocne(W, w => w.malta || '') || ''), ...MALTY.map(k => volba(k, k, spolocne(W, w => w.malta || '')))], v => daj(w => { if (v) w.malta = v; else delete w.malta; }))] : [];

// čo stena v dome robí: appka to zistí z pôdorysu (rolaSteny.js), dá sa prepísať; požiarna odolnosť je len údaj do popisu na výkrese, samotné číslo dostane REI (nosná) alebo EI (nenosná)
export function funkciaMuriva(W, m, zmen) {
  const rola = (w, L) => rolaSteny(w, L.filter(q => q.typ === 'stena'), m.typy), kde = spolocne(W, w => rola(w, m.prvky).vonku), poz = spolocne(W, w => w.poz || '');
  return [cast('Funkcia'), prepinac('Nosná', spolocne(W, w => rola(w, m.prvky).nosna), v => zmen((w, L) => { delete w.nos; if (rola(w, L).nosna !== v) w.nos = v; })),
    vyber('Poloha', 'data-poloha-steny', [kde === null ? volba('', 'rôzne', '') : null, volba('von', 'Obvodová', kde === null ? '' : kde ? 'von' : 'dnu'), volba('dnu', 'Vnútorná', kde === null ? '' : kde ? 'von' : 'dnu')], v => v && zmen((w, L) => { delete w.pol; if (rola(w, L).vonku !== (v === 'von')) w.pol = v; })),
    poleTextu('Požiarna odolnosť', poz || '', t => { if (t.length > 12) return false; zmen((w, L) => { if (t) w.poz = /^\d+$/.test(t) ? (rola(w, L).nosna ? 'REI ' : 'EI ') + t : t; else delete w.poz; }); return true; }, poz === null ? 'rôzne' : '–')];
}
export function vymeraMuriva(m, W) { const {m2, m3} = vymeraStien(m, W.map(w => w.id)), c = (v, d) => v.toLocaleString('sk-SK', {minimumFractionDigits: d, maximumFractionDigits: d}); return [cast('Výkaz'), hodnota('Plocha bez otvorov', c(m2, 1) + ' m²'), hodnota('Objem muriva', c(m3, 2) + ' m³')]; }

const pruty = (nazov, L, daj) => h('div', {trieda: 'rp-r'}, h('span', {}, nazov), h('div', {trieda: 'rp-dv'}, ...L.flatMap((x, i) => i ? [h('i', {}, x[3]), x] : [x]).map(x => Array.isArray(x) ? (([meno, v, uloz]) => { const i = h('input', {value: v == null ? '' : String(v), inputmode: 'numeric', 'aria-label': meno, placeholder: v == null ? '–' : ''}); i.addEventListener('keydown', ev => { if (ev.key === 'Enter') i.blur(); ev.stopPropagation(); }); i.addEventListener('change', () => { const c = +i.value.replace(',', '.'); if (c > 0) daj(q => uloz(q, c)); else i.value = v == null ? '' : String(v); }); return i; })(x) : x)));
export const izolaciaVenca = (o, daj) => pole('Izolácia zvonka', o.iz, 'mm', v => daj(q => { q.iz = v || 0; }), {min: 0, max: 400});
const priemer = v => PRUTY.reduce((a, b) => Math.abs(b - v) < Math.abs(a - v) ? b : a);
export const riadkyVystuze = (o, daj) => [pruty('Pozdĺžne prúty', [['počet prútov', o.n, (q, v) => { q.n = Math.max(2, Math.round(v)); }], ['priemer prútu', o.d, (q, v) => { q.d = priemer(v); }, 'ø']], daj), pruty('Strmienky', [['priemer strmienka', o.ds, (q, v) => { q.ds = priemer(v); }], ['vzdialenosť strmienkov', o.as, (q, v) => { q.as = v; }, 'po']], daj)];
export const riadkyVenca = (o, daj) => [dole(pole('Výška venca', o.v, 'mm', v => daj(q => { q.v = v; }), {min: 50, max: 2000}), 'miera'), izolaciaVenca(o, daj), vyberBetonu(o.c, v => daj(q => { q.c = v; })), ...dalsie('veniec', riadkyVystuze(o, daj))];
export const hodnotyVenca = sp => Object.fromEntries(['v', 'iz', 'c', 'n', 'd', 'ds', 'as'].map(k => [k, sp(q => q[k])]));

// vrch základu: prázdne = sám podľa dosky nad ním; z = číslo | 'sam' | null (rôzne)
export const poleVrchu = (z, daj) => pole('Vrch pod podlahou', typeof z === 'number' ? z : null, 'mm', v => daj(q => { q.z = v; }), {prazdne: true, min: -5000, max: 1e4, placeholder: z === 'sam' ? 'podľa dosky' : ''}), vyskaVrchu = q => q.z == null ? 'sam' : q.z;
// skutočný vrch vybratých základov (P = voľné pásy a pätky, pri stenách {p: stena, i: časť}); nástroj (P = null) ešte nevie, čo nad ním bude
export const vrchVybratych = (z, m, P) => P ? spolocne(P, x => vrchZakladu(m.prvky, x.p || x, x.i)) : typeof z === 'number' ? z : POD_PODLAHOU;
export function riadkyPasu(o, daj, m, P = null) {
  const D = zalozenie(m), h1 = vrchVybratych(o.z, m, P), sk = [h1, o.v, o.dt].every(v => v !== null) ? skara(o, h1) : null;
  return [dole(dvojica('Pás šírka × výška', [['šírka pásu', o.s, v => daj(q => { q.s = v; })], ['výška pásu', o.v, v => daj(q => { q.v = v; })]]), 'miera'), prepinac('Múrik z debniacich tvárnic', o.dt === null ? null : !!o.dt, v => daj(q => { q.dt = v ? ZAKLAD0.dt.slice() : null; })),
    o.dt ? dvojica('Múrik hrúbka × výška', [['hrúbka múrika', o.dt[0], v => daj(q => { if (q.dt) q.dt = [v, q.dt[1]]; })], ['výška múrika', o.dt[1], v => daj(q => { if (q.dt) q.dt = [q.dt[0], v]; })]]) : null, sk == null ? null : hodnota('Hĺbka pod terénom', mm(sk - D.teren)),
    dole(poleVrchu(o.z, daj)), dole(pole('Posun od osi', o.e, 'mm', v => daj(q => { q.e = v; }), {min: -2000, max: 2000})), vyberBetonu(o.c, v => daj(q => { q.c = v; }))].filter(Boolean);
}
export const hodnotyPasu = sp => { const dt = sp(q => q.dt ? q.dt.join() : ''); return {...Object.fromEntries(['s', 'v', 'e', 'c'].map(k => [k, sp(q => q[k])])), z: sp(vyskaVrchu), dt: dt == null ? null : dt ? dt.split(',').map(Number) : undefined}; };

// vybraté steny: časť s prepínačom; zapnutie dá predvolené hodnoty (alebo tie, ktoré už má niektorá z nich)
const castSteny = (nazov, k, zaklad, riadky, hodnoty) => (S, W) => { const ids = new Set(W.map(w => w.id)), daj = fn => S.zmen(M => M.prvky.filter(p => ids.has(p.id)).forEach(fn)), zap = spolocne(W, w => !!w[k]), maju = W.filter(w => w[k]), C = maju.flatMap(w => casti(w[k]).map(c => ({p: w, i: c.i, h: c.q})));      // po častiach: mení sa vo všetkých
  return [cast(nazov, {zap, zmen: z => daj(w => { if (z) w[k] = w[k] || kopia(maju.length ? maju[0][k] : zaklad); else delete w[k]; })}), ...(zap ? riadky(hodnoty(f => spolocne(C, x => f(x.h))), fn => daj(w => { if (w[k]) casti(w[k]).forEach(c => fn(c.q)); }), S.p.model, C).map(e => dole(e, null)) : [])]; };      // pri stene je veniec a základ jej súčasť – rozmery ostávajú vpravo
// vybratý samotný veniec alebo základ (liatyBeton.js): tie isté riadky bez prepínača; výšku a betón venca v strope určuje strop
export const nadpisCasti = (prvky, ids) => { const {k, prvok, i} = rozlozCast(ids[0]), W = new Set(ids.map(id => rozlozCast(id).prvok)).size; return ids.every(id => rozlozCast(id).k === k) ? [CASTI[k], W > 1 ? W + (W < 5 ? ' steny' : ' stien') : cisloId(prvky, prvok) + (ids.length === 1 && i ? ' / ' + (i + 1) : '')] : ['Vybraté', String(ids.length)]; };
// časť pozdĺž steny (23. 12. používateľ: „základy môžu byť aj stupňovité.. veniec môže mať niekde inú výšku aj inú šírku“): jej dĺžka (posunie hranicu so susednou) a rozdelenie na ďalšiu
function riadkyCasti({S, K}, id, {p, k, i}) {
  const L = dlzka(odcitaj(p.b, p.a)), C = casti(p[k], L), c = C[i], j = i + 1 < C.length ? i + 1 : i, hlas = R => { if (R.chyba) K.hlas(R.chyba); else K.vyber([R.id]); };
  return [C.length > 1 ? dole(pole('Dĺžka časti', c.do - c.od, 'mm', v => S.zmen(M => { const w = M.prvky.find(q => q.id === p.id); w[k] = posunHranicu(w[k], j, j > i ? c.od + v : c.do - v, L); }))) : null,
    rozdelenie(t => { let R = null; S.zmen(M => { R = rozdelCast(M.prvky, id, t == null ? (c.od + c.do) / 2 : c.od + t); }); hlas(R); })].filter(Boolean);
}
export function vyberCasti({S, K}, ids, viac) {
  const druhy = Object.keys(CASTI).map(k => [k, ids.filter(id => rozlozCast(id).k === k)]).filter(([, I]) => I.length); return druhy.flatMap(([k, I]) => {
    const N = I.map(id => najdiCast(S.p.model.prvky, id)).filter(Boolean), daj = fn => S.zmen(M => I.forEach(id => { const x = najdiCast(M.prvky, id); if (x) fn(x.h); })), sp = f => spolocne(N, x => f(x.h)), v = hodnotyVenca(sp), vStrope = N.some(x => x.p.typ === 'sdoska'), steny = [...new Set(N.map(x => x.p.id))];
    return [...(viac || druhy.length > 1 ? [cast(CASTI[k] + ' (' + I.length + ')')] : []), ...(k === 'zak' ? riadkyPasu(hodnotyPasu(sp), daj, S.p.model, N) : vStrope ? [izolaciaVenca(v, daj), ...dalsie('veniec', riadkyVystuze(v, daj))] : riadkyVenca(v, daj)),
      ...(I.length === 1 && !viac && !vStrope && N.length ? riadkyCasti({S, K}, I[0], N[0]) : []), vStrope ? null : dole(tlacidlo('Odpojiť od steny', 'data-odpoj', () => { let nove = []; S.zmen(M => { nove = steny.flatMap(id => (k === 'zak' ? odpojZaklad : odpojVeniec)(M, id)); }); K.vyber(nove); }))].filter(Boolean); });
}
export const castVenca = castSteny('Veniec', 'ven', VENIEC0, riadkyVenca, hodnotyVenca), castZakladu = castSteny('Základový pás', 'zak', ZAKLAD0, riadkyPasu, hodnotyPasu);
