// Riadky panelov (pravý panel, okno Rez): číslo, dvojica čísel, prepínač, nadpis časti – jeden vzhľad a jedno správanie všade.
//   Každý riadok je buď parameter (pravý panel), alebo úprava – tou sa prvok kreslí a modeluje: rozmer, posun, natočenie, za čo sa drží, rozdelenie, zmazanie (26. 12. 11:52 „teda dole modelovanie, kreslenie, upravovanie.. a vpravo budú podrobné nastavenia, povedzme ako keby pre BIM“). Úpravu označí dole(riadok) a ukáže sa v spodnom paneli.
// Vlastník: tento súbor; zvonka dole(riadok, co?) → ten istý riadok, upravy(…riadky) → zoznam označených (co = čo nahradí lišta sama: 'druh' | 'miera' | 'drz'; 'viac' = zriedkavé; 'zmaz' = zmazanie; null = patrí doprava), roztried(riadky, {druh?, miera?, drz? (má ich už lišta sama), zmiesane? (rôzne druhy prvkov)}) → {dole: [riadok…], vpravo: [riadok…]}, mmT, pole, poleTextu, dvojica, seg (popis '' = bez popisu), lica(meno?) (voľby os / ľavý / pravý s ikonami), cast, nadpis(názov, značka?, vedľa?, kratší názov do spodného panela?), tlacidlo(text, data-atribút, onclick, ikona?), mriezkaBodu(akt, vyber(bod)) a riadokBodu(voľby, daj(fn)) (bod vloženia stĺpa a pätky), rozdelenie(rozdel(mm od začiatku | null = v strede)) → riadok „Rozdeliť v“, hodnota(názov, hodnota), prepinac(názov, zapnuté, zmen), spolocne(L, f) → spoločná hodnota alebo null (rôzne), dalsie(kľúč, riadky) → zriedkavé riadky schované za odkaz „Ďalšie nastavenia“.
import {h, s} from '../spolocne/ui.js';
import {BODY, STRED} from '../model/bodVlozenia.js';

export const dole = (e, co = 'uprava') => { if (e) e.dole = co; return e; }, upravy = (...R) => R.flat(Infinity).filter(Boolean).map(e => dole(e));
// druh si pri kreslení vyberie lišta, pri hotovom prvku je to jeho parameter; pri zmiešanom výbere ostane všetko pod nadpismi vpravo, dole len zmazanie; nadpis časti, v ktorej vpravo nič neostalo, zmizne a dole nadpisy nie sú
export function roztried(riadky, {zmiesane = false, ...ma} = {}) {
  const kam = e => !e.dole || e.dole === 'druh' && !ma.druh || zmiesane && e.dole !== 'zmaz' ? 'vpravo' : ma[e.dole] ? null : 'dole', R = riadky.flat(Infinity).filter(Boolean), V = R.filter(e => kam(e) === 'vpravo');
  const jeNadpis = e => e.classList.contains('rp-sk'), prazdny = (e, i) => jeNadpis(e) && !e.prep && (!V[i + 1] || jeNadpis(V[i + 1])); return {dole: R.filter(e => kam(e) === 'dole' && !(jeNadpis(e) && !e.prep)), vpravo: V.filter((e, i) => !prazdny(e, i))};
}
export const mmT = v => v == null ? '' : Math.round(v).toLocaleString('sk-SK');      // 12 700 – ako na ploche a na ukážke
// riadok s číslom: popis | pole (rovnaká šírka ako ostatné hodnoty); ulozit(v) dostane číslo (alebo null pri prázdnom, ak prazdne=true); des = počet desatinných miest
export const pole = (popis, hodnota, jednotka, ulozit, {prazdne = false, min = 1, max = 1e6, placeholder = '', des = 0} = {}) => {
  const teraz = des && hodnota != null ? hodnota.toFixed(des).replace('.', ',') : mmT(hodnota), i = h('input', {value: teraz, inputmode: 'numeric', placeholder: hodnota == null ? (placeholder || 'rôzne') : '', 'aria-label': popis});
  i.addEventListener('keydown', ev => { if (ev.key === 'Enter') i.blur(); if (ev.key === 'Escape') { i.value = teraz; i.blur(); } ev.stopPropagation(); });
  i.addEventListener('change', () => { const t = i.value.trim().replace(',', '.').replace(/\s/g, ''); if (!t && prazdne) return ulozit(null); const v = +t; if (!(t && Number.isFinite(v) && v >= min && v <= max) || ulozit(v) === false) i.value = teraz; });      // false = číslo tu nejde
  return h('label', {trieda: 'rp-r'}, h('span', {}, popis), jednotka && jednotka !== 'mm' ? h('div', {trieda: 'rp-dv'}, i, h('i', {}, jednotka)) : i);      // mm sa nepíše (jednotka appky), iné jednotky (°) v poli
};
// riadok s textom: ulozit(text) → false = nezmysel, pole sa vráti
export const poleTextu = (popis, hodnota, ulozit, placeholder = null) => {
  const i = h('input', {value: hodnota, placeholder, 'aria-label': popis, spellcheck: false, autocomplete: 'off'}); i.addEventListener('keydown', ev => { if (ev.key === 'Enter') i.blur(); if (ev.key === 'Escape') { i.value = hodnota; i.blur(); } ev.stopPropagation(); });
  i.addEventListener('change', () => { if (!ulozit(i.value.trim())) i.value = hodnota; }); return h('label', {trieda: 'rp-r'}, h('span', {}, popis), i);
};
// dve čísla, ktoré patria k sebe, v jednom poli: popis | a × b (Tab skočí na druhé)
export const dvojica = (popis, polia) => h('div', {trieda: 'rp-r'}, h('span', {}, popis), h('div', {trieda: 'rp-dv'}, ...polia.flatMap(([meno, hodnota, ulozit, {prazdne = false, min = 1, max = 1e6, placeholder = ''} = {}], j) => {
  const i = h('input', {value: mmT(hodnota), inputmode: 'numeric', placeholder: hodnota == null ? (placeholder || '–') : '', 'aria-label': meno});
  i.addEventListener('keydown', ev => { if (ev.key === 'Enter') i.blur(); if (ev.key === 'Escape') { i.value = mmT(hodnota); i.blur(); } ev.stopPropagation(); });
  i.addEventListener('change', () => { const t = i.value.trim().replace(',', '.').replace(/\s/g, ''); if (!t && prazdne) return ulozit(null); const v = +t; if (Number.isFinite(v) && v >= min && v <= max) ulozit(v); else i.value = mmT(hodnota); });
  return j ? [h('i', {}, '×'), i] : [i]; })));
