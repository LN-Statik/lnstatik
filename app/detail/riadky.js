// Riadky panelov spoločné pre všetky druhy detailov: od čoho sa kus meria a koľko, názov a zmazanie vlastného detailu, kde je použitý.
// Vlastník: tento súbor; zvonka mm(v), velke(text), riadokMiesta({nazov, co, L (miesta), P (nameraná hrana – osKusa.js merane | undefined), hrana(h) → text, zmen(zápis | null), samo(miesto)? → zápis, keď číslo nie je, povinne?}) → riadok, riadkyDetailu(c, stred) → riadky, keď nie je vybratý kus, riadkyPouzitia(c) → riadky.
import {h} from '../spolocne/ui.js';
import {cast, hodnota, nadpis, poleTextu, tlacidlo} from '../zakazka/polia.js';
import {rovnake} from '../model/osKusa.js';
import {pouzitia} from '../model/vlastneDetaily.js';
import {typSteny} from '../model/typSteny.js';
import {znackaSteny} from '../model/drevostena.js';

export const mm = v => Math.round(v).toLocaleString('sk-SK'), velke = t => t[0].toUpperCase() + t.slice(1);
const kl = N => N.r + (N.h || ''), miesto = (N, o) => ({r: N.r, ...(N.h ? {h: N.h} : {}), ...o});
// od čoho (výber) a koľko; prázdne číslo = samo (o presah pri druhej stene, inak 0)
export function riadokMiesta({nazov, co, L, P, hrana, zmen, samo = () => ({}), povinne = false}) {
  const sel = h('select', {trieda: 'rp-sel', 'aria-label': nazov + ' – od čoho sa meria', 'data-miesto': co, onchange: () => { const N = L.find(q => kl(q) === sel.value); zmen(N ? miesto(N, samo(N)) : null); }}, povinne ? null : h('option', {value: '', selected: !P}, '–'), ...L.map(N => h('option', {value: kl(N), selected: !!P && rovnake(P.M, N)}, N.nazov + (N.h ? ' – ' + hrana(N.h) : ''))));
  const presah = P && typeof P.m.o === 'string', text = P && (presah ? '' : String(Math.round(P.d))), i = P && h('input', {value: text, placeholder: presah ? String(Math.round(P.d)) : '0', inputmode: 'numeric', 'aria-label': nazov, 'data-miesto-mm': co});
  if (i) { i.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === 'Escape') { if (ev.key === 'Escape') i.value = text; i.blur(); } ev.stopPropagation(); }); i.addEventListener('change', () => { const t = i.value.trim().replace(',', '.').replace(/\s/g, ''), v = +t; if (!t) return zmen(miesto(P.M, samo(P.M))); if (Number.isFinite(v) && Math.abs(v) <= 5000) zmen(miesto(P.M, v ? {o: v} : {})); else i.value = text; }); }
  return h('div', {trieda: 'rp-r dt-miesto'}, h('span', {}, nazov), h('div', {}, sel, i || h('i')));
}
// nič nie je vybraté: názov detailu, na čom ho vyskúšať (stred), kópia a zmazanie
export const riadkyDetailu = (c, stred) => [nadpis('Nastavenie'), cast('Detail'), c.vlastny ? poleTextu('Názov', c.nazov, c.premenuj) : hodnota('Názov', c.nazov), ...stred, c.vlastny ? tlacidlo('Kópia', 'data-kopia-detailu', c.kopia) : null, c.vlastny ? h('button', {trieda: 'rp-zmaz', type: 'button', 'data-zmaz-detail': '', onclick: c.zmaz}, 'Zmazať detail') : null].filter(Boolean);
const miestoPouzitia = (m, {w, o}) => { const W = m.prvky.find(p => p.id === w), q = o && W.otvory.find(x => x.id === o); return hodnota(q ? q.d === 'okno' ? 'Okno' : 'Dvere' : 'Len tu', znackaSteny(W, m.typy)); };
export function riadkyPouzitia({m, vlastny, kluc}) {
  const U = vlastny ? pouzitia(m, kluc) : []; return U.length ? [cast('Použitý'), ...U.map(u => u.typ ? hodnota('Typ steny', typSteny(m.typy, u.typ).n + (u.d ? u.d === 'okno' ? ' – okná' : ' – dvere' : '')) : miestoPouzitia(m, u))] : [];
}
