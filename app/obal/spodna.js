// Úplne spodná lišta: 2D kreslenie a úpravy, vždy po ruke (25. 12. 20:02 „2D daj vždy prístupné ako úplne spodná lišta“, 20:22 úpravy „daj tiež na spodnú lištu“, 20:32 „tie spodné 2D a úpravy ikonky tiež centruj“).
//   Len ikony, názov je pod kurzorom („nemusíš to dole rozpisovať, stačia aj ikonky“). Je presne v strede okna, pod príkazom; nad ňou je lišta zvoleného nástroja (lista.js).
// Vlastník: tento súbor; zvonka spodna(V) → prvok. V.spodna() → [[{k, ik, n, on, vyp?, klik, data?}…]…].
import {h, vymen} from '../spolocne/ui.js';
import {ikonaNastroja} from './ikony.js';
import {sleduj, tl} from './sleduj.js';

export function spodna(V) {
  const prvok = h('nav', {trieda: 'sklo spodna', 'aria-label': '2D kreslenie a úpravy'});
  const teraz = sleduj(V, () => V.spodna(), q => { prvok.hidden = !q.length; vymen(prvok, q.map((L, i) => h('div', {}, L.map((o, j) => tl({...o, data: {'data-nastroj': o.k, ...o.data}}, () => teraz()[i][j].klik(), null, ikonaNastroja(o.ik, 18)))))); });
  return prvok;
}
