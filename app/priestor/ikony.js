// Ikony nového prostredia: plné znaky ako na telefónoch, ktoré používateľ poslal (25. 12. „cieľ je vzhľad, čo boli na tých mobilných telefónoch“, „ikony môžeš vytvoriť lepšie“).
//   Jedna sada: mriežka 24 × 24, znak je z dvoch plných kusov s rovnakou medzerou (strecha nad domom, srdce pod zvonom…), všade rovnaké zaoblenie; farbu dostane od miesta, kde je.
// Vlastník: tento súbor; zvonka ikona(meno) → prvok svg.
import {s} from '../spolocne/ui.js';

const PLNE = {
  domov: 'M6.9 13.05 12 8.8l5.1 4.25v6.35a.6.6 0 0 1-.6.6H7.5a.6.6 0 0 1-.6-.6z',
  oznamenia: 'M12 3.6c-3.4 0-5.8 2.6-5.8 5.8v3.8l-1.7 2.7a.55.55 0 0 0 .5.8h14a.55.55 0 0 0 .5-.8l-1.7-2.7V9.4c0-3.2-2.4-5.8-5.8-5.8zM9.9 19.6h4.2a2.1 2.1 0 0 1-4.2 0z',
  prehlad: 'M4.4 13.6h3V20h-3zM10.5 4h3v16h-3zM16.6 9h3v11h-3z',
  spravy: 'M6.6 4.4h10.8a2.9 2.9 0 0 1 2.9 2.9v6.5a2.9 2.9 0 0 1-2.9 2.9h-6.2l-4 3.2a.4.4 0 0 1-.65-.3v-2.9a2.9 2.9 0 0 1-2.85-2.9V7.3a2.9 2.9 0 0 1 2.9-2.9z' + [8.1, 12, 15.9].map(x => `M${x} 8.9a1.65 1.65 0 1 0 0 3.3 1.65 1.65 0 0 0 0-3.3z`).join(''),
  nastavenia: 'M10.31 5.21L10.54 3.22L13.46 3.22L13.69 5.21L15.61 6L17.17 4.76L19.24 6.83L18 8.39L18.79 10.31L20.78 10.54L20.78 13.46L18.79 13.69L18 15.61L19.24 17.17L17.17 19.24L15.61 18L13.69 18.79L13.46 20.78L10.54 20.78L10.31 18.79L8.39 18L6.83 19.24L4.76 17.17L6 15.61L5.21 13.69L3.22 13.46L3.22 10.54L5.21 10.31L6 8.39L4.76 6.83L6.83 4.76L8.39 6zM12 8.3a3.7 3.7 0 1 0 0 7.4 3.7 3.7 0 0 0 0-7.4z',
  vzhlad: 'M12 3.2a8.8 8.8 0 1 0 0 17.6 8.8 8.8 0 0 0 0-17.6zM12 5.4v13.2a6.6 6.6 0 0 0 0-13.2z',
  oko: 'M12 5.9c4.8 0 7.9 3.6 9.1 5.6a.95.95 0 0 1 0 1c-1.2 2-4.3 5.6-9.1 5.6s-7.9-3.6-9.1-5.6a.95.95 0 0 1 0-1c1.2-2 4.3-5.6 9.1-5.6zM12 7.4a4.6 4.6 0 1 0 0 9.2 4.6 4.6 0 0 0 0-9.2zM12 10.2a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6z',
}, CIARY = {domov: 'M4.1 11 12 4.4l7.9 6.6', obrazovka: 'M4.6 9V4.6H9M15 4.6h4.4V9M19.4 15v4.4H15M9 19.4H4.6V15'};      // strecha je hrubá čiara, preto je nad stenami všade rovnaká medzera
const SKRT = 'M4.6 19.4 19.4 4.6', skrt = () => s('g', {class: 'skrt'}, s('path', {d: SKRT, class: 'medzera'}), s('path', {d: SKRT, class: 'ciara'}));      // prečiarknuté oko = vypnuté
export const ikona = meno => s('svg', {viewBox: '0 0 24 24', 'aria-hidden': 'true'}, CIARY[meno] && s('path', {d: CIARY[meno], class: 'ciara'}), PLNE[meno] && s('path', {d: PLNE[meno]}), meno === 'oko' && skrt());
