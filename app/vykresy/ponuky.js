// Zoznamy, čo z modelu vložiť na list (pôdorys, prvok, 3D, tabuľka). Malá tabuľka vľavo od stĺpca Vložiť, vždy v strede jeho popisov; jeden klik = vložené a tabuľka zmizne, zmizne aj po kliku mimo alebo Esc (26. 12. 06:43 používateľ). Keď je možnosť jediná, vloží sa hneď.
// Vlastník: tento súbor; zvonka ponuky(A, plocha) → {otvor('podorys' | 'prvok' | 'd3' | 'tabulka') – to isté znova zatvorí, akt() → otvorená | null, zavri()}.
import {h} from '../spolocne/ui.js';
import {SMERY} from '../model/vykresy/priestor.js';
import {TABULKY} from '../model/vykresy/tabulka.js';
import {roznePlochy, menoPlochy} from '../model/vykresy/doskyListu.js';

const REZ = 1000, OKRAJ = 8, mm = v => v.toLocaleString('sk-SK');      // mm nad podlahou: predvolená výška vodorovného rezu pôdorysu; px od stĺpca a od kraja plochy
export function ponuky(A, plocha) {
  let P = null; const stlpec = () => plocha.querySelector('.kraj');      // P = {k, okno}
  const mimo = ev => { if (!P.okno.contains(ev.target) && !stlpec().contains(ev.target)) zavri(); }, esc = ev => { if (ev.key === 'Escape') { ev.stopImmediatePropagation(); zavri(); } };
  function zavri() { if (!P) return; P.okno.remove(); P = null; document.removeEventListener('pointerdown', mimo, true); document.removeEventListener('keydown', esc, true); A.ozvi(); }
  function ukaz(k, obsah, trieda = '') {
    const okno = h('div', {trieda: 'sklo vk-ponuka ' + trieda, role: 'menu'}, obsah); P = {k, okno}; plocha.append(okno); document.addEventListener('pointerdown', mimo, true); document.addEventListener('keydown', esc, true);
    const R = plocha.getBoundingClientRect(), r = stlpec().getBoundingClientRect(); okno.style.right = Math.round(R.right - r.left + OKRAJ) + 'px'; okno.style.top = Math.round(Math.max(OKRAJ, Math.min((r.top + r.bottom) / 2 - R.top - okno.offsetHeight / 2, R.height - okno.offsetHeight - OKRAJ))) + 'px'; A.ozvi();
  }
  const riadok = ([n, maly, f, data]) => h('button', {type: 'button', role: 'menuitem', ...data, onclick: () => { zavri(); f(); }}, h('span', {}, n), maly ? h('small', {}, maly) : null), cip = (n, f, data, title) => h('button', {type: 'button', title, ...data, onclick: () => { zavri(); f(); }}, n), skupina = (n, L) => h('div', {trieda: 'vk-skup'}, h('span', {trieda: 'vk-skup-n'}, n), h('div', {trieda: 'vk-cipy'}, L));
  const alebo = (k, L) => !L.length ? A.hlas('V modeli zatiaľ nie je čo vložiť.') : L.length === 1 ? L[0][2]() : ukaz(k, L.map(riadok));      // jediná možnosť sa vloží hneď
  // rozloženie dosiek: po plochách alebo celé naraz na nové listy
  function oplastenie() { const L = roznePlochy(A.Z()); return L.length ? [skupina('Opláštenie', [cip('Všetko na listy', () => A.akcie.vlozOplastenie(), {'data-vloz-oplastenie': ''}), ...L.map(p => cip(menoPlochy(p).replace(/^(Stena|Väzník) /, ''), () => A.akcie.vlozPohlad({druh: 'prvok', prvok: p.id, dosky: p.strana, koty: true}), {'data-vloz-dosky': p.id + ':' + p.strana}))])] : []; }
  const OBSAH = {
    podorys(k) { const S = A.Z().podlazia(), viac = S.filter(q => q.krov).length > 1, daj = (n, popis, pd, rez, kluc) => [n, popis, () => A.akcie.vlozPohlad({druh: 'podorys', pd: pd.id, rez}), {'data-vloz-podorys': pd.id + kluc}];
      alebo(k, S.flatMap(({pd, krov, steny, strop, zaklady}) => [...(krov ? [daj('Pôdorys krovu' + (viac ? ' – ' + pd.n : ''), 'zhora', pd, null, ':krov')] : []), ...(strop ? [daj('Strop nad ' + pd.n, 'zhora', pd, null, ':strop')] : []), ...(steny ? [daj('Pôdorys ' + pd.n, krov || strop ? 'rez 1 m' : 'zhora', pd, krov || strop ? REZ : null, '')] : []), ...(zaklady != null ? [daj('Základy ' + pd.n, 'rez pod podlahou', pd, zaklady, ':zaklady')] : [])])); },
    prvok(k) { const G = new Map(); for (const p of A.Z().prvky()) (G.get(p.nazov) || G.set(p.nazov, []).get(p.nazov)).push(p); if (!G.size) return A.hlas('V modeli zatiaľ nie je žiadny drevený prvok.');
      ukaz(k, [...[...G].map(([n, L]) => skupina(n, L.map(p => cip(p.znacka || p.rozmer.slice(0, 2).map(mm).join(' × '), () => A.akcie.vlozPohlad({druh: 'prvok', prvok: p.id}), {'data-vloz-prvok': p.id}, p.rozmer.map(mm).join(' × ') + ' mm; ' + p.pocet + ' ks')))), ...oplastenie()], 'cipy'); },
    d3(k) { alebo(k, [['Ako teraz v 3D', A.smer3d()], ...SMERY.map(([, n, a, e]) => [n, [a, e]])].map(([n, smer], i) => [n, '', () => A.akcie.vlozPohlad({druh: '3d', smer: smer.map(Math.round)}), {'data-vloz-3d': i ? SMERY[i - 1][0] : 'teraz'}])); },
    tabulka(k) { alebo(k, TABULKY.map(([t, n]) => [n, '', () => A.akcie.vlozTabulku(t), {'data-vloz-tabulka': t}])); }};
  return {otvor(k) { const bola = P && P.k; zavri(); if (bola !== k) OBSAH[k](k); }, akt: () => P && P.k, zavri};
}
