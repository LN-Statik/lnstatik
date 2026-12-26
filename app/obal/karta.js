// Zbalený panel Listy v reporte (26. 12.): malá karta vľavo hore, listy pod sebou, rovnaký štýl ako stĺpec nástrojov. Klik na riadok list zvolí, dvojklik otvorí jeho nastavenia; hore je pridanie a rozbalenie na celý panel.
//   Rozbalený panel má hore tie isté dve tlačidlá na tom istom mieste (vykresy/listy.js), preto pri rozbalení neposkočia.
// Vlastník: tento súbor; zvonka hlavicka(prvé tlačidlo, rozbaliť, ikona prvého?) → prvok (údaje tlačidiel ako sleduj.js – tl, navyše klik), karta(V) → prvok. V.karta() → {n (názov), pridaj: {n, klik} | null, rozbal: {n, klik, on} | null, L: [{k, n (text), popis? (pod kurzorom), on, klik, dvojklik, data?}…]} | null.
import {h, vymen} from '../spolocne/ui.js';
import {ikonaNastroja} from './ikony.js';
import {sleduj, tl} from './sleduj.js';

export const hlavicka = (prve, rozbal, ikona = ikonaNastroja('sjNovy', 16)) => h('div', {trieda: 'hlavicka'}, prve && tl(prve, prve.klik, null, ikona), rozbal && tl(rozbal, rozbal.klik, null, ikonaNastroja('panel', 16)));
export function karta(V) {
  const prvok = h('div', {trieda: 'sklo zbalene', role: 'group'});
  const teraz = sleduj(V, () => V.karta(), q => {
    prvok.hidden = !q; if (!q) { vymen(prvok); return; } prvok.setAttribute('aria-label', q.n); const stare = prvok.querySelector('.riadky'), hore = stare ? stare.scrollTop : 0;
    vymen(prvok, hlavicka(q.pridaj && {...q.pridaj, data: {'data-pridaj': '', ...q.pridaj.data}, klik: () => teraz().pridaj.klik()}, q.rozbal && {n: q.rozbal.n, zap: !!q.rozbal.on, data: {'data-rozbal': ''}, klik: () => teraz().rozbal.klik()}),
      h('div', {trieda: 'riadky'}, q.L.map((o, i) => h('button', {type: 'button', title: o.popis || null, 'aria-current': o.on ? 'true' : null, ...o.data, onclick: () => teraz().L[i].klik(), ondblclick: () => teraz().L[i].dvojklik()}, h('span', {}, o.n))))); prvok.querySelector('.riadky').scrollTop = hore;
    const on = prvok.querySelector('.riadky [aria-current]'), okno = prvok.querySelector('.riadky'); if (on && (on.offsetTop < okno.scrollTop || on.offsetTop + on.offsetHeight > okno.scrollTop + okno.clientHeight)) okno.scrollTop = on.offsetTop - okno.clientHeight / 2;
  });
  return prvok;
}
