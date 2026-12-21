// Obrazovka zákazky: horná lišta + pracovná plocha (2D / 3D) + dolná lišta. Panely prídu v ďalšom kroku.
// Spája len lištu a scénu (každá je vlastník svojej časti); pohľad si pamätá táto karta prehliadača.
import {h, vymen} from '../spolocne/ui.js';
import {lista} from './lista.js';
import {scena} from './scena.js';
import {dolnaLista} from './dolna.js';

const PK = 'lns_pohlad';

export function zakazka(koren, {cislo, spravca, caka, naZakazky, naOdhlasenie}) {
  const plocha = h('div', {trieda: 'zp'});
  let pohlad = sessionStorage.getItem(PK) === '2d' ? '2d' : '3d';
  const L = lista({cislo, spravca, naZakazky, naOdhlasenie, naPohlad: k => nastav(k)});
  vymen(koren, h('div', {trieda: 'zk-obr'}, L.prvok, plocha));
  const S = scena(plocha);
  plocha.append(dolnaLista({naCelyPohlad: () => S.domov()}).prvok);
  function nastav(k) { pohlad = k; try { sessionStorage.setItem(PK, k); } catch (e) { /* nič */ } L.pohlad(k); S.pohlad(k); }
  nastav(pohlad); L.ohlasenie(caka);
  return {zrus() { L.zrus(); S.zrus(); }, ohlasenie: L.ohlasenie};      // upratanie pri odchode z obrazovky; ohlásenie pre správcu na koliesku
}
