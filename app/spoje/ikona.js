// Značka detailu ako ikona do stĺpca, panela a výpisu (tvar je v znacky.js). Vlastník: tento súbor; zvonka ikonaZnacky(detail | null, px, číslo?) → SVG.
import {s} from '../spolocne/ui.js';
import {znacka, cesty, CISLO_FARBA} from './znacky.js';

export const ikonaZnacky = (d, px, cislo = '') => s('svg', {viewBox: '0 0 20 20', width: px, height: px, class: 'spj-ik', 'aria-hidden': 'true'}, ...(d ? cesty(znacka(d, cislo)) : []).map(c => s('path', {d: c.d, fill: c.fill, 'fill-opacity': c.kryt === 1 ? null : c.kryt, stroke: c.stroke === CISLO_FARBA ? 'currentColor' : c.stroke, 'stroke-width': c.w || null, 'stroke-linejoin': 'round', 'stroke-linecap': 'round'})));
