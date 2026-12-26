// Riadky panelov (pravý panel, okno Rez): číslo, dvojica čísel, prepínač, nadpis časti – jeden vzhľad a jedno správanie všade.
// Vlastník: tento súbor; zvonka mmT, pole, poleTextu, dvojica, seg (popis '' = bez popisu), lica(meno?) (voľby os / ľavý / pravý s ikonami), cast, nadpis, tlacidlo(text, data-atribút, onclick), mriezkaBodu(akt, vyber(bod)) a riadokBodu(voľby, daj(fn)) (bod vloženia stĺpa a pätky), rozdelenie(rozdel(mm od začiatku | null = v strede)) → riadok „Rozdeliť v“, hodnota(názov, hodnota), prepinac(názov, zapnuté, zmen), spolocne(L, f) → spoločná hodnota alebo null (rôzne), dalsie(kľúč, riadky) → zriedkavé riadky schované za odkaz „Ďalšie nastavenia“.
import {h, s} from '../spolocne/ui.js';
import {BODY, STRED} from '../model/bodVlozenia.js';

export const mmT = v => v == null ? '' : String(Math.round(v));
// riadok s číslom: popis | pole (rovnaká šírka ako ostatné hodnoty); ulozit(v) dostane číslo (alebo null pri prázdnom, ak prazdne=true); des = počet desatinných miest
export const pole = (popis, hodnota, jednotka, ulozit, {prazdne = false, min = 1, max = 1e6, placeholder = '', des = 0} = {}) => {
  const teraz = des && hodnota != null ? hodnota.toFixed(des).replace('.', ',') : mmT(hodnota), i = h('input', {value: teraz, inputmode: 'numeric', placeholder: hodnota == null ? (placeholder || 'rôzne') : '', 'aria-label': popis});
  i.addEventListener('keydown', ev => { if (ev.key === 'Enter') i.blur(); if (ev.key === 'Escape') { i.value = teraz; i.blur(); } ev.stopPropagation(); });
  i.addEventListener('change', () => { const t = i.value.trim().replace(',', '.').replace(/\s/g, ''); if (!t && prazdne) return ulozit(null); const v = +t; if (!(t && Number.isFinite(v) && v >= min && v <= max) || ulozit(v) === false) i.value = teraz; });      // false = číslo tu nejde
  return h('label', {trieda: 'rp-r'}, h('span', {}, popis), jednotka && jednotka !== 'mm' ? h('div', {trieda: 'rp-dv'}, i, h('i', {}, jednotka)) : i);      // mm sa nepíše (jednotka appky), iné jednotky (°) v poli
};
// riadok s textom: ulozit(text) → false = nezmysel, pole sa vráti
export const poleTextu = (popis, hodnota, ulozit) => {
  const i = h('input', {value: hodnota, 'aria-label': popis, spellcheck: false, autocomplete: 'off'}); i.addEventListener('keydown', ev => { if (ev.key === 'Enter') i.blur(); if (ev.key === 'Escape') { i.value = hodnota; i.blur(); } ev.stopPropagation(); });
  i.addEventListener('change', () => { if (!ulozit(i.value.trim())) i.value = hodnota; }); return h('label', {trieda: 'rp-r'}, h('span', {}, popis), i);
};
// dve čísla, ktoré patria k sebe, v jednom poli: popis | a × b (Tab skočí na druhé)
export const dvojica = (popis, polia) => h('div', {trieda: 'rp-r'}, h('span', {}, popis), h('div', {trieda: 'rp-dv'}, ...polia.flatMap(([meno, hodnota, ulozit, {prazdne = false, min = 1, max = 1e6, placeholder = ''} = {}], j) => {
  const i = h('input', {value: mmT(hodnota), inputmode: 'numeric', placeholder: hodnota == null ? (placeholder || '–') : '', 'aria-label': meno});
  i.addEventListener('keydown', ev => { if (ev.key === 'Enter') i.blur(); if (ev.key === 'Escape') { i.value = mmT(hodnota); i.blur(); } ev.stopPropagation(); });
  i.addEventListener('change', () => { const t = i.value.trim().replace(',', '.').replace(/\s/g, ''); if (!t && prazdne) return ulozit(null); const v = +t; if (Number.isFinite(v) && v >= min && v <= max) ulozit(v); else i.value = mmT(hodnota); });
  return j ? [h('i', {}, '×'), i] : [i]; })));
