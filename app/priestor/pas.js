// Ľavý pás (25. 12. používateľ poslal obrázok s pásom pri ľavom okraji – „mala ti hovoriť, kam aké ikony“; farby a pocit sú podľa matných telefónov, nie z neho).
//   Hore znak, pod ním domov, oznámenia, prehľad a správy, dole nastavenia a oko. Pás je rovná matná plocha v odtieni priestoru, bez obrysu, tieňa a zakrivenia; farbu má len zapnutá ikona.
//   Políčka sú rovnako veľké a nikdy sa nepohnú; pri prepnutí sa presunie len svetlo pod ikonou. Názov sa ukáže vedľa pásu, keď je na ikone kurzor; po ťuknutí prstom alebo perom sa ukáže len na chvíľu.
// Vlastník: tento súbor; zvonka pas({naSiet(on)}) → prvok.
import {h, logo} from '../spolocne/ui.js';
import {ikona} from './ikony.js';

const HORE = [['domov', 'Domov'], ['oznamenia', 'Oznámenia'], ['prehlad', 'Prehľad'], ['spravy', 'Správy']], DOLE = [['nastavenia', 'Nastavenia']], VSETKY = [...HORE, ...DOLE];
const miesto = i => i < HORE.length ? `calc(var(--hore) + ${i + 1} * var(--pas))` : 'calc(100% - var(--dole) - 2 * var(--pas))';      // znak je nad nimi, oko pod nimi

export function pas({naSiet}) {
  const svetlo = h('i', {trieda: 'pas-svetlo'}), T = {}, tlacidlo = (k, nazov, onclick) => {
    const b = h('button', {type: 'button', 'data-pas': k, 'aria-label': nazov, onclick, onpointerenter: ev => b.classList.toggle('nad', ev.pointerType !== 'touch'), onpointerleave: () => b.classList.remove('nad'),
      onpointerup: ev => b.classList.toggle('tuk', ev.pointerType !== 'mouse'), onanimationend: () => b.classList.remove('tuk')}, ikona(k), h('span', {}, nazov)); return b;
  };
  function vyber(k) { VSETKY.forEach(([x], i) => { if (x === k) { T[x].setAttribute('aria-current', 'true'); svetlo.style.top = miesto(i); } else T[x].removeAttribute('aria-current'); }); }
  for (const [k, n] of VSETKY) T[k] = tlacidlo(k, n, () => vyber(k));
  const oko = tlacidlo('oko', 'Sieť', () => { const on = oko.getAttribute('aria-pressed') !== 'true'; oko.setAttribute('aria-pressed', on); naSiet(on); }); oko.setAttribute('aria-pressed', 'true');
  vyber('domov');
  return h('nav', {trieda: 'pas', 'aria-label': 'Ľavý pás'}, svetlo, h('div', {trieda: 'pas-znak'}, logo(16)), HORE.map(([k]) => T[k]), h('i', {trieda: 'pas-medzera'}), DOLE.map(([k]) => T[k]), oko);
}
