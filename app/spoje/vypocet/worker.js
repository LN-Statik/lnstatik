// Vlákno výpočtu spojov: správa {i, co, v} → odpoveď {i, v} alebo {i, chyba}. Drží posledný model, takže skúška iného detailu ho nemusí posielať znova.
// Vlastník: tento súbor; zvonka nič (spúšťa ho sluzba.js).
import {vytvorVypocet} from './index.js';

const V = vytvorVypocet();
self.onmessage = ({data: {i, co, v}}) => { try { self.postMessage({i, v: V[co](v)}); } catch (e) { self.postMessage({i, chyba: String(e && e.message || e)}); } };
