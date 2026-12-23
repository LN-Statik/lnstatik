// Farebné ikony kreslenia (z jednotnej sady starej appky, 19.–20. 12.: rovnaká hrúbka čiary, mierka 20 × 20, farebná výplň + obrys).
// Dáta, nie HTML: [značka, vlastnosti, deti]. Vlastník: tento súbor; zvonka ikonaK(meno, px).
import {s} from './ui.js';
import {stylIkony, NASTROJE} from './ikonyNastrojov.js';

const D = {
  hladiny: [["path",{"d":"M10 3 3 6.5 10 10l7-3.5z","fill":"#3CC0B0","fill-opacity":".35","stroke":"#3CC0B0"}],["path",{"d":"M3 10l7 3.5 7-3.5M3 13.5 10 17l7-3.5"}]],
  spoje: [["circle",{"cx":"7.5","cy":"10","r":"4.2","stroke":"#A98BF5","stroke-width":"2.4"}],["circle",{"cx":"12.5","cy":"10","r":"4.2","stroke":"#4FD3E3","stroke-width":"2.4"}],["circle",{"cx":"7.5","cy":"10","r":"4.2","stroke":"#E9EFF5","stroke-width":".8","opacity":".9"}],["circle",{"cx":"12.5","cy":"10","r":"4.2","stroke":"#E9EFF5","stroke-width":".8","opacity":".9"}]],
  vyber: [["path",{"d":"M5 3.5v12l3.2-3 2.3 5 2-.9-2.3-4.9 4.6-.4z","fill":"currentColor","fill-opacity":".22"}]],
  lenPodlazie: [["path",{"d":"M10 3.5 3 7l7 3.5L17 7z","stroke":"#E9EFF5","stroke-width":"1","opacity":".35","stroke-dasharray":"1.6 1.4"}],["path",{"d":"M10 7.8 3 11.3l7 3.5 7-3.5z","fill":"#4FD3E3","fill-opacity":".75","stroke":"#E9EFF5","stroke-width":"1"}],["path",{"d":"M3 14.8l7 3.5 7-3.5","stroke":"#E9EFF5","stroke-width":"1","opacity":".35","stroke-dasharray":"1.6 1.4"}]],
  ciara: [["path",{"d":"M4.5 15.5 15.5 4.5"}],["circle",{"cx":"4","cy":"16","r":"2.2","fill":"#A98BF5","stroke":"none"}],["circle",{"cx":"16","cy":"4","r":"2.2","fill":"#A98BF5","stroke":"none"}]],
  obdlznik: [["path",{"d":"M4 5.5h12v9H4z"}],["circle",{"cx":"4","cy":"14.5","r":"2.2","fill":"#A98BF5","stroke":"none"}],["circle",{"cx":"16","cy":"5.5","r":"2.2","fill":"#A98BF5","stroke":"none"}]],
  posun: [["rect",{"x":"6.5","y":"6.5","width":"7","height":"7","rx":"1","fill":"#5B9BF0","fill-opacity":".3","stroke":"#5B9BF0"}],["path",{"d":"M10 1.8v3.4M10 14.8v3.4M1.8 10h3.4M14.8 10h3.4M8.4 3.3 10 1.8l1.6 1.5M8.4 16.7l1.6 1.5 1.6-1.5M3.3 8.4 1.8 10l1.5 1.6M16.7 8.4l1.5 1.6-1.5 1.6"}]],
  kruh: [["circle",{"cx":"10","cy":"10","r":"6.5"}],["circle",{"cx":"10","cy":"10","r":"2","fill":"#A98BF5","stroke":"none"}],["circle",{"cx":"16.5","cy":"10","r":"2","fill":"#A98BF5","stroke":"none"}]],
  kota: [["path",{"d":"M3 13h14M3 9.5v7M17 9.5v7M6 11l-3 2 3 2M14 11l3 2-3 2"}],["circle",{"cx":"10","cy":"7","r":"1.8","fill":"#A98BF5","stroke":"none"}]],
  rezSP: [["path",{"d":"M2.5 14.5 10 5l7.5 9.5M6 10l2 4.5L10 5l2 9.5 2-4.5","stroke":"#8A96A3","stroke-width":"1.1"}],["path",{"d":"M2.5 15h15","stroke":"#D9B57E","stroke-width":"2.5"}]],
  rezHP: [["path",{"d":"M2.5 15h15M6 10l2 5L10 5l2 10 2-5","stroke":"#8A96A3","stroke-width":"1.1"}],["path",{"d":"M2.5 14.6 10 5l7.5 9.6","stroke":"#D9B57E","stroke-width":"2.5"}]],
  rezDiag: [["path",{"d":"M2.5 15h15M2.5 15 10 4.5 17.5 15","stroke":"#8A96A3","stroke-width":"1.1"}],["path",{"d":"M6.2 10.5 8 14.5 10 6l2 8.5 1.8-4","stroke":"#D9B57E","stroke-width":"2"}]],
  rezKrokva: [["path",{"d":"M5.5 10.5h9","stroke":"#8A96A3","stroke-width":"1.1"}],["path",{"d":"M2.5 15 10 4.5 17.5 15","stroke":"#D9B57E","stroke-width":"2.3"}]],
  rezKliestina: [["path",{"d":"M2.5 15 10 4.5 17.5 15","stroke":"#8A96A3","stroke-width":"1.1"}],["path",{"d":"M4.5 10.5h11","stroke":"#D9B57E","stroke-width":"2.3"}]],
  rezPrut: [["path",{"d":"M2.5 15 10 4.5 17.5 15M10 4.5V15","stroke":"#8A96A3","stroke-width":"1.1"}],["path",{"d":"M10 14 14 10.2","stroke":"#D9B57E","stroke-width":"2.3"}]],
  rezStojka: [["path",{"d":"M2.5 4.5h15M2.5 16h15M4 4.5V16M16 4.5V16","stroke":"#8A96A3","stroke-width":"1.1"}],["path",{"d":"M10 5.5V15","stroke":"#D9B57E","stroke-width":"2.5"}]],
  rezPriecnik: [["path",{"d":"M2.5 4.5h15M2.5 16h15M5 4.5V16M15 4.5V16","stroke":"#8A96A3","stroke-width":"1.1"}],["path",{"d":"M6 10.2h8","stroke":"#D9B57E","stroke-width":"2.5"}]],
  rezDiagonala: [["path",{"d":"M2.5 4.5h15M2.5 16h15M4 4.5V16M10 4.5V16M16 4.5V16","stroke":"#8A96A3","stroke-width":"1.1"}],["path",{"d":"M4.8 15 15.2 5.5","stroke":"#D9B57E","stroke-width":"2.4"}]],
  rezVystuz: [["path",{"d":"M2.5 4.5h15M2.5 16h15M4 4.5V16M16 4.5V16","stroke":"#8A96A3","stroke-width":"1.1"}],["path",{"d":"M4.8 15 15.2 5.5M4.8 5.5 15.2 15","stroke":"#D9B57E","stroke-width":"2.1"}]],
  rezKus: [["path",{"d":"M2.5 4.5h15M2.5 16h15","stroke":"#8A96A3","stroke-width":"1.1"}],["path",{"d":"M6.5 13 13 7.8","stroke":"#D9B57E","stroke-width":"2.5"}],["circle",{"cx":"6.5","cy":"13","r":"1.6","fill":"#16181B"}],["circle",{"cx":"13","cy":"7.8","r":"1.6","fill":"#16181B"}]],
  // stuženie: dva väzníky za sebou a latka medzi nimi vo farbe svojho druhu
  stuzDp: [["path",{"d":"M1.5 11.5 7 4l5.5 7.5zM7 4v7.5M7.5 16.5 13 9l5.5 7.5zM13 9v7.5","stroke":"#8A96A3","stroke-width":"1.1"}],["path",{"d":"M4 11.5 10 16.5","stroke":"#5F8FCB","stroke-width":"2.6"}]],
  stuzDd: [["path",{"d":"M1.5 11.5 7 4l5.5 7.5zM7 4v7.5M7.5 16.5 13 9l5.5 7.5zM13 9v7.5","stroke":"#8A96A3","stroke-width":"1.1"}],["path",{"d":"M7 4.8 13 16M7 11 13 9.6","stroke":"#D9695C","stroke-width":"2.2"}]],
  stuzPd: [["path",{"d":"M1.5 11.5 7 4l5.5 7.5zM7 4v7.5M7.5 16.5 13 9l5.5 7.5zM13 9v7.5","stroke":"#8A96A3","stroke-width":"1.1"}],["path",{"d":"M7 8.2 13 13.2","stroke":"#E0A24A","stroke-width":"2.6"}]],
  stuzHp: [["path",{"d":"M1.5 11.5 7 4l5.5 7.5zM7 4v7.5M7.5 16.5 13 9l5.5 7.5zM13 9v7.5","stroke":"#8A96A3","stroke-width":"1.1"}],["path",{"d":"M4 8.2 10 13.2","stroke":"#6FBF7C","stroke-width":"2.6"}]],
  sumernost: [["path",{"d":"M10 2.5v15","stroke-dasharray":"3 1.6 .8 1.6"}],["path",{"d":"M7.5 10H2.5M5 7.5 2.5 10 5 12.5M12.5 10h5M15 7.5l2.5 2.5-2.5 2.5","stroke":"#A99BE8"}]],
  kolizia: [["rect",{"x":"3","y":"3","width":"9","height":"9","rx":"1"}],["rect",{"x":"8","y":"8","width":"9","height":"9","rx":"1"}],["rect",{"x":"8","y":"8","width":"4","height":"4","fill":"#E5484D","stroke":"#E5484D"}]],
  celyPohlad: [["path",{"d":"M3 7.5V3h4.5M12.5 3H17v4.5M17 12.5V17h-4.5M7.5 17H3v-4.5"}],["rect",{"x":7,"y":7,"width":6,"height":6,"rx":1,"class":"modry"}]],
  meranie: [["path",{"d":"M2.5 13.5 13.5 2.5l4 4-11 11z","fill":"#E0B040","fill-opacity":".35"}],["path",{"d":"M6 10l1.5 1.5M8.5 7.5l1.5 1.5M11 5l1.5 1.5"}]],
  prichytenie: [["rect",{"x":"7","y":"7","width":"6","height":"6","fill":"#E0B040","fill-opacity":".4","stroke":"#E0B040"}],["path",{"d":"M10 2v3M10 15v3M2 10h3M15 10h3"}]],
  orto: [["path",{"d":"M4 3.5v13h13"}],["path",{"d":"M4 11.5h5v5","fill":"#3CC0B0","fill-opacity":".35","stroke":"#3CC0B0"}]],
  obluk: [["path",{"d":"M4 15A9 9 0 0 1 16 15"}],["circle",{"cx":"4","cy":"15","r":"2","fill":"#A98BF5","stroke":"none"}],["circle",{"cx":"10","cy":"8.6","r":"1.8","fill":"#A98BF5","stroke":"none"}],["circle",{"cx":"16","cy":"15","r":"2","fill":"#A98BF5","stroke":"none"}]],
  srafa: [["path",{"d":"M3.5 3.5h13v13h-13z"}],["path",{"d":"M3.5 9.5l6-6M3.5 15.5l12-12M9.5 16.5l7-7","opacity":".65"}]],
  pomocna: [["path",{"d":"M2 17 18 3","stroke-dasharray":"2.2 2"}],["circle",{"cx":"7","cy":"12.6","r":"1.9","fill":"#A98BF5","stroke":"none"}],["circle",{"cx":"13","cy":"7.4","r":"1.9","fill":"#A98BF5","stroke":"none"}]],
  kotaU: [["path",{"d":"M3 16h14M3 16 13 5"}],["path",{"d":"M11 16a8 8 0 0 0-2.4-5.7"}],["circle",{"cx":"14","cy":"11.5","r":"1.6","fill":"#A98BF5","stroke":"none"}]],
  kotaR: [["circle",{"cx":"10","cy":"10","r":"7"}],["path",{"d":"M10 10l5-5"}],["circle",{"cx":"10","cy":"10","r":"1.8","fill":"#A98BF5","stroke":"none"}]],
  popis: [["path",{"d":"M3 16 9 8h8"}],["path",{"d":"M3 16l1-3.2 2.2 2z","fill":"currentColor"}],["path",{"d":"M10 5.5h6","opacity":".6"}]],
  text: [["path",{"d":"M4 4.5h12M10 4.5V16"}],["path",{"d":"M7.5 16h5","opacity":".6"}]],
  vyska: [["path",{"d":"M10 15 6 9h8z"}],["path",{"d":"M10 15l-4-6h4z","fill":"#A98BF5","stroke":"none"}],["path",{"d":"M4 9h13"}],["path",{"d":"M11 6h6","opacity":".6"}]],
  oko: [["path",{"d":"M1.5 10S5 4 10 4s8.5 6 8.5 6-3.5 6-8.5 6S1.5 10 1.5 10z"}],["circle",{"cx":"10","cy":"10","r":"2.6"}]],
  okoNie: [["path",{"d":"M3 3l14 14M8.4 4.2A8.6 8.6 0 0 1 10 4c5 0 8.5 6 8.5 6a14 14 0 0 1-2.6 3.2M5.2 5.9A14 14 0 0 0 1.5 10S5 16 10 16a8 8 0 0 0 3.5-.8"}]],
  zamok: [["rect",{"x":"5","y":"9","width":"10","height":"7","rx":"1.5"}],["path",{"d":"M7 9V7a3 3 0 0 1 6 0v2"}]],
  len: [["circle",{"cx":"10","cy":"10","r":"6.5"}],["circle",{"cx":"10","cy":"10","r":"2.2","fill":"currentColor"}]],
  hladaj: [["circle",{"cx":"9","cy":"9","r":"5.5"}],["path",{"d":"M13 13l4.5 4.5"}]],
  kopia: [["rect",{"x":"3","y":"3","width":"9","height":"9","rx":"1"}],["rect",{"x":"8","y":"8","width":"9","height":"9","rx":"1","fill":"#2B4C86","stroke":"#7FA8F2"}]],
  zrkadlo: [["path",{"d":"M10 2.5v15","stroke-dasharray":"2 2"}],["path",{"d":"M7.5 5v10H2.5z"}],["path",{"d":"M12.5 5v10h5z","fill":"#2B4C86","stroke":"#7FA8F2"}]],
  otoc: [["path",{"d":"M16 10a6 6 0 1 1-2-4.5"}],["path",{"d":"M14.5 2v4h-4"}],["circle",{"cx":"10","cy":"10","r":"1.8","fill":"#7FA8F2","stroke":"none"}]],
  predlz: [["path",{"d":"M16.5 2.5v15"}],["path",{"d":"M2.5 10h5"}],["path",{"d":"M8 10h7M12.5 7.5 15 10l-2.5 2.5","stroke":"#7FA8F2"}]],
  odsad: [["path",{"d":"M4 2.5v15"}],["path",{"d":"M16 2.5v15","stroke":"#7FA8F2"}],["path",{"d":"M6.5 10h7M11.3 7.8l2.2 2.2-2.2 2.2","stroke":"#7FA8F2"}]],
  rozdel: [["path",{"d":"M2.5 10h5.5"}],["path",{"d":"M12 10h5.5","stroke":"#7FA8F2"}],["path",{"d":"M11.2 5.5 8.8 14.5","stroke":"#E0B040"}]],
  dalej: [["path",{"d":"M8 5.5l4.5 4.5L8 14.5"}]],
  plus: [["path",{"d":"M10 4v12M4 10h12"}]],
  // výkresy: pôdorys strechy, prvok z boku, priestor, detail, tabuľka, PDF
  vkPodorys: [["path",{"d":"M2.5 4.5h15v11h-15z"}],["path",{"d":"M2.5 4.5 7.5 10l-5 5.5M17.5 4.5l-5 5.5 5 5.5M7.5 10h5","stroke":"#D9B57E"}]],
  vkPrvok: [["path",{"d":"M6 10l2 5L10 5l2 10 2-5","stroke":"#8A96A3","stroke-width":"1.1"}],["path",{"d":"M2.5 15 10 5l7.5 10z","stroke":"#D9B57E","stroke-width":"2"}]],
  vk3d: [["path",{"d":"M10 2.5 16.5 6v8L10 17.5 3.5 14V6z"}],["path",{"d":"M3.5 6 10 9.5 16.5 6 10 2.5z","fill":"#5B9BF0","fill-opacity":".35","stroke":"#5B9BF0"}],["path",{"d":"M10 9.5v8"}]],
  vkDetail: [["circle",{"cx":"4.8","cy":"15.2","r":"2.3"}],["path",{"d":"M3.2 13.5 7.4 5.6M6.9 16.3l7.7-3"}],["circle",{"cx":"12.4","cy":"7.6","r":"5.4","stroke":"#E0B040","fill":"#E0B040","fill-opacity":".18"}]],
  vkTabulka: [["path",{"d":"M3 4h14v3.7H3z","fill":"#3CC0B0","fill-opacity":".35","stroke":"#3CC0B0"}],["path",{"d":"M3 7.7V16h14V7.7M3 11.9h14M8.2 7.7V16"}]],
  vkPdf: [["path",{"d":"M4.5 2.5h7l4 4v11h-11zM11.5 2.5v4h4"}],["path",{"d":"M10 9v5.2M7.7 12.2 10 14.5l2.3-2.3","stroke":"#D8546E"}]],
  uhol: [['path',{'d':'M3.5 16.5h13M3.5 16.5 14 6'}],['path',{'d':'M9.5 16.5a6 6 0 0 0-1.8-4.3','stroke':'#E0B040'}]],
};
const prvok = ([z, a, deti = []]) => s(z, a, ...deti.map(prvok));
// nástroje Stavba a Krov majú vlastnú sadu (24 × 24, ostré rohy); bez zadanej veľkosti 24 px, ostatné 19 px
const ikonaNastroja = (meno, px) => s('svg', {viewBox: '0 0 24 24', width: px, height: px, fill: 'none', 'stroke-linejoin': 'round', class: 'ik-n', 'aria-hidden': 'true'}, ...NASTROJE[meno].map(([i, d]) => { const [fill, stroke, w] = stylIkony(meno, i); return s('path', {d, fill, stroke, 'stroke-width': w}); }));
export const ikonaK = (meno, px = null) => NASTROJE[meno] ? ikonaNastroja(meno, px || 24) : ikonaCiarova(meno, px || 19);
const ikonaCiarova = (meno, px) => s('svg', {viewBox: '0 0 20 20', width: px, height: px, fill: 'none', stroke: 'currentColor', 'stroke-width': '1.6', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'ik', 'aria-hidden': 'true'}, ...(D[meno] || []).map(prvok));
