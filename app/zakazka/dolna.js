// Dolná lišta zákazky – ostrovček s tlačidlami pohľadu (ako v starej appke vpravo dole pri lište nástrojov).
// Zatiaľ len „celý pohľad“; mriežka, zobrazenie prvkov a nástroje prídu v ďalších krokoch. Vlastník: tento súbor; zvonka dolnaLista({…}) → {prvok}.
import {h, s} from '../spolocne/ui.js';

const ikCelyPohlad = () => s('svg', {viewBox: '0 0 20 20', width: 19, height: 19, class: 'ik ik-pohlad', 'aria-hidden': 'true'},
  s('path', {d: 'M3 7.5V3h4.5M12.5 3H17v4.5M17 12.5V17h-4.5M7.5 17H3v-4.5'}), s('rect', {x: 7, y: 7, width: 6, height: 6, rx: 1, class: 'modry'}));

export function dolnaLista({naCelyPohlad}) {
  const prvok = h('div', {trieda: 'zd'}, h('div', {trieda: 'zd-ostrov'}, h('button', {type: 'button', title: 'celý pohľad', 'aria-label': 'celý pohľad', onclick: naCelyPohlad}, ikCelyPohlad())));
  return {prvok};
}
