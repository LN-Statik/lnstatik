// Políčko na písanie textu priamo v kresbe – rovnaké na ploche aj na výkrese: Enter = hotovo, Shift + Enter = ďalší riadok, Esc = zahodiť. Leží presne na texte a rastie s ním.
// Vlastník: tento súbor; zvonka pisanka({trieda, hodnota, napoveda, riadky (smie mať viac riadkov), zmena(text), hotovo(text), zahod()}) → {prvok, text(), poloz({x, y (px – účiarie prvého riadka), px (výška písma), sirka, uhol (rad, v smere hodín), stred?})}.
import {h} from './ui.js';
import {RIADOK} from './pismo.js';

const UCIARIE = 1.05;      // od horného okraja riadka po účiarie × písmo
export function pisanka({trieda, hodnota, napoveda = '', riadky = true, zmena, hotovo, zahod}) {
  const e = h('textarea', {trieda, 'aria-label': 'text', spellcheck: 'false', maxlength: 500, rows: 1, wrap: 'off', placeholder: napoveda}); e.value = hodnota;
  e.addEventListener('keydown', ev => { ev.stopPropagation(); if (ev.key === 'Escape') { ev.preventDefault(); zahod(); } else if (ev.key === 'Enter' && !(ev.shiftKey && riadky)) { ev.preventDefault(); hotovo(P.text()); } });
  e.addEventListener('input', () => { if (!riadky && /\n/.test(e.value)) e.value = e.value.replace(/\s*\n\s*/g, ' '); zmena(e.value); });      // vložený text s riadkami v jednoriadkovom poli
  const P = {prvok: e, text: () => e.value.split('\n').map(t => t.trimEnd()).join('\n').trim(),
    poloz({x, y, px, sirka, uhol = 0, stred = false}) { Object.assign(e.style, {fontSize: px + 'px', lineHeight: RIADOK, height: e.value.split('\n').length * px * RIADOK + 'px', width: sirka + 'px', left: x - (stred ? sirka / 2 : 0) + 'px', top: y - px * UCIARIE + 'px', transform: uhol ? `rotate(${uhol}rad)` : '', transformOrigin: (stred ? '50%' : '0') + ' ' + px * UCIARIE + 'px', textAlign: stred ? 'center' : 'left'}); }};
  return P;
}
