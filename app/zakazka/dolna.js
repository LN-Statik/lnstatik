// Dolná lišta zákazky (22. 12. používateľ: „V2 – jedna svetelná línia, červené menej žiarivé“): jeden panel v strede, pevná šírka aj výška, bez rámčekov;
//   aktívny režim a nástroj majú pod sebou bordovú čiaru, zapnutá pomôcka malú sivú, vypnutá je stlmená.
//   vľavo: Výber · režimy Stavba · Krov · Drevodom · Kresba · Kóty · Úpravy | v strede: nástroje režimu (vždy SLOTY miest) | vpravo: Pomôcky (vyskakovacia lišta nad ikonou: prichytenie · orto · uhol · mriežka) · krok uhla ° · len toto podlažie · kolízie · celý pohľad (22. 12. používateľ: „na tie ostatné sprav jednu spoločnú ikonku“)
//   Časti spoločnej ikony svietia podľa toho, čo je zapnuté (štvorček prichytenie, roh orto, oblúk uhol). Pravé tlačidlo na nej, na prichytení, orte a uhle = nastavenia.
// Režim sa prepne aj sám, keď sa zapne nástroj iného režimu (napr. z príkazového poľa). Bez súboru projektu (.lns) sa kresliť nedá – nástroje sú vypnuté.
// Vlastník: tento súbor; zvonka dolnaLista({naMriezku, naCelyPohlad, naUkaz(ids), kreslenie, stav, zobrazenie}) → {prvok, mriezka(on), zrus()}.
import {h, s} from '../spolocne/ui.js';
import {ikonaK} from '../spolocne/ikonyK.js';
import {oknoKolizii} from './kolizieOkno.js';
import {oknoPomocok} from './nastaveniaPomocok.js';
import {REZIMY, SLOTY, rezimNastroja} from './nastroje.js';

