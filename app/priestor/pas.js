// Ľavý pás (25. 12. používateľ poslal obrázok s pásom pri ľavom okraji – „mala ti hovoriť, kam aké ikony“; farby a pocit sú podľa matných telefónov, nie z neho).
//   Hore znak, pod ním domov, oznámenia, prehľad a správy, dole celá obrazovka, tmavý / svetlý vzhľad, nastavenia a oko. Pás je rovná matná plocha v odtieni priestoru, bez obrysu, tieňa a zakrivenia; farbu má len zapnutá ikona.
//   Políčka sú rovnako veľké a nikdy sa nepohnú; pri prepnutí sa presunie len bordový krúžok pod ikonou. Názov sa ukáže vedľa pásu, keď je na ikone kurzor; po ťuknutí prstom alebo perom sa ukáže len na chvíľu.
// Vlastník: tento súbor; zvonka pas({naSiet(on), naVzhlad()}) → prvok.
import {h, logo} from '../spolocne/ui.js';
import {ikona} from './ikony.js';

const HORE = [['domov', 'Domov'], ['oznamenia', 'Oznámenia'], ['prehlad', 'Prehľad'], ['spravy', 'Správy']], DOLE = [['nastavenia', 'Nastavenia']], VSETKY = [...HORE, ...DOLE];
const miesto = i => i < HORE.length ? `calc(var(--hore) + ${i + 1} * var(--pas))` : 'calc(100% - var(--dole) - 2 * var(--pas))';      // znak je nad nimi, oko pod nimi

export function pas({naSiet, naVzhlad}) {
  const svetlo = h('i', {trieda: 'pas-svetlo'}), T = {}, tlacidlo = (k, nazov, onclick) => {
    const b = h('button', {type: 'button', 'data-pas': k, 'aria-label': nazov, onclick, onpointerenter: ev => b.classList.toggle('nad', ev.pointerType !== 'touch'), onpointerleave: () => b.classList.remove('nad'),
      onpointerup: ev => b.classList.toggle('tuk', ev.pointerType !== 'mouse'), onanimationend: () => b.classList.remove('tuk')}, ikona(k), h('span', {}, nazov)); return b;
  };
  function vyber(k) { VSETKY.forEach(([x], i) => { if (x === k) { T[x].setAttribute('aria-current', 'true'); svetlo.style.top = miesto(i); } else T[x].removeAttribute('aria-current'); }); }
  for (const [k, n] of VSETKY) T[k] = tlacidlo(k, n, () => vyber(k));
  const oko = tlacidlo('oko', 'Sieť', () => { const on = oko.getAttribute('aria-pressed') !== 'true'; oko.setAttribute('aria-pressed', on); naSiet(on); }); oko.setAttribute('aria-pressed', 'true');
  // celá obrazovka: tlačidlo je len tam, kde ju prehliadač dovolí (webkit… = tablet)
  const d = document, e = d.documentElement, je = () => !!(d.fullscreenElement || d.webkitFullscreenElement), cela = (d.fullscreenEnabled || d.webkitFullscreenEnabled) && tlacidlo('obrazovka', 'Celá obrazovka', () => { const p = je() ? (d.exitFullscreen || d.webkitExitFullscreen).call(d) : (e.requestFullscreen || e.webkitRequestFullscreen).call(e); if (p) p.catch(() => {}); });
  if (cela) for (const t of ['fullscreenchange', 'webkitfullscreenchange']) d.addEventListener(t, () => { cela.setAttribute('aria-pressed', je()); prvok.toggleAttribute('data-tablet-krizik', je() && 'ongesturestart' in window && navigator.maxTouchPoints > 1); });
  vyber('domov');
  const prvok = h('nav', {trieda: 'pas', 'aria-label': 'Ľavý pás'}, svetlo, h('div', {trieda: 'pas-znak'}, logo(20)), HORE.map(([k]) => T[k]), h('i', {trieda: 'pas-medzera'}), cela, tlacidlo('vzhlad', 'Tmavý / svetlý', naVzhlad), DOLE.map(([k]) => T[k]), oko);
  return prvok;
}
