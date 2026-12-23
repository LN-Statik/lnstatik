// Prepísanie čísla v reze: klik na kótu alebo na sklon vybratého pásu = napíš inú hodnotu, Enter (alebo klik inam) potvrdí, Esc nechá pôvodnú – rovnako ako vzdialenosti na ploche (zakazka/susedia.js).
//   Vzdialenosti sa píšu od krajov dnu: hýbe sa koniec kóty, ktorý je bližšie k stredu väzby. Kóta súmerná okolo zapnutej osi súmernosti posunie obe strany rovnako. Prepísať sa dá len tam, kde je na konci uzol, väznica alebo vlastný zlom pásu.
// Vlastník: tento súbor; zvonka bodyKot(x, D, výber) → {hore, dole} (s bodov, medzi ktorými sú vodorovné kóty), uchopKoty(x, D, výber, rad ('hore' | 'dole'), i) → {q (úchop), od (druhý koniec), zn} | null, uchopSklonu(x, D, výber, i) → {q, k ('ul' | 'up')} | null, pisCislo({plocha, kde (svg text), text, uloz(číslo) → false = nejde, hotovo()}).
import {h} from '../spolocne/ui.js';

const TOL = 1.5, posuvny = u => u.uzol || u.vaznica || u.pas && u.vlastny;
export const bodyKot = (x, D, vyber) => { const [S0, S1] = x.tvar.S, [hore, dole] = D.retaze(x, vyber).map(U => U.length ? [S0, ...U.filter(v => v > S0 + 1 && v < S1 - 1), S1] : []); return {hore, dole}; };
export function uchopKoty(x, D, vyber, rad, i) {
  const K = bodyKot(x, D, vyber)[rad], [A, B] = [K[i - 1], K[i]], stred = (K[0] + K[K.length - 1]) / 2, pas = {hore: 'hp', dole: 'dp'}[rad], U = D.uchopy(x, vyber).filter(u => posuvny(u) && !u.stred && (vyber.druh === pas ? u.pas === pas : u.vaznica ? rad === 'dole' : u.uzol && u.uzol[0] === pas[0])), na = s => U.find(u => Math.abs(u.s - s) <= TOL);
  const [a, b] = [na(A), na(B)], naB = b && (!a || Math.abs(B - stred) <= Math.abs(A - stred) + 1); return naB ? {q: b, od: A, zn: 1} : a ? {q: a, od: B, zn: -1} : null;
}
export function uchopSklonu(x, D, vyber, i) {
  const C = x.tvar[vyber.druh === 'hp' ? 'H' : 'G'], stred = (C[0][0] + C[C.length - 1][0]) / 2, U = D.uchopy(x, vyber).filter(u => u.pas === vyber.druh && u.lom && u.vlastny), na = s => U.find(u => Math.abs(u.s - s) <= TOL), [A, B] = [C[i][0], C[i + 1][0]], [a, b] = [na(A), na(B)];
  return b && (!a || Math.abs(B - stred) <= Math.abs(A - stred) + 1) ? {q: b, k: 'ul'} : a ? {q: a, k: 'up'} : null;
}
export function pisCislo({plocha, kde, text, uloz, hotovo}) {
  const r = plocha.getBoundingClientRect(), b = kde.getBoundingClientRect(); let hotove = false; const e = h('input', {trieda: 'rz-pis', value: text, inputmode: 'decimal', autocomplete: 'off', 'aria-label': 'nová hodnota'});
  const koniec = zapis => { if (hotove) return; hotove = true; const v = parseFloat(e.value.replace(/\s/g, '').replace(',', '.')); e.remove(); if (!zapis || !Number.isFinite(v) || e.value === text || uloz(v) === false) hotovo(); };
  ['pointerdown', 'pointerup', 'dblclick'].forEach(t => e.addEventListener(t, ev => ev.stopPropagation(), {passive: true})); e.addEventListener('blur', () => koniec(true)); e.addEventListener('keydown', ev => { ev.stopPropagation(); if (ev.key === 'Enter' || ev.key === 'Escape') { ev.preventDefault(); koniec(ev.key === 'Enter'); } });
  plocha.append(e); e.style.left = (b.left + b.right) / 2 - r.left - e.offsetWidth / 2 + 'px'; e.style.top = (b.top + b.bottom) / 2 - r.top - e.offsetHeight / 2 + 'px'; setTimeout(() => { e.focus(); e.select(); }); return e;
}
