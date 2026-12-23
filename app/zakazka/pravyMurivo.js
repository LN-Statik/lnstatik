// Pravý panel – murovaná stavba: materiál steny, preklady, veniec a základ. Tie isté riadky má vybratá stena aj nástroj, ktorý ich vkladá (app/prvky/veniec.js, zaklad.js).
// Vlastník: tento súbor; zvonka riadkyMuriva({mat, t, pk}, {mat(v), t(v), pk(v)}) (materiál, vyrábaná hrúbka, preklady), castVenca, castZakladu (S, vybraté steny) → riadky s prepínačom, riadkyVenca(h, daj), izolaciaVenca(h, daj), riadkyVystuze(h, daj), riadkyPasu(h, daj, m) – h = hodnoty (null = rôzne), daj(fn) zapíše zmenu; radyMuriva(steny) → riadok s počtom radov, pevnostMuriva(steny, daj).
import {h} from '../spolocne/ui.js';
import {cast, dvojica, pole, prepinac, hodnota, spolocne, dalsie} from './polia.js';
import {MURIVO, MALTY, rady} from '../model/tvarnice.js';
import {VENIEC0, PRUTY} from '../model/veniec.js';
import {ZAKLAD0, skara, zalozenie} from '../model/zaklady.js';
import {vyberBetonu} from '../prvky/material.js';

const mm = v => Math.round(v).toLocaleString('sk-SK'), kopia = q => JSON.parse(JSON.stringify(q)), volba = (k, n, akt) => h('option', {value: k, selected: String(k) === String(akt)}, n);
const vyber = (nazov, data, volby, zmen) => { const sel = h('select', {trieda: 'rp-sel', 'aria-label': nazov, [data]: '', onchange: () => zmen(sel.value)}, ...volby); return h('div', {trieda: 'rp-r'}, h('span', {}, nazov), sel); };

export function riadkyMuriva({mat, t, pk}, zmen) {
  const M = MURIVO[mat]; return [vyber('Materiál', 'data-murivo', [mat === null ? volba('', 'rôzne', '') : volba('', 'neurčený', mat || ''), ...Object.entries(MURIVO).map(([k, x]) => volba(k, x.n, mat))], v => zmen.mat(v || null)),
    M ? vyber('Vyrábaná hrúbka', 'data-tvarnica', [...(M.hr.includes(t) ? [] : [volba('', t == null ? 'rôzne' : 'vlastná', '')]), ...M.hr.map(x => volba(x, x, t))], v => v && zmen.t(+v)) : null, M && M.preklad ? prepinac('Preklady nad otvormi', !!pk, zmen.pk) : null].filter(Boolean);
}
// koľko celých radov tvárnic je pod vencom; zvyšok treba dorezať
export function radyMuriva(W) { const R = spolocne(W, w => { const r = rady(w.mat, w.v - (w.ven ? w.ven.v : 0)); return r ? r.n + (r.zvysok ? ' + dorezať ' + mm(r.zvysok) : '') : ''; }); return R ? [hodnota('Radov', R)] : []; }

// pevnosť a malta len do označenia na výkrese
export const pevnostMuriva = (W, daj) => W.every(w => w.mat && w.mat !== 'zb') ? dalsie('murivo', [pole('Pevnosť tvárnic', spolocne(W, w => w.fb || 0) || null, 'N/mm²', v => daj(w => { if (v) w.fb = v; else delete w.fb; }), {prazdne: true, max: 100, placeholder: W.some(w => w.fb) ? 'rôzne' : '–'}),
  vyber('Malta', 'data-malta', [volba('', '–', spolocne(W, w => w.malta || '') || ''), ...MALTY.map(k => volba(k, k, spolocne(W, w => w.malta || '')))], v => daj(w => { if (v) w.malta = v; else delete w.malta; }))]) : [];

