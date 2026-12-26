// Karta vľavo hore pod znakom LN (25. 12. 20:18 „sem chcem pod LN nejako rozumne podlažia“, 20:32 „chcem mať možnosť to rozbaliť na panel a nech to tam viem presnejšie nastaviť“): podlažia zhora nadol ako v dome. Rovnaká šírka a štýl ako stĺpec nástrojov pod ňou.
//   Hore dve tlačidlá: + pridá, druhé otvorí vedľa panel s presnými nastaveniami. Klik na riadok ho zvolí.
//   V reporte je to zbalený panel Listy; rozbalený má hore tie isté dve tlačidlá na tom istom mieste (vykresy/listy.js).
// Vlastník: tento súbor; zvonka hlavicka(prvé tlačidlo, rozbaliť, ikona prvého?) → prvok (údaje tlačidiel ako sleduj.js – tl, navyše klik), karta(V) → prvok. V.karta() → {n (názov), pridaj: {n, klik} | null, rozbal: {n, klik, on} | null, L: [{k, n (text), popis? (pod kurzorom), on, tlm? (skryté), klik, dvojklik?, data?}…]} | null.
import {h, vymen} from '../spolocne/ui.js';
import {ikonaNastroja} from './ikony.js';
import {sleduj, tl} from './sleduj.js';

export const hlavicka = (prve, rozbal, ikona = ikonaNastroja('sjNovy', 14)) => h('div', {trieda: 'hlavicka'}, prve && tl(prve, prve.klik, null, ikona), rozbal && tl(rozbal, rozbal.klik, null, ikonaNastroja('panel', 14)));
export function karta(V) {
  const prvok = h('div', {trieda: 'sklo podlazia', role: 'group'});
  const teraz = sleduj(V, () => V.karta(), q => {
    prvok.hidden = !q; if (!q) { vymen(prvok); return; } prvok.setAttribute('aria-label', q.n); const stare = prvok.querySelector('.riadky'), hore = stare ? stare.scrollTop : 0;
    vymen(prvok, hlavicka(q.pridaj && {...q.pridaj, data: {'data-pridaj': '', ...q.pridaj.data}, klik: () => teraz().pridaj.klik()}, q.rozbal && {n: q.rozbal.n, zap: !!q.rozbal.on, data: {'data-rozbal': ''}, klik: () => teraz().rozbal.klik()}),
      h('div', {trieda: 'riadky'}, q.L.map((o, i) => h('button', {type: 'button', title: o.popis || null, trieda: o.tlm ? 'tlm' : null, 'aria-current': o.on ? 'true' : null, ...o.data, onclick: () => teraz().L[i].klik(), ondblclick: () => { const f = teraz().L[i].dvojklik; if (f) f(); }}, h('span', {}, o.n))))); prvok.querySelector('.riadky').scrollTop = hore;
    const on = prvok.querySelector('.riadky [aria-current]'), okno = prvok.querySelector('.riadky'); if (on && (on.offsetTop < okno.scrollTop || on.offsetTop + on.offsetHeight > okno.scrollTop + okno.clientHeight)) okno.scrollTop = on.offsetTop - okno.clientHeight / 2;
  });
  return prvok;
}