export const seg = (popis, hodnota, moz, ulozit, znak = 'data-ref') => h('div', {trieda: 'rp-r rp-segr' + (typeof moz[0][1] === 'string' ? '' : ' rp-refr')}, popis ? h('span', {}, popis) : null, h('div', {trieda: 'rp-seg'}, moz.map(([k, n, nazov]) => h('button', {type: 'button', trieda: hodnota === k ? 'on' : '', [znak]: k, 'data-t': typeof n === 'string' ? n : null, title: nazov || null, 'aria-label': nazov || null, onclick: () => ulozit(k)}, n))));
// rozdelenie kusa: vzdialenosť od začiatku (prázdne = v strede) a tlačidlo
export function rozdelenie(rozdel) {
  const i = h('input', {value: '', inputmode: 'numeric', placeholder: 'v strede', 'aria-label': 'rozdeliť vo vzdialenosti'}), potvrd = () => { const t = i.value.trim().replace(',', '.').replace(/\s/g, ''); if (!t) rozdel(null); else if (+t > 0) rozdel(+t); else i.value = ''; }; i.addEventListener('keydown', ev => { if (ev.key === 'Enter') potvrd(); ev.stopPropagation(); });
  return dole(h('div', {trieda: 'rp-r rp-posun'}, h('span', {}, 'Rozdeliť v'), i, h('div', {trieda: 'rp-seg'}, h('button', {type: 'button', 'data-rozdel': '', title: 'rozdeliť', 'aria-label': 'rozdeliť', onclick: potvrd}, s('svg', {viewBox: '0 0 16 16', width: 14, height: 14, class: 'ik', 'aria-hidden': 'true'}, s('path', {d: 'M1.5 5.5h5v5h-5zM9.5 5.5h5v5h-5z', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.4, 'stroke-linejoin': 'round'}))))));
}
// časť panelu: malý nadpis, voliteľne prepínač (zapnuté / vypnuté) vpravo
// po čom sa kreslí: tri malé ikony (os / ľavý / pravý líc alebo kraj), názov v bubline → voľby pre seg()
export const lica = (meno = 'líc') => [['os', 6, 'Os'], ['l', 2, 'Ľavý ' + meno], ['p', 10, 'Pravý ' + meno]].map(([k, y, n]) => [k, s('svg', {viewBox: '0 0 18 12', width: 18, height: 12, 'aria-hidden': 'true'}, s('rect', {x: 1, y: 2, width: 16, height: 8, fill: 'none', stroke: 'currentColor', 'stroke-opacity': 0.45}), s('line', {x1: 1, x2: 17, y1: y, y2: y, stroke: 'currentColor', 'stroke-width': 1.8})), n]);
export const cast = (nazov, prepinac = null) => {
  const p = prepinac && h('input', {type: 'checkbox', trieda: 'rp-prep', role: 'switch', 'aria-label': nazov, checked: prepinac.zap === true, 'data-prepinac': nazov, onchange: ev => prepinac.zmen(ev.target.checked)});
  if (p) p.indeterminate = prepinac.zap == null;      // pri výbere viacerých: niektoré áno, niektoré nie
  return Object.assign(h('div', {trieda: 'rp-sk'}, h('span', {}, nazov), p), {nazov, prep: p, text: prepinac && prepinac.text});      // údaje pre kartu prvku (kartaPrvku.js); text = rozmer zapnutej súčasti
};
// deväť bodov prierezu 3 × 3: ktorý z nich je pri kurzore (model/bodVlozenia.js)
export const mriezkaBodu = (akt, vyber) => h('div', {trieda: 'rp-bod', role: 'group', 'aria-label': 'bod vloženia'}, [...BODY].sort((a, b) => a[0] - b[0]).map(([v, n]) => h('button', {type: 'button', trieda: v === akt ? 'on' : '', title: n, 'aria-label': n, 'data-bod': v, onclick: () => vyber(v)})));
export const riadokBodu = (o, daj) => dole(h('div', {trieda: 'rp-r rp-rbod'}, h('span', {title: 'aj Shift + koliesko na ploche'}, 'Bod vloženia'), mriezkaBodu(o.bod == null ? STRED : o.bod, v => daj(p => { if (v === STRED) delete p.bod; else p.bod = v; }))), 'drz');
export const tlacidlo = (t, data, onclick, ikona = null) => h('button', {trieda: 'rp-zmaz rp-naviaz', type: 'button', [data]: '', onclick}, ikona, t), hodnota = (n, v) => h('div', {trieda: 'rp-r'}, h('span', {}, n), h('b', {trieda: 'rp-hodn'}, v));      // tlačidlo cez celú šírku · údaj len na čítanie
export const prepinac = (n, zap, zmen) => zap === null ? rozny(n, zmen) : h('label', {trieda: 'rp-r'}, h('span', {}, n), h('input', {type: 'checkbox', trieda: 'rp-prep rp-prep-r', role: 'switch', 'aria-label': n, checked: !!zap, onchange: ev => zmen(ev.target.checked)}));      // áno / nie na konci riadku
const rozny = (n, zmen) => { const r = prepinac(n, false, zmen); r.querySelector('input').indeterminate = true; return r; };
export const nadpis = (t, znacka, vedla, kratko = t) => Object.assign(h('div', {trieda: 'rp-h'}, h('b', {}, t), znacka ? ' ' : null, znacka ? h('span', {trieda: 'rp-zn'}, znacka) : null, vedla ? h('i', {}, vedla) : null), {meno: [kratko, znacka]});      // meno = kratšie pre spodný panel
// zriedkavé voľby: odkaz ich rozbalí; stav platí pre všetky panely s tým istým kľúčom, kým je appka otvorená. Panel sa po kliknutí nakreslí znova (udalosť obnov)
const rozbalene = new Set();
export const dalsie = (kluc, riadky) => { const je = rozbalene.has(kluc); return [...(je ? riadky : []), h('button', {trieda: 'pk-odkaz rp-viac', type: 'button', 'data-dalsie': kluc, onclick: ev => { je ? rozbalene.delete(kluc) : rozbalene.add(kluc); const p = ev.target.closest('.rp'); if (p) p.dispatchEvent(new CustomEvent('obnov')); }}, je ? 'Menej' : 'Ďalšie nastavenia')]; };
export const spolocne = (L, f) => { const v = L.map(f); return v.every(x => x === v[0]) ? v[0] : null; };
