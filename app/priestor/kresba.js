// Úplne spodná lišta: 2D kreslenie, vždy po ruke (25. 12. 20:02 „2D daj vždy prístupné ako úplne spodná lišta.. a vedľa toho 3D 2D Report.. a nad toto pôjde pomocná lišta pre prvky“).
//   Ikona a krátky názov; na úzkej obrazovke len ikony. Je vysoká ako polovica kruhu, nad ňou je lišta zvoleného nástroja (lista.js).
// Vlastník: tento súbor; zvonka kresba(V) → prvok.
import {h} from '../spolocne/ui.js';
import {KRESBA} from './nastroje.js';
import {ikonaNastroja} from './ikony.js';

export function kresba(V) {
  const T = KRESBA.map(L => L.map(q => h('button', {type: 'button', trieda: 'nas', 'data-nastroj': q.k, title: q.n, 'aria-label': q.n, onclick: () => V.vyberNastroj(q.k)}, ikonaNastroja(q.k, 16), h('span', {'data-t': q.kratko}, q.kratko))));
  V.naZmenu(() => T.flat().forEach(b => { if (b.dataset.nastroj === V.nastroj) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }));
  return h('nav', {trieda: 'sklo kresba', 'aria-label': '2D kreslenie'}, T.map(L => h('div', {}, L)));
}
