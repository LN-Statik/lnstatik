// Zmazanie vybratých prvkov (klávesa Delete aj tlačidlo Zmazať) – jeden vlastník: steny, strechy aj kusy pomúrnice.
// Vlastník: tento súbor; zvonka zmazVybrate(model, ids).
import {zmazPom} from './pomurnica.js';

export function zmazVybrate(m, ids) {
  const I = new Set(ids); zmazPom(m.prvky, I); m.prvky = m.prvky.filter(p => !I.has(p.id));
}
