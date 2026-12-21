// Dolná lišta zákazky – tri ostrovčeky v strede dole (ako v starej appke):
//   nástroje: Výber | Stena · Stĺp · Prút · Väzník · Strešná rovina | podlažie · len toto podlažie | Posunúť · Úpravy
//   pomôcky:  Čiara · Kóta · Meranie | prichytenie · orto · uhol (krok °); pravé tlačidlo na nich = nastavenia pomôcok
//   pohľad:   mriežka · zobrazenie prvkov · celý pohľad
// Bez súboru projektu (.lns) sa kresliť nedá – nástroje sú vypnuté. Čo ešte nie je, je vypnuté s popisom „pripravujeme“.
// Vlastník: tento súbor; zvonka dolnaLista({naMriezku, naCelyPohlad, kreslenie, stav, zobrazenie}) → {prvok, mriezka(on)}.
import {h, s} from '../spolocne/ui.js';
import {ikonaK} from '../spolocne/ikonyK.js';
import {oknoPomocok} from './nastaveniaPomocok.js';

const svg = (...d) => s('svg', {viewBox: '0 0 20 20', width: 19, height: 19, class: 'ik ik-pohlad', 'aria-hidden': 'true'}, ...d);
const IK = {
  mriezka: () => svg(s('path', {d: 'M3 3h14v14H3z', class: 'siet-vypln'}), s('path', {d: 'M3 3h14v14H3zM3 8h14M3 13h14M8 3v14M13 3v14', class: 'siet'})),
  zobrazenie: () => svg(s('path', {d: 'M2.5 15.5 8.5 4.5h3l6 11z', class: 'drevo-vypln'}), s('path', {d: 'M2.5 15.5 8.5 4.5h3l6 11zM6 15.5l4-7 4 7', class: 'drevo'})),
  celyPohlad: () => svg(s('path', {d: 'M3 7.5V3h4.5M12.5 3H17v4.5M17 12.5V17h-4.5M7.5 17H3v-4.5'}), s('rect', {x: 7, y: 7, width: 6, height: 6, rx: 1, class: 'modry'})),
};
const PRIPRAVUJEME = ' – pripravujeme', BEZ_PROJEKTU = 'Kresliť sa dá v projekte LNStatik (.lns) – vytvor ho v Zákazkách: Nový projekt';
const tl = (ikon, title, akcia, data = {}) => h('button', Object.assign({type: 'button', title, 'aria-label': title, disabled: !akcia, onclick: akcia || null}, data), ikon);
const odd = () => h('i', {trieda: 'zd-odd'});

export function dolnaLista({naMriezku, naCelyPohlad, kreslenie: K, stav: S, zobrazenie: Z}) {
  const bM = tl(IK.mriezka(), 'mriežka – zapnúť / vypnúť', () => naMriezku(!bM.classList.contains('on')));
  const pohlad = h('div', {trieda: 'zd-ostrov'}, bM, tl(IK.zobrazenie(), 'zobrazenie prvkov – rezivo / čiary' + PRIPRAVUJEME), tl(IK.celyPohlad(), 'celý pohľad', naCelyPohlad));
  const n = (k, ik, nazov) => tl(ikonaK(ik), K ? nazov : BEZ_PROJEKTU, K ? () => K.nastroj(K.aktivny() === k && k !== 'vyber' ? 'vyber' : k) : null, {'data-nastroj': k});
  const pr = (ik, nazov) => tl(ikonaK(ik), nazov + PRIPRAVUJEME);
  const pod = h('select', {trieda: 'zd-pod', title: 'podlažie – nové prvky sa kreslia doň', 'aria-label': 'podlažie', disabled: !K, onchange: () => Z.nastav(st => { st.podlazie = pod.value; })});
  const len = tl(ikonaK('lenPodlazie'), 'len toto podlažie – ostatné skryť a nevyberať', K ? () => Z.nastav(st => { st.lenPodlazie = !st.lenPodlazie; }) : null);
  const nastroje = h('div', {trieda: 'zd-ostrov'}, n('vyber', 'vyber', 'Výber'), odd(), n('stena', 'stena', 'Stena – klikaj body osi; Esc ukončí; číslo + Enter = dĺžka'), pr('stlp', 'Stĺp'), pr('prut', 'Prút'), pr('vaznik', 'Väzník'), n('strecha', 'strecha', 'Strešná rovina – klikaj vonkajší obrys stien; klik na prvý bod alebo Enter = hotovo'),
    odd(), pod, len, odd(), n('posun', 'posun', 'Posunúť vybraté (V) – bod odkiaľ, bod kam; číslo + Enter = vzdialenosť'), pr('upravy', 'Úpravy – kopírovať, zrkadliť'));
  let okno = null;      // nastavenia pomôcok: pravé tlačidlo na prichytení, orte alebo uhle
  const nastavenia = ev => { ev.preventDefault(); if (!K) return; if (okno && okno.otvorene()) { okno.zavri(); return; } okno = oknoPomocok(pomocky, K); };
  const p = (k, ik, nazov) => { const b = tl(ikonaK(ik), nazov + ' · pravé tlačidlo = nastavenia', K ? () => K.nastav((_, P) => { P[k] = !P[k]; }) : null, {'data-pomocka': k}); b.addEventListener('contextmenu', nastavenia); return b; };
  const krok = h('input', {trieda: 'zd-krok', inputmode: 'numeric', title: 'krok uhla (°)', 'aria-label': 'krok uhla', disabled: !K, onchange: () => { const v = Math.round(+krok.value); if (v > 0 && v <= 90) K.nastav((_, P) => { P.krok = v; }); else krok.value = K.pomocky.krok; }});
  const pomocky = h('div', {trieda: 'zd-ostrov'}, n('ciara', 'ciara', 'Čiara – klikaj body; Enter, Esc alebo pravé tlačidlo ukončí'), n('obdlznik', 'obdlznik', 'Obdĺžnik – dva protiľahlé rohy'), n('kruh', 'kruh', 'Kruh – stred a polomer (alebo číslo)'), pr('kota', 'Kóta'), pr('meranie', 'Meranie'), odd(),
    p('prichytenie', 'prichytenie', 'prichytenie na body prvkov'), p('orto', 'orto', 'orto – len vodorovne a zvislo (F8)'), p('uhol', 'uhol', 'uhol po krokoch'), krok, h('span', {trieda: 'zd-st'}, '°'));
  const prvok = h('div', {trieda: 'zd'}, nastroje, pomocky, pohlad);

  function obnov() {      // stav tlačidiel podľa nástroja, pomôcok a podlaží
    if (!K) return;
    nastroje.querySelectorAll('[data-nastroj]').forEach(b => b.classList.toggle('on', b.dataset.nastroj === K.aktivny()));
    pomocky.querySelectorAll('[data-pomocka]').forEach(b => b.classList.toggle('on', !!K.pomocky[b.dataset.pomocka]));
    if (document.activeElement !== krok) krok.value = K.pomocky.krok;
    const P = S.p.model.podlazia, akt = Z.podlazie().id;
    if (pod.options.length !== P.length || P.some((x, i) => pod.options[i].value !== x.id || pod.options[i].textContent !== x.n)) pod.replaceChildren(...P.map(x => h('option', {value: x.id}, x.n)));
    pod.value = akt; len.classList.toggle('on', Z.st.lenPodlazie);
  }
  if (K) { K.naZmenu(obnov); S.naZmenu(obnov); Z.naZmenu(obnov); obnov(); }
  return {prvok, mriezka(on) { bM.classList.toggle('on', !!on); }};
}
