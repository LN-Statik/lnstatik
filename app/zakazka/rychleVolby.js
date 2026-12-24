// Rýchle voľby v dolnej lište: bežné druhy ako ikony, vedľa rozmer a poloha toho, čo sa práve kreslí (23. 12. používateľ: „bežne používané prvky budú vonku ako ikonky a ostatné, ak rozbalím.. nech si viem navoliť, ktoré sú pre mňa bežné a ktoré nie.. ale daj tomu maximálny počet“).
//   Klik na rozmer rozbalí okno: vľavo druhy nastojato s hviezdičkou (= je vonku, najviac BEZNYCH), vpravo zoznam rozmerov na posúvanie a políčko na iný. Druh, ktorý medzi bežnými nie je, sa po výbere ukáže na poslednom mieste, kým sa s ním kreslí.
//   Bez zapnutého nástroja ostávajú voľby naposledy použitého bledé; klik na ne ho zapne. Miesto má pevnú šírku. Čo sa dá zvoliť: druhyNastrojov.js; koliesko na ploche: kreslenie.js.
// Vlastník: tento súbor; zvonka rychleVolby({K, S, naposledy (Map miesto → nástroj)}) → {prvok, obnov(skupina nástrojov v lište), zrus()}.
import {h, s, vymen} from '../spolocne/ui.js';
import {ikonaK} from '../spolocne/ikonyK.js';
import {ciaraSvg, srafaSvg} from './vzorkovnik.js';
import {bezneDruhy, ulozBezneDruhy} from '../spolocne/skratky.js';
import {miestoNastroja} from './nastroje.js';
import {druhyMiesta, aktDruh, rozmery, poloha} from './druhyNastrojov.js';
import {mriezkaBodu} from './polia.js';

const BEZNYCH = 5, PRVE = {zaklady: 'zaklad', podlazie: 'stena', strecha: 'vaznik', kresba: 'ciara'};      // viac ikon sa do lišty nezmestí bez toho, aby sa hýbala; PRVE = čo je v mieste volieb, kým sa nič nekreslilo
const obrazok = (d, px) => d.vzor ? (d.vzor[0] === 'ciara' ? ciaraSvg(d.vzor[1], px + 2, 16) : srafaSvg(d.vzor[1], px, px - 4)) : ikonaK(d.ik, px), tl = (trieda, title, akcia, ...deti) => h('button', {type: 'button', trieda, title, 'aria-label': title, onclick: akcia}, ...deti);
const sipka = () => s('svg', {viewBox: '0 0 12 12', width: 9, height: 9, 'aria-hidden': 'true'}, s('path', {d: 'M2.5 7.5 6 4l3.5 3.5'})), hviezda = () => s('svg', {viewBox: '0 0 18 18', width: 14, height: 14, 'aria-hidden': 'true'}, s('path', {d: 'M9 2.2l2.06 4.3 4.74.62-3.47 3.27.87 4.7L9 12.8l-4.2 2.29.87-4.7L2.2 7.12l4.74-.62z'}));
const LICE_X = {l: 6.5, os: 10, p: 13.5};
function obrazokPolohy(p) {
  if (p.typ === 'parapet') return h('span', {}, '↥ ' + p.akt); const svg = (...d) => s('svg', {viewBox: '0 0 20 20', width: 20, height: 20, 'aria-hidden': 'true'}, ...d);
  if (p.typ === 'panty') return svg(s('path', {d: p.akt === 'l' ? 'M4 16V4M4 4a12 12 0 0 1 12 12' : 'M16 16V4M16 4A12 12 0 0 0 4 16', class: 'zv-os'}), s('path', {d: 'M2 16h16', class: 'zv-teleso'}));
  if (p.typ === 'lice') return svg(s('path', {d: 'M6.5 3h7v14h-7z', class: 'zv-teleso'}), s('path', {d: `M${LICE_X[p.akt]} 3v14`, class: 'zv-os'})); return svg(s('path', {d: 'M4 4h12v12H4z', class: 'zv-teleso'}), s('circle', {cx: 4 + p.akt % 3 * 6, cy: 4 + Math.floor(p.akt / 3) * 6, r: 2.9, class: 'zv-bod'}));
}

