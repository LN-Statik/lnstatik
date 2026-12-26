// Zoznam detailov v ľavom paneli (Spoje → Zoznam) – knižnica, legenda, počty a kontrola v jednom, na aktívnom podlaží. Riadok: značka · čo to je · počet (+ bledé návrhy) · kód; klik ho vezme do ruky, pri vybratých spojoch ich naň vymení; klik na počet ich vyznačí (Ctrl + klik kdekoľvek v riadku pridá ďalší druh), kôš ich zmaže (23. 12. používateľ: „chcem vedieť vyznačiť a vymazať“); klik na + počet ponúkne len tieto návrhy.
//   Hore hľadanie; dole miesta bez spoja, spoje, ktoré nesedia, a rozostúpenie značiek. Čo sa ešte nepoužilo, je pod „Ostatné“.
// Vlastník: tento súbor; zvonka zoznamSpojov({stav, zobrazenie, kreslenie, spoje}) → {prvok, zrus()} (obsah panela, obal/panely.js).
import {h, vymen} from '../spolocne/ui.js';
import {znak} from '../obal/ikony.js';
import {nadpisPanela} from '../obal/panely.js';
import {SKUPINY, vsetky, popisObsahu} from './detaily.js';
import {rozlis} from './znacky.js';
import {ikonaZnacky} from './ikona.js';
import {vezmi, vybrateSpoje} from './rodiny.js';

