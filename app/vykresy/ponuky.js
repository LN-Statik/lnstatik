// Ponuky reportu: čo sa z modelu vloží na list (pôdorys, prvok, 3D, tabuľka) a PDF. Otvorí sa vedľa ikony, jeden klik = vložené; keď je možnosť jediná, vloží sa hneď. Zatvorí sa klikom mimo alebo Esc.
// Vlastník: tento súbor; zvonka ponuky(A, plocha) → {otvor('podorys' | 'prvok' | 'd3' | 'tabulka' | 'pdf', prvok, pri ktorom sa otvorí), akt() → otvorená | null, zavri()}.
import {h} from '../spolocne/ui.js';
import {SMERY} from '../model/vykresy/priestor.js';
import {TABULKY} from '../model/vykresy/tabulka.js';
import {roznePlochy, menoPlochy} from '../model/vykresy/doskyListu.js';
import {ulozPdf} from './uloz.js';

const REZ = 1000, OKRAJ = 8, mm = v => v.toLocaleString('sk-SK');      // mm nad podlahou: predvolená výška vodorovného rezu pôdorysu; px od ikony a od kraja plochy
export function ponuky(A, plocha) {
  let P = null;      // {k, okno, pri}
  const mimo = ev => { if (!P.okno.contains(ev.target) && !P.pri.contains(ev.target)) zavri(); }, esc = ev => { if (ev.key === 'Escape') { ev.stopImmediatePropagation(); zavri(); } };
  function zavri() { if (!P) return; P.okno.remove(); P = null; document.removeEventListener('pointerdown', mimo, true); document.removeEventListener('keydown', esc, true); A.ozvi(); }
  function ukaz(k, pri, obsah, trieda = '') {
    const okno = h('div', {trieda: 'sklo vk-ponuka ' + trieda, role: 'menu'}, obsah); P = {k, okno, pri}; plocha.append(okno); document.addEventListener('pointerdown', mimo, true); document.addEventListener('keydown', esc, true);
    const R = plocha.getBoundingClientRect(), r = pri.getBoundingClientRect(), vlavo = r.left - R.left < R.width / 2; okno.style.left = Math.round(vlavo ? r.right - R.left + OKRAJ : r.left - R.left - okno.offsetWidth - OKRAJ) + 'px'; okno.style.top = Math.round(Math.max(OKRAJ, Math.min(r.top - R.top, R.height - okno.offsetHeight - OKRAJ))) + 'px'; A.ozvi();
  }
  const riadok = ([n, maly, f, data]) => h('button', {type: 'button', role: 'menuitem', ...data, onclick: () => { zavri(); f(); }}, h('span', {}, n), maly ? h('small', {}, maly) : null), cip = (n, f, data, title) => h('button', {type: 'button', title, ...data, onclick: () => { zavri(); f(); }}, n), skupina = (n, L) => h('div', {trieda: 'vk-skup'}, h('span', {trieda: 'vk-skup-n'}, n), h('div', {trieda: 'vk-cipy'}, L));
  const alebo = (k, pri, L) => !L.length ? A.hlas('V modeli zatiaľ nie je čo vložiť.') : L.length === 1 ? L[0][2]() : ukaz(k, pri, L.map(riadok));      // jediná možnosť sa vloží hneď
  // rozloženie dosiek: po plochách alebo celé naraz na nové listy
  function oplastenie() { const L = roznePlochy(A.Z()); return L.length ? [skupina('Opláštenie', [cip('Všetko na listy', () => A.akcie.vlozOplastenie(), {'data-vloz-oplastenie': ''}), ...L.map(p => cip(menoPlochy(p).replace(/^(Stena|Väzník) /, ''), () => A.akcie.vlozPohlad({druh: 'prvok', prvok: p.id, dosky: p.strana, koty: true}), {'data-vloz-dosky': p.id + ':' + p.strana}))])] : []; }
  const OBSAH = {
    podorys(k, b) { const S = A.Z().podlazia(), viac = S.filter(q => q.krov).length > 1, daj = (n, popis, pd, rez, kluc) => [n, popis, () => A.akcie.vlozPohlad({druh: 'podorys', pd: pd.id, rez}), {'data-vloz-podorys': pd.id + kluc}];
      alebo(k, b, S.flatMap(({pd, krov, steny, strop, zaklady}) => [...(krov ? [daj('Pôdorys krovu' + (viac ? ' – ' + pd.n : ''), 'zhora', pd, null, ':krov')] : []), ...(strop ? [daj('Strop nad ' + pd.n, 'zhora', pd, null, ':strop')] : []), ...(steny ? [daj('Pôdorys ' + pd.n, krov || strop ? 'rez 1 m' : 'zhora', pd, krov || strop ? REZ : null, '')] : []), ...(zaklady != null ? [daj('Základy ' + pd.n, 'rez pod podlahou', pd, zaklady, ':zaklady')] : [])])); },
    prvok(k, b) { const G = new Map(); for (const p of A.Z().prvky()) (G.get(p.nazov) || G.set(p.nazov, []).get(p.nazov)).push(p); if (!G.size) return A.hlas('V modeli zatiaľ nie je žiadny drevený prvok.');
      ukaz(k, b, [...[...G].map(([n, L]) => skupina(n, L.map(p => cip(p.znacka || p.rozmer.slice(0, 2).map(mm).join(' × '), () => A.akcie.vlozPohlad({druh: 'prvok', prvok: p.id}), {'data-vloz-prvok': p.id}, p.rozmer.map(mm).join(' × ') + ' mm; ' + p.pocet + ' ks')))), ...oplastenie()], 'siroka'); },
    d3(k, b) { alebo(k, b, [['Ako teraz v 3D', A.smer3d()], ...SMERY.map(([, n, a, e]) => [n, [a, e]])].map(([n, smer], i) => [n, '', () => A.akcie.vlozPohlad({druh: '3d', smer: smer.map(Math.round)}), {'data-vloz-3d': i ? SMERY[i - 1][0] : 'teraz'}])); },
    tabulka(k, b) { alebo(k, b, TABULKY.map(([t, n]) => [n, '', () => A.akcie.vlozTabulku(t), {'data-vloz-tabulka': t}])); },
    pdf(k, b) { const n = A.V().listy.length; alebo(k, b, [['Tento list', '', () => ulozPdf(A, [A.l()]), {'data-pdf': 'list'}], ...(n > 1 ? [['Všetky listy', String(n), () => ulozPdf(A, A.V().listy), {'data-pdf': 'vsetky'}]] : [])]); }};
  return {otvor(k, b) { const bola = P && P.k; zavri(); if (b && bola !== k) OBSAH[k](k, b); }, akt: () => P && P.k, zavri};
}
