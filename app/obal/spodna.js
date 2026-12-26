// Úplne spodná lišta: 2D kreslenie a úpravy, vždy po ruke (25. 12. 20:02 „2D daj vždy prístupné ako úplne spodná lišta“, 20:22 úpravy „daj tiež na spodnú lištu“, 20:32 „tie spodné 2D a úpravy ikonky tiež centruj“).
//   Len ikony, názov je pod kurzorom („nemusíš to dole rozpisovať, stačia aj ikonky“). Vľavo od stredu okna sa kreslí, vpravo upravuje; v strede je miesto na kruh s obrázkom (26. 12. 13:00 „Alternatíva 2“), preto sa ikony nikdy nepohnú. Nad ňou je lišta zvoleného nástroja (lista.js).
// Vlastník: tento súbor; zvonka spodna(V) → prvok. V.spodna() → [kreslenie, úpravy], každé [[{k, ik, n, on, vyp?, klik, data?}…]…] (skupiny oddelí čiarka).
import {h, vymen} from '../spolocne/ui.js';
import {ikonaNastroja} from './ikony.js';
import {sleduj, tl} from './sleduj.js';

export function spodna(V) {
  const prvok = h('nav', {trieda: 'sklo spodna', 'aria-label': '2D kreslenie a úpravy'});
  const teraz = sleduj(V, () => V.spodna(), q => { prvok.hidden = !q.length; vymen(prvok, q.map((P, s) => h('div', {trieda: 'pol'}, P.map((L, i) => h('div', {}, L.map((o, j) => tl({...o, data: {'data-nastroj': o.k, ...o.data}}, () => teraz()[s][i][j].klik(), null, ikonaNastroja(o.ik, 18)))))))); });
  return prvok;
}
