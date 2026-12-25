// Ikony nového prostredia: plné znaky ako na telefónoch, ktoré používateľ poslal (25. 12. „cieľ je vzhľad, čo boli na tých mobilných telefónoch“, „ikony môžeš vytvoriť lepšie“).
//   Jedna sada: mriežka 24 × 24 = 24 px, rovné hrany (aj s obrysom 1 px) ležia na celých bodoch, aby boli ostré aj na monitore bez zväčšenia; znak je z dvoch plných kusov s rovnakou medzerou (strecha nad domom, srdce pod zvonom…), všade rovnaké zaoblenie; farbu dostane od miesta, kde je.
// Vlastník: tento súbor; zvonka ikona(meno) → prvok svg.
import {s} from '../spolocne/ui.js';

const PLNE = {
  domov: 'M6.5 13.2 12 8.4l5.5 4.8v6.3a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1z',
  oznamenia: 'M12 3.5c-3.3 0-5.5 2.5-5.5 5.7v4l-2 3.3h15l-2-3.3v-4c0-3.2-2.2-5.7-5.5-5.7zM9.5 19.5h5a2.5 2 0 0 1-5 0z',
  prehlad: 'M4.5 14.5h3v5h-3zM10.5 4.5h3v15h-3zM16.5 9.5h3v10h-3z',
  spravy: 'M6 4.5h12A2.5 2.5 0 0 1 20.5 7v7a2.5 2.5 0 0 1-2.5 2.5h-7l-4.5 3.7v-3.7H6A2.5 2.5 0 0 1 3.5 14V7A2.5 2.5 0 0 1 6 4.5zM8 9a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM12 9a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM16 9a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z',
  nastavenia: 'M10.38 5.5L10.58 3.5L13.42 3.5L13.62 5.5L15.46 6.26L17.01 4.99L19.01 6.99L17.74 8.54L18.5 10.38L20.5 10.58L20.5 13.42L18.5 13.62L17.74 15.46L19.01 17.01L17.01 19.01L15.46 17.74L13.62 18.5L13.42 20.5L10.58 20.5L10.38 18.5L8.54 17.74L6.99 19.01L4.99 17.01L6.26 15.46L5.5 13.62L3.5 13.42L3.5 10.58L5.5 10.38L6.26 8.54L4.99 6.99L6.99 4.99L8.54 6.26zM12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z',
  vzhlad: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM11.5 5.5v13h.5a6.5 6.5 0 0 0 0-13z',
  oko: 'M12 5.9c4.8 0 7.9 3.6 9.1 5.6a.95.95 0 0 1 0 1c-1.2 2-4.3 5.6-9.1 5.6s-7.9-3.6-9.1-5.6a.95.95 0 0 1 0-1c1.2-2 4.3-5.6 9.1-5.6zM12 7.4a4.6 4.6 0 1 0 0 9.2 4.6 4.6 0 0 0 0-9.2zM12 10.2a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6z',
}, CIARY = {domov: 'M3.5 11.5 12 4l8.5 7.5', obrazovka: 'M5 9V5h4M15 5h4v4M19 15v4h-4M9 19H5v-4'};      // strecha je hrubá čiara, preto je nad stenami všade rovnaká medzera
const SKRT = 'M4.6 19.4 19.4 4.6', skrt = () => s('g', {class: 'skrt'}, s('path', {d: SKRT, class: 'medzera'}), s('path', {d: SKRT, class: 'ciara'}));      // prečiarknuté oko = vypnuté
export const ikona = meno => s('svg', {viewBox: '0 0 24 24', 'aria-hidden': 'true'}, CIARY[meno] && s('path', {d: CIARY[meno], class: 'ciara'}), PLNE[meno] && s('path', {d: PLNE[meno]}), meno === 'oko' && skrt());
