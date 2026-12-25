// Ikony nového prostredia: plné znaky ako na telefónoch, ktoré používateľ poslal (25. 12. „cieľ je vzhľad, čo boli na tých mobilných telefónoch“, „ikony môžeš vytvoriť lepšie“).
//   Jedna sada: mriežka 28 × 28 = 28 px, rovné hrany (aj s obrysom 1 px) ležia na celých bodoch, aby boli ostré aj na monitore bez zväčšenia; znak je z dvoch plných kusov s rovnakou medzerou (strecha nad domom, srdce pod zvonom…), všade rovnaké zaoblenie; farbu dostane od miesta, kde je.
// Vlastník: tento súbor; zvonka ikona(meno) → prvok svg.
import {s} from '../spolocne/ui.js';

const PLNE = {
  domov: 'M7.5 15.1 14 9.3l6.5 5.8v7.2a1.2 1.2 0 0 1-1.2 1.2H8.7a1.2 1.2 0 0 1-1.2-1.2z',
  oznamenia: 'M14 4.5c-3.7 0-6.5 2.8-6.5 6.6v4.4l-2.5 4h18l-2.5-4v-4.4c0-3.8-2.8-6.6-6.5-6.6zM11 22.5h6a3 2.5 0 0 1-6 0z',
  prehlad: 'M5.5 16.5h3v7h-3zM12.5 4.5h3v19h-3zM19.5 10.5h3v13h-3z',
  spravy: 'M6.5 5.5h15a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-9l-5 4.2v-4.2h-1a2 2 0 0 1-2-2v-10a2 2 0 0 1 2-2zM9 10.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM14 10.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM19 10.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  nastavenia: 'M12.19 6.72L12.42 4.49L15.58 4.49L15.81 6.72L17.87 7.57L19.6 6.16L21.84 8.4L20.43 10.13L21.28 12.19L23.51 12.42L23.51 15.58L21.28 15.81L20.43 17.87L21.84 19.6L19.6 21.84L17.87 20.43L15.81 21.28L15.58 23.51L12.42 23.51L12.19 21.28L10.13 20.43L8.4 21.84L6.16 19.6L7.57 17.87L6.72 15.81L4.49 15.58L4.49 12.42L6.72 12.19L7.57 10.13L6.16 8.4L8.4 6.16L10.13 7.57zM14 10.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z',
  vzhlad: 'M14 4.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19zM13.5 7v14h.5a7 7 0 0 0 0-14z',
  oko: 'M14 6.5c5.4 0 9 4.4 10.3 6.9a1.2 1.2 0 0 1 0 1.2C23 17.1 19.4 21.5 14 21.5S5 17.1 3.7 14.6a1.2 1.2 0 0 1 0-1.2C5 10.9 8.6 6.5 14 6.5zM14 9.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM14 12.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z',
}, CIARY = {domov: 'M4.5 13 14 4.5l9.5 8.5', obrazovka: 'M5 11V5h6M17 5h6v6M23 17v6h-6M11 23H5v-6'};      // strecha je hrubá čiara, preto je nad stenami všade rovnaká medzera
const SKRT = 'M5 23 23 5', skrt = () => s('g', {class: 'skrt'}, s('path', {d: SKRT, class: 'medzera'}), s('path', {d: SKRT, class: 'ciara'}));      // prečiarknuté oko = vypnuté
export const ikona = meno => s('svg', {viewBox: '0 0 28 28', 'aria-hidden': 'true'}, CIARY[meno] && s('path', {d: CIARY[meno], class: 'ciara'}), PLNE[meno] && s('path', {d: PLNE[meno]}), meno === 'oko' && skrt());
