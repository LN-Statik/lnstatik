// Riadky panela pre dosky OSB a preglejky: čo je na ktorej strane prvku, formát, kladenie a sponky. Rovnaké pre stenu, väzník, nástroj Opláštenie aj vrstvu skladby.
// Vlastník: tento súbor; zvonka castOplastenia(strany: [[kľúč, názov, vrstva | null (bez dosiek) | undefined (podľa skladby) | 'rozne']], {skladba (dá sa zvoliť „podľa skladby“), zmen(kľúč, vrstva | null | undefined)}) → riadky, vyberDosky(názov, hodnota, {volby, zmen}) → riadok, riadkyDosky(vrstva, zmen(fn(vrstva)), výška?) → [formát, kladenie, sponky].
import {h} from '../spolocne/ui.js';
import {cast, dvojica, pole, seg, dalsie} from './polia.js';
import {DOSKA, formatDosky, sponkyVrstvy} from '../model/dosky.js';

const HRUBKY = [['osb', 'OSB', [12, 15, 18, 22]], ['preglejka', 'Preglejka', [12, 15, 18]]], kluc = v => v.k + ':' + v.t, nazov = v => (v.k === 'osb' ? 'OSB ' : 'Preglejka ') + String(v.t).replace('.', ',');
export function vyberDosky(popis, akt, {skladba = false, bez = true, zmen}) {
  const L = HRUBKY.flatMap(([k, , T]) => T.map(t => ({k, t}))), vlastna = akt && typeof akt === 'object' && !L.some(v => kluc(v) === kluc(akt)) ? [akt] : [], ma = akt === undefined ? 'skladba' : akt === null ? 'bez' : akt === 'rozne' ? '' : kluc(akt);
  const sel = h('select', {trieda: 'rp-sel', 'aria-label': 'dosky – ' + popis.toLowerCase(), 'data-dosky': popis, onchange: () => { const [k, t] = sel.value.split(':'); zmen(sel.value === 'skladba' ? undefined : sel.value === 'bez' ? null : {...(akt && typeof akt === 'object' ? akt : {}), ...DOSKA(k, +t)}); }}, ...(ma === '' ? [h('option', {value: '', selected: true, disabled: true}, 'rôzne')] : []), ...(skladba ? [h('option', {value: 'skladba', selected: ma === 'skladba'}, 'podľa skladby')] : []), ...(bez ? [h('option', {value: 'bez', selected: ma === 'bez'}, 'bez dosiek')] : []), ...[...vlastna, ...L].map(v => h('option', {value: kluc(v), selected: kluc(v) === ma}, nazov(v))));
  return h('div', {trieda: 'rp-r'}, h('span', {}, popis), sel);
}
export function riadkyDosky(v, zmen, vyska = 0) {
  const [w, d] = formatDosky(v, vyska), S = sponkyVrstvy(v), f = (i, x) => zmen(o => { const a = [w, d]; a[i] = x; o.f = a; }), sp = (i, x) => zmen(o => { const a = [S.okraj, S.pole]; a[i] = x; o.sp = a; });
  return [dvojica('Formát dosky', [['šírka dosky', w, x => f(0, x), {min: 300, max: 7000}], ['dĺžka dosky', d, x => f(1, x), {min: 300, max: 7000}]]), seg('Dosky', v.vod ? 'l' : 's', [['s', 'Stoja'], ['l', 'Ležia', 'rady vystriedané o polovicu dosky']], x => zmen(o => { o.vod = x === 'l'; }), 'data-kladenie'), pole('Prvý styk od kraja', v.zac == null ? null : v.zac, 'mm', x => zmen(o => { if (x == null) delete o.zac; else o.zac = x; }), {min: 0, max: 7000, prazdne: true, placeholder: 'sám'}), dvojica('Sponky – okraj, pole', [['rozostup sponiek na okraji dosky', S.okraj, x => sp(0, x), {min: 20, max: 1000}], ['rozostup sponiek v poli dosky', S.pole, x => sp(1, x), {min: 20, max: 1000}]])];
}
export function castOplastenia(strany, {skladba = false, zmen, vyska = 0}) {
  const D = strany.map(q => q[2]).filter(v => v && typeof v === 'object');
  return [cast('Opláštenie'), ...strany.map(([k, n, v]) => vyberDosky(n, v, {skladba, zmen: x => zmen(k, x)})), ...(D.length ? dalsie('dosky', riadkyDosky(D[0], fn => { for (const [k, , v] of strany) if (v && typeof v === 'object') { const o = JSON.parse(JSON.stringify(v)); fn(o); zmen(k, o); } }, vyska)) : [])];
}
