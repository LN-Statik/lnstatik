// Zmazanie vybratých prvkov (klávesa Delete aj tlačidlo Zmazať) – jeden vlastník: steny, strechy, kusy pomúrnice, okná a dvere, plochy strechy (→ štít), vence a základy stien.
// Pravidlo (23. 12. používateľ): „pre hociktorý prvok, na ktorý viem kliknúť, chcem vedieť proste vymazať s Delete“ – na ploche, v reze (rez/mazanie.js), v pohľade na stenu (model/upravyRamu.js) aj na výkrese (vykresy/akcie.js).
// Vlastník: tento súbor; zvonka zmazVybrate(model, ids), zmazRoh(prvky, úchop {id, k}) → true (roh tvaru, ktorý je v ruke, zmizol) | false (nie je to roh alebo by tvar zanikol – maže sa celý prvok).
import {zmazPom} from './pomurnica.js';
import {zmazPlochy} from './strecha.js';
import {zmazOtvory} from './otvory.js';
import {zmazCasti} from './liatyBeton.js';

export function zmazVybrate(m, ids) {
  // plocha strechy = jej hrana na štít
  const I = new Set(ids); zmazPom(m.prvky, I); zmazOtvory(m.prvky, I); zmazPlochy(m.prvky, I); zmazCasti(m.prvky, I); m.prvky = m.prvky.filter(p => !I.has(p.id));
}
export function zmazRoh(prvky, u) {
  const [, druh, i] = /^([rv])(\d+)$/.exec(u.k) || [], p = druh && prvky.find(q => q.id === u.id); if (!p || !Array.isArray(p.body) || druh === 'v' && !['ciara', 'srafa'].includes(p.typ) || p.body.length <= (p.typ === 'ciara' && !p.zavreta ? 2 : 3)) return false;
  p.body.splice(+i, 1); for (const k of ['hrany', 'kl']) if (Array.isArray(p[k])) p[k].splice(+i, 1); return true;
}
