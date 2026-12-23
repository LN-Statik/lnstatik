// Dolná lišta zákazky (22. 12. používateľ: „V2 – jedna svetelná línia, červené menej žiarivé“): jeden panel v strede, pevná šírka aj výška, bez rámčekov;
//   aktívny režim a nástroj majú pod sebou bordovú čiaru, zapnutá pomôcka malú sivú, vypnutá je stlmená.
//   vľavo: Výber · režimy Stavba · Krov · Drevodom · Kresba · Kóty · Úpravy | v strede: nástroje režimu (vždy SLOTY miest) | vpravo: Pomôcky (pomockyLista.js: prichytenie · orto · uhol, tu aj mriežka) · krok uhla ° · len toto podlažie · kontrola modelu · celý pohľad (22. 12. používateľ: „na tie ostatné sprav jednu spoločnú ikonku“)
// Režim sa prepne aj sám, keď sa zapne nástroj iného režimu (napr. z príkazového poľa). Bez súboru projektu (.lns) sa kresliť nedá – nástroje sú vypnuté.
// Vlastník: tento súbor; zvonka dolnaLista({naMriezku, naCelyPohlad, naUkaz(ids), kreslenie, stav, zobrazenie}) → {prvok, mriezka(on), zrus()}.
import {h, s} from '../spolocne/ui.js';
import {ikonaK} from '../spolocne/ikonyK.js';
import {oknoKontroly} from './kontrolaOkno.js';
import {pomockyLista} from './pomockyLista.js';
import {REZIMY, SLOTY, rezimNastroja} from './nastroje.js';

const svg = (...d) => s('svg', {viewBox: '0 0 20 20', width: 19, height: 19, class: 'ik ik-pohlad', 'aria-hidden': 'true'}, ...d);
const IK = {
  mriezka: () => svg(s('path', {d: 'M3 3h14v14H3z', class: 'siet-vypln'}), s('path', {d: 'M3 3h14v14H3zM3 8h14M3 13h14M8 3v14M13 3v14', class: 'siet'})),
};

const VYBER = 'Výber – klik = jeden prvok; ťahaním v 2D výber oknom; Esc zruší výber', PRIPRAVUJEME = ' – pripravujeme', BEZ_PROJEKTU = 'Kreslenie – najprv otvor projekt alebo vytvor nový', RK = 'lns_rezim';
const tl = (ikon, title, akcia, data = {}) => h('button', Object.assign({type: 'button', title, 'aria-label': title, disabled: !akcia, onclick: akcia || null}, data), ikon);
const odd = () => h('i', {trieda: 'zd-odd'});

export function dolnaLista({naMriezku, naCelyPohlad, naUkaz, kreslenie: K, stav: S, zobrazenie: Z}) {
  let rezim = (() => { try { return sessionStorage.getItem(RK) || REZIMY[0].k; } catch (e) { return REZIMY[0].k; } })();
  const nastroj = k => K ? () => K.nastroj(K.aktivny() === k && k !== 'vyber' ? 'vyber' : k) : null;
  const vyber = tl(ikonaK('vyber'), K ? VYBER : BEZ_PROJEKTU, nastroj('vyber'), {'data-nastroj': 'vyber', trieda: 'zd-vyber'});
  const seg = h('div', {trieda: 'zd-g zd-rez'}, vyber, REZIMY.map(r => h('button', {type: 'button', 'data-rezim-l': r.k, title: r.n + ' – ' + r.p, disabled: !K, onclick: () => { rezim = r.k; try { sessionStorage.setItem(RK, rezim); } catch (e) { /* nič */ } obnov(); }}, r.n)));
  const sloty = h('div', {trieda: 'zd-g'});
  const bM = tl(IK.mriezka(), 'mriežka – zapnúť / vypnúť', () => naMriezku(!bM.classList.contains('on')), {'data-pohlad': 'mriezka'});
  const len = tl(ikonaK('lenPodlazie'), 'len toto podlažie – ostatné skryje', K ? () => Z.nastav(st => { st.lenPodlazie = !st.lenPodlazie; }) : null, {'data-pohlad': 'len'});
  const PO = pomockyLista(K, {navyse: [bM]});
  const stav = h('div', {trieda: 'zd-g zd-stav'}, PO.obal, PO.krok, odd(), len, tl(ikonaK('celyPohlad'), 'celý pohľad – ukáže celý model; aj dvojklik kolieskom', naCelyPohlad, {'data-pohlad': 'cely'}));
  let okK = null; const bK = tl(ikonaK('kolizia'), 'kontrola modelu – kolízie a chyby v kresbe; klik na riadok miesto ukáže, tlačidlo ho opraví', K ? () => { if (okK && okK.otvorene()) okK.zavri(); else okK = oknoKontroly(stav, {S, Z, naUkaz}); obnov(); } : null, {'data-kolizie': ''}); stav.lastChild.before(bK);
  const prvok = h('div', {trieda: 'zd'}, h('div', {trieda: 'zd-panel'}, seg, sloty, stav));

  function obnov() {      // nástroje režimu (vždy SLOTY miest), stav tlačidiel podľa nástroja a pomôcok
    const akt = K ? K.aktivny() : 'vyber', r = REZIMY.find(x => x.k === rezim) || REZIMY[0];
    if (sloty.dataset.sloty !== r.k) { sloty.dataset.sloty = r.k; sloty.replaceChildren(...Array.from({length: SLOTY}, (_, i) => { const n = r.N[i]; if (!n) return h('i', {trieda: 'zd-slot'}); const ciara = (r.skupiny || []).includes(i) ? h('i', {trieda: 'zd-odd zd-sk'}) : null;
      const [k, ik, nazov, popis, hotovy, skratka] = n, b = tl(ikonaK(ik), K ? nazov + (skratka ? ' (' + skratka + ')' : '') + (hotovy ? ' – ' + popis : PRIPRAVUJEME) : BEZ_PROJEKTU, K && hotovy ? nastroj(k) : null, {'data-nastroj': k}); return ciara ? [ciara, b] : [b]; }).flat()); }
    seg.querySelectorAll('[data-rezim-l]').forEach(b => b.classList.toggle('on', b.dataset.rezimL === r.k));
    prvok.querySelectorAll('[data-nastroj]').forEach(b => b.classList.toggle('on', b.dataset.nastroj === akt));
    if (!K) return;
    PO.obnov();
    len.classList.toggle('on', Z.st.lenPodlazie);
  }
  // nástroj iného režimu (príkazové pole, skratka) → prepne režim
  const sledujNastroj = () => { const r = K && rezimNastroja(K.aktivny(), rezim); if (r && r !== rezim) { rezim = r; try { sessionStorage.setItem(RK, rezim); } catch (e) { /* nič */ } } obnov(); };
  if (K) { K.naZmenu(sledujNastroj); S.naZmenu(obnov); Z.naZmenu(obnov); }
  obnov();
  return {prvok, mriezka(on) { bM.classList.toggle('on', !!on); }, zrus() { PO.zrus(); if (okK && okK.otvorene()) okK.zavri(); }};
}