export function rychleVolby({K, S, naposledy}) {
  const prvok = h('div', {trieda: 'zd-volby', role: 'group', 'aria-label': 'rýchle voľby'}), pamat = new Map(), M = () => K.moznosti; let miesto = null, nastroj = null, okno = null, plno = false;      // pamat = posledné hodnoty druhu (HEB 140), kým sa kreslí s iným; okno = null | 'rozmery' | 'poloha'
  const kluc = d => miesto + ' ' + d.k, bezne = D => { if (D.length <= BEZNYCH) return D.map(d => d.k); const L = (bezneDruhy(miesto) || []).filter(k => D.some(d => d.k === k)); return L.length ? L.slice(0, BEZNYCH) : D.slice(0, BEZNYCH).map(d => d.k); };
  const zapni = d => { if (K.aktivny() !== d.nastroj) K.nastroj(d.nastroj); }, otvor = k => { okno = okno === k ? null : k; plno = false; kresli(); };
  function zvolDruh(d) { const a = aktDruh(miesto, nastroj, M()); if (a) pamat.set(kluc(a), a.pole(M()[a.volby])); if (d.prerus) K.prerus(); zapni(d); K.nastav(Q => d.daj(Q[d.volby], pamat.get(kluc(d)))); }
  const zmen = (d, fn, zavri) => { if (zavri) okno = null; zapni(d); K.nastav(Q => fn(Q[d.volby])); };
  function prepniBezny(D, d) { const L = bezne(D), je = L.includes(d.k); plno = !je && L.length >= BEZNYCH; if (!plno && !(je && L.length === 1)) ulozBezneDruhy(miesto, je ? L.filter(k => k !== d.k) : D.map(q => q.k).filter(k => k === d.k || L.includes(k))); kresli(); }

  function kresli() {
    const D = miesto ? druhyMiesta(miesto) : [], d = aktDruh(miesto, nastroj, M()), z = d || D.find(q => q.nastroj === nastroj); prvok.classList.toggle('spi', K.aktivny() === 'vyber'); if (!z) { okno = null; return prvok.replaceChildren(); }
    const o = M()[z.volby], R = rozmery(z, o, S.p.model), P = poloha(z, o), L = bezne(D), vonku = D.length < 2 ? [] : D.filter(q => L.includes(q.k) || q === d); if (!R && okno === 'rozmery' && D.length <= BEZNYCH || !P && okno === 'poloha') okno = null;
    vymen(prvok, [h('div', {trieda: 'zv-druhy'}, vonku.map(q => { const b = tl('zv-d' + (q === d ? ' on' : ''), q.n, () => zvolDruh(q), obrazok(q, 22)); b.dataset.druhVolby = q.k; return b; })),
      R || D.length > BEZNYCH ? tl('zv-vel' + (okno === 'rozmery' ? ' on' : ''), (R ? 'rozmer' : 'druh') + ' – klik = všetky' + (R ? '; Ctrl + koliesko na ploche = ďalší' : ''), () => otvor('rozmery'), R ? h('span', {'data-rozmer': ''}, R.text) : null, sipka()) : null,
      P ? tl('zv-po' + (okno === 'poloha' ? ' on' : ''), (P.L.find(q => q[0] === P.akt) || ['', P.typ])[1] + ' – Shift + koliesko na ploche = ďalšia poloha', () => P.typ === 'lice' || P.typ === 'panty' ? zmen(z, q => P.daj(q, P.L[(P.L.findIndex(x => x[0] === P.akt) + 1) % P.L.length][0])) : otvor('poloha'), obrazokPolohy(P)) : null,
      okno === 'rozmery' ? oknoRozmerov(D, d, z, R, L) : okno === 'poloha' ? oknoPolohy(z, P) : null]);
    if (okno === 'rozmery') for (const e of prvok.querySelectorAll('.zv-zoz .on, .zv-lavy .on')) { const q = e.closest('.zv-zoz, .zv-lavy'); q.scrollTop = e.offsetTop - q.offsetTop - q.clientHeight / 2 + e.offsetHeight / 2; }
  }
  function oknoRozmerov(D, d, z, R, L) {
    const druhy = D.length > BEZNYCH ? h('div', {trieda: 'zv-lavy-obal'}, h('div', {trieda: 'zv-lavy'}, D.map(q => { const je = L.includes(q.k), b = tl('zv-h' + (je ? ' on' : ''), je ? 'bežný druh, je vonku – klik = schovať' : 'klik = dať medzi bežné', () => prepniBezny(D, q), hviezda()); b.setAttribute('aria-pressed', String(je)); return h('div', {trieda: 'zv-r', 'data-riadok': q.k}, tl('zv-meno' + (q === d ? ' on' : ''), q.n, () => zvolDruh(q), obrazok(q, 22), h('span', {}, q.n)), b); })), h('p', {trieda: 'zv-poc' + (plno ? ' plno' : '')}, plno ? 'najviac ' + BEZNYCH + ' – najprv jeden uber' : 'bežné ' + L.length + ' z ' + BEZNYCH)) : null;
    const iny = R && R.iny ? h('input', {trieda: 'zv-iny', placeholder: 'iný rozmer', 'aria-label': 'iný rozmer', spellcheck: false, onkeydown: ev => { ev.stopPropagation(); if (ev.key === 'Escape') return otvor('rozmery'); if (ev.key !== 'Enter') return; const f = R.iny.daj((ev.target.value.match(/\d+(?:[.,]\d+)?/g) || []).map(t => parseFloat(t.replace(',', '.')))); if (f) zmen(z, f, true); else ev.target.select(); }}) : null;
    return h('div', {trieda: 'zv-okno' + (druhy ? '' : ' uzke')}, druhy, R ? h('div', {trieda: 'zv-pravy'}, h('div', {trieda: 'zv-zoz'}, R.L.map(r => h('button', {type: 'button', trieda: 'zv-c' + (r.je ? ' on' : ''), onclick: () => zmen(z, r.daj, true)}, h('span', {}, r.n), r.t ? h('small', {}, r.t) : null))), iny) : null);
  }
  const oknoPolohy = (z, P) => { const daj = v => zmen(z, q => P.daj(q, v), true); return h('div', {trieda: 'zv-okno zv-poloha'}, P.typ === 'bod' ? mriezkaBodu(P.akt, daj) : P.L.map(([v, n]) => h('button', {type: 'button', trieda: 'zv-c' + (v === P.akt ? ' on' : ''), title: n, onclick: () => daj(v)}, v ? String(v) : 'po zem'))); };

  const mimo = ev => { if (okno && !prvok.contains(ev.target)) { okno = null; kresli(); } }, esc = ev => { if (okno && ev.key === 'Escape') { ev.stopPropagation(); okno = null; kresli(); } };
  document.addEventListener('pointerdown', mimo, true); document.addEventListener('keydown', esc, true); prvok.addEventListener('wheel', ev => ev.stopPropagation(), {passive: true});
  return {prvok,
    obnov(skupina) { const a = K.aktivny(), m = a !== 'vyber' ? miestoNastroja(a) : skupina === 'upravy' ? null : miesto && skupina === prvok.dataset.skupina ? miesto : PRVE[skupina] || null; if (m !== miesto) okno = null; miesto = m; prvok.dataset.skupina = skupina; const D = druhyMiesta(m); nastroj = a !== 'vyber' ? a : naposledy.get(m) || (D[0] || {}).nastroj || null; kresli(); },
    zrus() { document.removeEventListener('pointerdown', mimo, true); document.removeEventListener('keydown', esc, true); }};
}
