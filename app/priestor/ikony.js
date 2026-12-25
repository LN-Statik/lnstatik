// Ikony nového prostredia: plné znaky ako na telefónoch, ktoré používateľ poslal (25. 12. „cieľ je vzhľad, čo boli na tých mobilných telefónoch“, „ikony môžeš vytvoriť lepšie“).
//   Jedna sada: mriežka 22 × 22 = 22 px, rovné hrany (aj s obrysom 1 px) ležia na celých bodoch, aby boli ostré aj na monitore bez zväčšenia; znak je z dvoch plných kusov s rovnakou medzerou (strecha nad domom, srdce pod zvonom…), všade rovnaké zaoblenie; farbu dostane od miesta, kde je.
// Vlastník: tento súbor; zvonka ikona(meno) → prvok svg.
import {s} from '../spolocne/ui.js';

const PLNE = {
  domov: 'M5.5 12.3 11 7.6l5.5 4.7v5.2a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1z',
  oznamenia: 'M11 3.5c-3.2 0-5.5 2.3-5.5 5.4v3.6l-2 3h15l-2-3V8.9c0-3.1-2.3-5.4-5.5-5.4zM8.5 18.5h5a2.5 1.5 0 0 1-5 0z',
  prehlad: 'M3.5 13.5h3v5h-3zM9.5 3.5h3v15h-3zM15.5 8.5h3v10h-3z',
  spravy: 'M5.5 4.5h11a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-7l-4 3.3v-3.3a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zM7 8.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM11 8.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM15 8.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z',
  nastavenia: 'M9.58 5.27L9.75 3.5L12.25 3.5L12.42 5.27L14.04 5.95L15.42 4.82L17.18 6.58L16.05 7.96L16.73 9.58L18.5 9.75L18.5 12.25L16.73 12.42L16.05 14.04L17.18 15.42L15.42 17.18L14.04 16.05L12.42 16.73L12.25 18.5L9.75 18.5L9.58 16.73L7.96 16.05L6.58 17.18L4.82 15.42L5.95 14.04L5.27 12.42L3.5 12.25L3.5 9.75L5.27 9.58L5.95 7.96L4.82 6.58L6.58 4.82L7.96 5.95zM11 8a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  vzhlad: 'M11 3.5a7.5 7.5 0 1 0 0 15 7.5 7.5 0 0 0 0-15zM10.5 5.5v11h.5a5.5 5.5 0 0 0 0-11z',
  oko: 'M11 5c4.3 0 7.2 3.5 8.2 5.5a1 1 0 0 1 0 1C18.2 13.5 15.3 17 11 17s-7.2-3.5-8.2-5.5a1 1 0 0 1 0-1C3.8 8.5 6.7 5 11 5zM11 7.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM11 10a1 1 0 1 0 0 2 1 1 0 0 0 0-2z',
}, CIARY = {domov: 'M3.5 10.2 11 3.8l7.5 6.4', obrazovka: 'M4 9V4h5M13 4h5v5M18 13v5h-5M9 18H4v-5'};      // strecha je hrubá čiara, preto je nad stenami všade rovnaká medzera
const SKRT = 'M4 18 18 4', skrt = () => s('g', {class: 'skrt'}, s('path', {d: SKRT, class: 'medzera'}), s('path', {d: SKRT, class: 'ciara'}));      // prečiarknuté oko = vypnuté
export const ikona = meno => s('svg', {viewBox: '0 0 22 22', 'aria-hidden': 'true'}, CIARY[meno] && s('path', {d: CIARY[meno], class: 'ciara'}), PLNE[meno] && s('path', {d: PLNE[meno]}), meno === 'oko' && skrt());
