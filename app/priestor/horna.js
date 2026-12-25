// Horná lišta (25. 12. 19:42 „skús dať hore, ako by to vyzeralo“, 19:47 „hore pridaj tie názvy.. aj príkazový riadok“): znak, oznámenia, prehľad, poznámky, názvy, príkaz a vpravo mriežka, vzhľad, nastavenia a celá obrazovka.
//   Keď sa názvy nezmestia, sú pod domčekom. Farbu má len ikona otvoreného panela; políčka sa nikdy nepohnú.
// Vlastník: tento súbor; zvonka horna(V, {naSiet(on), naVzhlad()}) → prvok.
import {h, vymen, logo} from '../spolocne/ui.js';
import {ikona, ikonaNastroja, znak} from './ikony.js';

const VLAVO = [['domov', 'Ponuka'], ['oznamenia', 'Oznámenia'], ['prehlad', 'Prehľad'], ['spravy', 'Poznámky']];
export const NAZVY = [['Projekt', 'Prvky', 'Prierezy', 'Zaťažovacie stavy', 'Kombinácie'], ['Spoje', 'Sklad', 'Protokoly']];

export function horna(V, {naSiet, naVzhlad}) {
  const tl = (k, nazov, onclick) => h('button', {type: 'button', 'data-pas': k, title: nazov, 'aria-label': nazov, onclick}, ikona(k)), T = Object.fromEntries([...VLAVO, ['nastavenia', 'Nastavenia']].map(([k, n]) => [k, tl(k, n, () => V.panelVlavo(k))])), N = NAZVY.flat().map(n => h('button', {type: 'button', 'data-nazov': n, onclick: () => V.panelVlavo(n)}, n));
  const mriezka = tl('mriezka', 'Mriežka', () => { const on = mriezka.getAttribute('aria-pressed') !== 'true'; mriezka.setAttribute('aria-pressed', on); naSiet(on); }); mriezka.setAttribute('aria-pressed', 'true');
  // celá obrazovka: tlačidlo je len tam, kde ju prehliadač dovolí (webkit… = tablet)
  const d = document, e = d.documentElement, je = () => !!(d.fullscreenElement || d.webkitFullscreenElement), cela = (d.fullscreenEnabled || d.webkitFullscreenEnabled) && tl('obrazovka', 'Celá obrazovka', () => { const p = je() ? (d.exitFullscreen || d.webkitExitFullscreen).call(d) : (e.requestFullscreen || e.webkitRequestFullscreen).call(e); if (p) p.catch(() => {}); });
  if (cela) for (const t of ['fullscreenchange', 'webkitfullscreenchange']) d.addEventListener(t, () => prvok.toggleAttribute('data-tablet-krizik', je() && 'ongesturestart' in window && navigator.maxTouchPoints > 1));

  // príkaz: ponuka pod políčkom, Enter = prvý riadok
  const navrhy = h('div', {trieda: 'sklo navrhy', hidden: true}), vstup = h('input', {id: 'prikaz', placeholder: 'Príkaz…', 'aria-label': 'Príkaz', autocomplete: 'off', spellcheck: 'false', oninput: ukaz, onfocus: ukaz, onkeydown: ev => { ev.stopPropagation(); if (ev.key === 'Enter') { const o = V.najdi(vstup.value)[0]; if (o) urob(o); } else if (ev.key === 'Escape') zavri(); }}), prikaz = h('div', {trieda: 'prikaz'}, znak('hladat'), vstup, navrhy);
  function ukaz() { const L = V.najdi(vstup.value); navrhy.hidden = !vstup.value.trim(); vymen(navrhy, L.length ? L.map((o, i) => h('button', {type: 'button', trieda: i ? '' : 'prvy', onclick: () => urob(o)}, o.k ? ikonaNastroja(o.k) : null, o.n)) : h('p', {}, 'Nič také nie je.')); }
  const zavri = () => { vstup.value = ''; navrhy.hidden = true; vstup.blur(); }, urob = o => { zavri(); V.urob(o); };
  d.addEventListener('pointerdown', ev => { if (!prikaz.contains(ev.target)) { navrhy.hidden = true; vstup.blur(); } });

  const prvok = h('nav', {trieda: 'pas', 'aria-label': 'Horná lišta'}, h('div', {trieda: 'pas-znak'}, logo(20)), VLAVO.map(([k]) => T[k]), h('div', {trieda: 'nazvy'}, N.slice(0, NAZVY[0].length), h('hr'), N.slice(NAZVY[0].length)), h('i', {trieda: 'pas-medzera'}), prikaz, mriezka, tl('vzhlad', 'Tmavý / svetlý', naVzhlad), T.nastavenia, cela);
  V.naZmenu(() => { for (const [k, b] of [...Object.entries(T), ...N.map(b => [b.dataset.nazov, b])]) if (V.vlavo === k) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
  return prvok;
}
