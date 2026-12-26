// Pravý okraj s ikonami (25. 12. 18:13 „pravé ikony centrovať“): späť, dopredu, čo otvára pravý panel, len toto podlažie a celý dom. Ikony stoja vždy na tom istom mieste.
// Vlastník: tento súbor; zvonka kraj(V) → prvok. V.kraj() → [[{k (znak), n, klik, zap?, vyp?, pocet?, data?}…]…] (skupiny oddelí medzera).
import {h, vymen} from '../spolocne/ui.js';
import {znak} from './ikony.js';
import {sleduj, tl} from './sleduj.js';

export function kraj(V) {
  const prvok = h('div', {trieda: 'kraj'});
  const teraz = sleduj(V, () => V.kraj(), q => vymen(prvok, q.map((L, i) => [i ? h('hr') : null, L.map((o, j) => tl({...o, data: {'data-okraj': o.k, ...o.data}}, () => teraz()[i][j].klik(), null, znak(o.ik || o.k), o.pocet ? h('i', {trieda: 'pocet'}, o.pocet > 99 ? '99+' : String(o.pocet)) : null))])));
  return prvok;
}
