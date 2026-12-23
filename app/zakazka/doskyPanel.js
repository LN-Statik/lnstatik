// Riadky panela pre dosky OSB a preglejky: čo je na ktorej strane prvku, formát, kladenie a sponky. Rovnaké pre stenu, väzník, nástroj Opláštenie aj vrstvu skladby.
// Vlastník: tento súbor; zvonka HRUBKY [[látka, názov, [mm…]]…], castOplastenia(strany: [[kľúč, názov, vrstva | null (bez dosiek) | undefined (podľa skladby) | 'rozne']], {skladba (dá sa zvoliť „podľa skladby“), zmen(kľúč, vrstva | null | undefined), navyse (riadky pod výberom)}) → riadky, vyberDosky(názov, hodnota, {volby, zmen}) → riadok, riadkyDosky(vrstva, zmen(fn(vrstva)), výška | rám?) → [formát, kladenie, sponky], riadkyVysky(rám, vrstva, nastav(výška steny)) → ako doska sadne na výšku steny (vyskaDosky.js).
import {h} from '../spolocne/ui.js';
import {cast, dvojica, pole, seg, dalsie, hodnota} from './polia.js';
import {DOSKA, formatDosky, sponkyVrstvy} from '../model/dosky.js';
import {radyDosiek, najblizsieVysky, PRESAH} from '../model/vyskaDosky.js';

export const HRUBKY = [['osb', 'OSB', [12, 15, 18, 22]], ['preglejka', 'Preglejka', [12, 15, 18]]];
const kluc = v => v.k + ':' + v.t, mm = v => Math.round(v).toLocaleString('sk-SK'), nazov = v => (v.k === 'osb' ? 'OSB ' : 'Preglejka ') + String(v.t).replace('.', ',');
export function vyberDosky(popis, akt, {skladba = false, bez = true, zmen}) {
  const L = HRUBKY.flatMap(([k, , T]) => T.map(t => ({k, t}))), vlastna = akt && typeof akt === 'object' && !L.some(v => kluc(v) === kluc(akt)) ? [akt] : [], ma = akt === undefined ? 'skladba' : akt === null ? 'bez' : akt === 'rozne' ? '' : kluc(akt);
  const sel = h('select', {trieda: 'rp-sel', 'aria-label': 'dosky – ' + popis.toLowerCase(), 'data-dosky': popis, onchange: () => { const [k, t] = sel.value.split(':'); zmen(sel.value === 'skladba' ? undefined : sel.value === 'bez' ? null : {...(akt && typeof akt === 'object' ? akt : {}), ...DOSKA(k, +t)}); }}, ...(ma === '' ? [h('option', {value: '', selected: true, disabled: true}, 'rôzne')] : []), ...(skladba ? [h('option', {value: 'skladba', selected: ma === 'skladba'}, 'podľa skladby')] : []), ...(bez ? [h('option', {value: 'bez', selected: ma === 'bez'}, 'bez dosiek')] : []), ...[...vlastna, ...L].map(v => h('option', {value: kluc(v), selected: kluc(v) === ma}, nazov(v))));
  return h('div', {trieda: 'rp-r'}, h('span', {}, popis), sel);
}
export function riadkyDosky(v, zmen, vyska = 0) {
  const [w, d] = formatDosky(v, vyska), S = sponkyVrstvy(v), f = (i, x) => zmen(o => { const a = [w, d]; a[i] = x; o.f = a; }), sp = (i, x) => zmen(o => { const a = [S.okraj, S.pole]; a[i] = x; o.sp = a; });
  return [dvojica('Formát dosky', [['šírka dosky', w, x => f(0, x), {min: 300, max: 7000}], ['dĺžka dosky', d, x => f(1, x), {min: 300, max: 7000}]]), seg('Dosky', v.vod ? 'l' : 's', [['s', 'Stoja'], ['l', 'Ležia', 'rady vystriedané o polovicu dosky']], x => zmen(o => { o.vod = x === 'l'; }), 'data-kladenie'), pole('Prvý styk od kraja', v.zac == null ? null : v.zac, 'mm', x => zmen(o => { if (x == null) delete o.zac; else o.zac = x; }), {min: 0, max: 7000, prazdne: true, placeholder: 'sám'}), dvojica('Sponky – okraj, pole', [['rozostup sponiek na okraji dosky', S.okraj, x => sp(0, x), {min: 20, max: 1000}], ['rozostup sponiek v poli dosky', S.pole, x => sp(1, x), {min: 20, max: 1000}]])];
}
// keď sa doska reže alebo má vodorovný styk, vedľa je výška steny, pri ktorej ostane celá
export function riadkyVysky(ram, v, nastav) {
  const f = formatDosky(v, ram), hr = v.vod ? f[0] : f[1], r = radyDosiek(ram, hr), rady = Array.from({length: r.rady}, (_, i) => mm(i < r.rady - 1 ? hr : r.zvysok)).join(' + '), cela = Math.abs(r.zvysok - hr) < 1, V = najblizsieVysky(ram, v.f || v.vod ? [1, 2, 3].map(n => n * hr) : undefined);
  return [Object.assign(hodnota('Doska na výšku', cela ? rady + ' · presah ' + mm(r.dole) + ' / ' + mm(r.hore) : r.rady > 1 ? rady : mm(hr) + ' rezať na ' + mm(ram.H)), {title: `Doska na výšku – musí siahať aspoň ${PRESAH} mm na dolný aj horný prah (sponka 15 mm od kraja dosky a 15 mm od hrany dreva); vodorovný styk potrebuje pod sebou rozperu`}),
    V.length ? h('div', {trieda: 'rp-r rp-segr rp-refr'}, h('span', {}, 'Celá pri výške'), h('div', {trieda: 'rp-seg'}, V.map(H => h('button', {type: 'button', 'data-vyska-na-dosku': H, title: 'výška steny ' + mm(H), onclick: () => nastav(H)}, mm(H))))) : null];
}
export function castOplastenia(strany, {skladba = false, zmen, vyska = 0, navyse = []}) {
  const D = strany.map(q => q[2]).filter(v => v && typeof v === 'object');
  return [cast('Opláštenie'), ...strany.map(([k, n, v]) => vyberDosky(n, v, {skladba, zmen: x => zmen(k, x)})), ...navyse, ...(D.length ? dalsie('dosky', riadkyDosky(D[0], fn => { for (const [k, , v] of strany) if (v && typeof v === 'object') { const o = JSON.parse(JSON.stringify(v)); fn(o); zmen(k, o); } }, vyska)) : [])];
}
