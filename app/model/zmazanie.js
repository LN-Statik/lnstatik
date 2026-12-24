// Zmazanie vybratých prvkov (klávesa Delete aj tlačidlo Zmazať) – jeden vlastník: steny, strechy, kusy pomúrnice, okná a dvere, plochy strechy (→ štít), vence a základy stien.
// Pravidlo (23. 12. používateľ): „pre hociktorý prvok, na ktorý viem kliknúť, chcem vedieť proste vymazať s Delete“ – na ploche, v reze (rez/mazanie.js), v pohľade na stenu (model/upravyRamu.js) aj na výkrese (vykresy/akcie.js).
// Vlastník: tento súbor; zvonka zmazVybrate(model, ids). Roh tvaru: rohObrysu.js.
import {zmazPom} from './pomurnica.js';
import {zmazPlochy} from './strecha.js';
import {zmazOtvory} from './otvory.js';
import {zmazCasti} from './liatyBeton.js';

export function zmazVybrate(m, ids) {
  // plocha strechy = jej hrana na štít
  const I = new Set(ids); zmazPom(m.prvky, I); zmazOtvory(m.prvky, I); zmazPlochy(m.prvky, I); zmazCasti(m.prvky, I); m.prvky = m.prvky.filter(p => !I.has(p.id));
}