const bezDlznov = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();      // hľadanie bez mäkčeňov a dĺžňov
let ostatne = null;      // rozbalená zvyšná knižnica (null = sama: otvorená, kým sa nič nepoužilo); drží sa, kým je appka otvorená
export function zoznamSpojov({stav: S, zobrazenie: Z, kreslenie: K, spoje: SP}) {
  let hladane = '', mazane = 0; const P = {K, S, SP}, hladaj = h('input', {trieda: 'spj-hladaj', placeholder: 'Hľadať', 'aria-label': 'hľadať detail', spellcheck: 'false', oninput: () => { hladane = hladaj.value.trim(); kresli(); }}); hladaj.addEventListener('keydown', ev => { if (ev.key === 'Escape') { hladaj.value = hladane = ''; hladaj.blur(); kresli(); } ev.stopPropagation(); });
  const zoznam = h('div', {trieda: 'spj-telo'}), pata = h('div', {trieda: 'spj-pata'}), prvok = h('div', {trieda: 'spj'}, nadpisPanela('Spoje'), hladaj, zoznam, pata), naPd = p => (S.p.model.podlazia.find(x => x.id === p.pd) || S.p.model.podlazia[0]).id;

  // počty značiek na aktívnom podlaží (pri kotvách každá): kód → {ids položených, n, navrhov}
  function pocty() { const pd = Z.podlazie().id, V = SP.V(), M = new Map(), daj = k => M.get(k) || M.set(k, {ids: [], n: 0, navrhov: 0, novy: null}).get(k); for (const p of S.p.model.prvky) if (p.typ === 'spoj' && naPd(p) === pd) { const q = daj(p.kod); q.ids.push(p.id); q.n += V && V.spoje[p.id] ? V.spoje[p.id].n : 1; } if (V && SP.st.navrhy) for (const g of V.miesta) if (g.pd === pd) for (const x of g.navrh) { const q = daj(x.kod); q.navrhov += x.n; q.novy = x.novy || q.novy; } return M; }
  const vRuke = () => K.aktivny() === 'spoj' ? K.moznosti.spoj.kod : null;
  // vyznačiť všetky spoje druhu na podlaží; pridat = k už vyznačeným (druhý raz ich odoberie)
  function vyznac(ids, pridat) { const V = vybrateSpoje(P), je = ids.every(id => V.includes(id)); K.nastroj('vyber'); K.vyber(pridat ? je ? V.filter(id => !ids.includes(id)) : [...new Set([...V, ...ids])] : je && V.length === ids.length ? [] : ids); }
  function zmazVsetky(d, p) { const t = performance.now(); if (t - mazane < 600) return; mazane = t; K.nastroj('vyber'); K.vyber([]); SP.zmaz(p.ids); K.hlas('Zmazané: ' + p.n + ' × ' + d.n + '.', {n: 'Vrátiť', fn: () => S.spat()}); }      // ďalší druh sa po zmazaní posunie pod myš – dvojklik na kôš preto nezmaže aj ten
  function riadok(d, p, cislo, vyb) {      // vyb = kódy vybratých spojov; vezme ho klik kdekoľvek v riadku (okrem počtov a koša)
    const ids = p ? p.ids : [];
    return h('div', {trieda: 'spj-r' + (vRuke() === d.kod || vyb.has(d.kod) && vyb.size === 1 ? ' on' : vyb.has(d.kod) ? ' vyb' : ''), 'data-kod': d.kod, onclick: ev => { if (ev.target.closest('.spj-pocet,.spj-plus,.spj-kos')) return; if ((ev.ctrlKey || ev.metaKey) && ids.length) vyznac(ids, true); else vezmi(P, d.kod); }},
      h('button', {type: 'button', trieda: 'spj-vezmi', title: d.kod + ' ' + d.n + ' – ' + popisObsahu(d).replace(/ · /g, '; ')}, ikonaZnacky(d, 20, cislo), h('span', {trieda: 'spj-meno'}, d.n)),
      p && p.navrhov ? h('button', {type: 'button', trieda: 'spj-plus', 'data-navrhov': d.kod, title: 'návrhy ' + d.kod + ' – ukázať len tieto; Enter = položiť', onclick: () => { K.nastroj('vyber'); SP.navrhy(d.kod); }}, '+' + p.navrhov) : null,
      ids.length ? h('button', {type: 'button', trieda: 'spj-pocet', 'data-pocet-kodu': d.kod, title: 'Vyznačiť všetky ' + d.kod + ' (Ctrl = pridať k vyznačeným); Delete ich zmaže', onclick: ev => vyznac(ids, ev.ctrlKey || ev.metaKey)}, String(p.n)) : null,
      h('span', {trieda: 'spj-kon'}, h('small', {}, d.kod), ids.length ? h('button', {type: 'button', trieda: 'spj-kos', 'data-zmaz-kod': d.kod, 'aria-label': 'zmazať všetky ' + d.kod, title: 'Zmazať všetky ' + d.kod + ' na podlaží', onclick: () => zmazVsetky(d, p)}, znak('kos', 15)) : null));
  }
  // použité (aj navrhnuté a tá v ruke) v poradí knižnice, potom zvyšok podľa skupín
  function roztriedene() { const M = pocty(), D = vsetky(S.p.model); for (const [kod, p] of M) if (p.novy && !D.some(d => d.kod === kod)) D.push({...p.novy, kod}); D.sort((a, b) => a.kod < b.kod ? -1 : 1); return {M, D, pouzite: D.filter(d => M.has(d.kod)), cisla: rozlis(D.filter(d => M.has(d.kod)))}; }
  function kresli() {
    const {M, D, pouzite, cisla} = roztriedene(), q = bezDlznov(hladane), sedi = d => !q || bezDlznov(d.kod + ' ' + d.n + ' ' + popisObsahu(d)).includes(q), vyb = new Set(vybrateSpoje(P).map(id => S.p.model.prvky.find(x => x.id === id).kod)), r = d => riadok(d, M.get(d.kod), cisla.get(d.kod) || '', vyb), zvysok = D.filter(d => !M.has(d.kod) && sedi(d)), otv = !!q || (ostatne == null ? !pouzite.length : ostatne);
    const skupiny = SKUPINY.map(([k, n]) => [n, zvysok.filter(d => d.kod[0] === k)]).filter(x => x[1].length), hore = zoznam.scrollTop;
    vymen(zoznam, pouzite.filter(sedi).map(r), q ? null : h('button', {trieda: 'lp-ostatne' + (otv ? ' otv' : ''), type: 'button', 'data-spj-ostatne': '', onclick: () => { ostatne = !otv; kresli(); }}, znak('dalej', 12), h('span', {}, 'Ostatné')), otv ? skupiny.map(([n, L]) => h('div', {trieda: 'lp-sk'}, h('div', {trieda: 'lp-skh'}, h('span', {}, n)), L.map(r))) : null); zoznam.scrollTop = hore;
    const pd = Z.podlazie().id, V = SP.V(), bez = V ? V.miesta.filter(g => g.pd === pd && !g.tiche && !g.netreba && !g.spoje.length).length : 0, zle = V ? S.p.model.prvky.filter(p => p.typ === 'spoj' && naPd(p) === pd && V.spoje[p.id] && V.spoje[p.id].preco).map(p => p.id) : [];
    const stav = (n, pocet, data, on, title, klik) => h('button', {type: 'button', trieda: 'spj-stav' + (on ? ' on' : '') + (pocet ? '' : ' nic'), [data]: '', title, disabled: !pocet, onclick: klik}, h('span', {}, n), h('b', {}, V ? String(pocet) : '…'));
    vymen(pata, stav('Bez spoja', bez, 'data-bez', SP.st.bez, 'miesta bez spoja – ukázať krúžkom', () => { K.nastroj('vyber'); K.vyber([]); SP.nastav({bez: !SP.st.bez, miesto: null}); }), stav('Nesedí', zle.length, 'data-nesedi', false, 'spoje, ktoré nesedia – ukázať; dôvod je vpravo', () => { K.nastroj('vyber'); K.vyber(zle); }),
      h('label', {trieda: 'spj-stav'}, h('span', {}, 'Rozostúpiť značky'), h('input', {type: 'checkbox', trieda: 'rp-prep', role: 'switch', 'aria-label': 'rozostúpiť značky', 'data-rozostup': '', checked: SP.st.rozostup, onchange: ev => SP.nastav({rozostup: ev.target.checked})})));
  }
  kresli(); const odhlas = [S, K, Z, SP].map(x => x.naZmenu(kresli)); return {prvok, zrus() { odhlas.forEach(f => f()); }};
}
