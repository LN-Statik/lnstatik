// Krátka veta hore na ploche (chyba pri kreslení, nález kontroly): vždy len jedna, sama zmizne; môže mať tlačidlo.
// Vlastník: tento súbor; zvonka hlasenie(plocha) → ukaz(text | null, {n, fn} | null, druh?) → zavri() (len túto vetu) – druh 'drzi' = čo sa práve stalo a dá sa hneď vyriešiť (nález kontroly ju neprepíše, ukáže sa až po nej), 'nalez' = nález kontroly.
import {h} from '../spolocne/ui.js';

const TRVA = 3500, S_TLACIDLOM = 9000;      // ms
export function hlasenie(plocha) {
  let veta = null, cas = 0, drzi = false, dalsia = null;
  const skry = () => { clearTimeout(cas); if (veta) veta.remove(); veta = null; };
  function ukaz(text, tlacidlo = null, druh = '') {
    if (druh === 'nalez' && veta && drzi) { dalsia = [text, tlacidlo, druh]; return () => {}; } skry(); dalsia = null; drzi = druh === 'drzi'; if (!text) return () => {};
    const moja = veta = h('p', {trieda: 'zp-chyba', role: 'alert'}, text, tlacidlo && h('button', {trieda: 'tl', type: 'button', onclick: () => { ukaz(null); tlacidlo.fn(); }}, tlacidlo.n)); plocha.append(veta);
    cas = setTimeout(() => { const d = dalsia; ukaz(...d || [null]); }, tlacidlo ? S_TLACIDLOM : TRVA); return () => { if (veta === moja) ukaz(null); };
  }
  return ukaz;
}
