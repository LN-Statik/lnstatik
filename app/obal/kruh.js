// Kruh vľavo dole a stĺpec nástrojov nad ním (25. 12. 19:31 „do kruhu.. smerom hore nech sa otvoria ikony pre kreslenie“, 19:37 „chýbajú tu spoje“, 20:00 „toto je veľké.. max na polovicu terajšej šírky“, popis „veľmi krátke, extra výstižné“).
//   Kruh je len z ikon, názov časti sa ukáže pod kurzorom; v stĺpci má každý nástroj jedno krátke slovo (celý názov a návod pod kurzorom).
//   Časti idú dookola tak, ako sa stavia: základy dole, stavba, strecha hore, spoje. V strede je nástroj, ktorým sa kreslí; klik naň kreslenie ukončí. Neskôr bude stred prepínať Model a Statiku (20:25). Ďalší klik na otvorenú časť stĺpec zavrie.
// Vlastník: tento súbor; zvonka kruh(V) → [prvok kruhu, prvok stĺpca]. V.casti() → [{k, n, ik, on (otvorená), klik}…] (štyri) | null (priestor, v ktorom sa nestavia, kruh nemá), V.stred() → {ik | null, n, klik}, V.stlpec() → [[{k, ik, n, kratko, on, vyp?, klik, data?}…]…] | null (zavretý).
import {h, s, vymen} from '../spolocne/ui.js';
import {ostre, hrubka, naBody} from '../spolocne/ostre.js';
import {ikonaNastroja, znak} from './ikony.js';
import {sleduj, tl} from './sleduj.js';

const VNUTRI = 20, STRED = 0.69, UHOL = 90, MEDZERA = 1, IKONA = 20;      // px: vnútorný polomer častí, polovica medzery medzi nimi, ikona; kde je ikona (z polomeru kruhu), uhol jednej časti
const bod = (R, r, u, d) => { const x = u * Math.PI / 180 + Math.asin(d / r); return `${(R + r * Math.cos(x)).toFixed(2)} ${(R + r * Math.sin(x)).toFixed(2)}`; };
const obluk = (R, r, u) => `M${bod(R, r, u - UHOL / 2, MEDZERA)}A${r} ${r} 0 0 1 ${bod(R, r, u + UHOL / 2, -MEDZERA)}`, vysek = (R, u) => `${obluk(R, R - 1, u)}L${bod(R, VNUTRI, u + UHOL / 2, -MEDZERA)}A${VNUTRI} ${VNUTRI} 0 0 0 ${bod(R, VNUTRI, u - UHOL / 2, MEDZERA)}z`;

export function kruh(V) {
  const svg = s('svg'), stred = h('button', {type: 'button', trieda: 'stred', onclick: () => V.stred().klik()}), prvok = h('div', {trieda: 'kruh'}, svg, stred), stlpec = h('div', {trieda: 'sklo stlpec'});
  const casti = V.casti().map(({k, n, ik}, i) => {
    const u = 90 + i * UHOL, klik = () => V.casti()[i].klik(), pole = s('path', {class: 'v'}), kraj = s('path', {class: 'o'}), ikona = ikonaNastroja(ik, IKONA), g = s('g', {'data-cast': k, role: 'button', tabindex: 0, 'aria-label': n}, pole, kraj, ikona, s('title', {}, n));
    g.addEventListener('click', () => { g.blur(); klik(); }); g.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); klik(); } }); svg.append(g);
    return {g, rozloz(R) { pole.setAttribute('d', vysek(R, u)); kraj.setAttribute('d', obluk(R, R - hrubka(2) / 2, u)); for (const [k, f] of [['x', Math.cos], ['y', Math.sin]]) ikona.setAttribute(k, naBody(R + R * STRED * f(u * Math.PI / 180) - IKONA / 2)); }};
  });
  // kreslí sa 1 : 1 podľa skutočnej veľkosti (dáva ju štýl, na prst je väčší) – zväčšený obrázok by bol rozmazaný
  const rozmer = () => { const D = prvok.clientWidth; if (!D) return; svg.setAttribute('viewBox', `0 0 ${D} ${D}`); casti.forEach(q => q.rozloz(D / 2)); }; ostre(svg, rozmer); new ResizeObserver(rozmer).observe(prvok);
  sleduj(V, () => { const L = V.casti(); return L && L.map(q => ({on: !!q.on, vyp: !!q.vyp})); }, L => { prvok.hidden = !L; (L || []).forEach((q, i) => { casti[i].g.setAttribute('aria-expanded', q.on); casti[i].g.toggleAttribute('data-vyp', q.vyp); }); });
  sleduj(V, () => V.stred(), q => { vymen(stred, q.ik ? ikonaNastroja(q.ik) : znak('vyber', 20)); stred.classList.toggle('kresli', !!q.ik); stred.title = q.n; stred.setAttribute('aria-label', q.n); });
  const teraz = sleduj(V, () => V.stlpec(), q => { stlpec.hidden = !q; const hore = stlpec.scrollTop; vymen(stlpec, (q || []).map((L, i) => h('div', {}, L.map((o, j) => tl({...o, data: {'data-nastroj': o.k, ...o.data}}, () => teraz()[i][j].klik(), 'nas', o.obrazok ? o.obrazok() : ikonaNastroja(o.ik), o.kratko))))); stlpec.scrollTop = hore; });
  return [prvok, stlpec];
}
