// Prepínanie 3D · 2D · Report vpravo dole (25. 12. „v tomto rohu bude prepínanie“, 19:47 „výkres v rohu zmeň na Report“).
//   Len písmo priamo na ploche, bez podkladu; medzery okolo slov sú rovnaké; nad zapnutým je tenká bordová čiarka, ktorá sa pri prepnutí presunie. Slová sa nikdy nepohnú.
// Vlastník: tento súbor; zvonka pohlady(V) → prvok. V.pohlady() → [{k, n, on, klik, popis?}…] (tri; keď je otvorený rez, nesvieti žiadny).
import {h} from '../spolocne/ui.js';
import {sleduj} from './sleduj.js';

export function pohlady(V) {
  const T = V.pohlady().map(({k, n, popis}, i) => h('button', {type: 'button', 'data-pohlad': k, title: popis || null, onclick: () => V.pohlady()[i].klik()}, n)), prvok = h('nav', {trieda: 'pohlady', 'aria-label': 'Pohľad'}, T, h('i'));
  sleduj(V, () => V.pohlady().map(q => !!q.on), L => { prvok.toggleAttribute('data-ziadny', !L.includes(true)); T.forEach((b, i) => { if (L[i]) { b.setAttribute('aria-current', 'true'); prvok.style.setProperty('--n', i); } else b.removeAttribute('aria-current'); }); });
  return prvok;
}
