// Ikony appky – jedna sada pre všetky obrazovky. Horná lišta: plné znaky ako na telefónoch, ktoré používateľ poslal (25. 12. „cieľ je vzhľad, čo boli na tých mobilných telefónoch“, „ikony môžeš vytvoriť lepšie“).
//   Jedna sada: mriežka 22 × 22 = 22 px, rovné hrany (aj s obrysom 1 px) ležia na celých bodoch, aby boli ostré aj na monitore bez zväčšenia; znak je z dvoch plných kusov s rovnakou medzerou (strecha nad domom, srdce pod zvonom…), všade rovnaké zaoblenie; farbu dostane od miesta, kde je.
// Vlastník: tento súbor; zvonka ikona(meno) – plné ikony hornej lišty, ikonaNastroja(meno, px?, x?, y?) – nástroje a časti kruhu, znak(meno, px?) – pravý okraj, pomôcky a drobné znaky → prvok svg.
import {s} from '../spolocne/ui.js';

const PLNE = {
  domov: 'M5.5 12.3 11 7.6l5.5 4.7v5.2a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1z',
  oznamenia: 'M11 3.5c-3.2 0-5.5 2.3-5.5 5.4v3.6l-2 3h15l-2-3V8.9c0-3.1-2.3-5.4-5.5-5.4zM8.5 18.5h5a2.5 1.5 0 0 1-5 0z',
  prehlad: 'M3.5 13.5h3v5h-3zM9.5 3.5h3v15h-3zM15.5 8.5h3v10h-3z',
  spravy: 'M5.5 4.5h11a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-7l-4 3.3v-3.3a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zM7 8.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM11 8.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM15 8.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z',
  sklad: 'M3.5 4.5h15v3h-15zM4.5 9.5h13v9h-13zM8.5 12.5h5v-1h-5z',
  nastavenia: 'M9.58 5.27L9.75 3.5L12.25 3.5L12.42 5.27L14.04 5.95L15.42 4.82L17.18 6.58L16.05 7.96L16.73 9.58L18.5 9.75L18.5 12.25L16.73 12.42L16.05 14.04L17.18 15.42L15.42 17.18L14.04 16.05L12.42 16.73L12.25 18.5L9.75 18.5L9.58 16.73L7.96 16.05L6.58 17.18L4.82 15.42L5.95 14.04L5.27 12.42L3.5 12.25L3.5 9.75L5.27 9.58L5.95 7.96L4.82 6.58L6.58 4.82L7.96 5.95zM11 8a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  vzhlad: 'M11 3.5a7.5 7.5 0 1 0 0 15 7.5 7.5 0 0 0 0-15zM10.5 5.5v11h.5a5.5 5.5 0 0 0 0-11z',
  mriezka: 'M10 5a1 1 0 1 0 2 0a1 1 0 1 0-2 0zM6 8a1 1 0 1 0 2 0a1 1 0 1 0-2 0zM2 11a1 1 0 1 0 2 0a1 1 0 1 0-2 0zM14 8a1 1 0 1 0 2 0a1 1 0 1 0-2 0zM10 11a1 1 0 1 0 2 0a1 1 0 1 0-2 0zM6 14a1 1 0 1 0 2 0a1 1 0 1 0-2 0zM18 11a1 1 0 1 0 2 0a1 1 0 1 0-2 0zM14 14a1 1 0 1 0 2 0a1 1 0 1 0-2 0zM10 17a1 1 0 1 0 2 0a1 1 0 1 0-2 0z',      // bodky siete pri pohľade zboku (návrh E, vybral používateľ 25. 12.)
}, CIARY = {domov: 'M3.5 10.2 11 3.8l7.5 6.4', obrazovka: 'M4 9V4h5M13 4h5v5M18 13v5h-5M9 18H4v-5'};      // strecha je hrubá čiara, preto je nad stenami všade rovnaká medzera
export const ikona = meno => s('svg', {viewBox: '0 0 22 22', 'aria-hidden': 'true'}, CIARY[meno] && s('path', {d: CIARY[meno], class: 'ciara'}), PLNE[meno] && s('path', {d: PLNE[meno]}));

