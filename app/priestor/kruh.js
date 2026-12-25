// Kruh vľavo dole a stĺpec nástrojov nad ním (25. 12. 19:31 „do kruhu.. smerom hore nech sa otvoria ikony pre kreslenie“, 19:37 „chýbajú tu spoje“, 20:00 „toto je veľké.. max na polovicu terajšej šírky“, popis „veľmi krátke, extra výstižné“).
//   Kruh je len z ikon, názov časti sa ukáže pod kurzorom; v stĺpci má každý nástroj jedno krátke slovo (celý názov pod kurzorom).
//   Časti idú dookola tak, ako sa stavia: základy dole, stavba, strecha hore, spoje. V strede je nástroj, ktorým sa kreslí; klik naň kreslenie ukončí. Neskôr bude stred prepínať Model a Statiku (20:25). Ďalší klik na otvorenú časť stĺpec zavrie.
// Vlastník: tento súbor; zvonka kruh(V) → [prvok kruhu, prvok stĺpca].
import {h, s, vymen} from '../spolocne/ui.js';
import {CASTI} from './nastroje.js';
import {ikonaNastroja, znak} from './ikony.js';

const R = 44, VNUTRI = 17, STRED = 30, UHOL = 90, MEDZERA = 1, IKONA = 16;      // px a stupne: polomery kruhu, kde je ikona, uhol jednej časti a polovica medzery
const bod = (r, u, d) => { const x = u * Math.PI / 180 + Math.asin(d / r); return `${(R + r * Math.cos(x)).toFixed(2)} ${(R + r * Math.sin(x)).toFixed(2)}`; };
const obluk = (r, u) => `M${bod(r, u - UHOL / 2, MEDZERA)}A${r} ${r} 0 0 1 ${bod(r, u + UHOL / 2, -MEDZERA)}`, vysek = u => `${obluk(R, u)}L${bod(VNUTRI, u + UHOL / 2, -MEDZERA)}A${VNUTRI} ${VNUTRI} 0 0 0 ${bod(VNUTRI, u - UHOL / 2, MEDZERA)}z`;

export function kruh(V) {
  const casti = Object.entries(CASTI).map(([k, {n}], i) => {
    const u = 90 + i * UHOL, x = Math.round(R + STRED * Math.cos(u * Math.PI / 180)) - IKONA / 2, y = Math.round(R + STRED * Math.sin(u * Math.PI / 180)) - IKONA / 2;
    const g = s('g', {'data-cast': k, role: 'button', tabindex: 0, 'aria-label': n}, s('path', {class: 'v', d: vysek(u)}), s('path', {class: 'o', d: obluk(R - 1, u)}), ikonaNastroja(k === 'strecha' ? 'strechaCast' : k, IKONA, x, y), s('title', {}, n));
    g.addEventListener('click', () => { g.blur(); V.vyberCast(k); }); g.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); V.vyberCast(k); } }); return g;
  });
  const stred = h('button', {type: 'button', trieda: 'stred', onclick: () => V.koniec()}), prvok = h('div', {trieda: 'kruh'}, s('svg', {viewBox: `0 0 ${2 * R} ${2 * R}`}, ...casti), stred), stlpec = h('div', {trieda: 'sklo stlpec'});
  V.naZmenu(() => {
    for (const g of casti) g.setAttribute('aria-expanded', V.otvorene && g.dataset.cast === V.cast);
    vymen(stred, V.nastroj ? ikonaNastroja(V.nastroj, 16) : znak('vyber')); stred.classList.toggle('kresli', !!V.nastroj); stred.title = V.nastroj ? V.nazov + ' – klik ukončí kreslenie' : 'Výber'; stred.setAttribute('aria-label', stred.title);
    stlpec.hidden = !V.otvorene; vymen(stlpec, CASTI[V.cast].skupiny.map(L => h('div', {}, L.map(q => h('button', {type: 'button', trieda: 'nas', 'data-nastroj': q.k, title: q.n, 'aria-current': q.k === V.nastroj ? 'true' : null, onclick: () => V.vyberNastroj(q.k)}, ikonaNastroja(q.k, 16), q.kratko)))));
  });
  return [prvok, stlpec];
}
