// Písanie textu priamo na liste: políčko leží presne na texte a je rovnako veľké. Enter alebo klik mimo = hotovo, Esc = zrušiť.
// Vlastník: tento súbor; zvonka pisanie(koren, A) → {otvor(tvarPrvku(text) → prvok kresby, rovina, hodnota, hotovo(text | null)), vPoli([x0, y0, x1, y1] (mm papiera), výška písma mm, hodnota, hotovo, napoveda), potvrd(), zavri(), otvorene(), umiestni()}.
import {h} from '../spolocne/ui.js';
import {tvar} from '../model/kresbaTvary.js';
import {em, sirka} from '../model/vykresy/pismo.js';
import {zListu} from '../model/vykresy/kresbaListu.js';
import {naPapier} from '../model/vykresy/pohlad.js';

export function pisanie(koren, A) {
  let i = null, miesto = null, koniec = null;
  function zacni(hodnota, hotovo, napoveda = '') {
    zavri(); koniec = hotovo; i = h('input', {trieda: 'vk-pis', 'aria-label': 'text', spellcheck: 'false', maxlength: 200, value: hodnota, placeholder: napoveda});
    i.addEventListener('keydown', ev => { ev.stopPropagation(); if (ev.key === 'Enter') { ev.preventDefault(); potvrd(); } else if (ev.key === 'Escape') { ev.preventDefault(); const k = koniec; zavri(); k(null); } }); i.addEventListener('input', umiestni);
    koren.append(i); umiestni(); i.focus(); i.select();
  }
  function umiestni() { if (!i) return; const {p, vel, u, s, zar} = miesto(i.value), px = Math.max(11, vel * A.k()), w = s != null ? s * A.k() : Math.max(px * 3, sirka(i.value || i.placeholder || 'text', px) + px), [x, y] = A.naPx(p), v = px * 1.35; Object.assign(i.style, {fontSize: px + 'px', height: v + 'px', width: w + 'px', left: (zar === 'stred' ? x - w / 2 : x) + 'px', top: (y - v + px * 0.3) + 'px', transform: u ? `rotate(${-u}rad)` : '', transformOrigin: (zar === 'stred' ? '50%' : '0') + ' ' + (v - px * 0.3) + 'px', textAlign: zar === 'stred' ? 'center' : 'left'}); }
  function potvrd() { if (!i) return; const t = i.value.trim(), k = koniec; zavri(); k(t); }
  function zavri() { if (!i) return; const e = i; i = null; koniec = null; e.remove(); }
  return {
    otvor(prvok, rovina, hodnota, hotovo) { miesto = t => { const q = zListu(prvok(t || ' '), rovina.m, A.V()), x = tvar(q, sirka).texty[0]; return {p: naPapier(rovina, x.p), vel: x.vp / rovina.m, u: x.u, zar: x.zar}; }; zacni(hodnota, hotovo); },
    vPoli(r, vyska, hodnota, hotovo, napoveda) { miesto = () => ({p: [r[0] + 1, r[1] + 1.2], vel: em(vyska), u: 0, s: r[2] - r[0] - 2, zar: 'vlavo'}); zacni(hodnota, hotovo, napoveda); },
    potvrd, zavri, otvorene: () => !!i, umiestni,
  };
}