// Ikony nástrojov: len tenká čiara, bez výplní, čo najmenej ťahov (25. 12. 19:22 „čistý chaos“ o hustejších); mriežka 18 v poli 20, posun o 0,75 drží čiaru 1,5 px na celom bode. Dvojica = [okolie (slabé), to, čo sa kreslí].
const DOSKA = 'M9 4l8 4-8 4-8-4zM1 8v4l8 4 8-4V8', STENA = 'M1 3h16v12H1zM1 9h16M7 3v6M11 9v6', STRIESKA = 'M1 13 9 3l8 10', RAM = 'M1 1h16v16H1z', POSUN = 'M9 1v16M1 9h16M6.5 3.5 9 1l2.5 2.5M6.5 14.5 9 17l2.5-2.5M3.5 6.5 1 9l2.5 2.5M14.5 6.5 17 9l-2.5 2.5';
const NASTROJ = {
  zaklad: 'M6 1v9M12 1v9M1 10h16v6H1z',
  patka: 'M7 1v7M11 1v7M6 8h6l5 8H1z',
  zdoska: DOSKA,
  stena: STENA,
  stlp: 'M6 1h6v15H6zM1 16h16',
  strop: 'M2 1v16M16 1v16M2 7h14M2 11h14',
  okno: 'M2 2h14v14H2zM9 2v14M2 9h14',
  dvere: 'M4 16V1h10v15M1 16h16M11 8v2',
  otvorStropu: 'M1 1h16v16H1zM1 1l16 16M17 1 1 17',
  preklad: 'M1 3h16v4H1zM4 7v10M14 7v10',
  nosnik: 'M3 2h12M3 16h12M9 2v14',
  veniec: 'M1 2h16v5H1zM3 7v10h12V7',
  komin: 'M6 11V2h6v9M1 16l8-8 8 8',
  oplast: 'M1 1h7v16H1zM11 1h6v16h-6z',
  strecha: 'M6 3h11l-5 12H1z',
  vaznik: 'M1 14 9 4l8 10zM5 9l4 5 4-5',
  panel: 'M4 1v16M14 1v16M4 5h10M4 13h10',
  stuz: 'M2 2h14v14H2zM2 2l14 14M16 2 2 16',
  krov: 'M1 16 9 2l8 14M5 9h8',
  vaznica: 'M1 3h16M4 3v14M14 3v14M4 9l5-6 5 6',
  prut: 'M1 13 13 1l4 4L5 17z',
  stresneOkno: 'M6 3h11l-5 12H1zM8 7h4l-2 4H6z',
  sjKotva: 'M5 1h8v4H5zM9 5v12M1 9h5M12 9h5M6 17h6',
  sjPatka: 'M4 1v9h10V1M9 10v6M2 16h14',
  sjSkrutka: 'M4 1h10l-3 4H7zM9 5v12M6 10l6-2M6 14l6-2',
  sjSvornik: 'M1 5h3v8H1zM14 5h3v8h-3zM4 9h10',
  sjUholnik: 'M3 1h4v12h10v4H3z',
  sjSpojka: 'M3 1h5v8H3zM10 9h5v8h-5zM8 9h2',
  sjStrmen: 'M1 3h4v11h8V3h4',
  sjPas: 'M1 6h16v6H1zM5 8v2M9 8v2M13 8v2',
  sjZavetrenie: 'M2 2h14v14H2zM2 16 16 2',
  sjCiapka: 'M1 12l8-7 8 7M5 9v7M13 9v7',
  sjNavrh: 'M9 4a5 5 0 1 0 0 10A5 5 0 1 0 9 4zM9 1v3M9 14v3M1 9h3M14 9h3',
  sjNovy: 'M9 2v14M2 9h14',
  ciara: 'M2 16 16 2',
  obdlznik: 'M1 4h16v10H1z',
  kruh: 'M9 1a8 8 0 1 0 0 16A8 8 0 1 0 9 1z',
  obluk: 'M2 16A14 14 0 0 1 16 2',
  srafa: 'M2 2h14v14H2zM2 9l7-7M2 16 16 2M9 16l7-7',
  pomocna: 'M1 17l3-3M7 11l4-4M14 4l3-3',
  kota: 'M1 3v12M17 3v12M1 9h16',
  popis: 'M1 16 7 5h10',
  text: 'M2 5V2h14v3M9 2v14',
  meranie: 'M1 5h16v8H1zM5 5v4M9 5v4M13 5v4',
  posun: POSUN,
  kopia: 'M6 6h11v11H6zM12 6V1H1v11h5',
  zrkadlo: 'M9 1v16M6 4v10H1zM12 4v10h5z',
  otoc: 'M15.5 5A8 8 0 1 0 17 10M16 1v5h-5',
  predlz: 'M1 9h11M9 6l3 3-3 3M16 1v16',
  odsad: 'M1 17V1h16M7 17V7h10',
  rozdel: 'M1 9h5M12 9h5M11 3 7 15',
  // rez väzby a pohľad na stenu
  rezSP: [STRIESKA, 'M1 15h16'], rezHP: ['M1 15h16', STRIESKA], rezDiag: [STRIESKA + 'M1 15h16', 'M5 9l4 6 4-6'], rezKrokva: ['M5 10h8', 'M1 16 9 3l8 13'], rezKliestina: ['M1 16 9 3l8 13', 'M3 11h12'], rezPrut: ['M1 16 9 3l8 13', 'M9 6v10'],
  rezStojka: ['M1 1h16M1 17h16M2 1v16M16 1v16', 'M9 1v16'], rezPrah: ['M2 2v13M9 2v13M16 2v13M1 2h16', 'M1 16h16'], rezPreklad: ['M1 1h16M3 7v10M15 7v10', 'M1 4h16v3H1z'], rezParapet: ['M3 1v16M15 1v16M7 11v6M11 11v6', 'M3 10h12'], rezPriecnik: ['M1 1h16M1 17h16M4 1v16M14 1v16', 'M4 9h10'],
  rezDiagonala: [RAM, 'M2 16 16 2'], rezVystuz: [RAM, 'M2 16 16 2M2 2l14 14'], rezKus: ['M1 1h16M1 17h16', 'M4 13 14 5'], rovnomerne: ['M1 2v14M17 2v14', 'M5 9h2M6 8v2M11 9h2M12 8v2'], sumernost: ['M9 1v16', 'M6 6 2 9l4 3M12 6l4 3-4 3'],
  // report: čo sa vloží na list
  vkPodorys: 'M1 2h16v14H1zM1 9h6M10 9h7M10 9v3', vkPrvok: 'M1 11 9 2l8 9zM1 16h16M1 14v3M17 14v3', vk3d: 'M9 1l7 4v8l-7 4-7-4V5zM2 5l7 4 7-4M9 9v8', vkDetail: 'M11 2a5 5 0 1 0 0 10A5 5 0 1 0 11 2zM7 11l-5 5', vkTabulka: 'M1 3h16v12H1zM1 7h16M1 11h16M7 7v8',
  panel: 'M1 2h16v14H1zM6 2v14', zoznam: 'M1 3h2M6 3h11M1 9h2M6 9h11M1 15h2M6 15h11',
  zaklady: DOSKA, stavba: STENA, strechaCast: 'M1 11 9 4l8 7M4 9v7h10V9', spoje: 'M3 1h5v9h9v5H3zM5 4v1M13 12v1'};
