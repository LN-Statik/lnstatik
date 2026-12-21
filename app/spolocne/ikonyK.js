// Farebné ikony kreslenia (z jednotnej sady starej appky, 19.–20. 12.: rovnaká hrúbka čiary, mierka 20 × 20, farebná výplň + obrys).
// Dáta, nie HTML: [značka, vlastnosti, deti]. Vlastník: tento súbor; zvonka ikonaK(meno, px).
import {s} from './ui.js';

const D = {
  hladiny: [["path",{"d":"M10 3 3 6.5 10 10l7-3.5z","fill":"#3CC0B0","fill-opacity":".35","stroke":"#3CC0B0"}],["path",{"d":"M3 10l7 3.5 7-3.5M3 13.5 10 17l7-3.5"}]],
  spoje: [["circle",{"cx":"7.5","cy":"10","r":"4.2","stroke":"#A98BF5","stroke-width":"2.4"}],["circle",{"cx":"12.5","cy":"10","r":"4.2","stroke":"#4FD3E3","stroke-width":"2.4"}],["circle",{"cx":"7.5","cy":"10","r":"4.2","stroke":"#E9EFF5","stroke-width":".8","opacity":".9"}],["circle",{"cx":"12.5","cy":"10","r":"4.2","stroke":"#E9EFF5","stroke-width":".8","opacity":".9"}]],
  vyber: [["path",{"d":"M5 3.5v12l3.2-3 2.3 5 2-.9-2.3-4.9 4.6-.4z","fill":"currentColor","fill-opacity":".22"}]],
  stena: [["path",{"d":"M2.5 5.5l2-1 11 5.5-2 1z","fill":"#4FD3E3","fill-opacity":".8","stroke":"none"}],["path",{"d":"M2.5 5.5l11 5.5v6.5L2.5 12z","fill":"#4FD3E3","fill-opacity":".32","stroke":"none"}],["path",{"d":"M13.5 11l2-1v6.5l-2 1z","fill":"#4FD3E3","fill-opacity":".55","stroke":"none"}],["g",{"stroke":"#E9EFF5","stroke-width":"1"},[["path",{"d":"M2.5 5.5l2-1 11 5.5v6.5l-2 1L2.5 12zM2.5 5.5l11 5.5 2-1M13.5 11v6.5"}]]]],
  stlp: [["path",{"d":"M6 4.5l4-2 4 2-4 2z","fill":"#6EE3C4","fill-opacity":".8","stroke":"none"}],["path",{"d":"M6 4.5l4 2v11l-4-2z","fill":"#6EE3C4","fill-opacity":".32","stroke":"none"}],["path",{"d":"M10 6.5l4-2v11l-4 2z","fill":"#6EE3C4","fill-opacity":".55","stroke":"none"}],["g",{"stroke":"#E9EFF5","stroke-width":"1"},[["path",{"d":"M6 4.5l4-2 4 2v11l-4 2-4-2zM6 4.5l4 2 4-2M10 6.5v11M6 8.2l4 2 4-2M6 11.9l4 2 4-2"}]]]],
  prut: [["path",{"d":"M2 12.5 14 4.5l2.5 1.3-12 8z","fill":"#5FC0F5","fill-opacity":".8","stroke":"none"}],["path",{"d":"M4.5 13.8l12-8v2.6l-12 8z","fill":"#5FC0F5","fill-opacity":".32","stroke":"none"}],["path",{"d":"M2 12.5l2.5 1.3v2.6L2 15.1z","fill":"#5FC0F5","fill-opacity":".55","stroke":"none"}],["g",{"stroke":"#E9EFF5","stroke-width":"1"},[["path",{"d":"M2 12.5 14 4.5l2.5 1.3v2.6l-12 8L2 15.1zM2 12.5l2.5 1.3 12-8M4.5 13.8v2.6"}]]]],
  vaznik: [["path",{"d":"M3 10.5 9 3.5l7.5 10.5L3 10.5z","fill":"#58D6B8","fill-opacity":".35","stroke":"none"}],["path",{"d":"M3 10.5l13.5 3.5 1.5-1-13.5-3.5zM9 3.5l1.5-1 7.5 10.5-1.5 1z","fill":"#58D6B8","fill-opacity":".65","stroke":"none"}],["g",{"stroke":"#E9EFF5","stroke-width":"1"},[["path",{"d":"M3 10.5 9 3.5l7.5 10.5zM9 3.5l1.5-1 7.5 10.5-1.5 1M3 10.5l1.5-1 0 0M18 13l-1.5 1"}],["path",{"d":"M6.2 11.3 9 7.2l1.6 4.9 2.5-1.9.7 3","opacity":".75"}]]]],
  strecha: [["path",{"d":"M2 12l7-8 9 4-7 8z","fill":"#7CC8F5","fill-opacity":".4","stroke":"none"}],["path",{"d":"M2 12v1.6l9 4V16zM11 16l7-8v1.6l-7 8z","fill":"#7CC8F5","fill-opacity":".65","stroke":"none"}],["g",{"stroke":"#E9EFF5","stroke-width":"1"},[["path",{"d":"M2 12l7-8 9 4-7 8zM2 12v1.6l9 4 7-8V8M11 16v1.6"}],["path",{"d":"M4.6 12.9l7-8M7.3 14.1l7-8","opacity":".55"}]]]],
  lenPodlazie: [["path",{"d":"M10 3.5 3 7l7 3.5L17 7z","stroke":"#E9EFF5","stroke-width":"1","opacity":".35","stroke-dasharray":"1.6 1.4"}],["path",{"d":"M10 7.8 3 11.3l7 3.5 7-3.5z","fill":"#4FD3E3","fill-opacity":".75","stroke":"#E9EFF5","stroke-width":"1"}],["path",{"d":"M3 14.8l7 3.5 7-3.5","stroke":"#E9EFF5","stroke-width":"1","opacity":".35","stroke-dasharray":"1.6 1.4"}]],
  upravy: [["path",{"d":"M3 17l2-6 8-8 4 4-8 8z","fill":"#5B9BF0","fill-opacity":".25","stroke":"none"}],["g",{"stroke":"#5B9BF0","stroke-width":"1.3"},[["path",{"d":"M3 17l2-6 8-8 4 4-8 8zM11 5l4 4M5 11l4 4"}]]]],
  ciara: [["path",{"d":"M4.5 15.5 15.5 4.5"}],["circle",{"cx":"4","cy":"16","r":"2.2","fill":"#A98BF5","stroke":"none"}],["circle",{"cx":"16","cy":"4","r":"2.2","fill":"#A98BF5","stroke":"none"}]],
  obdlznik: [["path",{"d":"M4 5.5h12v9H4z"}],["circle",{"cx":"4","cy":"14.5","r":"2.2","fill":"#A98BF5","stroke":"none"}],["circle",{"cx":"16","cy":"5.5","r":"2.2","fill":"#A98BF5","stroke":"none"}]],
  posun: [["rect",{"x":"6.5","y":"6.5","width":"7","height":"7","rx":"1","fill":"#5B9BF0","fill-opacity":".3","stroke":"#5B9BF0"}],["path",{"d":"M10 1.8v3.4M10 14.8v3.4M1.8 10h3.4M14.8 10h3.4M8.4 3.3 10 1.8l1.6 1.5M8.4 16.7l1.6 1.5 1.6-1.5M3.3 8.4 1.8 10l1.5 1.6M16.7 8.4l1.5 1.6-1.5 1.6"}]],
  kruh: [["circle",{"cx":"10","cy":"10","r":"6.5"}],["circle",{"cx":"10","cy":"10","r":"2","fill":"#A98BF5","stroke":"none"}],["circle",{"cx":"16.5","cy":"10","r":"2","fill":"#A98BF5","stroke":"none"}]],
  kota: [["path",{"d":"M3 13h14M3 9.5v7M17 9.5v7M6 11l-3 2 3 2M14 11l3 2-3 2"}],["circle",{"cx":"10","cy":"7","r":"1.8","fill":"#E89A4A","stroke":"none"}]],
  meranie: [["path",{"d":"M2.5 13.5 13.5 2.5l4 4-11 11z","fill":"#E0B040","fill-opacity":".35"}],["path",{"d":"M6 10l1.5 1.5M8.5 7.5l1.5 1.5M11 5l1.5 1.5"}]],
  prichytenie: [["rect",{"x":"7","y":"7","width":"6","height":"6","fill":"#E0B040","fill-opacity":".4","stroke":"#E0B040"}],["path",{"d":"M10 2v3M10 15v3M2 10h3M15 10h3"}]],
  orto: [["path",{"d":"M4 3.5v13h13"}],["path",{"d":"M4 11.5h5v5","fill":"#3CC0B0","fill-opacity":".35","stroke":"#3CC0B0"}]],
  druhStena: [["path",{"d":"M2 8h16v4H2z","fill":"#4FD3E3","fill-opacity":".2","stroke":"none"}],["g",{"stroke":"#E9EFF5"},[["path",{"d":"M2 8h16M2 12h16"}],["path",{"d":"M5 8 3 12M9 8l-2 4M13 8l-2 4M17 8l-2 4","opacity":".55"}]]]],
  druhPom: [["path",{"d":"M2 11h16v4H2z","fill":"#C9A060","fill-opacity":".5","stroke":"#C9A060"}],["path",{"d":"M5 11V8M15 11V8"}]],
  druhStrecha: [["path",{"d":"M3 5h14v10H3z","fill":"#7FA8F2","fill-opacity":".2","stroke":"none"}],["g",{"stroke":"#7FA8F2"},[["path",{"d":"M3 5h14v10H3zM3 5l4 5h6l4-5M3 15l4-5M17 15l-4-5"}]]]],
  oko: [["path",{"d":"M1.5 10S5 4 10 4s8.5 6 8.5 6-3.5 6-8.5 6S1.5 10 1.5 10z"}],["circle",{"cx":"10","cy":"10","r":"2.6"}]],
  okoNie: [["path",{"d":"M3 3l14 14M8.4 4.2A8.6 8.6 0 0 1 10 4c5 0 8.5 6 8.5 6a14 14 0 0 1-2.6 3.2M5.2 5.9A14 14 0 0 0 1.5 10S5 16 10 16a8 8 0 0 0 3.5-.8"}]],
  zamok: [["rect",{"x":"5","y":"9","width":"10","height":"7","rx":"1.5"}],["path",{"d":"M7 9V7a3 3 0 0 1 6 0v2"}]],
  len: [["circle",{"cx":"10","cy":"10","r":"6.5"}],["circle",{"cx":"10","cy":"10","r":"2.2","fill":"currentColor"}]],
  dalej: [["path",{"d":"M8 5.5l4.5 4.5L8 14.5"}]],
  plus: [["path",{"d":"M10 4v12M4 10h12"}]],
  uhol: [['path',{'d':'M3.5 16.5h13M3.5 16.5 14 6'}],['path',{'d':'M9.5 16.5a6 6 0 0 0-1.8-4.3','stroke':'#E0B040'}]],
};
const prvok = ([z, a, deti = []]) => s(z, a, ...deti.map(prvok));
export const ikonaK = (meno, px = 19) => s('svg', {viewBox: '0 0 20 20', width: px, height: px, fill: 'none', stroke: 'currentColor', 'stroke-width': '1.6', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'ik', 'aria-hidden': 'true'}, ...(D[meno] || []).map(prvok));
