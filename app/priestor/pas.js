// Ľavý pás (25. 12. používateľ poslal obrázok s pásom pri ľavom okraji – „mala ti hovoriť, kam aké ikony“; farby a pocit sú podľa matných telefónov, nie z neho).
//   Hore znak, pod ním domov, oznámenia, prehľad a správy, odspodu celá obrazovka, nastavenia, tmavý / svetlý vzhľad a mriežka; ikony sú pri sebe, len pod znakom je väčšia medzera. Pás je rovná matná plocha v odtieni priestoru, bez obrysu, tieňa a zakrivenia; farbu má len zapnutá ikona.
//   Políčka sú rovnako veľké a nikdy sa nepohnú; pri prepnutí sa presunie len bordový krúžok pod ikonou. Názov sa ukáže vedľa pásu, keď je na ikone kurzor; po ťuknutí prstom alebo perom sa ukáže len na chvíľu.
// Vlastník: tento súbor; zvonka pas({naSiet(on), naVzhlad()}) → prvok.
import {h, logo} from '../spolocne/ui.js';
import {ikona} from './ikony.js';

const HORE = [['domov', 'Domov'], ['oznamenia', 'Oznámenia'], ['prehlad', 'Prehľad'], ['spravy', 'Správy']], VSETKY = [...HORE, ['nastavenia', 'Nastavenia']];

export function pas({naSiet, naVzhlad}) {
  const svetlo = h('i', {trieda: 'pas-svetlo'}), T = {}, tlacidlo = (k, nazov, onclick) => {
    const b = h('button', {type: 'button', 'data-pas': k, 'aria-label': nazov, onclick, onpointerenter: ev => b.classList.toggle('nad', ev.pointerType !== 'touch'), onpointerleave: () => b.classList.remove('nad'),
      onpointerup: ev => b.classList.toggle('tuk', ev.pointerType !== 'mouse'), onanimationend: () => b.classList.remove('tuk')}, ikona(k), h('span', {}, nazov)); return b;
  };
  function vyber(k) { VSETKY.forEach(([x], i) => { if (x === k) { T[x].setAttribute('aria-current', 'true'); svetlo.style.top = i < HORE.length ? `calc(var(--hore) + var(--pas) + var(--okraj) + ${i} * var(--kus))` : `calc(100% - var(--dole) - var(--okraj) - ${cela ? 2 : 1} * var(--kus))`; } else T[x].removeAttribute('aria-current'); }); }
  for (const [k, n] of VSETKY) T[k] = tlacidlo(k, n, () => vyber(k));
  const mriezka = tlacidlo('mriezka', 'Mriežka', () => { const on = mriezka.getAttribute('aria-pressed') !== 'true'; mriezka.setAttribute('aria-pressed', on); naSiet(on); }); mriezka.setAttribute('aria-pressed', 'true');
  // celá obrazovka: tlačidlo je len tam, kde ju prehliadač dovolí (webkit… = tablet)
  const d = document, e = d.documentElement, je = () => !!(d.fullscreenElement || d.webkitFullscreenElement), cela = (d.fullscreenEnabled || d.webkitFullscreenEnabled) && tlacidlo('obrazovka', 'Celá obrazovka', () => { const p = je() ? (d.exitFullscreen || d.webkitExitFullscreen).call(d) : (e.requestFullscreen || e.webkitRequestFullscreen).call(e); if (p) p.catch(() => {}); });
  if (cela) for (const t of ['fullscreenchange', 'webkitfullscreenchange']) d.addEventListener(t, () => { cela.setAttribute('aria-pressed', je()); prvok.toggleAttribute('data-tablet-krizik', je() && 'ongesturestart' in window && navigator.maxTouchPoints > 1); });
  vyber('domov');
  const prvok = h('nav', {trieda: 'pas', 'aria-label': 'Ľavý pás'}, svetlo, h('div', {trieda: 'pas-znak'}, logo(20)), HORE.map(([k]) => T[k]), h('i', {trieda: 'pas-medzera'}), mriezka, tlacidlo('vzhlad', 'Tmavý / svetlý', naVzhlad), T.nastavenia, cela);
  return prvok;
}
