// Prepínanie 3D · 2D · Výkres vpravo dole (25. 12. používateľ: „v tomto rohu bude prepínanie 3D / 2D / Výkres.. provizórne skús vymyslieť, ako by to tam mohlo byť dole“).
//   Len písmo priamo na ploche, bez podkladu; nad zapnutým je tenká bordová čiarka, ktorá sa pri prepnutí presunie. Slová sa nikdy nepohnú.
// Vlastník: tento súbor; zvonka pohlady(naPohlad('3d' | '2d' | 'vykres')) → prvok.
import {h} from '../spolocne/ui.js';

const POHLADY = [['3d', '3D'], ['2d', '2D'], ['vykres', 'Výkres']];

export function pohlady(naPohlad) {
  const T = POHLADY.map(([k, nazov], i) => h('button', {type: 'button', 'data-pohlad': k, onclick: () => { vyber(i); naPohlad(k); }}, nazov)), prvok = h('nav', {trieda: 'pohlady', 'aria-label': 'Pohľad'}, T, h('i'));
  function vyber(i) { T.forEach((b, j) => { if (i === j) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }); prvok.style.setProperty('--n', i); }
  vyber(0); return prvok;
}
