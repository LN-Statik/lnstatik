// Chyba hneď pri kreslení: keď po zmene modelu pribudne nález kontroly, hore sa ukáže krátka veta s tlačidlom na opravu. Nič sa neopraví samo; vypína sa v okne kontroly (Nastavenie).
//   Chyby, ktoré v projekte už boli, a tie, ktoré vráti krok späť, nehlási – tie sú v okne kontroly.
// Vlastník: tento súbor; zvonka strazca({S, K}) → {zrus()}.
import {najdiChyby} from './chyby.js';
import {volbyKontroly} from '../spolocne/skratky.js';

const PO = 200, bezCisel = t => t.replace(/[\d\s,]+/g, '');      // ms po zmene (kreslenie nečaká)
// ten istý nález: rovnaká veta (číslo v nej sa mohlo zmeniť) o tých istých prvkoch – spoločný riadok môže mať o prvok viac alebo menej
const ten = (a, b) => a.veta === b.veta && (a.ids.every(id => b.ids.includes(id)) || b.ids.every(id => a.ids.includes(id)));
export function strazca({S, K}) {
  S = S.plocha; const nalezy = () => najdiChyby(S.p.model).map(k => ({...k, veta: bezCisel(k.text)})); let zname = nalezy(), cas = 0;
  const pozri = () => { const L = nalezy(), nova = L.find(k => !zname.some(z => ten(z, k))), spat = S.mozno().dopredu; zname = L; if (!nova || spat || !volbyKontroly().hned) return;
    K.hlas(nova.text, nova.oprava ? {n: nova.oprava.n, fn: () => { K.prerus(); S.zmen(nova.oprava.fn); }} : null, 'nalez'); };
  const odhlas = S.naZmenu(() => { clearTimeout(cas); cas = setTimeout(pozri, PO); });
  return {zrus() { clearTimeout(cas); odhlas(); }};
}
