// Úplne spodná lišta: 2D kreslenie a úpravy, vždy po ruke (25. 12. 20:02 „2D daj vždy prístupné ako úplne spodná lišta.. a vedľa toho 3D 2D Report.. a nad toto pôjde pomocná lišta pre prvky“, 20:22 úpravy „daj tiež na spodnú lištu“).
//   Len ikony, názov je pod kurzorom („nemusíš to dole rozpisovať, stačia aj ikonky“). Je vysoká ako polovica kruhu, nad ňou je lišta zvoleného nástroja (lista.js).
// Vlastník: tento súbor; zvonka kresba(V) → prvok.
import {h} from '../spolocne/ui.js';
import {KRESBA, UPRAVY} from './nastroje.js';
import {ikonaNastroja} from './ikony.js';

export function kresba(V) {
  const T = [...KRESBA, ...UPRAVY].map(L => L.map(q => h('button', {type: 'button', 'data-nastroj': q.k, title: q.n, 'aria-label': q.n, onclick: () => V.vyberNastroj(q.k)}, ikonaNastroja(q.k, 18))));
  V.naZmenu(() => T.flat().forEach(b => { if (b.dataset.nastroj === V.nastroj) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }));
  return h('nav', {trieda: 'sklo kresba', 'aria-label': '2D kreslenie a úpravy'}, T.map((L, i) => h('div', {trieda: i < KRESBA.length ? null : 'upravy'}, L)));
}