const svg = (...d) => s('svg', {viewBox: '0 0 20 20', width: 19, height: 19, class: 'ik ik-pohlad', 'aria-hidden': 'true'}, ...d);
const IK = {
  mriezka: () => svg(s('path', {d: 'M3 3h14v14H3z', class: 'siet-vypln'}), s('path', {d: 'M3 3h14v14H3zM3 8h14M3 13h14M8 3v14M13 3v14', class: 'siet'})),
  pomocky: () => svg(s('path', {d: 'M5 3v12h12', 'data-cast': 'orto', stroke: '#3CC0B0'}), s('path', {d: 'M5 7.5A7.5 7.5 0 0 1 12.5 15', 'data-cast': 'uhol', stroke: '#E9B949'}), s('rect', {x: 2.5, y: 12.5, width: 5, height: 5, 'data-cast': 'prichytenie', fill: '#F2B33D', stroke: 'none'})),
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
  let okno = null;      // nastavenia pomôcok: pravé tlačidlo na prichytení, orte alebo uhle
  const nastavenia = ev => { ev.preventDefault(); if (!K) return; if (okno && okno.otvorene()) { okno.zavri(); return; } otvorP(false); okno = oknoPomocok(stav, K); };
  const p = (k, ik, nazov) => { const b = tl(ikonaK(ik), nazov + '; pravé tlačidlo = nastavenia', K ? () => K.nastav((_, P) => { P[k] = !P[k]; }) : null, {'data-pomocka': k}); b.addEventListener('contextmenu', nastavenia); return b; };
  const krok = h('input', {trieda: 'zd-krok', inputmode: 'numeric', title: 'krok uhla – napíš stupne; Enter potvrdí', 'aria-label': 'krok uhla', disabled: !K, onfocus: () => krok.select(), onchange: () => { const v = Math.round(parseFloat(krok.value)); if (v > 0 && v <= 90) K.nastav((_, P) => { P.krok = v; }); else krok.value = K.pomocky.krok + '°'; }});
  const bM = tl(IK.mriezka(), 'mriežka – zapnúť / vypnúť', () => naMriezku(!bM.classList.contains('on')), {'data-pohlad': 'mriezka'});
  const len = tl(ikonaK('lenPodlazie'), 'len toto podlažie – ostatné skryje', K ? () => Z.nastav(st => { st.lenPodlazie = !st.lenPodlazie; }) : null, {'data-pohlad': 'len'});
  // vyskakovacia lišta pomôcok: zatvorí sa klikom mimo alebo Esc; klik na plochu pritom normálne kreslí
  const vysk = h('div', {trieda: 'zd-vysk', role: 'group', 'aria-label': 'pomôcky', hidden: true}, p('prichytenie', 'prichytenie', 'prichytenie – kurzor sa chytá na body prvkov'), p('orto', 'orto', 'orto (F8) – kreslí len vodorovne a zvislo'), p('uhol', 'uhol', 'uhol – kreslí po krokoch, veľkosť kroku je v lište'), bM), bP = tl(IK.pomocky(), 'pomôcky – prichytenie, orto, uhol, mriežka; pravé tlačidlo = nastavenia', () => otvorP(vysk.hidden), {'data-pomocky': '', 'aria-haspopup': 'true'}); bP.addEventListener('contextmenu', nastavenia);
  const obalP = h('div', {trieda: 'zd-obal'}, bP, vysk), mimoP = ev => { if (!obalP.contains(ev.target)) otvorP(false); }, escP = ev => { if (ev.key === 'Escape') { ev.stopPropagation(); otvorP(false); } };
  function otvorP(on) { vysk.hidden = !on; bP.classList.toggle('on', on); bP.setAttribute('aria-expanded', String(on)); const f = on ? 'addEventListener' : 'removeEventListener'; document[f]('pointerdown', mimoP, true); document[f]('keydown', escP, true); }
  const stav = h('div', {trieda: 'zd-g zd-stav'}, obalP, krok, odd(), len, tl(ikonaK('celyPohlad'), 'celý pohľad – ukáže celý model; aj dvojklik kolieskom', naCelyPohlad, {'data-pohlad': 'cely'}));
  let okK = null; const bK = tl(ikonaK('kolizia'), 'kolízie modelu – zoznam miest, kde idú prvky cez seba; klik na riadok ich ukáže; tu sa dá vypnúť aj červená farba v modeli', K ? () => { if (okK && okK.otvorene()) okK.zavri(); else okK = oknoKolizii(stav, {S, Z, naUkaz}); obnov(); } : null, {'data-kolizie': ''}); stav.lastChild.before(bK);
  const prvok = h('div', {trieda: 'zd'}, h('div', {trieda: 'zd-panel'}, seg, sloty, stav));

  function obnov() {      // nástroje režimu (vždy SLOTY miest), stav tlačidiel podľa nástroja a pomôcok
    const akt = K ? K.aktivny() : 'vyber', r = REZIMY.find(x => x.k === rezim) || REZIMY[0];
    if (sloty.dataset.sloty !== r.k) { sloty.dataset.sloty = r.k; sloty.replaceChildren(...Array.from({length: SLOTY}, (_, i) => { const n = r.N[i]; if (!n) return h('i', {trieda: 'zd-slot'}); const ciara = (r.skupiny || []).includes(i) ? h('i', {trieda: 'zd-odd zd-sk'}) : null;
      const [k, ik, nazov, popis, hotovy, skratka] = n, b = tl(ikonaK(ik), K ? nazov + (skratka ? ' (' + skratka + ')' : '') + (hotovy ? ' – ' + popis : PRIPRAVUJEME) : BEZ_PROJEKTU, K && hotovy ? nastroj(k) : null, {'data-nastroj': k}); return ciara ? [ciara, b] : [b]; }).flat()); }
    seg.querySelectorAll('[data-rezim-l]').forEach(b => b.classList.toggle('on', b.dataset.rezimL === r.k));
    prvok.querySelectorAll('[data-nastroj]').forEach(b => b.classList.toggle('on', b.dataset.nastroj === akt));
    if (!K) return;
    stav.querySelectorAll('[data-pomocka]').forEach(b => b.classList.toggle('on', !!K.pomocky[b.dataset.pomocka])); bP.querySelectorAll('[data-cast]').forEach(e => e.classList.toggle('nie', !K.pomocky[e.dataset.cast]));
    if (document.activeElement !== krok) krok.value = K.pomocky.krok + '°';
    len.classList.toggle('on', Z.st.lenPodlazie);
  }
  // nástroj iného režimu (príkazové pole, skratka) → prepne režim
  const sledujNastroj = () => { const r = K && rezimNastroja(K.aktivny(), rezim); if (r && r !== rezim) { rezim = r; try { sessionStorage.setItem(RK, rezim); } catch (e) { /* nič */ } } obnov(); };
  if (K) { K.naZmenu(sledujNastroj); S.naZmenu(obnov); Z.naZmenu(obnov); }
  obnov();
  return {prvok, mriezka(on) { bM.classList.toggle('on', !!on); }, zrus() { otvorP(false); if (okno && okno.otvorene()) okno.zavri(); if (okK && okK.otvorene()) okK.zavri(); }};
}
