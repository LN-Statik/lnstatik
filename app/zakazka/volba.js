// Čo je v appke práve zvolené a čo má obal okolo plochy ukázať (obal/obal.js): časť kruhu a jej nástroje, podlažia, lišta nástroja, pravý okraj, otvorené panely a pohľad. Sama nič nekreslí ani nestavia – spája kreslenie, zobrazenie úrovní a spoje do jednej odpovede.
//   Kruh a podlažia idú spolu: Základy, Stavba a Strecha sú úrovne, Spoje zapnú režim spojov. Zapnutie nástroja (aj príkazom alebo klávesou) otvorí časť, do ktorej patrí.
//   Rez, detail a report majú vlastné nástroje a panel: dajú sem svoj priestor (rovnaké otázky ako obal, namiesto spodnej lišty miesto(q) → čo na ňom robí) a čo nepovedia, platí z plochy.
//   Report nemá kruh (kruh: false) ani pravý panel, na pravom okraji má vlastný stĺpec (okraj() → ako V.kraj()) a vľavo svoj panel (vlavo() → {k, n, daj()} | null); ten prekryje len to, čo sa otvorí z hornej lišty.
//   Pravý panel „Nastavenia prvku“ sa pri vybratom prvku ukáže sám (aj pri novom detaile spoja, ten sa v ňom skladá), pri kreslení až po kliknutí na ikonu – bežné je v lište dole; appka si pamätá, ako si to používateľ nechal.
// Vlastník: tento súbor; zvonka volba({menu, spravca, cislo (projektu | null), okna (kľúč → {n, daj()} obsah panelov), naOkno('zadanie' | 'spravca' | null) (veľké okno z domčeka a z čísla), naPohlad(k), naMriezku(on), naVzhlad(), naCely(), naSpat(), naDopredu()}) → V: čo žiada obal a navyše zmena(), pripoj({K, S, Z, SP, prvok (pravý panel {prvok, plny()})}), priestor(X | null), otvor(strana, kľúč | null), otvorene(strana), nastavPohlad(k | null), okno(k | null) (ktoré veľké okno je otvorené), zavriJeden() (Esc), zavriLavy() (Oznámenia, Prehľad, Poznámky), cakanie(n) (zariadenia na schválenie), mriezka(on), zrus().
import {CASTI, skupinyMiest, miestoNastroja, castNastroja, nazovMiesta, vsetkyNastroje} from './nastroje.js';
import {volbyNastroja} from './volbyNastroja.js';
import {pomocky} from './pomocky.js';
import {stlpecSpojov, listaSpojov} from '../spoje/rodiny.js';
import {pridajPodlazie} from '../model/podlazia.js';
import {vyskaM} from './urovneKarta.js';
import {panelPrvku, ulozPanelPrvku} from '../spolocne/skratky.js';

const POHLADY = [['3d', '3D', '3D – priestor'], ['2d', '2D', '2D – pohľad zhora'], ['vykres', 'Report', 'Report – listy s pohľadmi v mierke; PDF']];
const CAST_UROVNE = {zaklady: 'zaklady', podlazie: 'stavba', strecha: 'strecha'}, UROVEN_CASTI = {zaklady: 'zaklady', stavba: 'podlazie', strecha: 'strecha'}, DRZI = new Set(['podlazia', 'spoje']), NAJDI = 8;      // DRZI = panely plochy, s ktorými sa pracuje pri kreslení; zavrie ich len ich ikona, nie klik na plochu ani Esc (22. 12. používateľ)
const holy = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), slova = t => holy(t).split(/[\s,–()]+/);

