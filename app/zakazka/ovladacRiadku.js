// Ovládač riadku v ľavom paneli (22. 12. používateľ: „často používané ľahko dostupné, ostatné skryté“): ukázať · len tento · zamknúť – každé na jeden klik. Rovnaký pri druhoch prvkov, podlažiach aj hladinách.
// Vlastník: tento súbor; zvonka ovladac(id, [vidno, len tento, zamknuté], [zmenVidno(bool), zmenLen(bool), zmenZamok(bool)]) → prvok, sipka(otvorené, názov, klik, data?) → šípka rozbalenia.
import {h} from '../spolocne/ui.js';
import {znak} from '../obal/ikony.js';

export const ovladac = (id, [vid, len, zam], [menVid, menLen, menZam]) => h('span', {trieda: 'lp-tri'}, [['vid', vid, vid ? 'skryť' : 'ukázať', 'oko', menVid], ['len', len, len ? 'ukázať všetko' : 'len tento', 'sam', menLen], ['zamok', zam, zam ? 'odomknúť' : 'zamknúť – nedá sa vybrať', 'zamok', menZam]].map(([k, zap, title, ik, zmen]) =>
  h('button', {type: 'button', ['data-' + k]: id, trieda: zap ? 'on' : '', title, 'aria-pressed': String(zap), onclick: ev => { ev.stopPropagation(); zmen(!zap); }}, znak(ik, 15))));
export const sipka = (otv, title, klik, data = {}) => h('button', {trieda: 'lp-roz' + (otv ? ' otv' : ''), type: 'button', title, 'aria-expanded': String(otv), ...data, onclick: ev => { ev.stopPropagation(); klik(); }}, znak('dalej', 12));
