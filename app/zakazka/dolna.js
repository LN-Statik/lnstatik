// Dolná lišta zákazky – ostrovček s tlačidlami pohľadu (ako v starej appke vpravo dole pri lište nástrojov):
//   mriežka (zap / vyp) · zobrazenie prvkov (rezivo / čiary – bude fungovať, keď bude v scéne model) · celý pohľad
// Vlastník: tento súbor; zvonka dolnaLista({…}) → {prvok, mriezka(on)}.
import {h, s} from '../spolocne/ui.js';

const svg = (...d) => s('svg', {viewBox: '0 0 20 20', width: 19, height: 19, class: 'ik ik-pohlad', 'aria-hidden': 'true'}, ...d);
const IK = {
  mriezka: () => svg(s('path', {d: 'M3 3h14v14H3z', class: 'siet-vypln'}), s('path', {d: 'M3 3h14v14H3zM3 8h14M3 13h14M8 3v14M13 3v14', class: 'siet'})),
  zobrazenie: () => svg(s('path', {d: 'M2.5 15.5 8.5 4.5h3l6 11z', class: 'drevo-vypln'}), s('path', {d: 'M2.5 15.5 8.5 4.5h3l6 11zM6 15.5l4-7 4 7', class: 'drevo'})),
  celyPohlad: () => svg(s('path', {d: 'M3 7.5V3h4.5M12.5 3H17v4.5M17 12.5V17h-4.5M7.5 17H3v-4.5'}), s('rect', {x: 7, y: 7, width: 6, height: 6, rx: 1, class: 'modry'})),
};
const tl = (ikon, title, akcia) => h('button', {type: 'button', title, 'aria-label': title, disabled: !akcia, onclick: akcia || null}, ikon);

export function dolnaLista({naMriezku, naCelyPohlad}) {
  const bM = tl(IK.mriezka(), 'mriežka – zapnúť / vypnúť', () => naMriezku(!bM.classList.contains('on')));
  const prvok = h('div', {trieda: 'zd'}, h('div', {trieda: 'zd-ostrov'}, bM, tl(IK.zobrazenie(), 'zobrazenie prvkov – rezivo / čiary (keď bude v zákazke model)'), tl(IK.celyPohlad(), 'celý pohľad', naCelyPohlad)));
  return {prvok, mriezka(on) { bM.classList.toggle('on', !!on); }};
}