export function volba({menu, spravca, cislo, okna, naOkno, naPohlad, naMriezku, naVzhlad, naCely, naSpat, naDopredu}) {
  const posluchaci = [], zmena = () => posluchaci.slice().forEach(f => f()), ozvi = () => { if (!ticho) zmena(); }, naposledy = new Map(); let P = null, X = null, VN = null, cast = 'stavba', stlpec = true, vlavo = null, vpravo = null, okno = null, pohlad = '3d', siet = true, caka = 0, ticho = false, uroven = null, pin = false;      // P = otvorený projekt, X = priestor cez plochu (rez, report), pin = panel prvku otvorený, aj keď nič nie je vybraté
  const spolu = fn => { ticho = true; try { fn(); } finally { ticho = false; } zmena(); };      // viac krokov = jedno prekreslenie
  const kresli = () => P.K.aktivny() !== 'vyber', spoje = () => cast === 'spoje';

  // ── časť kruhu a úroveň
  function zvolCast(k) {
    if (!P) return; const otvor = !!X || cast !== k || !stlpec; spolu(() => { if (X) naPohlad('plocha'); stlpec = otvor; if (k !== cast) naCast(k); if (k !== 'spoje') P.Z.naUroven(UROVEN_CASTI[k]); });
  }
  function naCast(k) { const boli = spoje(); cast = k; if (k === 'spoje') { P.Z.naUroven('nadzemna'); P.SP.nastav({zapnute: true}); } else if (boli) { if (P.K.aktivny() === 'spoj') P.K.nastroj('vyber'); P.SP.nastav({zapnute: false}); if (vlavo === 'spoje') vlavo = null; } }
  const prejdi = id => { if (X) naPohlad('plocha'); P.Z.nastav(st => { st.uroven = id; st.skryteU.delete(id); }); };
  function sleduj() {      // nástroj a úroveň zmenené inde (príkaz, klávesa, zoznam prvkov) otvoria svoju časť
    const n = P.K.aktivny(), u = P.Z.uroven(); if (n !== 'vyber') naposledy.set(miestoNastroja(n), n);
    if (n === 'spoj' && !spoje()) naCast('spoje'); else if (spoje() && castNastroja(n) === 'stavba') naCast(CAST_UROVNE[u.druh]); if (u.id !== uroven) { uroven = u.id; if (!spoje()) cast = CAST_UROVNE[u.druh]; } ozvi();
  }
  const zMiesta = q => { const n = P.K.aktivny(); P.K.nastroj(q.nastroje.includes(n) ? 'vyber' : naposledy.get(q.k) || q.nastroje[0]); };
  // spodná lišta má všade tie isté miesta (21. 12. používateľ: „nemám rád, ak lišty menia svoju veľkosť alebo pozíciu“); čo sa v reze alebo reporte nedá, je stlmené
  const spodna = () => P ? [...skupinyMiest('kresba'), ...skupinyMiest('upravy')].map(L => L.map(q => !X ? nast(q) : X.miesto && X.miesto(q) || {k: q.k, ik: q.k, n: q.n, vyp: true, klik() {}})) : [];
  const zapni = k => { const x = X && spodna().flat().find(o => o.k === miestoNastroja(k) && !o.vyp); if (x) { if (!x.on) x.klik(); return; } if (X) naPohlad('plocha'); P.K.nastroj(k); };      // z príkazu: kreslenie a úpravy, ktoré má aj otvorený report alebo rez, ostanú v ňom, ostatné sa vrátia na plochu
  const nast = q => ({k: q.k, ik: q.k, n: q.n + (q.skratka ? ' (' + q.skratka + ')' : '') + ' – ' + q.popis, kratko: q.kratko, on: q.nastroje.includes(P.K.aktivny()), klik: () => zMiesta(q), data: {'data-nastroj': q.nastroje.join(' '), 'data-miesto': q.k}});

  // ── panely: vpravo otvorený ikonou, inak nastavenia prvku (samy pri výbere, pri kreslení podľa toho, ako si ich nechal)
  const prvok = () => X ? X.prvok : P && P.prvok, skladaSa = () => P.K.aktivny() === 'spoj' && !!P.K.moznosti.spoj.novy, samPanel = () => X ? 'priestor' : P && kresli() && !skladaSa() ? 'nastroj' : 'vyber', plny = () => !!(prvok() && prvok().plny());
  const jePrvok = () => !vpravo && !!prvok() && (pin || plny() && panelPrvku(samPanel()));
  function prepniPrvok() { if (vpravo) { vpravo = null; if (!plny()) pin = true; else ulozPanelPrvku(samPanel(), true); } else if (!plny()) pin = !pin; else { const je = jePrvok(); pin = false; ulozPanelPrvku(samPanel(), !je); } zmena(); }
  const otvor = (kde, k) => { if (okno) naOkno(null); if (kde === 'vlavo') vlavo = vlavo === k ? null : k; else { vpravo = vpravo === k ? null : k; pin = false; } zmena(); };
  const velke = (w, x) => ({...x, on: okno === w, vyp: !P, klik: () => naOkno(okno === w ? null : w)});      // veľké okno; to isté znova ho zavrie
  const ik = (kde, k, x) => ({k, n: okna[k].n, on: (kde === 'vlavo' ? vlavo : vpravo) === k, klik: () => otvor(kde, k), ...x});

  const plocha = {
    karta: () => ({n: 'Podlažia', pridaj: {n: 'Pridať podlažie – nad najvyššie', klik() { let id = null; spolu(() => { P.S.zmen(M => { id = pridajPodlazie(M, 'hore'); }); prejdi(id); }); }}, rozbal: {n: 'Podlažia, prvky a hladiny – presné nastavenia, čo vidno', on: vlavo === 'podlazia', klik: () => otvor('vlavo', 'podlazia')},
      L: P.Z.urovne().map(u => { const p = P.S.p.model.podlazia.find(x => x.id === u.pd); return {k: u.id, n: u.druh === 'strecha' && u.sk.length > 1 ? 'Strecha ' + u.sk.slice(1) : u.n, popis: u.n + (u.druh === 'podlazie' ? ' – podlaha ' + vyskaM(p.z) + '; steny ' + Math.round(p.h).toLocaleString('sk-SK') : ''), on: u.id === P.Z.uroven().id, tlm: P.Z.st.skryteU.has(u.id), klik: () => prejdi(u.id), dvojklik: () => { if (vlavo !== 'podlazia') otvor('vlavo', 'podlazia'); }, data: {'data-uroven': u.id, ...(u.druh === 'podlazie' ? {'data-podlazie': u.pd} : {})}}; })}),
    stlpec: () => spoje() ? stlpecSpojov({...P, zoznam: {on: vlavo === 'spoje', klik: () => otvor('vlavo', 'spoje')}}) : skupinyMiest(UROVEN_CASTI[cast]).map(L => L.map(nast)),
    lista: () => P.K.aktivny() === 'spoj' ? listaSpojov(P) : VN.lista(),
    stred() { const n = P.K.aktivny(), m = miestoNastroja(n); return n === 'vyber' ? {ik: null, n: 'Výber – klik = jeden prvok; ťahaním v 2D výber oknom; Esc zruší výber', klik() {}} : {ik: n === 'spoj' ? 'spoje' : m, n: (n === 'spoj' ? 'Spoj' : nazovMiesta(m)) + ' – klik ukončí kreslenie', klik: () => P.K.nastroj('vyber')}; },
    pomocky: () => kresli() || P.K.vybrane().length ? pomocky(P.K) : null,
    kraj: () => [{k: 'len', n: 'Len toto podlažie – ostatné skryje', zap: P.Z.st.lenPodlazie, klik: () => P.Z.nastav(st => { st.lenPodlazie = !st.lenPodlazie; })}, {k: 'cely', n: 'Celý dom – aj dvojklik kolieskom', klik: naCely}]};
  const daj = k => !P ? null : X && X[k] !== undefined ? typeof X[k] === 'function' ? X[k]() : X[k] : plocha[k]();

  const V = {naZmenu(f) { posluchaci.push(f); f(); }, zmena: ozvi,
    horna: () => ({menu, prikaz: true, vlavo: [velke('zadanie', {k: 'domov', n: 'Nastavenia projektu – stavba, sneh, vietor, zaťaženia, skladby a spoje'}), ...(cislo ? [velke('spravca', {k: 'cislo', text: cislo, n: 'Projekt ' + cislo + ' – údaje, otvoriť iný, import a umiestnenia'})] : []), ik('vlavo', 'oznamenia', {pocet: caka}), ik('vlavo', 'prehlad', {vyp: !P}), ik('vlavo', 'spravy', {vyp: !P})], vpravo: [ik('vpravo', 'sklad', {vyp: !P}), {k: 'mriezka', n: 'Mriežka', zap: siet, klik() { siet = !siet; naMriezku(siet); zmena(); }}, {k: 'vzhlad', n: 'Tmavý / svetlý', klik: naVzhlad}, ...(spravca ? [{k: 'nastavenia', n: 'Nastavenia', klik() { location.hash = '#/nastavenia'; }}] : [])]}),
    karta: () => daj('karta'), stlpec: () => stlpec || X ? daj('stlpec') : null, spodna, lista: () => daj('lista'), stred: () => daj('stred') || {ik: null, n: 'Výber', klik() {}}, pomocky: () => daj('pomocky'),
    casti: () => X && X.kruh === false ? null : CASTI.map(({k, n, ik}) => ({k, n, ik, on: !!P && (X ? X.cast === k : stlpec && cast === k), vyp: !P, klik: () => zvolCast(k)})),
    kraj: () => { if (X && X.okraj) return X.okraj(); const m = P && P.S.mozno(); return [[{k: 'spat', n: 'Späť (Ctrl + Z)', vyp: !m || !m.spat, klik: naSpat}, {k: 'dopredu', n: 'Dopredu (Ctrl + Y)', vyp: !m || !m.dopredu, klik: naDopredu}], [{k: 'prvok', n: 'Nastavenia prvku', zap: jePrvok(), vyp: !P, klik: prepniPrvok}, {...ik('vpravo', 'kontrola'), on: undefined, zap: vpravo === 'kontrola', vyp: !P}], daj('kraj') || []]; },
    panel(kde) { const svoj = X && X.vlavo; if (kde === 'vlavo') return vlavo && !(svoj && DRZI.has(vlavo)) ? {k: vlavo, ...okna[vlavo]} : svoj ? svoj() : null; if (vpravo) return {k: vpravo, ...okna[vpravo]}; const q = prvok(); return jePrvok() ? {k: X ? X.k : 'prvok', n: 'Nastavenia prvku', daj: () => ({prvok: q.prvok})} : null; },
    pohlady: () => POHLADY.map(([k, n, popis]) => ({k, n, popis, on: k === pohlad, klik: () => naPohlad(k)})),
    // príkaz: nástroje podľa názvu, potom ich druhy, podlažia a pohľady, nakoniec slová z návodu; bez dĺžňov a mäkčeňov
    najdi(t) {
      const h = holy(t.trim()), O = []; if (!P || !h) return O; const pozri = (n, x, v = 0, popis = '') => { const a = holy(n).startsWith(h) ? 0 : slova(n).some(s => s.startsWith(h)) ? 1 : slova(popis).some(s => s.startsWith(h)) ? 3 : 9; if (a < 9 && !O.some(o => o.n === n)) O.push({n, ...x, a: a + v}); };
      for (const q of vsetkyNastroje()) pozri(q.n, {ik: miestoNastroja(q.k), klik: () => zapni(q.k), data: {'data-prikaz-n': q.k}}, 0, q.popis); if (h.length > 1) for (const q of VN.najdi()) pozri(q.n, {ik: q.ik, klik() { if (X) naPohlad('plocha'); q.klik(); }}, 0.5);
      for (const [k, n] of POHLADY) pozri(n, {klik: () => naPohlad(k)}, 0.2); for (const u of P.Z.urovne()) pozri(u.n, {klik: () => prejdi(u.id)}, 0.2); return O.sort((a, b) => a.a - b.a).slice(0, NAJDI);
    },
    // ── zvonka
    pripoj(p) { P = p; VN = volbyNastroja(P); uroven = null; P.K.naZmenu(sleduj); P.S.naZmenu(sleduj); P.Z.naZmenu(sleduj); P.SP.naZmenu(() => { if (spoje()) ozvi(); }); sleduj(); },
    priestor(x) { X = x; pin = false; if (X) vpravo = null; zmena(); }, otvor(kde, k) { if (kde === 'vlavo' ? vlavo !== k : vpravo !== k) otvor(kde, k || (kde === 'vlavo' ? vlavo : vpravo)); }, otvorene: kde => kde === 'vlavo' ? vlavo : vpravo, spoje() { if (!spoje()) zvolCast('spoje'); },
    nastavPohlad(k) { pohlad = k; zmena(); }, okno(k) { okno = k; zmena(); }, cakanie(n) { caka = n || 0; zmena(); }, mriezka(on) { siet = on; zmena(); },
    zavriJeden() { if (vlavo && !DRZI.has(vlavo)) vlavo = null; else if (vpravo) vpravo = null; else if (pin) pin = false; else return false; zmena(); return true; }, zavriLavy() { if (vlavo && !DRZI.has(vlavo)) { vlavo = null; zmena(); } }};
  return V;
}
