// Dolná lišta výkresov (rovnako veľká ako všade): Výber · vložiť z modelu (Pôdorys, Prvok, 3D, Detail, Tabuľka) | kresliť na list · upraviť | PDF · pomôcky · celý list. Výber, čo vložiť, je v ponuke nad tlačidlom – jeden klik = vložené; keď je možnosť jediná, vloží sa hneď.
// Vlastník: tento súbor; zvonka lista(A) → {prvok, zrus()}.
import {h} from '../spolocne/ui.js';
import {ikonaK} from '../spolocne/ikonyK.js';
import {SMERY} from '../model/vykresy/priestor.js';
import {TABULKY} from '../model/vykresy/tabulka.js';
import {roznePlochy, menoPlochy} from '../model/vykresy/doskyListu.js';
import {pomockyLista} from '../zakazka/pomockyLista.js';
import {NASTROJE} from './kresli.js';
import {UPRAVY} from './upravyListu.js';
import {ulozPdf} from './uloz.js';

const REZ = 1000;      // mm nad podlahou: predvolená výška vodorovného rezu pôdorysu
export function lista(A) {
  let ponuka = null; const odd = () => h('i', {trieda: 'zd-odd'});
  const mimo = ev => { if (ponuka && !ponuka.obal.contains(ev.target)) zavri(); }, esc = ev => { if (ev.key === 'Escape') { ev.stopPropagation(); zavri(); } };
  function zavri() { if (!ponuka) return; ponuka.okno.remove(); ponuka.b.classList.remove('on'); ponuka = null; document.removeEventListener('pointerdown', mimo, true); document.removeEventListener('keydown', esc, true); }
  function otvor(b, obsah, trieda = '') { const bola = ponuka && ponuka.b === b; zavri(); if (bola) return; const okno = h('div', {trieda: 'zd-okno vk-ponuka ' + trieda, role: 'menu'}, obsah), obal = b.parentNode; obal.append(okno); b.classList.add('on'); ponuka = {b, okno, obal}; document.addEventListener('pointerdown', mimo, true); document.addEventListener('keydown', esc, true); }
  const riadok = (n, maly, f, data) => h('button', {type: 'button', role: 'menuitem', ...data, onclick: () => { zavri(); f(); }}, h('span', {}, n), maly ? h('small', {}, maly) : null);
  // jediná možnosť sa vloží hneď
  const alebo = (b, L, trieda) => { if (!L.length) return A.hlas('V modeli zatiaľ nie je čo vložiť.'); if (L.length === 1) { zavri(); return L[0][2](); } otvor(b, L.map(([n, maly, f, data]) => riadok(n, maly, f, data)), trieda); };
  const PONUKY = {
    podorys(b) { const S = A.Z().podlazia(), viac = S.filter(q => q.krov).length > 1; const daj = (n, popis, pd, rez, kluc) => [n, popis, () => A.akcie.vlozPohlad({druh: 'podorys', pd: pd.id, rez}), {'data-vloz-podorys': pd.id + kluc}]; alebo(b, S.flatMap(({pd, krov, steny, strop, zaklady}) => [...(krov ? [daj('Pôdorys krovu' + (viac ? ' – ' + pd.n : ''), 'zhora', pd, null, ':krov')] : []), ...(strop ? [daj('Strop nad ' + pd.n, 'zhora', pd, null, ':strop')] : []), ...(steny ? [daj('Pôdorys ' + pd.n, krov || strop ? 'rez 1 m' : 'zhora', pd, krov || strop ? REZ : null, '')] : []), ...(zaklady != null ? [daj('Základy ' + pd.n, 'rez pod podlahou', pd, zaklady, ':zaklady')] : [])])); },
    prvok(b) { const G = new Map(); for (const p of A.Z().prvky()) (G.get(p.nazov) || G.set(p.nazov, []).get(p.nazov)).push(p); if (!G.size) return A.hlas('V modeli zatiaľ nie je žiadny drevený prvok.');
      otvor(b, [...G].map(([n, L]) => h('div', {trieda: 'vk-skup'}, h('span', {trieda: 'vk-skup-n'}, n), h('div', {trieda: 'vk-cipy'}, L.map(p => h('button', {type: 'button', 'data-vloz-prvok': p.id, title: p.rozmer.map(v => v.toLocaleString('sk-SK')).join(' × ') + ' mm · ' + p.pocet + ' ks', onclick: () => { zavri(); A.akcie.vlozPohlad({druh: 'prvok', prvok: p.id}); }}, p.znacka || p.rozmer.slice(0, 2).map(v => v.toLocaleString('sk-SK')).join(' × '))))))
        .concat(oplastenie()), 'siroka'); },
    d3(b) { alebo(b, [['Ako teraz v 3D', '', A.smer3d()], ...SMERY.map(([, n, a, e]) => [n, '', [a, e]])].map(([n, m, smer], i) => [n, m, () => A.akcie.vlozPohlad({druh: '3d', smer: smer.map(Math.round)}), {'data-vloz-3d': i ? SMERY[i - 1][0] : 'teraz'}])); },
    tabulka(b) { alebo(b, TABULKY.map(([k, n]) => [n, '', () => A.akcie.vlozTabulku(k), {'data-vloz-tabulka': k}])); },
    pdf(b) { const n = A.V().listy.length, uloz = L => ulozPdf(A, L); alebo(b, [['Tento list', '', () => uloz([A.l()]), {'data-pdf': 'list'}], ...(n > 1 ? [['Všetky listy', String(n), () => uloz(A.V().listy), {'data-pdf': 'vsetky'}]] : [])]); },
  };
  // rozloženie dosiek: po plochách alebo celé naraz na nové listy
  function oplastenie() {
    const P = roznePlochy(A.Z()), cip = (n, f, data) => h('button', {type: 'button', ...data, onclick: () => { zavri(); f(); }}, n); if (!P.length) return [];
    return [h('div', {trieda: 'vk-skup'}, h('span', {trieda: 'vk-skup-n'}, 'Opláštenie'), h('div', {trieda: 'vk-cipy'}, cip('Všetko na listy', () => A.akcie.vlozOplastenie(), {'data-vloz-oplastenie': ''}), P.map(p => cip(menoPlochy(p).replace(/^(Stena|Väzník) /, ''), () => A.akcie.vlozPohlad({druh: 'prvok', prvok: p.id, dosky: p.strana, koty: true}), {'data-vloz-dosky': p.id + ':' + p.strana}))))];
  }
  const vloz = (k, ik, n, navod) => { const b = h('button', {type: 'button', trieda: 'rz-druh vk-v', title: n + ' – ' + navod, 'aria-label': n, 'aria-haspopup': 'true', 'data-vloz': k, onclick: () => { A.zapni('vyber'); PONUKY[k](b); }}, ikonaK(ik), h('small', {}, n)); return h('div', {trieda: 'zd-obal vk-obal'}, b); };
  const nastroj = (k, ik, n, navod, maly) => h('button', {type: 'button', trieda: maly ? 'rz-druh vk-v' : '', title: n + ' – ' + navod, 'aria-label': n, 'data-vk-nastroj': k, onclick: () => A.zapni(A.nastroj() === k ? 'vyber' : k)}, ikonaK(ik), maly ? h('small', {}, n) : null);
  const vlavo = h('div', {trieda: 'zd-g'}, nastroj('vyber', 'vyber', 'Výber', 'klik = pohľad, kóta, text…; ťahaním posunieš; dvojklik do pohľadu = posun obsahu; dvojklik na text = písať'), odd(), vloz('podorys', 'vkPodorys', 'Pôdorys', 'podlažie zhora alebo v reze'), vloz('prvok', 'vkPrvok', 'Prvok', 'väzník, väzba, väznica, stĺp… z boku'), vloz('d3', 'vk3d', '3D', 'rovnobežný pohľad na celý model'), nastroj('detail', 'vkDetail', 'Detail', 'klikni stred v pohľade a potom veľkosť; Tab = kruh / obdĺžnik', true), vloz('tabulka', 'vkTabulka', 'Tabuľka', 'výkaz reziva, zoznam prvkov alebo spoje'));
  const PO = pomockyLista(A.K, {krokVListe: false}), ZACIATKY = new Set(['ciara', 'posun']);      // pred nimi je oddeľovač skupiny
  const stred = h('div', {trieda: 'zd-g vk-nastroje'}, [...NASTROJE, ...UPRAVY].map(([k, ik, n, navod, kl]) => { const b = nastroj(k, ik, n + (kl ? ' (' + kl + ')' : ''), navod); return ZACIATKY.has(k) ? [odd(), b] : b; })), vpravo = h('div', {trieda: 'zd-g vk-vpravo'}, vloz('pdf', 'vkPdf', 'PDF', 'presná veľkosť papiera a mierka'), odd(), PO.obal, h('button', {type: 'button', title: 'celý list – aj dvojklik kolieskom', 'aria-label': 'celý list', 'data-vk-cely': '', onclick: () => A.cely()}, ikonaK('celyPohlad')));
  const prvok = h('div', {trieda: 'zd vk-zd'}, h('div', {trieda: 'zd-panel'}, vlavo, stred, vpravo)), obnov = () => { PO.obnov(); prvok.querySelectorAll('[data-vk-nastroj]').forEach(b => b.classList.toggle('on', b.dataset.vkNastroj === A.nastroj())); };
  A.naZmenu(obnov); obnov(); return {prvok, zrus() { zavri(); PO.zrus(); }};
}
