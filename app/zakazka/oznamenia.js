// Oznámenia v ľavom paneli (zvonček): čo čaká na používateľa – nové zariadenia na schválenie (len správca) a chyby v modeli. Klik na riadok vedie tam, kde sa to rieši; keď nič nečaká, povie to.
// Vlastník: tento súbor; zvonka oznamenia({S? (stav projektu), caka() (počet zariadení), naZariadenia(), naKontrolu()}) → {prvok, zrus()} (obal/panely.js).
import {h, vymen} from '../spolocne/ui.js';
import {znak} from '../obal/ikony.js';
import {nadpisPanela} from '../obal/panely.js';
import {chybyModelu} from './chyby.js';

const slovo = (n, jeden, dva, vela) => n + ' ' + (n === 1 ? jeden : n < 5 ? dva : vela);
export function oznamenia({S, caka, naZariadenia, naKontrolu}) {
  const zoznam = h('div', {trieda: 'skupina'}), riadok = (k, t, klik) => h('button', {type: 'button', trieda: 'rad', 'data-oznamenie': k, onclick: klik}, h('span', {}, t), znak('dalej', 14));
  function kresli() {
    const n = caka(), {kolizie, ostatne} = S ? chybyModelu(S.p.model) : {kolizie: [], ostatne: []}, chyb = kolizie.length + ostatne.length;
    vymen(zoznam, n || chyb ? [n ? riadok('zariadenia', slovo(n, 'zariadenie čaká', 'zariadenia čakajú', 'zariadení čaká') + ' na schválenie', naZariadenia) : null, chyb ? riadok('kontrola', 'V modeli ' + (chyb === 1 ? 'je ' : chyb < 5 ? 'sú ' : 'je ') + slovo(chyb, 'chyba', 'chyby', 'chýb'), naKontrolu) : null] : h('p', {}, 'Nič nové.'));
  }
  kresli(); return {prvok: [nadpisPanela('Oznámenia'), zoznam], zrus: S ? S.naZmenu(kresli) : null};
}