export const seg = (popis, hodnota, moz, ulozit, znak = 'data-ref') => h('div', {trieda: 'rp-r rp-segr' + (typeof moz[0][1] === 'string' ? '' : ' rp-refr')}, popis ? h('span', {}, popis) : null, h('div', {trieda: 'rp-seg'}, moz.map(([k, n, nazov]) => h('button', {type: 'button', trieda: hodnota === k ? 'on' : '', [znak]: k, title: nazov || null, 'aria-label': nazov || null, onclick: () => ulozit(k)}, n))));
// rozdelenie kusa: vzdialenosť od začiatku (prázdne = v strede) a tlačidlo
export function rozdelenie(rozdel) {
  const i = h('input', {value: '', inputmode: 'numeric', placeholder: 'v strede', 'aria-label': 'rozdeliť vo vzdialenosti'}), potvrd = () => { const t = i.value.trim().replace(',', '.').replace(/\s/g, ''); if (!t) rozdel(null); else if (+t > 0) rozdel(+t); else i.value = ''; }; i.addEventListener('keydown', ev => { if (ev.key === 'Enter') potvrd(); ev.stopPropagation(); });
  return h('div', {trieda: 'rp-r rp-posun'}, h('span', {}, 'Rozdeliť v'), i, h('div', {trieda: 'rp-seg'}, h('button', {type: 'button', 'data-rozdel': '', title: 'rozdeliť', 'aria-label': 'rozdeliť', onclick: potvrd}, s('svg', {viewBox: '0 0 16 16', width: 14, height: 14, class: 'ik', 'aria-hidden': 'true'}, s('path', {d: 'M1.5 5.5h5v5h-5zM9.5 5.5h5v5h-5z', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.4, 'stroke-linejoin': 'round'})))));
}
// časť panelu: malý nadpis, voliteľne prepínač (zapnuté / vypnuté) vpravo
// po čom sa kreslí: tri malé ikony (os / ľavý / pravý líc alebo kraj), názov v bubline → voľby pre seg()
export const lica = (meno = 'líc') => [['os', 6, 'Os'], ['l', 2, 'Ľavý ' + meno], ['p', 10, 'Pravý ' + meno]].map(([k, y, n]) => [k, s('svg', {viewBox: '0 0 18 12', width: 18, height: 12, 'aria-hidden': 'true'}, s('rect', {x: 1, y: 2, width: 16, height: 8, fill: 'none', stroke: 'currentColor', 'stroke-opacity': 0.45}), s('line', {x1: 1, x2: 17, y1: y, y2: y, stroke: 'currentColor', 'stroke-width': 1.8})), n]);
export const cast = (nazov, prepinac = null) => {
  const p = prepinac && h('input', {type: 'checkbox', trieda: 'rp-prep', role: 'switch', 'aria-label': nazov, checked: prepinac.zap === true, 'data-prepinac': nazov, onchange: ev => prepinac.zmen(ev.target.checked)});
  if (p) p.indeterminate = prepinac.zap == null;      // pri výbere viacerých: niektoré áno, niektoré nie
  return h('div', {trieda: 'rp-sk'}, h('span', {}, nazov), p);
};
// deväť bodov prierezu 3 × 3: ktorý z nich je pri kurzore (model/bodVlozenia.js)
export const mriezkaBodu = (akt, vyber) => h('div', {trieda: 'rp-bod', role: 'group', 'aria-label': 'bod vloženia'}, [...BODY].sort((a, b) => a[0] - b[0]).map(([v, n]) => h('button', {type: 'button', trieda: v === akt ? 'on' : '', title: n, 'aria-label': n, 'data-bod': v, onclick: () => vyber(v)})));
export const riadokBodu = (o, daj) => h('div', {trieda: 'rp-r rp-rbod'}, h('span', {title: 'aj Shift + koliesko na ploche'}, 'Bod vloženia'), mriezkaBodu(o.bod == null ? STRED : o.bod, v => daj(p => { if (v === STRED) delete p.bod; else p.bod = v; })));
export const tlacidlo = (t, data, onclick) => h('button', {trieda: 'rp-zmaz rp-naviaz', type: 'button', [data]: '', onclick}, t), hodnota = (n, v) => h('div', {trieda: 'rp-r'}, h('span', {}, n), h('b', {trieda: 'rp-hodn'}, v));      // tlačidlo cez celú šírku · údaj len na čítanie
export const prepinac = (n, zap, zmen) => zap === null ? rozny(n, zmen) : h('label', {trieda: 'rp-r'}, h('span', {}, n), h('input', {type: 'checkbox', trieda: 'rp-prep rp-prep-r', role: 'switch', 'aria-label': n, checked: !!zap, onchange: ev => zmen(ev.target.checked)}));      // áno / nie na konci riadku
const rozny = (n, zmen) => { const r = prepinac(n, false, zmen); r.querySelector('input').indeterminate = true; return r; };
export const nadpis = (t, znacka) => h('div', {trieda: 'rp-h'}, h('b', {}, t), znacka ? ' ' : null, znacka ? h('span', {trieda: 'rp-zn'}, znacka) : null);
// zriedkavé voľby: odkaz ich rozbalí; stav platí pre všetky panely s tým istým kľúčom, kým je appka otvorená. Panel sa po kliknutí nakreslí znova (udalosť obnov)
const rozbalene = new Set();
export const dalsie = (kluc, riadky) => { const je = rozbalene.has(kluc); return [...(je ? riadky : []), h('button', {trieda: 'pk-odkaz rp-viac', type: 'button', 'data-dalsie': kluc, onclick: ev => { je ? rozbalene.delete(kluc) : rozbalene.add(kluc); const p = ev.target.closest('.rp'); if (p) p.dispatchEvent(new CustomEvent('obnov')); }}, je ? 'Menej' : 'Ďalšie nastavenia')]; };
export const spolocne = (L, f) => { const v = L.map(f); return v.every(x => x === v[0]) ? v[0] : null; };
