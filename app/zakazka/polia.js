// Riadky panelov (pravý panel, okno Rez): číslo, dvojica čísel, prepínač, nadpis časti – jeden vzhľad a jedno správanie všade.
// Vlastník: tento súbor; zvonka mmT, pole, poleTextu, dvojica, seg, cast, nadpis, tlacidlo(text, data-atribút, onclick), hodnota(názov, hodnota), prepinac(názov, zapnuté, zmen), spolocne(L, f) → spoločná hodnota alebo null (rôzne), dalsie(kľúč, riadky) → zriedkavé riadky schované za odkaz „Ďalšie nastavenia“.
import {h} from '../spolocne/ui.js';

export const mmT = v => v == null ? '' : String(Math.round(v));
// riadok s číslom: popis | pole (rovnaká šírka ako ostatné hodnoty); ulozit(v) dostane číslo (alebo null pri prázdnom, ak prazdne=true)
export const pole = (popis, hodnota, jednotka, ulozit, {prazdne = false, min = 1, max = 1e6, placeholder = ''} = {}) => {
  const i = h('input', {value: mmT(hodnota), inputmode: 'numeric', placeholder: hodnota == null ? (placeholder || 'rôzne') : '', 'aria-label': popis});
  i.addEventListener('keydown', ev => { if (ev.key === 'Enter') i.blur(); if (ev.key === 'Escape') { i.value = mmT(hodnota); i.blur(); } ev.stopPropagation(); });
  i.addEventListener('change', () => { const t = i.value.trim().replace(',', '.').replace(/\s/g, ''); if (!t && prazdne) return ulozit(null); const v = +t; if (Number.isFinite(v) && v >= min && v <= max) ulozit(v); else i.value = mmT(hodnota); });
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
export const seg = (popis, hodnota, moz, ulozit, znak = 'data-ref') => h('div', {trieda: 'rp-r rp-segr' + (typeof moz[0][1] === 'string' ? '' : ' rp-refr')}, h('span', {}, popis), h('div', {trieda: 'rp-seg'}, moz.map(([k, n, nazov]) => h('button', {type: 'button', trieda: hodnota === k ? 'on' : '', [znak]: k, title: nazov || null, 'aria-label': nazov || null, onclick: () => ulozit(k)}, n))));
// časť panelu: malý nadpis, voliteľne prepínač (zapnuté / vypnuté) vpravo
export const cast = (nazov, prepinac = null) => {
  const p = prepinac && h('input', {type: 'checkbox', trieda: 'rp-prep', role: 'switch', 'aria-label': nazov, checked: prepinac.zap === true, 'data-prepinac': nazov, onchange: ev => prepinac.zmen(ev.target.checked)});
  if (p) p.indeterminate = prepinac.zap == null;      // pri výbere viacerých: niektoré áno, niektoré nie
  return h('div', {trieda: 'rp-sk'}, h('span', {}, nazov), p);
};
export const tlacidlo = (t, data, onclick) => h('button', {trieda: 'rp-zmaz rp-naviaz', type: 'button', [data]: '', onclick}, t), hodnota = (n, v) => h('div', {trieda: 'rp-r'}, h('span', {}, n), h('b', {trieda: 'rp-hodn'}, v));      // tlačidlo cez celú šírku · údaj len na čítanie
export const prepinac = (n, zap, zmen) => zap === null ? rozny(n, zmen) : h('label', {trieda: 'rp-r'}, h('span', {}, n), h('input', {type: 'checkbox', trieda: 'rp-prep rp-prep-r', role: 'switch', 'aria-label': n, checked: !!zap, onchange: ev => zmen(ev.target.checked)}));      // áno / nie na konci riadku
const rozny = (n, zmen) => { const r = prepinac(n, false, zmen); r.querySelector('input').indeterminate = true; return r; };
export const nadpis = (t, znacka) => h('div', {trieda: 'rp-h'}, h('b', {}, t), znacka ? ' ' : null, znacka ? h('span', {trieda: 'rp-zn'}, znacka) : null);
// zriedkavé voľby: odkaz ich rozbalí; stav platí pre všetky panely s tým istým kľúčom, kým je appka otvorená. Panel sa po kliknutí nakreslí znova (udalosť obnov)
const rozbalene = new Set();
export const dalsie = (kluc, riadky) => { const je = rozbalene.has(kluc); return [...(je ? riadky : []), h('button', {trieda: 'pk-odkaz rp-viac', type: 'button', 'data-dalsie': kluc, onclick: ev => { je ? rozbalene.delete(kluc) : rozbalene.add(kluc); const p = ev.target.closest('.rp'); if (p) p.dispatchEvent(new CustomEvent('obnov')); }}, je ? 'Menej' : 'Ďalšie nastavenia')]; };
export const spolocne = (L, f) => { const v = L.map(f); return v.every(x => x === v[0]) ? v[0] : null; };
