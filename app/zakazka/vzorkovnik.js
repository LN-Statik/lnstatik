// Vzorkovník typov čiar a šráf: v paneli tlačidlo s ukážkou, vedľa panela okno so skupinami a skutočnými vzormi (ten istý výpočet ako na ploche a na papieri); okno má v každej skupine rovnakú veľkosť.
// Vlastník: tento súbor; zvonka ciaraSvg(typ, šírka, výška, hrúbka?), srafaSvg(vzor, šírka, výška, mm na px?) → ukážka, vyberCiary(akt, vyber), vyberSrafy(akt, vyber, popis?) → riadok panela (akt null = rôzne hodnoty vybratých), skupinyVzorov({akt, skupiny: [[názov, [[kľúč, názov, opis?]…]]…], znak (data-…), polozka(vzor) → tlačidlo, trieda, vyber(kľúč)}) → [skupiny, vzory] do okna (oknoVedla.js).
import {h, s} from '../spolocne/ui.js';
import {hrubka, naBody} from '../spolocne/ostre.js';
import {SKUPINY_CIAR, ukazka, opakovanie} from '../model/typyCiar.js';
import {SKUPINY_SRAF, ciarySrafy} from '../model/srafy.js';
import {oknoVedla} from './oknoVedla.js';

const cesta = L => L.map(B => 'M' + B.map(q => q[0].toFixed(2) + ' ' + q[1].toFixed(2)).join('L')).join(''), svg = (w, v, ...d) => s('svg', {viewBox: `0 0 ${w} ${v}`, width: w, height: v, 'aria-hidden': 'true'}, ...d);
// čiara: mierka taká, aby bolo vidno aspoň jedno a pol opakovania vzoru
export function ciaraSvg(typ, w, v, hr = 1) {
  const sirka = hrubka(hr), os = naBody(v / 2, sirka), k = Math.min(1.7, (w - 4) / Math.max(12, 1.5 * opakovanie(typ))), T = ukazka(typ, (w - 4) / k), na = L => L.map(B => B.map(([x, y]) => [2 + x * k, os - y * k]));
  return svg(w, v, s('path', {d: cesta(na(T.ciary)), fill: 'none', stroke: 'currentColor', 'stroke-width': sirka, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'}), T.plochy.length ? s('path', {d: na(T.plochy).map(B => cesta([B]) + 'Z').join(''), fill: 'currentColor'}) : null);
}
// čiara vzoru leží na bodoch obrazovky (spolocne/ostre.js): vodorovná a zvislá na ich stredoch, šikmá pod 45° ide presne cez ich rohy – inak by bola každá iná
const rovna = (U, i) => U.every(q => Math.abs(q[i] - U[0][i]) < 0.01), sikma = ([a, b]) => { const [x, y] = [b[0] - a[0], b[1] - a[1]]; return Math.abs(Math.abs(x) - Math.abs(y)) < 0.01 && Math.sign(x * y); };
function rovne(U) { for (const i of [0, 1]) if (rovna(U, i)) return U.map(q => q.map((x, j) => j === i ? naBody(x, hrubka(1)) : x)); const z = U.length === 2 && sikma(U); if (!z) return U; const c = U[0][0] - z * U[0][1], d = naBody(c) - c; return U.map(([x, y]) => [x + d, y]); }
export function srafaSvg(vzor, w, v, k = 9) {
  const B = [[0, 0], [w * k, 0], [w * k, v * k], [0, v * k]], L = vzor === 'plna' ? null : ciarySrafy({vzor, roz: 100, uhol: 0}, [B]);
  return svg(w, v, L ? s('path', {d: cesta(L.map(U => U.map(([x, y]) => [x / k, v - y / k])).map(rovne)), fill: 'none', stroke: 'currentColor', 'stroke-width': hrubka(1), 'stroke-linecap': 'round'}) : s('rect', {width: w, height: v, fill: 'currentColor', 'fill-opacity': 0.75}));
}

// okno: hore skupiny, pod nimi vzory; polozka(typ) → tlačidlo vzoru
export function skupinyVzorov({akt, skupiny, znak, polozka, trieda, vyber}) {
  const zoz = h('div', {trieda: 'vz-zoz ' + trieda, role: 'listbox'}), sk = h('div', {trieda: 'vz-sk'}), ukazSkupinu = n => { for (const b of sk.children) b.classList.toggle('on', b.dataset.skupina === n);
    zoz.replaceChildren(...skupiny.find(q => q[0] === n)[1].map(t => { const b = polozka(t); b.type = 'button'; b.setAttribute('role', 'option'); b.dataset[znak] = t[0]; b.title = t[1] + (t[2] ? ' – ' + t[2] : ''); if (t[0] === akt) b.classList.add('on'); b.addEventListener('click', () => vyber(t[0])); return b; })); };
  sk.append(...skupiny.map(([n]) => h('button', {type: 'button', 'data-skupina': n, onclick: () => ukazSkupinu(n)}, n))); ukazSkupinu((skupiny.find(q => q[1].some(t => t[0] === akt)) || skupiny[0])[0]); return [sk, zoz];
}
function vzorkovnik({popis, akt, skupiny, znak, ukaz, polozka, trieda, vyber}) {
  const T = skupiny.flatMap(q => q[1]).find(t => t[0] === akt), tl = h('button', {type: 'button', trieda: 'rp-typ', ['data-' + znak + 'y']: '', 'aria-haspopup': 'listbox', title: T ? T[1] + ' – ' + T[2] : null}, T ? ukaz(T[0]) : null, h('span', {}, T ? T[1] : 'rôzne'));
  oknoVedla(tl, 'vz', zavri => skupinyVzorov({akt, skupiny, znak, polozka, trieda, vyber: k => { zavri(); vyber(k); }})); return h('div', {trieda: 'rp-r'}, h('span', {}, popis), tl);
}
export const vyberCiary = (akt, vyber) => vzorkovnik({popis: 'Typ', akt, skupiny: SKUPINY_CIAR, znak: 'typ', trieda: 'vz-ciary', vyber, ukaz: k => ciaraSvg(k, 36, 16), polozka: ([k, n, opis]) => h('button', {}, ciaraSvg(k, 96, 22), h('span', {}, n), h('small', {}, opis))});
export const vyberSrafy = (akt, vyber, popis = 'Šrafa') => vzorkovnik({popis, akt, skupiny: SKUPINY_SRAF, znak: 'vzor', trieda: 'vz-srafy', vyber, ukaz: k => srafaSvg(k, 30, 16), polozka: ([k, n]) => h('button', {}, srafaSvg(k, 62, 40), h('span', {}, n))});
