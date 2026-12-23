// Značka detailu ako obrázok v stránke (ľavý stĺpec, výpis) a knižnica po skupinách. Tvar značiek má znacky.js, obsah detailov detaily.js.
// Vlastník: tento súbor; zvonka SKUPINY_SPOJOV [[skupina, [[kód, popis]…]]…] (len bežné detaily), symbolSpoja(kod, px, m?).
import {s} from '../spolocne/ui.js';
import {STANDARD, SKUPINY, detail} from './detaily.js';
import {znacka, cesty} from './znacky.js';

const BEZNE = new Set(['A01', 'B01', 'B02', 'B03', 'C01', 'D01', 'D02', 'D04', 'E01']);      // kým stĺpec ukazuje len ukážku knižnice
export const SKUPINY_SPOJOV = SKUPINY.map(([p, n]) => [n, STANDARD.filter(d => d.kod[0] === p && BEZNE.has(d.kod)).map(d => [d.kod, d.n])]).filter(([, L]) => L.length);
export function symbolSpoja(kod, px = 20, m = null) {
  const d = detail(m, kod); return s('svg', {width: px, height: px, viewBox: '0 0 20 20', 'aria-hidden': 'true'}, ...(d ? cesty(znacka(d)) : []).map(c => s('path', {d: c.d, fill: c.fill, ...(c.kryt < 1 ? {'fill-opacity': c.kryt} : {}), stroke: c.stroke, 'stroke-width': c.w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'})));
}
