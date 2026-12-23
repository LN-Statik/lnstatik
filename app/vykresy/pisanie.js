// Písanie textu priamo na liste: políčko leží presne na texte a je rovnako veľké. Enter alebo klik mimo = hotovo, Shift + Enter = ďalší riadok (text a popis), Esc = zrušiť (spolocne/pisanka.js).
// Vlastník: tento súbor; zvonka pisanie(koren, A) → {otvor(tvarPrvku(text) → prvok kresby, rovina, hodnota, hotovo(text | null)), vPoli({p: [x, y] (začiatok textu, mm papiera), em, s? (šírka)}, hodnota, hotovo, napoveda), potvrd(), zavri(), otvorene(), umiestni()}.
import {pisanka} from '../spolocne/pisanka.js';
import {tvar, riadky} from '../model/kresbaTvary.js';
import {sirka} from '../model/vykresy/pismo.js';
import {zListu} from '../model/vykresy/kresbaListu.js';
import {naPapier} from '../model/vykresy/pohlad.js';

const NAJMENEJ = 11;      // px
export function pisanie(koren, A) {
  let i = null, miesto = null, koniec = null;
  function zacni(hodnota, hotovo, napoveda = '', viac = false) { zavri(); koniec = hotovo; i = pisanka({trieda: 'vk-pis', hodnota, napoveda, riadky: viac, zmena: umiestni, hotovo: potvrd, zahod() { const k = koniec; zavri(); k(null); }}); koren.append(i.prvok); umiestni(); i.prvok.focus(); i.prvok.select(); }
  function umiestni() { if (!i) return; const t = i.prvok.value, {p, vel, u, s, zar} = miesto(t), px = Math.max(NAJMENEJ, vel * A.k()), [x, y] = A.naPx(p); i.poloz({x, y, px, sirka: s != null ? s * A.k() : Math.max(px * 3, ...riadky(t || i.prvok.placeholder || 'text').map(q => sirka(q, px))) + px, uhol: -u, stred: zar === 'stred'}); }
  function potvrd() { if (!i) return; const t = i.text(), k = koniec; zavri(); k(t); }
  function zavri() { if (!i) return; const e = i.prvok; i = null; koniec = null; e.remove(); }
  return {
    otvor(prvok, rovina, hodnota, hotovo) { miesto = t => { const q = zListu(prvok(t || ' '), rovina.m, A.V()), x = tvar(q, sirka).texty[0]; return {p: naPapier(rovina, x.p), vel: x.vp / rovina.m, u: x.u, zar: x.zar}; }; zacni(hodnota, hotovo, '', true); },
    vPoli({p, em, s}, hodnota, hotovo, napoveda) { miesto = () => ({p, vel: em, u: 0, s, zar: 'vlavo'}); zacni(hodnota, hotovo, napoveda); i.prvok.style.fontWeight = 600; },
    potvrd, zavri, otvorene: () => !!i, umiestni,
  };
}
