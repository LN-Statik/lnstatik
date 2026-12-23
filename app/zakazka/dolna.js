// Dolná lišta zákazky (23. 12. používateľ vybral „Tri slová“ – namiesto ôsmich textov): jeden panel v strede, pevná šírka aj výška, bez rámčekov;
//   aktívny režim a nástroj majú pod sebou bordovú čiaru, zapnutá pomôcka malú sivú, vypnutá je stlmená.
//   vľavo: Výber · Stavba · Kresba · Úpravy | nástroje – v Stavbe tie, ktoré patria otvorenej úrovni (Základy, podlažie, Strecha) | rýchle voľby toho, čo sa kreslí (rychleVolby.js) | vpravo: Pomôcky (pomockyLista.js: prichytenie · orto · uhol, tu aj mriežka) · krok uhla ° · len táto úroveň · kontrola modelu · celý pohľad (22. 12. používateľ: „na tie ostatné sprav jednu spoločnú ikonku“)
//   Režim sa prepne aj sám, keď sa zapne nástroj iného režimu (napr. z príkazového poľa); výber inej úrovne ukáže jej nástroje. Bez súboru projektu (.lns) sa kresliť nedá – nástroje sú vypnuté.
//   Klik na miesto s viacerými nástrojmi (nastroje.js) zapne ten, ktorý sa na ňom použil naposledy.
// Vlastník: tento súbor; zvonka dolnaLista({naMriezku, naCelyPohlad, naUkaz(ids), kreslenie, stav, zobrazenie}) → {prvok, mriezka(on), zrus()}.
import {h, s} from '../spolocne/ui.js';
import {ikonaK} from '../spolocne/ikonyK.js';
import {oknoKontroly} from './kontrolaOkno.js';
import {pomockyLista} from './pomockyLista.js';
import {rychleVolby} from './rychleVolby.js';
import {REZIMY, skupinyMiest, miestoNastroja, rezimNastroja} from './nastroje.js';

const svg = (...d) => s('svg', {viewBox: '0 0 20 20', width: 19, height: 19, class: 'ik ik-pohlad', 'aria-hidden': 'true'}, ...d);
const IK = {
  mriezka: () => svg(s('path', {d: 'M3 3h14v14H3z', class: 'siet-vypln'}), s('path', {d: 'M3 3h14v14H3zM3 8h14M3 13h14M8 3v14M13 3v14', class: 'siet'})),
};

const VYBER = 'Výber – klik = jeden prvok; ťahaním v 2D výber oknom; Esc zruší výber', BEZ_PROJEKTU = 'Kreslenie – najprv otvor projekt alebo vytvor nový', RK = 'lns_rezim';
const tl = (ikon, title, akcia, data = {}) => h('button', Object.assign({type: 'button', title, 'aria-label': title, disabled: !akcia, onclick: akcia || null}, data), ikon);
const odd = () => h('i', {trieda: 'zd-odd'});