const pruty = (nazov, L, daj) => h('div', {trieda: 'rp-r'}, h('span', {}, nazov), h('div', {trieda: 'rp-dv'}, ...L.flatMap((x, i) => i ? [h('i', {}, x[3]), x] : [x]).map(x => Array.isArray(x) ? (([meno, v, uloz]) => { const i = h('input', {value: v == null ? '' : String(v), inputmode: 'numeric', 'aria-label': meno, placeholder: v == null ? '–' : ''}); i.addEventListener('keydown', ev => { if (ev.key === 'Enter') i.blur(); ev.stopPropagation(); }); i.addEventListener('change', () => { const c = +i.value.replace(',', '.'); if (c > 0) daj(q => uloz(q, c)); else i.value = v == null ? '' : String(v); }); return i; })(x) : x)));
export const izolaciaVenca = (o, daj) => pole('Izolácia zvonka', o.iz, 'mm', v => daj(q => { q.iz = v || 0; }), {min: 0, max: 400});
const priemer = v => PRUTY.reduce((a, b) => Math.abs(b - v) < Math.abs(a - v) ? b : a);
export const riadkyVystuze = (o, daj) => [pruty('Pozdĺžne prúty', [['počet prútov', o.n, (q, v) => { q.n = Math.max(2, Math.round(v)); }], ['priemer prútu', o.d, (q, v) => { q.d = priemer(v); }, 'ø']], daj), pruty('Strmienky', [['priemer strmienka', o.ds, (q, v) => { q.ds = priemer(v); }], ['vzdialenosť strmienkov', o.as, (q, v) => { q.as = v; }, 'po']], daj)];
export const riadkyVenca = (o, daj) => [pole('Výška venca', o.v, 'mm', v => daj(q => { q.v = v; }), {min: 50, max: 2000}), izolaciaVenca(o, daj), vyberBetonu(o.c, v => daj(q => { q.c = v; })), ...dalsie('veniec', riadkyVystuze(o, daj))];
export const hodnotyVenca = sp => Object.fromEntries(['v', 'iz', 'c', 'n', 'd', 'ds', 'as'].map(k => [k, sp(q => q[k])]));

export function riadkyPasu(o, daj, m) {
  const D = zalozenie(m), sk = [o.z, o.v, o.dt ? o.dt[1] : 0].every(v => v != null) ? skara(o) : null;
  return [dvojica('Pás šírka × výška', [['šírka pásu', o.s, v => daj(q => { q.s = v; })], ['výška pásu', o.v, v => daj(q => { q.v = v; })]]), prepinac('Múrik z debniacich tvárnic', o.dt === null ? null : !!o.dt, v => daj(q => { q.dt = v ? ZAKLAD0.dt.slice() : null; })),
    o.dt ? dvojica('Múrik hrúbka × výška', [['hrúbka múrika', o.dt[0], v => daj(q => { if (q.dt) q.dt = [v, q.dt[1]]; })], ['výška múrika', o.dt[1], v => daj(q => { if (q.dt) q.dt = [q.dt[0], v]; })]]) : null, sk == null ? null : hodnota('Hĺbka pod terénom', mm(sk - D.teren)),
    ...dalsie('zaklad', [pole('Vrch pod podlahou', o.z, 'mm', v => daj(q => { q.z = v; }), {min: -5000, max: 1e4}), pole('Posun od osi steny', o.e, 'mm', v => daj(q => { q.e = v; }), {min: -2000, max: 2000}), vyberBetonu(o.c, v => daj(q => { q.c = v; }))])].filter(Boolean);
}
export const hodnotyPasu = sp => { const dt = sp(q => q.dt ? q.dt.join() : ''); return {...Object.fromEntries(['s', 'v', 'z', 'e', 'c'].map(k => [k, sp(q => q[k])])), dt: dt == null ? null : dt ? dt.split(',').map(Number) : undefined}; };

// vybraté steny: časť s prepínačom; zapnutie dá predvolené hodnoty (alebo tie, ktoré už má niektorá z nich)
const castSteny = (nazov, k, zaklad, riadky, hodnoty) => (S, W) => { const ids = new Set(W.map(w => w.id)), daj = fn => S.zmen(M => M.prvky.filter(p => ids.has(p.id)).forEach(fn)), zap = spolocne(W, w => !!w[k]), maju = W.filter(w => w[k]);
  return [cast(nazov, {zap, zmen: z => daj(w => { if (z) w[k] = w[k] || kopia(maju.length ? maju[0][k] : zaklad); else delete w[k]; })}), ...(zap ? riadky(hodnoty(f => spolocne(W, w => f(w[k]))), fn => daj(w => { if (w[k]) fn(w[k]); }), S.p.model) : [])]; };
export const castVenca = castSteny('Veniec', 'ven', VENIEC0, riadkyVenca, hodnotyVenca), castZakladu = castSteny('Základový pás', 'zak', ZAKLAD0, riadkyPasu, hodnotyPasu);
