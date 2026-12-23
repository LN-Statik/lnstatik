// Krátka veta hore na ploche (chyba pri kreslení, nález kontroly): vždy len jedna, sama zmizne; môže mať tlačidlo.
// Vlastník: tento súbor; zvonka hlasenie(plocha) → ukaz(text | null, {n, fn} | null).
import {h} from '../spolocne/ui.js';

const TRVA = 3500, S_TLACIDLOM = 9000;      // ms
export function hlasenie(plocha) {
  let veta = null, cas = 0;
  return function ukaz(text, tlacidlo = null) {
    clearTimeout(cas); if (veta) veta.remove(); veta = null; if (!text) return;
    veta = h('p', {trieda: 'zp-chyba', role: 'alert'}, text, tlacidlo && h('button', {trieda: 'tl', type: 'button', onclick: () => { ukaz(null); tlacidlo.fn(); }}, tlacidlo.n)); plocha.append(veta);
    cas = setTimeout(() => ukaz(null), tlacidlo ? S_TLACIDLOM : TRVA);
  };
}
