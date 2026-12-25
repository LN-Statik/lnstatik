// Ikony nového prostredia: plné znaky ako na telefónoch, ktoré používateľ poslal (25. 12. „cieľ je vzhľad, čo boli na tých mobilných telefónoch“, „ikony môžeš vytvoriť lepšie“).
//   Jedna sada: mriežka 32 × 32 = 32 px, rovné hrany (aj s obrysom 1 px) ležia na celých bodoch, aby boli ostré aj na monitore bez zväčšenia; znak je z dvoch plných kusov s rovnakou medzerou (strecha nad domom, srdce pod zvonom…), všade rovnaké zaoblenie; farbu dostane od miesta, kde je.
// Vlastník: tento súbor; zvonka ikona(meno) → prvok svg.
import {s} from '../spolocne/ui.js';

const PLNE = {
  domov: 'M8.5 16.9 16 10.4l7.5 6.5V26a1.5 1.5 0 0 1-1.5 1.5H10A1.5 1.5 0 0 1 8.5 26z',
  oznamenia: 'M16 4.5c-4.4 0-7.5 3.3-7.5 7.6v5.4l-3 5h21l-3-5v-5.4c0-4.3-3.1-7.6-7.5-7.6zM12.5 25.5h7a3.5 3 0 0 1-7 0z',
  prehlad: 'M4.5 18.5h5v9h-5zM13.5 4.5h5v23h-5zM22.5 11.5h5v16h-5z',
  spravy: 'M7.5 5.5h17a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3h-10l-6 5v-5h-1a3 3 0 0 1-3-3v-11a3 3 0 0 1 3-3zM10 11.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM16 11.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM22 11.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z',
  nastavenia: 'M13.81 7.17L14.09 4.5L17.91 4.5L18.19 7.17L20.69 8.2L22.78 6.51L25.49 9.22L23.8 11.31L24.83 13.81L27.5 14.09L27.5 17.91L24.83 18.19L23.8 20.69L25.49 22.78L22.78 25.49L20.69 23.8L18.19 24.83L17.91 27.5L14.09 27.5L13.81 24.83L11.31 23.8L9.22 25.49L6.51 22.78L8.2 20.69L7.17 18.19L4.5 17.91L4.5 14.09L7.17 13.81L8.2 11.31L6.51 9.22L9.22 6.51L11.31 8.2zM16 11.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9z',
  vzhlad: 'M16 4.5a11.5 11.5 0 1 0 0 23 11.5 11.5 0 0 0 0-23zM15.5 7.5v17h.5a8.5 8.5 0 0 0 0-17z',
  oko: 'M16 7.5c6.4 0 10.6 5.1 12.2 7.9a1.2 1.2 0 0 1 0 1.2c-1.6 2.8-5.8 7.9-12.2 7.9S5.4 19.4 3.8 16.6a1.2 1.2 0 0 1 0-1.2C5.4 12.6 9.6 7.5 16 7.5zM16 10.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zM16 13.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z',
}, CIARY = {domov: 'M4.5 15 16 5l11.5 10', obrazovka: 'M5.5 12V5.5H12M20 5.5h6.5V12M26.5 20v6.5H20M12 26.5H5.5V20'};      // strecha je hrubá čiara, preto je nad stenami všade rovnaká medzera
const SKRT = 'M6 26 26 6', skrt = () => s('g', {class: 'skrt'}, s('path', {d: SKRT, class: 'medzera'}), s('path', {d: SKRT, class: 'ciara'}));      // prečiarknuté oko = vypnuté
export const ikona = meno => s('svg', {viewBox: '0 0 32 32', 'aria-hidden': 'true'}, CIARY[meno] && s('path', {d: CIARY[meno], class: 'ciara'}), PLNE[meno] && s('path', {d: PLNE[meno]}), meno === 'oko' && skrt());
