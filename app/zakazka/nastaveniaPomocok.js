// Nastavenia pomôcok kreslenia (21. 12. používateľ: „tieto ikony nemali mať nastavenia?“) – pravé tlačidlo alebo podržanie prsta na pomôcke v lište nástroja.
//   Na čo sa kurzor chytá (koncové body a rohy · stredy · na čiaru…) a krok uhla. Okno je nad pomôckami, tam, kde býva pravý panel; zatvorí sa klikom mimo alebo Esc. Voľby si pamätá počítač (skratky.js cez kreslenie.nastav).
// Vlastník: tento súbor; zvonka oknoPomocok(pomôcky v lište (prvok), kreslenie) → {zavri()}.
import {h, vymen} from '../spolocne/ui.js';
import {cast, pole} from './polia.js';
import {TYPY_PRICHYTENIA} from './prichytenie.js';

let otvorene = null;      // vždy najviac jedno
export function oknoPomocok(pri, K) {
  if (otvorene) otvorene.zavri(); const telo = h('div', {trieda: 'sklo rp pom-okno', role: 'dialog', 'aria-label': 'nastavenia pomôcok'});
  const prepinac = ([k, n]) => h('label', {trieda: 'rp-r'}, h('span', {}, n), h('input', {type: 'checkbox', trieda: 'rp-prep rp-prep-r', role: 'switch', 'aria-label': n, 'data-volba': k, checked: K.pomocky.typy[k], onchange: ev => K.nastav((_, Q) => { Q.typy[k] = ev.target.checked; })}));
  const kresli = () => vymen(telo, cast('Chytanie'), TYPY_PRICHYTENIA.map(prepinac), cast('Po uhloch'), pole('Krok', K.pomocky.krok, '°', v => K.nastav((_, Q) => { Q.krok = v; }), {min: 1, max: 90}));
  // klik v okne ho nechá; klik na plochu ho len zavrie (nekreslí)
  const mimo = ev => { if (telo.contains(ev.target)) return; zavri(); if (ev.target.tagName === 'CANVAS') ev.stopPropagation(); }, esc = ev => { if (ev.key === 'Escape') { ev.stopImmediatePropagation(); zavri(); } };
  function zavri() { telo.remove(); otvorene = null; document.removeEventListener('pointerdown', mimo, true); document.removeEventListener('keydown', esc, true); }
  kresli(); pri.closest('.listy').append(telo);
  document.addEventListener('pointerdown', mimo, true); document.addEventListener('keydown', esc, true);
  return otvorene = {zavri};
}
