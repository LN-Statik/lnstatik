// Horná lišta zákazky – vzhľad ako v starej appke. Vlastník: tento súbor; zvonka len lista({…}) → {prvok, pohlad(k), rez(značka), ohlasenie(n), zrus()}.
// Funguje: logo (menu Odhlásiť sa) · Správca projektu (ikona + číslo projektu) · 2D / 3D · panely · späť / dopredu · obnoviť · celá obrazovka · koliesko (správca).
// Panely otvárajú okno (panel.js) – zatiaľ s „Pripravujeme“. Ktorý panel je otvorený a čo robí späť / dopredu, určuje zakazka.js.
import {h, s} from '../spolocne/ui.js';
import {logoMenu, roh, tlacidlo} from '../spolocne/roh.js';

export const PANELY = [[['projekt', 'Projekt'], ['prvky', 'Prvky'], ['prierezy', 'Prierezy'], ['stavy', 'Zaťažovacie stavy'], ['kombinacie', 'Kombinácie']], [['spoje', 'Spoje'], ['sklad', 'Sklad'], ['protokoly', 'Protokoly']], [['tlac', 'Tlač']]];
const ik = (d) => s('svg', {viewBox: '0 0 24 24', width: 17, height: 17, class: 'ik', 'aria-hidden': 'true'}, s('path', {d}));
const ikStatika = () => s('svg', {viewBox: '0 0 16 14', width: 16, height: 14, class: 'ik ik-tenka', 'aria-hidden': 'true'}, s('path', {d: 'M1.5 11.5L8 2.5l6.5 9z'}), s('path', {d: 'M4.7 7L8 11.5 11.3 7'}),
  ...[[8, 2.5], [1.5, 11.5], [14.5, 11.5]].map(([cx, cy]) => s('circle', {cx, cy, r: 1.1, class: 'bod'})));
const ikSpravca = () => s('svg', {viewBox: '0 0 20 20', width: 18, height: 18, class: 'ik zl-zk-ik', 'aria-hidden': 'true'}, s('path', {d: 'M2.5 5.5a1 1 0 0 1 1-1h4l1.6 1.8h7.4a1 1 0 0 1 1 1v8.2a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1z'}), s('path', {d: 'M6 10.5h8M6 13h5'}));
const ikTlac = () => s('svg', {viewBox: '0 0 16 16', width: 16, height: 16, class: 'ik ik-tenka', 'aria-hidden': 'true'}, s('path', {d: 'M4 1.8h5.5L12.5 5v9.2H4zM9.5 1.8V5h3', class: 'siva'}), s('path', {d: 'M8.2 7.5v4.5M6.4 10.3l1.8 1.8 1.8-1.8', class: 'vino'}));

export function lista({cislo, spravca, naPohlad, naPanel, naSpat, naDopredu, naSpravcu, naOdhlasenie}) {
  const LM = logoMenu({naOdhlasenie});
  // 2D / 3D – posuvný ukazovateľ pod aktívnym
  const b2 = h('button', {type: 'button', title: '2D – pohľad zhora', onclick: () => naPohlad('2d')}, '2D');
  const b3 = h('button', {type: 'button', title: '3D – priestor', 'aria-label': '3D', onclick: () => naPohlad('3d')}, ikStatika());
  const seg = h('div', {trieda: 'zl-seg'}, b2, b3);
  const rez = h('span', {trieda: 'zl-rez', hidden: true});      // značka otvoreného rezu (V1) – zmizne prepnutím na 2D / 3D
  const tl = ([k, n]) => k === 'tlac' ? h('button', {trieda: 'zl-p zl-tlac', type: 'button', 'data-panel': k, title: n, 'aria-label': n, onclick: () => naPanel(k)}, ikTlac())
    : h('button', {trieda: 'zl-p', type: 'button', 'data-panel': k, onclick: () => naPanel(k)}, n);
  const panely = h('nav', {trieda: 'zl-stred'}, PANELY.map((sk, i) => [i ? h('i', {trieda: 'zl-odd'}) : null, sk.map(tl)]));
  const bSpat = tlacidlo(ik('M8 6L4 10l4 4M4 10h10a5 5 0 0 1 0 10h-3'), 'späť (Ctrl + Z)', () => naSpat()), bDopredu = tlacidlo(ik('M16 6l4 4-4 4M20 10H10a5 5 0 0 0 0 10h3'), 'dopredu (Ctrl + Y)', () => naDopredu());
  const R = roh({spravca, pred: [bSpat, bDopredu]});

  const zk = h('button', {trieda: 'zl-zk', type: 'button', title: 'Správca projektu', onclick: naSpravcu}, ikSpravca(), cislo ? h('span', {}, cislo) : null);      // bez projektu len ikona (lišta sa nesmie prekrývať s panelmi)
  const prvok = h('header', {trieda: 'zl'}, h('div', {trieda: 'zl-vlavo'}, LM.prvok, h('nav', {trieda: 'zl-taby'}, zk, seg, rez)), panely, R.prvok);      /* tri stĺpce: panely presne v strede lišty */
  return {
    prvok,
    pohlad(k) { b2.classList.toggle('on', k === '2d'); b3.classList.toggle('on', k === '3d'); seg.classList.toggle('tri', k === '3d'); seg.classList.toggle('ziadny', !k); },      // null = otvorený rez
    rez(z) { rez.hidden = !z; rez.textContent = z || ''; rez.title = z ? 'Rez ' + z + ' – späť prepnutím na 2D alebo 3D' : ''; },
    projekt(p) { zk.title = 'Správca projektu – ' + [p.cislo, p.nazov].filter(Boolean).join(' · '); },      // otvorený súbor projektu
    spravca(on) { zk.classList.toggle('on', !!on); },      // Správca je otvorený
    panel(k) { panely.querySelectorAll('[data-panel]').forEach(b => b.classList.toggle('on', b.dataset.panel === k)); },      // zvýraznenie otvoreného panela
    historia({spat, dopredu}) { bSpat.disabled = !spat; bDopredu.disabled = !dopredu; },      // dá sa ísť späť / dopredu
    ohlasenie: R.ohlasenie,
    zrus: LM.zrus,
  };
}
