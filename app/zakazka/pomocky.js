// Pomôcky kreslenia na konci lišty nástroja: chytanie, rovno, po uhloch, vodiace čiary. Rovnaké na ploche aj v reporte; pravé tlačidlo alebo podržanie prsta otvorí ich nastavenia.
// Vlastník: tento súbor; zvonka pomocky(K (kreslenie)) → čo žiada obal (V.pomocky()).
import {oknoPomocok} from './nastaveniaPomocok.js';

const POMOCKY = [['prichytenie', 'chyt', 'Chytanie – kurzor sa chytá na body prvkov'], ['orto', 'orto', 'Rovno (F8) – kreslí len vodorovne a zvislo'], ['uhol', 'uhol'], ['vodiace', 'vodiace', 'Vodiace čiary – vodorovne a zvislo z chytených bodov']];
export const pomocky = K => POMOCKY.map(([k, znak, n]) => ({k: znak, n: (n || 'Po ' + K.pomocky.krok + '° – kreslí po krokoch') + '; pravé tlačidlo = nastavenia', zap: !!K.pomocky[k], klik: () => K.nastav((_, Q) => { Q[k] = !Q[k]; }), nastav: e => oknoPomocok(e, K), data: {'data-pomocka': k}}));