export const ikonaNastroja = (meno, px = 20, x = null, y = null) => s('svg', {viewBox: '0 0 20 20', width: px, height: px, x, y, class: 'ni', 'aria-hidden': 'true'}, ...[NASTROJ[meno]].flat().map((d, i, L) => s('path', {d, class: L.length > 1 && !i ? 's' : null, transform: 'translate(.75 .75)'})));

// Pravý okraj, pomôcky kreslenia a drobné znaky: čiara 2 px; cesta s * na začiatku je plná.
const ZNAKY = {
  vyber: ['*M5 2.5 17.5 12l-6 .8L8.2 18.5z'], chyt: ['M11 2v5M11 15v5M2 11h5M15 11h5', '*M9 9h4v4H9z'], orto: ['M5 3v14h14'], uhol: ['M4 18h15M4 18 16 6M13 18a9 9 0 0 0-2.6-6.4'], zdom: ['M3 6v10M19 6v10M3 11h16'],
  spat: ['M8 5 3.5 9.5 8 14M4 9.5h9a5 5 0 0 1 0 9.5H9'], dopredu: ['M14 5l4.5 4.5L14 14M18 9.5H9a5 5 0 0 0 0 9.5h4'], info: ['M11 9.5V17M11 4.5v2.5'], prvok: ['M3 6h16M3 11h16M3 16h16', '*M6 3.5h4v5H6zM13 8.5h4v5h-4zM7 13.5h4v5H7z'], vidno: ['M11 3 20 8l-9 5-9-5zM3 13l8 4.5 8-4.5'], kontrola: ['M3.5 11.5 8.5 16.5 18.5 6'],
  len: ['M3 11h16M5 5.5h12M5 16.5h12'], cely: ['M3 8V3h5M14 3h5v5M19 14v5h-5M8 19H3v-5', '*M8 8h6v6H8z'], hladat: ['M15 9.5a5 5 0 1 0-10 0 5 5 0 0 0 10 0zM14 13.5l4.5 4.5'], zavri: ['M6 6l10 10M16 6 6 16'], sipka: ['M5 8l6 6 6-6'], dalej: ['M8 5l6 6-6 6'], vlavo: ['M14 5l-6 6 6 6'],
  vodiace: ['M5 12V9M5 6V3M10 17h3M16 17h3', '*M3 15h4v4H3z'], pdf: ['M13 3H5v16h12V7zM13 3v4h4M11 10v6M8 13l3 3 3-3'], oko: ['M2 11s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z', '*M11 8.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z'], sam: ['M11 3a8 8 0 1 0 0 16A8 8 0 1 0 11 3z', '*M11 8a3 3 0 1 0 0 6 3 3 0 0 0 0-6z'], zamok: ['M5 10h12v9H5zM8 10V7a3 3 0 0 1 6 0v3'], kos: ['M4 6h14M8 6V3h6v3M6 6l1 13h8l1-13']};
export const znak = (meno, px = null) => s('svg', {viewBox: '0 0 22 22', width: px, height: px, class: 'zn', 'aria-hidden': 'true'}, ...ZNAKY[meno].map(d => d[0] === '*' ? s('path', {d: d.slice(1), class: 'p'}) : s('path', {d})));
