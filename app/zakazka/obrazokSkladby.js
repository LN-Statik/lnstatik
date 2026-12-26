// Obrázok skladby v paneli a na karte Projekt: rez vrstvami so šrafami (tvar počíta model/tvarSkladby.js); vrstva pod kurzorom alebo v riadku vedľa sa zvýrazní.
// Vlastník: tento súbor; zvonka obrazokSkladby(vrstvy, druh, šírka, výška) → svg (vrstvy majú data-vrstva = poradie v skladbe).
import {s} from '../spolocne/ui.js';
import {tvarSkladby} from '../model/tvarSkladby.js';

const cesta = (L, v, zav = false) => L.map(B => 'M' + B.map(q => q[0].toFixed(1) + ' ' + (v - q[1]).toFixed(1)).join('L') + (zav ? 'Z' : '')).join('');
export function obrazokSkladby(vrstvy, druh, w, v) {
  const T = tvarSkladby(vrstvy, {druh, s: w, v, roz: 11, najmenej: 5}), ciara = (L, o) => L.length ? s('path', {d: cesta(L, v), fill: 'none', stroke: 'currentColor', 'stroke-linecap': 'round', ...o}) : null;
  return s('svg', {viewBox: `0 0 ${w} ${v}`, width: w, height: v, class: 'sk-obr', role: 'img', 'aria-label': 'rez skladbou'}, ...T.map(q => s('g', {'data-vrstva': q.i}, s('path', {d: cesta([q.B], v, true), fill: q.f, 'fill-opacity': 0.2, class: 'sk-pas'}), q.drevo.length ? s('path', {d: cesta(q.drevo, v, true), fill: '#B8A07C', 'fill-opacity': 0.55}) : null,
    ciara(q.srafy, {'stroke-width': 0.8, 'stroke-opacity': 0.5}), ciara(q.vlakna, {'stroke-width': 0.7, 'stroke-opacity': 0.4}), ciara(q.ciary, {'stroke-width': 1.2}), q.plochy.length ? s('path', {d: cesta(q.plochy, v, true), fill: 'currentColor'}) : null, s('path', {d: cesta([q.B], v, true), fill: 'none', stroke: 'currentColor', 'stroke-width': 0.8, 'stroke-opacity': 0.45}))));
}
