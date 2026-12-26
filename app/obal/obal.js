// Obal = všetko okolo modelového priestoru: hore lišta, vľavo podlažia a dole kruh so stĺpcom nástrojov, spodná lišta a nad ňou lišta nástroja, vpravo okraj a pohľady, po stranách panely (rozloženie z 25. 12., skladané s používateľom na /test; vzhľad „Dva kruhy“ z 26. 12.).
//   Jeden obal pre všetky priestory – plochu, rez, report aj skúšobnú stránku. Čo je zvolené a čo sa po kliknutí stane, vie len V (kto obal použije); časti sa samy prekreslia.
// Vlastník: tento súbor; zvonka obal(V) → {hore (horná lišta), okolo [prvok…] (do priestoru, položia sa naň), prikaz(písmeno), zrus()}. Čo musí V vedieť, je napísané pri každej časti.
import {h} from '../spolocne/ui.js';
import {horna} from './horna.js';
import {karta} from './karta.js';
import {podlazia} from './podlazia.js';
import {kruh} from './kruh.js';
import {spodna} from './spodna.js';
import {lista} from './lista.js';
import {kraj} from './kraj.js';
import {panely} from './panely.js';
import {pohlady} from './pohlady.js';
import {podklad} from './podklad.js';

export function obal(V) {
  let D = null; const H = horna(V), [koleso, stlpec] = kruh(V), L = lista(V, () => D && D.zmer()), S = spodna(V), P = pohlady(V); const [vlavo, vpravo] = panely(V); D = podklad({kruh: koleso, spodna: S, pohlady: P, listy: L.prvok, panel: vlavo, stlpec}); const okolo = [...D.prvky, koleso, h('div', {trieda: 'lavy'}, V.karta ? karta(V) : null, podlazia(V), stlpec), S, L.prvok, kraj(V), vlavo, vpravo, P];
  for (const e of okolo) for (const t of ['pointerdown', 'wheel']) e.addEventListener(t, ev => ev.stopPropagation(), {passive: true});      // čo je nad plochou, plochou nehýbe
  return {hore: H.prvok, okolo, prikaz: H.zacni, zrus() { H.zrus(); L.zrus(); D.zrus(); }};
}
