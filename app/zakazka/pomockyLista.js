// Pomôcky kreslenia v dolnej lište plochy aj výkresov: jedno tlačidlo, nad ním vyskakovacia lišta (prichytenie · orto · uhol), políčko s krokom uhla a pravým tlačidlom nastavenia. Voľby sú spoločné pre všetky priestory.
//   Časti ikony svietia podľa toho, čo je zapnuté (štvorček prichytenie, roh orto, oblúk uhol). Lišta sa zatvorí klikom mimo alebo Esc; klik na plochu pritom normálne kreslí.
// Vlastník: tento súbor; zvonka pomockyLista(kreslenie | undefined, {navyse: [tlačidlo…], krokVListe (false = políčko s krokom uhla je vo vyskakovacej lište)}) → {obal, krok, obnov(), zrus()}.
import {h, s} from '../spolocne/ui.js';
import {ikonaK} from '../spolocne/ikonyK.js';
import {oknoPomocok} from './nastaveniaPomocok.js';

const ikona = () => s('svg', {viewBox: '0 0 20 20', width: 19, height: 19, class: 'ik ik-pohlad', 'aria-hidden': 'true'}, s('path', {d: 'M5 3v12h12', 'data-cast': 'orto', stroke: '#3CC0B0'}), s('path', {d: 'M5 7.5A7.5 7.5 0 0 1 12.5 15', 'data-cast': 'uhol', stroke: '#E9B949'}), s('rect', {x: 2.5, y: 12.5, width: 5, height: 5, 'data-cast': 'prichytenie', fill: '#F2B33D', stroke: 'none'}));
const tl = (ikon, title, akcia, data = {}) => h('button', {type: 'button', title, 'aria-label': title, disabled: !akcia, onclick: akcia || null, ...data}, ikon);
const VOLBY = [['prichytenie', 'prichytenie – kurzor sa chytá na body prvkov'], ['orto', 'orto (F8) – kreslí len vodorovne a zvislo'], ['uhol', 'uhol – kreslí po krokoch, veľkosť kroku je v lište']];

export function pomockyLista(K, {navyse = [], krokVListe = true} = {}) {
  let okno = null; const nastavenia = ev => { ev.preventDefault(); if (!K) return; if (okno && okno.otvorene()) return okno.zavri(); otvor(false); okno = oknoPomocok(obal.parentNode, K); };
  const pomocka = ([k, nazov]) => { const b = tl(ikonaK(k), nazov + '; pravé tlačidlo = nastavenia', K ? () => K.nastav((_, P) => { P[k] = !P[k]; }) : null, {'data-pomocka': k}); b.addEventListener('contextmenu', nastavenia); return b; };
  const krok = h('input', {trieda: 'zd-krok', inputmode: 'numeric', title: 'krok uhla – napíš stupne; Enter potvrdí', 'aria-label': 'krok uhla', disabled: !K, onfocus: () => krok.select(), onkeydown: ev => { ev.stopPropagation(); if (ev.key === 'Enter') krok.blur(); }, onchange: () => { const v = Math.round(parseFloat(krok.value)); if (v > 0 && v <= 90) K.nastav((_, P) => { P.krok = v; }); else krok.value = K.pomocky.krok + '°'; }});
  const vysk = h('div', {trieda: 'zd-vysk', role: 'group', 'aria-label': 'pomôcky', hidden: true}, VOLBY.map(pomocka), navyse, krokVListe ? null : krok), hlavne = tl(ikona(), 'pomôcky – prichytenie, orto, uhol' + (navyse.length ? ', mriežka' : '') + '; pravé tlačidlo = nastavenia', () => otvor(vysk.hidden), {'data-pomocky': '', 'aria-haspopup': 'true'}); hlavne.addEventListener('contextmenu', nastavenia);
  const obal = h('div', {trieda: 'zd-obal'}, hlavne, vysk), mimo = ev => { if (!obal.contains(ev.target)) otvor(false); }, esc = ev => { if (ev.key === 'Escape') { ev.stopPropagation(); otvor(false); } };
  function otvor(on) { vysk.hidden = !on; hlavne.classList.toggle('on', on); hlavne.setAttribute('aria-expanded', String(on)); const f = on ? 'addEventListener' : 'removeEventListener'; document[f]('pointerdown', mimo, true); document[f]('keydown', esc, true); }
  return {obal, krok,
    obnov() { if (!K) return; vysk.querySelectorAll('[data-pomocka]').forEach(b => b.classList.toggle('on', !!K.pomocky[b.dataset.pomocka])); hlavne.querySelectorAll('[data-cast]').forEach(e => e.classList.toggle('nie', !K.pomocky[e.dataset.cast])); if (document.activeElement !== krok) krok.value = K.pomocky.krok + '°'; },
    zrus() { otvor(false); if (okno && okno.otvorene()) okno.zavri(); }};
}
