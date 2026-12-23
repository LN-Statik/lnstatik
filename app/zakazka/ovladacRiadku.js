// Ovládač riadku v ľavej lište (22. 12. používateľ: „často používané ľahko dostupné, ostatné skryté“): ukázať · len tento · zamknúť – každé na jeden klik. Rovnaký pri druhoch prvkov, úrovniach aj hladinách.
// Vlastník: tento súbor; zvonka ovladac(id, [vidno, len tento, zamknuté], [zmenVidno(bool), zmenLen(bool), zmenZamok(bool)]) → prvok.
import {h} from '../spolocne/ui.js';
import {ikonaK} from '../spolocne/ikonyK.js';

export const ovladac = (id, [vid, len, zam], [menVid, menLen, menZam]) => h('span', {trieda: 'lp-tri'}, [['vid', vid, vid ? 'skryť' : 'ukázať', vid ? 'oko' : 'okoNie', menVid], ['len', len, len ? 'ukázať všetko' : 'len tento', 'len', menLen], ['zamok', zam, zam ? 'odomknúť' : 'zamknúť – nedá sa vybrať', 'zamok', menZam]].map(([k, zap, title, ik, zmen]) =>
  h('button', {type: 'button', ['data-' + k]: id, trieda: zap ? 'on' : '', title, 'aria-pressed': String(zap), onclick: ev => { ev.stopPropagation(); zmen(!zap); }}, ikonaK(ik, 14))));
