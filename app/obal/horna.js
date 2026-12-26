// Horná lišta (25. 12. 19:42 „skús dať hore, ako by to vyzeralo“, 20:07 názvy preč a „chcem naspäť ten domček“, 20:32 „hore ten príkaz daj na stred“, 26. 12. 08:48 číslo projektu tučne vedľa domčeka): vľavo znak LN a ikony, príkaz presne v strede okna, vpravo ostatné ikony a celá obrazovka.
//   Farbu má len ikona toho, čo je otvorené; políčka sa nikdy nepohnú. Číslo pri ikone = koľko vecí čaká.
// Vlastník: tento súbor; zvonka horna(V) → {prvok, zacni(písmeno) – začne príkaz ním}. V.horna() → {menu: [[text, klik]…] (po kliknutí na znak), vlavo, vpravo: [{k (ikona), n, klik, on?, zap? (prepínač), pocet?, text? (slovo namiesto ikony)}…], text? (napr. meno), prikaz: bool}, V.najdi(text) → [{n, ik? (ikona nástroja), klik}…].
import {h, vymen, logo} from '../spolocne/ui.js';
import {ikona, ikonaNastroja, znak} from './ikony.js';
import {sleduj, tl} from './sleduj.js';

export function horna(V) {
  const d = document, e = d.documentElement, vlavo = h('div', {trieda: 'pas-l'}), vpravo = h('div', {trieda: 'pas-p'});
  // znak LN; s ponukou je to tlačidlo
  const menu = h('div', {trieda: 'sklo navrhy pas-menu', hidden: true}), znakLN = h('button', {type: 'button', trieda: 'pas-znak', 'aria-label': 'Ponuka', onclick: () => { menu.hidden = !menu.hidden; }}, logo(20)), LN = h('div', {trieda: 'pas-ln'}, znakLN, menu);
  // celá obrazovka: tlačidlo je len tam, kde ju prehliadač dovolí (webkit… = tablet)
  const je = () => !!(d.fullscreenElement || d.webkitFullscreenElement), cela = (d.fullscreenEnabled || d.webkitFullscreenEnabled) && tl({n: 'Celá obrazovka', data: {'data-pas': 'obrazovka'}}, () => { const p = je() ? (d.exitFullscreen || d.webkitExitFullscreen).call(d) : (e.requestFullscreen || e.webkitRequestFullscreen).call(e); if (p) p.catch(() => {}); }, null, ikona('obrazovka'));
  if (cela) for (const t of ['fullscreenchange', 'webkitfullscreenchange']) d.addEventListener(t, () => prvok.toggleAttribute('data-tablet-krizik', je() && 'ongesturestart' in window && navigator.maxTouchPoints > 1));

  // príkaz: ponuka pod políčkom, šípky ju prechádzajú, Enter zvolí
  let N = [], i = 0; const navrhy = h('div', {trieda: 'sklo navrhy', role: 'listbox', hidden: true}), vstup = h('input', {id: 'prikaz', placeholder: 'Príkaz…', 'aria-label': 'Príkaz', 'data-prikaz': '', autocomplete: 'off', spellcheck: 'false', oninput: () => { i = 0; ukaz(); }, onfocus: () => ukaz(), onkeydown: klavesa}), prikaz = h('div', {trieda: 'prikaz'}, znak('hladat'), vstup, navrhy);
  function ukaz() { N = vstup.value.trim() ? V.najdi(vstup.value) : []; i = Math.min(i, Math.max(0, N.length - 1)); navrhy.hidden = !vstup.value.trim(); vymen(navrhy, N.length ? N.map((o, j) => h('button', {type: 'button', role: 'option', trieda: j === i ? 'prvy' : '', ...o.data, onpointerdown: ev => ev.preventDefault(), onclick: () => urob(o)}, o.ik ? ikonaNastroja(o.ik) : null, o.n)) : h('p', {}, 'Nič také nie je.')); }
  const zavri = () => { vstup.value = ''; navrhy.hidden = true; vstup.blur(); }, urob = o => { zavri(); o.klik(); };
  function klavesa(ev) { ev.stopPropagation(); const s = {ArrowDown: 1, ArrowUp: -1}[ev.key]; if (s) { ev.preventDefault(); if (N.length) { i = (i + s + N.length) % N.length; ukaz(); } } else if (ev.key === 'Enter') { ev.preventDefault(); if (N[i]) urob(N[i]); } else if (ev.key === 'Escape') zavri(); }
  const mimo = ev => { if (!prikaz.contains(ev.target)) { navrhy.hidden = true; vstup.blur(); } if (!LN.contains(ev.target)) menu.hidden = true; }; d.addEventListener('pointerdown', mimo, true);

  const prvok = h('nav', {trieda: 'pas', 'aria-label': 'Horná lišta'}, vlavo, prikaz, vpravo);
  const teraz = sleduj(V, () => V.horna(), q => {
    const ik = kde => q[kde].map((o, j) => tl({...o, data: {'data-pas': o.k, ...o.data}}, () => teraz()[kde][j].klik(), o.text ? 'pas-slovo' : null, o.text ? h('span', {}, o.text) : ikona(o.k), o.pocet ? h('i', {trieda: 'pocet'}, o.pocet > 9 ? '9+' : String(o.pocet)) : null));
    znakLN.disabled = !q.menu.length; vymen(menu, q.menu.map(([t], j) => h('button', {type: 'button', onclick: () => { menu.hidden = true; teraz().menu[j][1](); }}, t))); vymen(vlavo, LN, ik('vlavo')); vymen(vpravo, q.text ? h('span', {trieda: 'pas-text'}, q.text) : null, ik('vpravo'), cela); prikaz.hidden = !q.prikaz;
  });
  return {prvok, zacni(p) { vstup.focus(); vstup.value = p; i = 0; ukaz(); }, zrus() { d.removeEventListener('pointerdown', mimo, true); }};
}
