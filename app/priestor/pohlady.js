// Prepínanie 3D · 2D · Report vpravo dole (25. 12. „v tomto rohu bude prepínanie“, 19:47 „výkres v rohu zmeň na Report“).
//   Len písmo priamo na ploche, bez podkladu; nad zapnutým je tenká bordová čiarka, ktorá sa pri prepnutí presunie. Slová sa nikdy nepohnú.
// Vlastník: tento súbor; zvonka pohlady(V) → prvok.
import {h} from '../spolocne/ui.js';
import {POHLADY} from './volba.js';

export function pohlady(V) {
  const T = POHLADY.map(([k, nazov]) => h('button', {type: 'button', 'data-pohlad': k, onclick: () => V.vyberPohlad(k)}, nazov)), prvok = h('nav', {trieda: 'pohlady', 'aria-label': 'Pohľad'}, T, h('i'));
  V.naZmenu(() => T.forEach((b, i) => { if (b.dataset.pohlad === V.pohlad) { b.setAttribute('aria-current', 'true'); prvok.style.setProperty('--n', i); } else b.removeAttribute('aria-current'); })); return prvok;
}
