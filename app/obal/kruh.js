// Kruh vľavo dole a stĺpec nástrojov nad ním (25. 12. 19:31 „do kruhu.. smerom hore nech sa otvoria ikony pre kreslenie“, 19:37 „chýbajú tu spoje“, 20:00 „toto je veľké.. max na polovicu terajšej šírky“, popis „veľmi krátke, extra výstižné“).
//   Kruh je len z ikon, názov časti sa ukáže pod kurzorom; v stĺpci má každý nástroj jedno krátke slovo (celý názov a návod pod kurzorom).
//   Časti idú dookola tak, ako sa stavia: základy dole, stavba, strecha hore, spoje. V strede je nástroj, ktorým sa kreslí; klik naň kreslenie ukončí. Neskôr bude stred prepínať Model a Statiku (20:25). Ďalší klik na otvorenú časť stĺpec zavrie.
// Vlastník: tento súbor; zvonka kruh(V) → [prvok kruhu, prvok stĺpca]. V.casti() → [{k, n, ik, on (otvorená), klik}…] (štyri) | null (priestor, v ktorom sa nestavia, kruh nemá), V.stred() → {ik | null, n, klik}, V.stlpec() → [[{k, ik, n, kratko, on, vyp?, klik, data?}…]…] | null (zavretý).
import {h, s, vymen} from '../spolocne/ui.js';
import {ikonaNastroja, znak} from './ikony.js';
import {sleduj, tl} from './sleduj.js';

const R = 44, VNUTRI = 17, STRED = 30, UHOL = 90, MEDZERA = 1, IKONA = 16;      // px a stupne: polomery kruhu, kde je ikona, uhol jednej časti a polovica medzery
const bod = (r, u, d) => { const x = u * Math.PI / 180 + Math.asin(d / r); return `${(R + r * Math.cos(x)).toFixed(2)} ${(R + r * Math.sin(x)).toFixed(2)}`; };
const obluk = (r, u) => `M${bod(r, u - UHOL / 2, MEDZERA)}A${r} ${r} 0 0 1 ${bod(r, u + UHOL / 2, -MEDZERA)}`, vysek = u => `${obluk(R, u)}L${bod(VNUTRI, u + UHOL / 2, -MEDZERA)}A${VNUTRI} ${VNUTRI} 0 0 0 ${bod(VNUTRI, u - UHOL / 2, MEDZERA)}z`;

export function kruh(V) {
  const svg = s('svg', {viewBox: `0 0 ${2 * R} ${2 * R}`}), stred = h('button', {type: 'button', trieda: 'stred', onclick: () => V.stred().klik()}), prvok = h('div', {trieda: 'kruh'}, svg, stred), stlpec = h('div', {trieda: 'sklo stlpec'});
  const casti = V.casti().map(({k, n, ik}, i) => {
    const u = 90 + i * UHOL, x = Math.round(R + STRED * Math.cos(u * Math.PI / 180)) - IKONA / 2, y = Math.round(R + STRED * Math.sin(u * Math.PI / 180)) - IKONA / 2, klik = () => V.casti()[i].klik();
    const g = s('g', {'data-cast': k, role: 'button', tabindex: 0, 'aria-label': n}, s('path', {class: 'v', d: vysek(u)}), s('path', {class: 'o', d: obluk(R - 1, u)}), ikonaNastroja(ik, IKONA, x, y), s('title', {}, n));
    g.addEventListener('click', () => { g.blur(); klik(); }); g.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); klik(); } }); svg.append(g); return g;
  });
  sleduj(V, () => { const L = V.casti(); return L && L.map(q => ({on: !!q.on, vyp: !!q.vyp})); }, L => { prvok.hidden = !L; (L || []).forEach((q, i) => { casti[i].setAttribute('aria-expanded', q.on); casti[i].toggleAttribute('data-vyp', q.vyp); }); });
  sleduj(V, () => V.stred(), q => { vymen(stred, q.ik ? ikonaNastroja(q.ik, 16) : znak('vyber')); stred.classList.toggle('kresli', !!q.ik); stred.title = q.n; stred.setAttribute('aria-label', q.n); });
  const teraz = sleduj(V, () => V.stlpec(), q => { stlpec.hidden = !q; const hore = stlpec.scrollTop; vymen(stlpec, (q || []).map((L, i) => h('div', {}, L.map((o, j) => tl({...o, data: {'data-nastroj': o.k, ...o.data}}, () => teraz()[i][j].klik(), 'nas', o.obrazok ? o.obrazok() : ikonaNastroja(o.ik, 16), o.kratko))))); stlpec.scrollTop = hore; });
  return [prvok, stlpec];
}
