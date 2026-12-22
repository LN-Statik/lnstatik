// Chyba hneď pri kreslení: keď po zmene modelu pribudne nález kontroly, hore sa ukáže krátka veta s tlačidlom na opravu. Nič sa neopraví samo; vypína sa v okne kontroly (Nastavenie).
//   Chyby, ktoré v projekte už boli, a tie, ktoré vráti krok späť, nehlási – tie sú v okne kontroly.
// Vlastník: tento súbor; zvonka strazca({S, K}) → {zrus()}.
import {najdiChyby} from './chyby.js';
import {volbyKontroly} from '../spolocne/skratky.js';

const PO = 200, kluc = k => k.ids.join() + k.text.replace(/[\d\s,]+/g, '');      // ms po zmene (kreslenie nečaká); ten istý nález s iným číslom nie je nový
export function strazca({S, K}) {
  let zname = new Set(najdiChyby(S.p.model).map(kluc)), cas = 0;
  const pozri = () => { const L = najdiChyby(S.p.model), nova = L.find(k => !zname.has(kluc(k))), spat = S.mozno().dopredu; zname = new Set(L.map(kluc)); if (!nova || spat || !volbyKontroly().hned) return;
    K.hlas(nova.text, nova.oprava ? {n: nova.oprava.n, fn: () => { K.prerus(); S.zmen(nova.oprava.fn); }} : null); };
  const odhlas = S.naZmenu(() => { clearTimeout(cas); cas = setTimeout(pozri, PO); });
  return {zrus() { clearTimeout(cas); odhlas(); }};
}
