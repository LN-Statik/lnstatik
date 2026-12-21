// Obrazovka zákazky: horná lišta + pracovná plocha (2D / 3D) + dolná lišta. Panely prídu v ďalšom kroku.
// Spája len lištu a scénu (každá je vlastník svojej časti); pohľad si pamätá táto karta prehliadača.
import {h, vymen} from '../spolocne/ui.js';
import {lista} from './lista.js';
import {scena} from './scena.js';
import {dolnaLista} from './dolna.js';

const PK = 'lns_pohlad', MK = 'lns_mriezka';      // pohľad a mriežku si pamätá táto karta prehliadača

export function zakazka(koren, {cislo, spravca, caka, naZakazky, naOdhlasenie}) {
  const plocha = h('div', {trieda: 'zp'});
  let pohlad = sessionStorage.getItem(PK) === '2d' ? '2d' : '3d';
  const L = lista({cislo, spravca, naZakazky, naOdhlasenie, naPohlad: k => nastav(k)});
  vymen(koren, h('div', {trieda: 'zk-obr'}, L.prvok, plocha));
  const S = scena(plocha);
  const D = dolnaLista({naMriezku: on => mriezka(on), naCelyPohlad: () => S.domov()}); plocha.append(D.prvok);
  function mriezka(on) { try { sessionStorage.setItem(MK, on ? '1' : '0'); } catch (e) { /* nič */ } D.mriezka(on); S.mriezka(on); }
  mriezka(sessionStorage.getItem(MK) !== '0');
  function nastav(k) { pohlad = k; try { sessionStorage.setItem(PK, k); } catch (e) { /* nič */ } L.pohlad(k); S.pohlad(k); }
  nastav(pohlad); L.ohlasenie(caka);
  return {zrus() { L.zrus(); S.zrus(); }, ohlasenie: L.ohlasenie};      // upratanie pri odchode z obrazovky; ohlásenie pre správcu na koliesku
}