export function dolnaLista({naMriezku, naCelyPohlad, naUkaz, kreslenie: K, stav: S, zobrazenie: Z}) {
  let rezim = (() => { try { return REZIMY.some(r => r.k === sessionStorage.getItem(RK)) ? sessionStorage.getItem(RK) : 'stavba'; } catch (e) { return 'stavba'; } })(), uroven = Z ? Z.uroven().id : null; const prejdi = k => { rezim = k; try { sessionStorage.setItem(RK, k); } catch (e) { /* nič */ } };
  const nastroj = k => K ? () => K.nastroj(K.aktivny() === k && k !== 'vyber' ? 'vyber' : k) : null;
  const vyber = tl(ikonaK('vyber'), K ? VYBER : BEZ_PROJEKTU, nastroj('vyber'), {'data-nastroj': 'vyber', trieda: 'zd-vyber'});
  const seg = h('div', {trieda: 'zd-g zd-rez'}, vyber, odd(), REZIMY.map(r => h('button', {type: 'button', 'data-rezim-l': r.k, title: r.n + ' – ' + r.p, disabled: !K, onclick: () => { prejdi(r.k); obnov(); }}, r.n)));
  const nastroje = h('div', {trieda: 'zd-g zd-nas'}), naposledy = new Map(), RV = K ? rychleVolby({K, S, naposledy}) : null;      // naposledy = nástroj, ktorý sa na mieste použil naposledy
  const zMiesta = q => K ? () => K.nastroj(q.nastroje.includes(K.aktivny()) ? 'vyber' : naposledy.get(q.k) || q.nastroje[0]) : null;
  const bM = tl(IK.mriezka(), 'mriežka – zapnúť / vypnúť', () => naMriezku(!bM.classList.contains('on')), {'data-pohlad': 'mriezka'});
  const len = tl(ikonaK('lenPodlazie'), 'len táto úroveň – ostatné skryje', K ? () => Z.nastav(st => { st.lenPodlazie = !st.lenPodlazie; }) : null, {'data-pohlad': 'len'});
  const PO = pomockyLista(K, {navyse: [bM]});
  const stav = h('div', {trieda: 'zd-g zd-stav'}, PO.obal, PO.krok, odd(), len, tl(ikonaK('celyPohlad'), 'celý pohľad – ukáže celý model; aj dvojklik kolieskom', naCelyPohlad, {'data-pohlad': 'cely'}));
  let okK = null; const bK = tl(ikonaK('kolizia'), 'kontrola modelu – kolízie a chyby v kresbe; klik na riadok miesto ukáže, tlačidlo ho opraví', K ? () => { if (okK && okK.otvorene()) okK.zavri(); else okK = oknoKontroly(stav, {S, Z, naUkaz}); obnov(); } : null, {'data-kolizie': ''}); stav.lastChild.before(bK);
  const prvok = h('div', {trieda: 'zd'}, h('div', {trieda: 'zd-panel'}, seg, nastroje, RV ? RV.prvok : h('div', {trieda: 'zd-volby'}), stav));

  function obnov() {      // nástroje režimu a úrovne, stav tlačidiel podľa nástroja a pomôcok
    const akt = K ? K.aktivny() : 'vyber', druh = Z ? Z.uroven().druh : 'podlazie', kluc = rezim === 'stavba' ? druh : rezim;
    if (nastroje.dataset.skupina !== kluc) { nastroje.dataset.skupina = kluc; nastroje.replaceChildren(...skupinyMiest(rezim, druh).flatMap((L, i) => [...(i ? [h('i', {trieda: 'zd-odd zd-sk'})] : []), ...L.map(n => tl(ikonaK(n.ik), K ? n.n + (n.skratka ? ' (' + n.skratka + ')' : '') + ' – ' + n.popis : BEZ_PROJEKTU, zMiesta(n), {'data-miesto': n.k, 'data-nastroj': n.nastroje.join(' ')}))])); }
    seg.querySelectorAll('[data-rezim-l]').forEach(b => b.classList.toggle('on', b.dataset.rezimL === rezim));
    prvok.querySelectorAll('[data-nastroj]').forEach(b => b.classList.toggle('on', b.dataset.nastroj.split(' ').includes(akt)));
    if (!K) return; if (akt !== 'vyber') naposledy.set(miestoNastroja(akt), akt); RV.obnov(kluc);
    PO.obnov();
    len.classList.toggle('on', Z.st.lenPodlazie);
  }
  // nástroj iného režimu (príkazové pole, skratka) → prepne režim; iná úroveň bez rozrobeného nástroja → jej nástroje
  const sledujNastroj = () => { const r = rezimNastroja(K.aktivny()); if (r && r !== rezim) prejdi(r); obnov(); }, sledujUroven = () => { const u = Z.uroven().id; if (u !== uroven) { uroven = u; if (K.aktivny() === 'vyber') prejdi('stavba'); } obnov(); };
  if (K) { K.naZmenu(sledujNastroj); S.naZmenu(sledujUroven); Z.naZmenu(sledujUroven); }
  obnov();
  return {prvok, mriezka(on) { bM.classList.toggle('on', !!on); }, zrus() { PO.zrus(); if (RV) RV.zrus(); if (okK && okK.otvorene()) okK.zavri(); }};
}
