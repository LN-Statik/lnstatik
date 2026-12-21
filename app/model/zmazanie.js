// Zmazanie vybratých prvkov (klávesa Delete aj tlačidlo Zmazať) – jeden vlastník: steny, strechy, kusy pomúrnice, plochy strechy (→ štít).
// Vlastník: tento súbor; zvonka zmazVybrate(model, ids).
import {zmazPom} from './pomurnica.js';
import {zmazPlochy} from './strecha.js';

export function zmazVybrate(m, ids) {
  // plocha strechy = jej hrana na štít
  const I = new Set(ids); zmazPom(m.prvky, I); zmazPlochy(m.prvky, I); m.prvky = m.prvky.filter(p => !I.has(p.id));
}
