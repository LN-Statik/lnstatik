// Rez väzby = vlastný priestor cez celú plochu (22. 12. používateľ: „v starej appke sa mi otvoril zvlášť priestor pre rez… časom tam chcem vedieť kresliť presne a pozrieť aj statiku“).
// Otvorí ho len dvojklik na väzbu; prepnutím na 2D / 3D, na časť kruhu alebo na podlažie zmizne. Obal okolo ostáva (obal/), rez doň dá svoje: v stĺpci druhy dreva (väzník SP · HP · Diag, krov Krokva · Klieština · Prút, stena jej kusy), dole Meranie a Zrkadliť, v lište filter prvkov a pomôcky Rovnomerné miesta a Os súmernosti, vpravo jeden panel – ktorá väzba to je, jej nastavenia a pod nimi údaje s výpisom kusov (25. 12. 20:34 používateľ: „tabuľku s informáciami vľavo.. to nebude.. skombinuj to na pravej strane dokopy“).
//   Koliesko približuje k bodu, stredné / pravé tlačidlo posúva, dvojklik kolieskom = celý pohľad. Prút: bod → bod, ide za sebou; číslo + Enter = dĺžka; Shift alebo Ctrl = rovno v smere kurzora; Esc ukončí.
//   Klik na drevo alebo pomúrnicu ho vyberie a panel ukáže jeho nastavenia, Delete zmaže čokoľvek, čo je vybraté alebo v ruke (mazanie.js); vybratý pás má konce, lomy a stredy úsekov (stred = nový lom); uzol alebo väznica: klik zoberie, ďalší klik položí (číslo + Enter = posun, Esc vráti). Zmena patrí typu – platí pre všetky jeho kusy. Dvojklik na väznicu otvorí jej rez.
// Drevená stena (pohľad na stenu, stena.js) používa to isté okno: jej druh má navyše zrkadlo(x) → 1 | −1 (kam ide os s), okraj {hore, dole, boky} (miesto na kóty, mm), kresli(x, V, D, voľby) → svg, prichyt(x, úchop, [s, z], dosah) → {p, druh, vod, popis}, popis(x, úchop),
//   zmaz(m, x, výber), panel(…) → riadky nastavení, info(…) → riadky údajov, nastroje {kľúč: {navrh({m, x, o, V, dosah, body, zamok}, [s, z], číslo) → {chyba} | {bod (klikne sa ďalší), znak, popis} | {tvar | skutocne (náhľad = čo v stene pribudne), koty, kotyZ (výška čiary), zvislo? [od, po, s], popis, zmen(m) → výber}, tab?(voľby), cislo?(text) → čo napísané číslo znamená (inak mm)}} (číslo + Enter = vzdialenosť od kraja, výška alebo dĺžka).
// Vlastník: tento súbor (pohľad, nástroj, výber); kresba.js kreslí, druhy.js mení model, info.js dá údaje, bok.js nastavenia, pudorys.js malý pôdorys. Zvonka rez(plocha, {stav, id, moznosti (voľby nástrojov okno, dvere), naDetail (okno detailu rohu a styku), naZavri, naZmenu() (obal sa má pozrieť znova)}) → {zavri(), V (čo má obal ukázať, zakazka/volba.js)} | null (väzba nemá tvar).
import {h, s, vymen} from '../spolocne/ui.js';
import {volne} from '../obal/volne.js';
import {ZAREZ, plynule} from '../spolocne/plynule.js';
import {OKRAJ as OKRAJ_POHLADU, ODDIALENIE, drz} from '../zakazka/medze.js';
import {jePrst, prstyKresby} from '../zakazka/prsty.js';
import {druhKolieska} from '../zakazka/koliesko.js';
import {drevaModelu} from '../model/dreva.js';
import {spoluS} from '../model/rovnakeKusy.js';
import {koniecZBodu, koncePrutu, rovnaky, naUzol, naKraji} from '../model/pruty.js';
import {odcitaj, dlzka, jednotkovy, plus} from '../model/rovina.js';
import {deleniePasov} from '../model/delenie.js';
import {vyskaV} from '../model/pasy.js';
import {prierezy} from '../model/prierez.js';
import {DRUHY, typVModeli, vyplnX, zapisVypln, jeNaVazbe, nastavStyk, vybrateKusy, klucKusa, pevneUzly, drevoZvislice, medzeUchopu} from './druhy.js';
import {rovnomerneMiesta} from '../model/rovnomerne.js';
import {zmazanieVRezu} from './mazanie.js';
import {cieleRezu, cieleDiagonaly, bodRezu, uzolNaPase, lomPasu} from './prichytenie.js';
import {udajeBodu, dajUdaj, drzUdaje, tabulkaPresne, PRESNE} from './presne.js';
import {kresliRez, znackaRezu, kota, kotaZ, mm, cisloTextom, KOTY} from './kresba.js';
import {osZapnuta, zapniOs, rozmerRezu, ulozRozmerRezu, rovnomerneRezu, ulozRovnomerne} from '../spolocne/skratky.js';
import {osX, zmenaSumerne, zrkadlo, stykSumerne, naprotiKusom} from './sumernost.js';
import {riadkyRezu} from './bok.js';
import {infoRezu, nazovVazby} from './info.js';
import {uchopKoty, uchopSklonu, pisCislo} from './kotaPis.js';
import {nadpis, cast, pole} from '../zakazka/polia.js';
import {NASTROJE_STENY} from './stena.js';
import {zamokKlaves, smerZamku} from '../zakazka/vodiace.js';
import {pudorys} from './pudorys.js';
import {sPodhladom, spatDoStrechy} from './podhladRezu.js';

const CHYT_PX = 10, DOSAH_PX = 9, DOSAH_PRSTA = 18, DVOJKLIK_MS = 400, DVOJKLIK_PX = 6, NEKLIKOL = {w: null, cas: 0, x: 0, y: 0}, OKRAJ = {l: 64, p: 64, h: 44, d: 14}, K_MAX = 4;      // px voľné miesto okolo celého pohľadu medzi lištami a panelom (po stranách výškové značky s popisom; miesto na kóty sa ráta zvlášť); px na mm
// kreslenie dreva: vo väzníku tri druhy (22. 12. používateľ: „to jedno rezivo rozdeľ na 3 časti – SP / HP / Diag“), v priečnej väzbe tiež tri; miesto v lište je vždy rovnaké (v pozdĺžnej väzbe sa nekreslí – stlmené)
const KRESLI = ' – klikni dva body; číslo + Enter = dĺžka; Shift = rovno; rozmer je v paneli', KRATKO = {nadpriecka: 'Nad otvorom', parapet: 'Parapety', kus: 'Voľné', otvor: 'Otvory'}, KRESLIACE = {vaznik: ['dp', 'hp', 'di'], krov: ['kr', 'kl', 'prut'], vaznica: [], stena: NASTROJE_STENY.map(q => q[0])}, jePrut = k => ['dp', 'hp', 'di', 'kr', 'kl', 'prut'].includes(k);
const STANDARD = {dp: t => ({v: t.dp}), hp: t => ({v: t.hp}), di: t => ({v: t.di}), kr: t => ({s: t.ks, v: t.kv}), kl: t => ({s: t.kls, v: t.klv}), prut: t => ({s: t.ks, v: t.kv})};      // kým si používateľ nezadá vlastný štandard, platí rozmer z typu
const NASTROJE = [['vyber', 'vyber', 'Výber – klik = jeden kus; Shift = pridať ďalší; dvojklik = všetky rovnaké; bodku chyť klikom, polož ďalším klikom; číslo = presne, Tab = ďalší údaj'], ['dp', 'rezSP', 'Spodný pás' + KRESLI, 'SP'], ['hp', 'rezHP', 'Horný pás' + KRESLI, 'HP'], ['di', 'rezDiag', 'Diagonála' + KRESLI, 'Diag'], ['kr', 'rezKrokva', 'Krokva' + KRESLI, 'Krokva'], ['kl', 'rezKliestina', 'Klieština 2 ×' + KRESLI, 'Klieš.'], ['prut', 'rezPrut', 'Prút' + KRESLI, 'Prút'], ...NASTROJE_STENY, ['zrkadlo', 'zrkadlo', 'Zrkadliť – vybratý prút na druhú stranu'], ['rovnomerne', 'rovnomerne', 'Rovnomerné miesta – ukáže na pásoch miesta rovnako ďaleko od seba, dajú sa chytiť; nič neposunie; vzdialenosť je v paneli'], ['meranie', 'meranie', 'Meranie – klikni dva body']];

const kopia = q => JSON.parse(JSON.stringify(q));
const NIC = {druh: null, prut: null, viac: null, usek: null, uchop: null, opora: null, kus: null, cislo: null};      // nič vybraté; viac = kľúče viacerých kusov naraz (Shift + klik, riadok výpisu)

export function rez(plocha, {stav: S0, id: prveId, moznosti = {}, naDetail, naZavri, naZmenu = () => {}}) {
  const S = {...S0, zmen: (fn, priamo) => { const x0 = x; S0.zmen(m => { fn(m); if (!priamo) spatDoStrechy(m, x0); }); }};      // spodný pás, ktorý sa riadi podhľadom strechy, sa po zmene zapíše do nej (priamo = nie)
  let id = prveId, vsetky = [], x = null, C = null, tah = null, lenTento = false;      // lenTento = zmeny platia len pre túto väzbu, inak pre všetky s rovnakou značkou; vsetky = väzby tohto druhu, x = táto, C = ciele prichytenia (počítajú sa, až keď ich treba), tah = bod v ruke
  const ciele = (diag = false) => { C = C || {}; const k = diag ? 'diag' : 'vsetko'; return C[k] || (C[k] = diag ? cieleDiagonaly(x, {rovno: miesta()}) : cieleRezu(x)); };
  // rovnomerné miesta na pásoch: len ukázané a dajú sa chytiť
  let rovno = rovnomerneRezu(); const miesta = (y = x) => rovno.on && y.p.typ === 'vaznik' && y.tvar.W ? rovnomerneMiesta(y.tvar.W, pevneUzly(y), rovno.po) : null, bodyMiest = () => { const M = miesta(), na = x.tvar.W && x.tvar.W.na; return M && [...M.h.map(q => [q.s, na.hs(q.s)]), ...M.d.map(q => [q.s, na.dv(q.s)])]; }, nastavRovno = v => { rovno = {...rovno, ...v}; ulozRovnomerne(rovno); C = null; kresliBok(); kresli(); };
  // otvorená väzba je kópia s údajmi výplne (os, uzly, styk) a poradím kusov rovnakého mena (strojený väzník: len prvá vrstva) – spoločné drevá modelu (pamat.js) sa nemenia
  const doplnene = q => { const N = {}; return q.dreva.filter(d => !d.vrstva).map((d, i) => { const v = q.tvar.pruty && q.tvar.pruty[i], e = v ? {...d, os: v.os, uz: v.uz, styk: v.styk} : {...d}; if (e.i == null && e.kus == null) e.kus = N[d.meno] = N[d.meno] == null ? 0 : N[d.meno] + 1; return e; }); };
  const vazby = m => { const V = drevaModelu(m.prvky, m.typy, m.podlazia), k = V.findIndex(q => q.p.id === id && q.tvar), n = k < 0 ? undefined : V[k] = {...sPodhladom(V[k]), dreva: doplnene(V[k]), lenTento}; if (n) { if (n.p.typ === 'vaznik') n.delenie = tah && !tah.q.spoj ? pokojne(tah.x0, n) : deleniePasov(n, m.rezivo); n.ine = prierezy(V, n, (m.podlazia.find(p => p.id === n.p.pd) || m.podlazia[0]).z); } return [V, n]; };
  // delenie pásov na kusy sa počas ťahania bodu neprepočítava – spoj by pri každom pohybe skákal inam (23. 12. používateľ: „tento zlom často poskakuje, je to nanervy“): na nezmenených pásoch stojí, na menenom sa ukáže až po položení
  const pokojne = (x0, n) => { const kus = (y, q) => JSON.stringify((y.dreva.find(d => d.meno === q.pas && d.kus === q.usek) || {}).B); return (x0.delenie || []).filter(q => q.ciapka || kus(x0, q) === kus(n, q)); };
  const nacitaj = (m = S.p.model) => { const [V, n] = vazby(m); if (!n) return false; vsetky = V.filter(q => q.p.typ === n.p.typ && q.tvar); x = n; C = null; return true; };
  if (!nacitaj()) return null;
  const D = () => DRUHY[x.p.typ];
  // os súmernosti (sumernost.js): zmeny úchopov idú cez uprav – zapnutá ich urobí aj zrkadlovo
  let os = osZapnuta(); const sOsou = (y = x) => os && osX(y) != null, osTeraz = y => sOsou(y) ? osX(y) : null, znova = m => vazby(m)[1], uprav = (m, y, q, s, z, chytit) => sOsou(y) || y.tvar.podhlad && q.pas === 'dp' && q.kon == null && osX(y) != null ? zmenaSumerne(m, y, q, s, z, chytit, znova) : DRUHY[y.p.typ].zmena(m, y, q, s, z, chytit);
  let nastroj = 'vyber', body = [], kurzor = null, pisane = '', vyber = {...NIC}, filter = null, posun = null, stredne = 0, rozmer = null, posledny = null, dvoj = NEKLIKOL, nadUchop = null;
  const V = {k: 0.1, s: 0, z: 0, w: 1, h: 1, get zn() { return D().zrkadlo ? D().zrkadlo(x) : 1; }, X: v => V.w / 2 + (v - V.s) * V.k * V.zn, Y: v => V.h / 2 - (v - V.z) * V.k};
  const zPx = (px, py) => [V.s + (px - V.w / 2) / V.k * V.zn, V.z - (py - V.h / 2) / V.k];

  const model = s('g'), nahlad = s('g', {'pointer-events': 'none'}), obraz = s('svg', {class: 'rz-obr'}, model, nahlad), tip = h('div', {trieda: 'zp-tip', hidden: true}), bok = h('div', {trieda: 'rp rz-bok', role: 'group', 'aria-label': 'Nastavenia', onobnov: () => kresliBok()}), info = h('div', {trieda: 'rp rz-info', role: 'group', 'aria-label': 'Údaje'}), mini = h('div', {trieda: 'rz-ktora'});
  const nastavFilter = k => { if (tah) zrusTah(); if (nastroj !== 'vyber') zapni('vyber'); filter = filter === k ? null : k; vyber = {...NIC, druh: filter}; kresliBok(); kresli(); };
  const koren = h('div', {trieda: 'rz'}, obraz, tip);

  // ── čo má obal ukázať, kým je rez otvorený: nástroje, filter (len to, čo na väzbe naozaj je; vybratý druh je celý označený a ostatné stlmené), pomôcky a jeden panel vpravo
  const nast = (k, zmeny) => { const [, ik, n, kratko] = NASTROJE.find(q => q[0] === k); return {k, ik, n, kratko, on: nastroj === k, klik: () => zapni(nastroj === k ? 'vyber' : k), data: {'data-rez-nastroj': k}, ...zmeny}; };
  const pomocka = (k, n, zap, vyp, klik, data) => ({k, ik: k, n, zap: zap && !vyp, vyp, klik, data});
  const priestor = {k: 'rez', get cast() { return x.p.typ === 'stena' ? 'stavba' : 'strecha'; }, stlpec: () => { const L = KRESLIACE[x.p.typ]; return L.length ? [L.map(k => nast(k))] : null; },
    miesto: q => q.k === 'meranie' ? nast('meranie') : q.k === 'zrkadlo' ? nast('zrkadlo', {on: false, vyp: vyber.prut == null, klik: zrkadli}) : null,
    stred: () => { const q = nast(nastroj); return nastroj === 'vyber' ? {ik: null, n: q.n, klik() {}} : {ik: q.ik, n: q.n.split(' – ')[0] + ' – klik ukončí kreslenie', klik: () => zapni('vyber')}; },
    lista() { const [nazov, navod] = nast(nastroj).n.split(' – '); if (nastroj !== 'vyber') return {n: nazov, rada: navod && navod[0].toUpperCase() + navod.slice(1), kroky: [], miera: null, drz: null}; const F = filtre(); if (F.length < 2) return null;
      return {n: 'Filter', kroky: [{n: '', on: true, klik() {}, druhy: [[null, 'Všetky prvky'], ...F].map(([k, n, ks]) => ({k: k || 'vsetko', n: ks ? n + ' (' + ks + ') – vyberie len tento druh, ostatné stlmí' : n, kratko: KRATKO[k] || n, on: filter === k, klik: () => nastavFilter(k), data: {'data-filter': k || 'vsetko'}}))}], miera: null, drz: null}; },
    pomocky: () => [pomocka('rovnomerne', NASTROJE.find(q => q[0] === 'rovnomerne')[2], rovno.on, x.p.typ !== 'vaznik', () => nastavRovno({on: !rovno.on}), {'data-rez-nastroj': 'rovnomerne'}), pomocka('sumernost', osX(x) == null ? 'Os súmernosti – strecha nad väzbou nie je súmerná' : 'Os súmernosti – čo spravíš vľavo, spraví sa aj vpravo', os, osX(x) == null, () => { os = !os; zapniOs(os); kresliBok(); kresli(); }, {'data-rez-os': ''})],
    kraj: () => [{k: 'len', n: 'Len toto podlažie', vyp: true, klik() {}}, {k: 'cely', n: 'Celý pohľad – aj dvojklik kolieskom', klik: () => cely(), data: {'data-rez-cely': ''}}], prvok: {prvok: h('div', {trieda: 'rz-panel'}, mini, bok, info), plny: () => true}};
  const filtre = () => D().skupiny.map(([k, n]) => [k, n, jeNaVazbe(x, k)]).filter(q => q[2]), overFilter = () => { if (filter && !filtre().some(q => q[0] === filter)) { filter = null; vyber = {...NIC}; } };

  // ── kreslenie: raz za snímok
  let raf = 0; const kresli = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; nakresli(); }); };
  // so zapnutou osou súmernosti svieti aj kus na druhej strane – zmení a zmaže sa spolu s vybratým; keď ho niet, svieti len jeden
  const oznacene = () => { if (D().kresli) return null; const L = vybrateKusy(x, D(), vyber); return new Set(sOsou() ? [...L, ...naprotiKusom(x, L, osX(x))] : L); };
  function nakresli() { model.replaceChildren(...(D().kresli || kresliRez)(x, V, D(), {vyber, oznacene: oznacene(), filter, vsetky, nastroj, os: sOsou() ? osX(x) : null, miesta: bodyMiest(), model: S.p.model})); kresliNahlad(); }
  const obr = P => [V.X(P[0]), V.Y(P[1])];
  // úchop najbližšie ku kurzoru (body obrysu a uzly sú blízko seba)
  function uchopPod(ev) { if (filter && !vyber.druh) return null; const r = obraz.getBoundingClientRect(), mx = ev.clientX - r.left, my = ev.clientY - r.top; let naj = jePrst(ev) ? DOSAH_PRSTA : DOSAH_PX, out = null; for (const q of D().uchopy(x, vyber, filter)) { const d = Math.hypot(V.X(q.s) - mx, V.Y(q.z) - my); if (d < naj) { naj = d; out = q; } } return out; }
  function zvyrazni(q) { if ((q && q.kluc) === nadUchop) return; nadUchop = q ? q.kluc : null; model.querySelectorAll('.rz-uzol').forEach(e => e.classList.toggle('nad', e.dataset.uzol === nadUchop)); }
  // nástroj s vlastným návrhom (drevená stena): tvar, kóty a popis pri kurzore
  const vlastny = () => (D().nastroje || {})[nastroj], navrh = (P, L = null) => vlastny().navrh({m: S.p.model, x, o: moznosti[nastroj], V, dosah: CHYT_PX / V.k, body, zamok: kurzor && kurzor.zamok}, P, L), cisloZ = () => { const L = parseFloat(pisane.replace(',', '.')); return L >= 0 ? L : null; };
  //   skutocne = zmena sa dotkne aj okolia (diagonála preruší stojky): ukážu sa kusy, ktoré v stene pribudnú
  const pribudne = N => { const m = kopia(S.p.model); N.zmen(m); const n = vazby(m)[1], je = new Set((x.p.k || []).map(k => k.id)); return n ? n.dreva.filter(d => d.vlastny && !je.has(d.vlastny)).map(d => s('path', {d: 'M' + d.B.map(obr).join('L') + 'Z', class: 'rz-navrh'})) : []; };
  function nahladNavrhu() { const N = kurzor && navrh(kurzor.p, vlastny().cislo && pisane ? cisloZ() : null), T = N && N.tvar; nahlad.replaceChildren(...(N && N.skutocne ? pribudne(N) : []), ...(N && N.zvislo ? [kotaZ(V, N.zvislo[0], N.zvislo[1], V.X(N.zvislo[2]), 24)] : []), ...body.map(b => s('circle', {cx: obr(b)[0], cy: obr(b)[1], r: 3, class: 'rz-bod'})), ...(N && N.skutocne ? N.koty.map(([a, b]) => kota(V, a, b, V.Y(N.kotyZ), 24)) : []), ...(N && N.znak && N.znak.druh ? [znackaRezu(N.znak.druh, obr(N.znak.p))] : []), ...(T ? [s('path', {d: `M${obr([T[0], T[2]])}L${obr([T[1], T[2]])}L${obr([T[1], T[3]])}L${obr([T[0], T[3]])}Z`, class: 'rz-navrh'}), ...N.koty.filter(([a, b]) => b - a > 1).map(([a, b]) => kota(V, a, b, V.Y(N.kotyZ), 24))] : []));
    tip.hidden = !N; if (!N) return; tip.textContent = pisane ? cisloTextom(vlastny(), pisane) : N.chyba || N.popis; const [X, Y] = obr(kurzor.p); tip.style.left = Math.min(X + 18, V.w - tip.offsetWidth - 8) + 'px'; tip.style.top = Y + 16 + 'px'; }
  function vlozNavrh(P, L) { const N = navrh(P, L); if (N.chyba) { pisane = ''; tip.textContent = N.chyba; tip.hidden = false; return; } if (N.bod) { body = [...body, N.bod]; pisane = ''; return kresliNahlad(); } body = []; let v = null; S.zmen(m => { v = N.zmen(m); }); pisane = ''; vyber = {...NIC, ...v}; kresliBok(); kresli(); }
  function kresliNahlad() { if (vlastny()) return nahladNavrhu();
    const N = [], K = kurzor, a = body[body.length - 1], c = (P, Q, trieda) => { const [p, q] = [obr(P), obr(Q)]; return s('path', {d: `M${p}L${q}`, class: trieda}); };
    if (K && nastroj !== 'vyber') { for (const [Q, P] of K.vod) N.push(c(Q, P, 'rz-vod'));
      if (a) { if (jePrut(nastroj)) { N.push(c(a, K.p, 'rz-novy')); N[N.length - 1].setAttribute('stroke-width', Math.max(2, rozmer.v * V.k)); } N.push(c(a, K.p, 'rz-os')); if (jePrut(nastroj) && sOsou()) { const o = osX(x), z = P => [2 * o - P[0], P[1]]; N.push(c(z(a), z(K.p), 'rz-os')); } }
      if (K.druh) N.push(znackaRezu(K.druh, obr(K.p))); }
    if (nastroj === 'meranie' && body.length === 2) N.push(c(body[0], body[1], 'rz-os'));
    for (const b of body) { const [X, Y] = obr(b); N.push(s('circle', {cx: X, cy: Y, r: 3, class: 'rz-bod'})); }
    if (tah && tah.znak) { const v = tah.znak; for (const [Q, P] of v.vod) N.push(c(Q, P, 'rz-vod')); N.push(znackaRezu(v.druh, obr(v.pri || v.p))); }
    nahlad.replaceChildren(...N.filter(Boolean));
    tip.classList.toggle('rz-presne', !!tah && !D().prichyt); if (tah && !D().prichyt) return tabulka();
    if (tah) { tip.hidden = !(tah.ciel || pisane); if (tip.hidden) return; const q = D().uchopy(x, vyber).find(u => u.kluc === tah.q.kluc) || tah.q, [X, Y] = obr([tah.ciel ? tah.ciel[0] : q.s, q.z]); tip.textContent = pisane ? pisane + ' mm' : (D().popis && D().popis(x, tah.q) || 'posun ' + mm(Math.hypot(...tah.posun)) + ' mm') + (tah.znak && tah.znak.popis ? ' · ' + tah.znak.popis : ''); tip.style.left = X + 18 + 'px'; tip.style.top = Y + 16 + 'px'; return; }
    const [P, Q] = nastroj === 'meranie' && body.length === 2 ? body : [a, K && K.p]; tip.hidden = !(P && Q && nastroj !== 'vyber'); if (tip.hidden) return;
    const e = odcitaj(Q, P), u = Math.abs(Math.atan2(e[1], e[0]) * 180 / Math.PI), [X, Y] = obr(Q); tip.textContent = pisane ? pisane + ' mm' : mm(dlzka(e)) + ' mm · ' + Math.min(u, 180 - u).toFixed(1).replace('.', ',') + '°' + (nastroj === 'meranie' ? ' · ↔ ' + mm(Math.abs(e[0])) + ' ↕ ' + mm(Math.abs(e[1])) : '');
    tip.style.left = Math.min(X + 18, V.w - tip.offsetWidth - 8) + 'px'; tip.style.top = Y + 16 + 'px';
  }
  // čísla pri bode v ruke; pri hornom páse nad ním, inak pod ním – nezakryjú, čo sa práve mení
  function tabulka() { const {q, ciel} = tah, [X, Y] = obr(ciel || [q.s, q.z]), popis = tah.znak && tah.znak.popis; vymen(tip, [...tabulkaPresne(udaje(), {akt: tah.udaj, pisane, zamok: tah.zamok, posun: tah.posun ? Math.hypot(...tah.posun) : 0}), popis ? h('i', {}, popis) : null].filter(Boolean)); tip.hidden = false; const w = tip.offsetWidth, v = tip.offsetHeight, hore = q.pas === 'hp' || q.uzol && q.uzol[0] === 'h';
    tip.style.left = Math.max(8, Math.min(X + 20, V.w - w - 8)) + 'px'; tip.style.top = Math.max(8, Math.min(hore ? Y - v - 14 : Y + 16, V.h - v - 8)) + 'px'; }
  // napísané číslo pri vybratom bode (pravý panel, kóta): kam má bod ísť, sa vyskúša na kópii modelu, zmena je potom jeden krok
  function naUdaj(q, k, v) { const B = dajUdaj({x, x0: x, q, kde: [q.s, q.z], os: osTeraz(x)}, k, v, (s, z) => { const n = kopia(S.p.model); return uprav(n, x, q, s, z, PRESNE) ? znova(n) : null; }); if (!B) return false; const x0 = x; S.zmen(m => { uprav(m, x0, q, ...B, PRESNE); }); return true; }
  // klik na číslo kóty alebo sklonu v kresbe
  function pisKotu(e) { const o = sOsou() ? osX(x) : null, ulozit = (q, ...B) => { const x0 = x; S.zmen(m => { uprav(m, x0, q, ...B, PRESNE); }); };
    if (e.dataset.sklon != null) { const {q, k} = uchopSklonu(x, D(), vyber, +e.dataset.sklon); return pisCislo({plocha: koren, kde: e, text: e.textContent.replace('°', ''), uloz: v => naUdaj(q, k, v), hotovo: kresli}); }
    const {q, od, zn} = uchopKoty(x, D(), vyber, e.dataset.kota, +e.dataset.i), U = udajeBodu({x, x0: x, q, kde: [q.s, q.z], os: osTeraz(x)}), l = U.find(u => u.kam), naOsi = o != null && Math.abs(q.s + od - 2 * o) <= 2; pisCislo({plocha: koren, kde: e, text: String(Math.round(Math.abs(q.s - od))), hotovo: kresli, uloz: v => { if (!(v > 0)) return false; ulozit(q, ...l.kam(naOsi ? o + zn * v / 2 : od + zn * v)); return true; }}); }
  function kresliBok() {
    const zvol = v => { vyber = {...NIC, ...v}; kresliBok(); kresli(); }; vymen(info, (D().info || infoRezu)({S, x, D: D(), vyber, vsetky, zvol})); ukazVybrate(); naZmenu();
    if (bok.contains(document.activeElement) && document.activeElement.tagName === 'INPUT' && document.activeElement.type !== 'checkbox') return;      // nerušiť písanie
    const R = D().panel ? D().panel({S, x, vyber, vsetky, nastroj, moznosti, obnov: () => kresliBok(), cely, zmaz, zvol, naDetail}) : riadkyRezu({S, x, D: D(), uprav, styk, sumerne: sOsou(), vyber, zmenVyplne, zmaz, nastroj, rozmer, zmenRozmer: r => { Object.assign(rozmer, r); ulozRozmerRezu(nastroj, rozmer); kresliBok(); kresli(); }, obnov: () => kresliBok(), naUdaj, lenTento: v => { lenTento = v; nacitaj(); vsetko(); }}); if (miesta() && (nastroj === 'di' || !vyber.druh && !vyber.viac)) R.push(cast('Rovnomerné miesta'), pole('Približne po', rovno.po, 'mm', po => nastavRovno({po}), {min: 100, max: 1e4})); vymen(bok, [nadpis('Nastavenia'), ...(R.length ? R : [h('p', {}, 'Klikni na kus – nastaví sa tu.')])]);
  }
  // vybratý riadok výpisu má byť vidno, aj keď sa kus vybral v kresbe
  let odkial = null;      // kde bol výpis, kým sa posunul za vybratým kusom; po zrušení výberu sa tam vráti
  function ukazVybrate() {
    const e = info.querySelector('.rz-vypis .on'); if (!e) { if (odkial != null) info.scrollTop = odkial; odkial = null; return; }
    const a = info.getBoundingClientRect(), b = e.getBoundingClientRect(), hore = a.top + info.firstElementChild.offsetHeight + 4, o = b.top < hore ? b.top - hore : Math.max(0, b.bottom - a.bottom + 14); if (o) { if (odkial == null) odkial = info.scrollTop; info.scrollTop += o; }
  }
  const vsetko = () => { vymen(mini, pudorys(S.p.model, vsetky, id, naIny, D().panel ? [] : spoluS(S.p.model, x), nazovVazby(x))); overFilter(); kresliBok(); kresli(); };
  // väzba sa nedá posunúť celá mimo obrazu ani oddialiť na bodku (medze.js)
  let kCely = 0; function naMiesto(a, b) { const {S: [s0, s1], H} = x.tvar, w = V.w / 2 / V.k * OKRAJ_POHLADU, v = V.h / 2 / V.k * OKRAJ_POHLADU; V.s = drz(V.s, a, s0 - w, s1 + w); V.z = drz(V.z, b, D().spodok(x) - v, Math.max(...H.map(p => p[1])) + v); }
  function cely() { PL.zastav(); const t = x.tvar, O = D().okraj || {hore: KOTY.hore + 150, dole: KOTY.celkova + 100, boky: 450}, z1 = Math.max(...t.H.map(p => p[1])) + O.hore, z0 = D().spodok(x) - O.dole, L = t.S[1] - t.S[0] + 2 * O.boky, zakryte = volne(plocha), K = Object.fromEntries(Object.entries(OKRAJ).map(([k, v]) => [k, v + zakryte[k]])), w = Math.max(200, V.w - K.l - K.p), v = Math.max(150, V.h - K.h - K.d);
    V.k = kCely = Math.min(w / L, v / Math.max(1, z1 - z0)); V.s = (t.S[0] + t.S[1]) / 2 + (K.p - K.l) / 2 / V.k * V.zn; V.z = (z0 + z1) / 2 + (K.h - K.d) / 2 / V.k; kresli(); }

  // ── zmeny modelu
  const zmenVyplne = fn => S.zmen(m => { const P = vyplnX(x); fn(P); const t = typVModeli(m, x); zapisVypln(t, P); });
  // Delete / tlačidlo v paneli: vybratý lom pásu, prút alebo celý vybratý druh
  function zmaz() { dvoj = NEKLIKOL; if (D().zmaz) { const v = vyber; vyber = {...NIC, druh: filter}; if (v.druh) S.zmen(m => D().zmaz(m, x, v, vsetky)); return kresliBok(); }
    const q = vyber.uchop && D().uchopy(x, vyber).find(u => u.kluc === vyber.uchop), Z = zmazanieVRezu({x, D: D(), vyber, q: q || null, os: sOsou() ? osX(x) : null, znova}); if (!Z) return; if (Z.preco) return hlas(Z.preco);
    vyber = q && q.lom ? {...vyber, uchop: null} : {...NIC, druh: filter}; S.zmen(m => { Z.zmen(m); }); }
  function pridajPrut(A, B) {
    const o = sOsou() ? osX(x) : null; if (o != null && Math.abs(A[1] - B[1]) <= 3 && (A[0] - o) * (B[0] - o) < 0) { const k = Math.abs(A[0] - o) > Math.abs(B[0] - o) ? A : B; A = k; B = [2 * o - k[0], k[1]]; }      // vodorovné drevo cez os = jeden súmerný kus (inak by dva ležali cez seba)
    const W = x.tvar.W, K = nastroj === 'di' ? koncePrutu(A, B, W) : {a: koniecZBodu(A, W), b: koniecZBodu(B, W)}, p = {a: naUzol(K.a, vyplnX(x), W), b: naUzol(K.b, vyplnX(x), W), v: rozmer.v, ...(rozmer.s ? {s: rozmer.s} : {}), ...(nastroj === 'di' || nastroj === 'prut' ? {} : {d: nastroj})}; const N = [p, ...(sOsou() ? [zrkadlo(p)] : [])].filter((q, i, A) => !vyplnX(x).some(r => rovnaky(q, r)) && !(i && rovnaky(q, A[0]))); if (N.length) zmenVyplne(P => { const i = P.length; P.push(...N); if (x.p.typ === 'vaznik') P.splice(0, P.length, ...naKraji(P, W, N.map((_, j) => i + j))); }); }
  // Shift + klik = pridať kus k vybratým alebo ho odobrať (23. 12. používateľ: „ak držím shift a vyberám prvky, tak nech viem vybrať viac naraz“)
  function pridajKuVyberu({druh, prut, usek}) {
    dvoj = NEKLIKOL; if (!druh || filter && filter !== druh) return; const d = x.dreva.find(d => D().druhDreva(d) === druh && (prut != null ? d.i === +prut : d.i == null && String(d.kus) === usek)); if (!d) return;      // pomúrnica ani väznica nie je kus väzby
    const k = klucKusa(d), stare = vybrateKusy(x, D(), vyber).map(klucKusa), nove = stare.includes(k) ? stare.filter(q => q !== k) : [...stare, k], L = x.dreva.filter(q => nove.includes(klucKusa(q))), D1 = new Set(L.map(D().druhDreva)), jeden = L.length === 1 ? L[0] : null;
    vyber = !L.length ? {...NIC, druh: filter} : jeden ? {...NIC, druh: D().druhDreva(jeden), prut: jeden.i != null ? jeden.i : null, usek: jeden.i != null ? null : jeden.kus} : {...NIC, druh: D1.size === 1 && L.every(q => q.i != null) ? [...D1][0] : null, viac: nove}; kresliBok(); kresli(); }
  // krátka veta pri kurzore (prečo sa niečo nedá)
  let zmizne = 0; function hlas(t) { tip.textContent = t; tip.hidden = false; const r = obraz.getBoundingClientRect(); if (posledny) { tip.style.left = Math.min(posledny.clientX - r.left + 18, V.w - tip.offsetWidth - 8) + 'px'; tip.style.top = posledny.clientY - r.top + 16 + 'px'; } clearTimeout(zmizne); zmizne = setTimeout(kresliNahlad, 2500); }
  const styk = (i, kon, co, v) => zmenVyplne(P => (sOsou() ? stykSumerne : nastavStyk)(P, x, i, kon, co, v));
  // šípky na konci prúta: v osi = celý / zarezaný, bočná = tá hrana na uzol (znova = os), klin = zárez pásu
  function sipka(kon, co) { const i = vyber.prut, S = x.dreva.find(q => q.i === i).styk[kon]; if (co === 'os') return styk(i, kon, 'p', !S.plny); if (co === 'z') return styk(i, kon, 'z', !S.zarez.je); styk(i, kon, 'o', S.poloha === co ? 's' : co); }
  function zrkadli() { const p = vyplnX(x)[vyber.prut]; if (!p) return; const q = zrkadlo(p); if (!vyplnX(x).some(r => rovnaky(q, r))) zmenVyplne(P => { P.push(q); }); }
  function zapni(k) { nastroj = k; body = []; pisane = ''; kurzor = null; if (k !== 'vyber') { vyber = {...NIC}; filter = null; } if (jePrut(k)) rozmer = {...STANDARD[k](x.typ), ...rozmerRezu(k)};
    obraz.classList.toggle('kresli', k !== 'vyber'); kresliBok(); kresli(); }
  function naIny(n) { const stare = id; id = n; lenTento = false; if (!nacitaj()) { id = stare; nacitaj(); return; } vyber = {...NIC}; filter = null; zapni('vyber'); vsetko(); cely(); }
  function daj(P) {      // bod nástroja
    if (vlastny()) return vlozNavrh(P, null);
    const a = body[body.length - 1]; pisane = '';
    if (nastroj === 'meranie') body = body.length === 2 ? [P] : [...body, P];
    else if (!a) body = [P]; else if (dlzka(odcitaj(P, a)) >= 1) { pridajPrut(a, P); body = [P]; }
    kresli();
  }
  const bodPodla = ev => { const r = obraz.getBoundingClientRect(), mx = ev.clientX - r.left, my = ev.clientY - r.top; if (vlastny()) return {p: zPx(mx, my), vod: [], druh: null, zamok: zamokKlaves(ev)}; const W = x.tvar.W, a = nastroj === 'meranie' && body.length === 2 ? null : body[body.length - 1];
    const v = bodRezu(ciele(nastroj === 'di' || nastroj === 'prut'), {p: zPx(mx, my), a, obr, mx, my, zamok: zamokKlaves(ev)}); if (!v.druh) v.p = v.p.map(Math.round); if (jePrut(nastroj) && W) v.p = [Math.max(W.S0, Math.min(W.S1, v.p[0])), v.p[1]]; return v; };

  // ── uzol alebo väznica v ruke (22. 12. používateľ: „kliknem na bodku a ťahám, pokým nepotvrdím nové miesto“)
  // druhé konce prútov, ktoré idú do chyteného uzla (alebo druhý koniec chyteného prúta)
  const oproti = q => q.prut || q.uzol ? x.dreva.filter(d => d.uz && (q.prut ? d.i === q.i : true)).flatMap(d => [0, 1].filter(j => q.prut ? 'ab'[j] === q.k : Math.hypot(d.uz[j][0] - q.s, d.uz[j][1] - q.z) < 3).map(j => d.uz[1 - j])) : [];
  function skus(ds, dz, chytit) { const {q, x0} = tah, ciel = [q.s + ds, q.z + dz, chytit], m = kopia(S.p.model); if (uprav(m, x0, q, ...ciel) && nacitaj(m)) { tah.ciel = ciel; tah.posun = [q.naLome == null ? ds : 0, q.volny ? dz : 0]; kresli(); return true; } nacitaj(); return false; }
  // bod v ruke je presne pod kurzorom a kurzor pri ťahu nevidno – pred očami ostane jeden bod (22. 12. používateľ: „nech mi myška ostane na tom bode… behajú mi 2 body“); chytí sa len na to, čo má pre daný bod zmysel, a popis povie na čo
  // presné čísla (presne.js): Tab prepína riadok tabuľky pri bode, napísané číslo patrí aktívnemu; čo je potvrdené Tabom, ostane zafixované a myš mení už len zvyšok
  const G = () => ({x, x0: tah.x0, q: tah.q, kde: tah.ciel || [tah.q.s, tah.q.z], os: osTeraz(tah.x0)}), udaje = () => D().prichyt ? [] : udajeBodu(G());
  function napis() { const v = parseFloat(pisane.replace(',', '.')), u = udaje()[tah.udaj - 1], Z = tah.zamok; pisane = ''; if (!Number.isFinite(v)) return true;
    if (!u) { if (!(v > 0)) return true; const w = jednotkovy(tah.posun || [1, 0]); Z.clear(); tah.stoji = skus(w[0] * v, w[1] * v, 0); if (!tah.stoji) hlas('Toto číslo tu nejde.'); return tah.stoji; }      // posun v smere ťahu
    const U = udaje(), pevne = k => (U.find(q => q.k === k) || {}).os, ine = [...Z].filter(([k]) => k !== u.k), rovnake = ine.filter(([k]) => pevne(k) === u.os), drz = u.os === 'z' && tah.q.pas && !ine.some(([k]) => pevne(k) === 's') ? rovnake.pop() : null;
    const K = dajUdaj(G(), u.k, v, (s, z) => skus(s - tah.q.s, z - tah.q.z, PRESNE) ? x : null, drz); tah.stoji = false; if (!K) { hlas('Toto číslo tu nejde.'); return false; } for (const [k] of rovnake) Z.delete(k); Z.set(u.k, v); return true; }
  function tahaj(ev) { const {q, x0, C0, sx, sy} = tah, chytit = CHYT_PX / V.k; if (tah.stoji) return; if (!tah.ciel && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 3) return; obraz.classList.add('taha');
    const r = obraz.getBoundingClientRect(), mx = ev.clientX - r.left, my = ev.clientY - r.top, os = smerZamku(zamokKlaves(ev), mx - V.X(q.s), q.volny ? my - V.Y(q.z) : 0), X = os === 'y' ? V.X(q.s) : mx, Y = os === 'x' ? V.Y(q.z) : my, [s, z] = zPx(X, Y), daj = (v, ch = 0) => { const P = tah.zamok.size ? drzUdaje(G(), v.p, tah.zamok) : v.p; tah.znak = v.druh && P === v.p ? v : null; return skus(P[0] - q.s, P[1] - q.z, tah.zamok.size ? PRESNE : ch); };
    if (D().prichyt) return daj(D().prichyt(x0, q, [s, z], chytit), chytit);
    if (q.vaznica) return daj({...uzolNaPase({body: [], zvisle: C0.zvisle}, () => z, s, chytit, []), popis: null}, chytit);
    if (q.spoj) return daj({p: [s, q.z]});
    if (q.vlastnost) { const n = q.smer[1] && q.na.filter(v => Math.abs(v[0] - z) <= chytit).sort((a, b) => Math.abs(a[0] - z) - Math.abs(b[0] - z))[0]; return daj(n ? {p: [q.s, n[0]], druh: 'vodiace', vod: [], popis: n[1]} : {p: q.smer[0] ? [s, q.z] : [q.s, z]}); }
    const [od, po] = q.uzol || q.zv != null || q.cely ? medzeUchopu(x0, q) : [s, s], sk = Math.max(od, Math.min(po, s)), poPase = (f, op) => { const v = uzolNaPase(C0, f, sk, chytit, op); return v.p[0] < od || v.p[0] > po ? {...v, p: [sk, f(sk)]} : v; };      // ďalej ako po kraj pásu bod nejde
    if (q.uzol) return daj(poPase(x0.tvar.W.na[q.uzol], tah.oproti));
    if (q.cely) { const ds = sk - q.s, K = q.konce.map(([s0, k]) => ({s0, v: uzolNaPase(C0, x0.tvar.W.na[k], s0 + ds, chytit, [])})).filter(k => k.v.druh && q.s + k.v.p[0] - k.s0 >= od && q.s + k.v.p[0] - k.s0 <= po).sort((a, b) => Math.abs(a.v.p[0] - a.s0 - ds) - Math.abs(b.v.p[0] - b.s0 - ds))[0]; return daj(K ? {...K.v, p: [q.s + K.v.p[0] - K.s0, q.z], pri: K.v.p} : {p: [ds === s - q.s ? q.s + Math.round(ds) : sk, q.z], druh: null, vod: []}); }      // chytí sa ten koniec, ktorý je bližšie k záchytnému miestu
    if (q.zv != null) return daj(poPase(x0.tvar.W.na[q.na], []));
    if (q.prut) { const v = bodRezu(C0, {p: [s, z], a: tah.oproti[0] || null, obr, mx: X, my: Y, zamok: null}); return daj(v); }
    if (q.kon != null) return daj({...uzolNaPase({body: [], zvisle: C0.zvisle.concat(hrany(x0))}, () => q.z, s, chytit, [])}, chytit);
    const hp = q.pas === 'hp', K = x0.tvar[hp ? 'H' : 'G'], na = q.naLome, bod = m => K.find(p => Math.abs(p[0] - m) < 1e-6), U = K.slice(1, -1).filter(p => Math.abs(p[0] - (na == null ? q.s : na)) > 1), [a, b] = x0.tvar.W.N;
    daj(lomPasu(C0, {A: bod(q.od), B: bod(q.po), zaklad: m => vyskaV(x0.tvar[hp ? 'Rh' : 'Gz'], m), menoZ: hp ? 'na streche' : 'na uložení', zvisle: na == null ? [...hrany(x0), ...U.map(u => [a + b - u[0], null, 'súmerne'])] : []}, na == null ? s : na, z, na == null ? chytit : 0.5, U)); }
  // pri posune celého prúta nie je cieľom miesto, z ktorého sa berie
  const bezVlastnych = (C, q) => { const f = L => L.filter(b => !q.konce.some(([s]) => Math.abs(b[0] - s) < 1)); return {...C, body: f(C.body), zvisle: f(C.zvisle)}; };
  const hrany = y => y.tvar.stenyPod.flatMap(o => o.nosnik ? [[o.s0, o.z, 'kraj nosníka'], [o.s1, o.z, 'kraj nosníka']] : [...(o.z > o.zs ? [[o.s0, o.z, 'kraj pomúrnice'], [o.s1, o.z, 'kraj pomúrnice']] : []), [o.w0 == null ? o.s0 : o.w0, o.zs, 'kraj steny'], [o.w1 == null ? o.s1 : o.w1, o.zs, 'kraj steny']]);
  function poloz() { obraz.classList.remove('taha'); const {q, x0, ciel} = tah; tah = null; pisane = ''; nacitaj(); if (!ciel) return kresli(); let kus = null; S.zmen(m => { kus = uprav(m, x0, q, ...ciel); }); if (typeof kus === 'string') { vyber = {...vyber, kus, uchop: null}; kresliBok(); return kresli(); }
    if (q.pas && vyber.usek != null) { const C = x.tvar[q.pas === 'hp' ? 'H' : 'G'], i = C.findIndex((p, j) => j && ciel[0] <= p[0] + 2) - 1; vyber.usek = Math.max(0, i); }      // vybratý ostane kus pri položenom lome
   
    const n = D().uchopy(x, vyber).filter(u => !u.stred && u.pas === q.pas && u.uzol === q.uzol && u.kon === q.kon && u.k === q.k && !u.cely === !q.cely && u.vlastnost === q.vlastnost).sort((u, w) => Math.abs(u.s - ciel[0]) - Math.abs(w.s - ciel[0]))[0]; vyber.uchop = n ? n.kluc : null; kresliBok(); kresli(); }      // nový lom ostane vybratý
  function zrusTah() { obraz.classList.remove('taha'); tah = null; pisane = ''; nacitaj(); kresli(); }

  // ── myš
  obraz.addEventListener('contextmenu', ev => ev.preventDefault()); obraz.addEventListener('mousedown', ev => { if (ev.button === 1) ev.preventDefault(); });
  obraz.addEventListener('pointerdown', ev => { if (document.activeElement && bok.contains(document.activeElement)) document.activeElement.blur(); if (jePrst(ev)) return;
    if (ev.button) { const t = ev.timeStamp; if (ev.button === 1) { if (t - stredne < DVOJKLIK_MS) { stredne = 0; return cely(); } stredne = t; } posun = {x: ev.clientX, y: ev.clientY, x0: ev.clientX, y0: ev.clientY, tl: ev.button}; obraz.setPointerCapture(ev.pointerId); return; }
    stlac(ev); });
  function stlac(ev) {      // ľavé tlačidlo, pero alebo ťuknutie
    if (nastroj !== 'vyber') { kurzor = bodPodla(ev); return daj(kurzor.p); }
    if (!tah) { const e = ev.target.closest('[data-kota], [data-sklon]'); if (e) { ev.preventDefault(); return pisKotu(e); } }
    if (tah && !(dvoj.w && ev.timeStamp - dvoj.cas < DVOJKLIK_MS && !tah.ciel)) { tahaj(ev); return poloz(); }      // pero a prst sa pred stlačením nepohybujú
    if (tah) zrusTah();
    // klik = len ten kus, dvojklik = všetky rovnaké (22. 12. používateľ); dvojklik na väznicu = jej rez (podľa dvoch stlačení – kresba sa po výbere prekreslí a systémový dvojklik by prvok stratil)
    const sip = ev.target.closest('[data-koniec]'); if (sip) return sipka(sip.dataset.koniec, sip.dataset.co);
    if (ev.shiftKey && !D().kresli) return pridajKuVyberu(ev.target.dataset || {});
    const q = uchopPod(ev), uzol = q && q.kluc, {prut, usek, vaznica, druh, opora, kus} = ev.target.dataset || {}, vaz = vaznica || (q && q.vaznica ? q.kluc : null), w = vaz || (q && !q.cely ? null : druh) || null, cas = ev.timeStamp, dvojity = w && dvoj.w === w && cas - dvoj.cas < DVOJKLIK_MS && Math.hypot(ev.clientX - dvoj.x, ev.clientY - dvoj.y) < DVOJKLIK_PX; dvoj = {w, cas, x: ev.clientX, y: ev.clientY}; if (dvojity && vaz) return naIny(w);
    if (dvojity) { vyber = {...NIC, druh}; kresliBok(); return kresli(); }
    if (q) vyber = {...(q.vyber ? {...NIC, ...q.vyber} : vyber), uchop: uzol}; else if (druh && (!filter || filter === druh)) vyber = {druh, prut: prut != null ? +prut : null, usek: usek != null ? +usek : null, uchop: null, opora: opora || vaznica || null, kus: kus || null, cislo: null}; else vyber = {...NIC, druh: vyber.prut != null || vyber.usek != null || vyber.opora || vyber.uchop || vyber.kus ? filter : null};
    if (vyber.uchop) { tah = {q, x0: x, C0: D().prichyt ? null : x.p.typ === 'vaznica' ? ciele() : q.uzol || q.prut ? cieleDiagonaly(x, {rovno: miesta(), mimo: [{k: q.uzol || (vyplnX(x)[q.i] || {[q.k]: []})[q.k][1], s: q.s}]}) : q.cely ? bezVlastnych(cieleDiagonaly(x, {rovno: miesta(), mimo: q.konce.map(([s, k]) => ({k, s}))}), q) : q.zv != null ? cieleDiagonaly(x, {rovno: miesta(), vRuke: drevoZvislice(x, q)}) : ciele(true), oproti: oproti(q), sx: ev.clientX, sy: ev.clientY, ciel: null, udaj: 0, zamok: new Map(), stoji: false}; pisane = ''; } kresliBok(); kresli(); }
  obraz.addEventListener('pointermove', ev => { if (jePrst(ev)) return; posledny = ev;
    if (posun) { naMiesto(V.s - (ev.clientX - posun.x) / V.k * V.zn, V.z + (ev.clientY - posun.y) / V.k); posun.x = ev.clientX; posun.y = ev.clientY; return kresli(); }
    if (tah) return tahaj(ev);
    if (nastroj !== 'vyber') { kurzor = bodPodla(ev); return kresliNahlad(); } zvyrazni(uchopPod(ev)); });
  const pusti = ev => { if (posun) { const klik = ev.type === 'pointerup' && posun.tl === 2 && Math.hypot(ev.clientX - posun.x0, ev.clientY - posun.y0) < 4; posun = null; if (klik) ukonci(); } };      // pravé bez posunu ukončí prút, potom nástroj
  obraz.addEventListener('pointerup', pusti); obraz.addEventListener('pointercancel', pusti);
  let pri = null; const priblizNa = ([a, b], f, px, py) => { V.k = Math.max(kCely / ODDIALENIE, Math.min(K_MAX, V.k / f)); const [c, d] = zPx(px, py); naMiesto(V.s + a - c, V.z + b - d); }, priblizenie = (f, px, py) => { priblizNa(zPx(px, py), f, px, py); if (tah && tah.ciel && posledny) tahaj(posledny); kresli(); };      // miesto [a, b] ostane v bode px, py
  const PL = plynule(f => { if (pri) priblizenie(f, ...pri); });      // pri ťahu bod ostáva pod kurzorom aj počas približovania
  obraz.addEventListener('wheel', ev => { ev.preventDefault(); const r = obraz.getBoundingClientRect(), d = ev.deltaMode ? 33 : 1, druh = druhKolieska(ev), P = [ev.clientX - r.left, ev.clientY - r.top];
    if (druh === 'posun') { naMiesto(V.s + ev.deltaX * d / V.k * V.zn, V.z - ev.deltaY * d / V.k); kresli(); } else if (druh === 'priblizenie') priblizenie(Math.exp(Math.max(-0.5, Math.min(0.5, ev.deltaY * 0.01))), ...P);
    else { pri = P; PL.pridaj(Math.max(-3, Math.min(3, ev.deltaY * d / 100)) * ZAREZ); } }, {passive: false});
  // tablet: rovnaké pohyby prstov ako v 2D (26. 12. používateľ: „áno, môžeš“); dvojité ťuknutie na kus = dvojklik, inde celý pohľad
  prstyKresby(obraz, {zastav: () => PL.zastav(), bod: zPx, posun(dx, dy) { naMiesto(V.s - dx / V.k * V.zn, V.z + dy / V.k); kresli(); }, drz(B, f, px, py) { priblizNa(B, f, px, py); kresli(); }, klik(ev) { posledny = ev; stlac(ev); },
    dvojtuk(ev) { const {druh, vaznica} = ev.target.dataset || {}; if (nastroj === 'vyber' && !tah && !druh && !vaznica && !uchopPod(ev)) return cely(); dvoj = {...dvoj, x: ev.clientX, y: ev.clientY}; posledny = ev; stlac(ev); }});
  ['pointerdown', 'pointerup', 'wheel', 'dblclick', 'click'].forEach(t => koren.addEventListener(t, ev => ev.stopPropagation(), {passive: true}));      // nič sa nedostane na plochu pod rezom

  // ── klávesy
  function ukonci() { if (tah) return zrusTah(); if (body.length) { body = []; pisane = ''; kresli(); } else if (nastroj !== 'vyber') zapni('vyber'); else if (vyber.druh || vyber.viac || vyber.uchop || filter) { const casti = vyber.prut != null || vyber.viac || vyber.usek != null || vyber.opora || vyber.uchop || vyber.kus || vyber.cislo || vyber.druh !== filter; if (!casti) filter = null; vyber = {...NIC, druh: filter}; kresliBok(); kresli(); } }      // Esc: najprv vybratý kus, potom filter
  // Shift / Ctrl stlačený alebo pustený, keď myš stojí
  const zamkni = ev => { if (ev.key !== 'Shift' && ev.key !== 'Control') return false; if (posledny && (tah || nastroj !== 'vyber')) { const dole = ev.type === 'keydown', e = {clientX: posledny.clientX, clientY: posledny.clientY, shiftKey: dole && ev.key === 'Shift', ctrlKey: dole && ev.key === 'Control'}; if (tah) tahaj(e); else { kurzor = bodPodla(e); kresliNahlad(); } } return true; };
  const klavesy = ev => { if ((ev.target.closest && ev.target.closest('input, select, textarea')) || document.querySelector('.ok, .zpn') || ev.metaKey || (ev.ctrlKey && ev.key !== 'Control')) return;
    if (ev.key === 'Escape') return ukonci();
    if (ev.key === 'Delete' || !tah && ev.key === 'Backspace' && nastroj === 'vyber') { ev.preventDefault(); if (tah) zrusTah(); return zmaz(); }
    if (zamkni(ev)) return;
    if (ev.key === 'Tab' && tah && !D().prichyt) { ev.preventDefault(); const n = udaje().length + 1; if (pisane && !napis()) return; tah.udaj = (tah.udaj + (ev.shiftKey ? n - 1 : 1)) % n; return kresliNahlad(); }
    if (ev.key === 'Tab' && vlastny() && vlastny().tab) { ev.preventDefault(); vlastny().tab(moznosti[nastroj]); kresliBok(); return kresliNahlad(); }
    const a = body[body.length - 1]; if (!tah && !vlastny() && (!jePrut(nastroj) || !a)) return;
    if (/^[0-9]$/.test(ev.key) || (/^[.,]$/.test(ev.key) && !/[.,]/.test(pisane)) || ev.key === '-' && !pisane && tah && tah.udaj) { ev.preventDefault(); pisane += ev.key; return kresliNahlad(); }
    if (ev.key === 'Backspace') { ev.preventDefault(); pisane = pisane.slice(0, -1); return kresliNahlad(); }
    if (ev.key === 'Enter') { ev.preventDefault(); const L = parseFloat(pisane.replace(',', '.'));
      if (tah && !D().prichyt) { if (!pisane || napis()) poloz(); return; }
      if (tah) { const [ds, dz] = tah.posun || [1, 0], u = jednotkovy([ds, dz]); if (!(L > 0) || skus(u[0] * L, u[1] * L, 0)) poloz(); return; }      // číslo = posun v smere ťahu
      if (vlastny()) return kurzor && pisane ? vlozNavrh(kurzor.p, cisloZ()) : ukonci();
      if (L > 0 && kurzor) daj(plus(a, jednotkovy(odcitaj(kurzor.p, a)), L)); else ukonci(); } };
  document.addEventListener('keydown', klavesy); document.addEventListener('keyup', zamkni);

  const odhlas = S.naZmenu(() => { obraz.classList.remove('taha'); tah = null; if (!nacitaj()) return naZavri(); if (!(vyber.prut < vyplnX(x).length)) vyber.prut = null; if (vyber.viac && !D().kresli) { const je = new Set(x.dreva.map(klucKusa)); if (!vyber.viac.every(k => je.has(k))) vyber = {...NIC, druh: filter}; } if (vyber.usek != null && !x.dreva.some(d => D().druhDreva(d) === vyber.druh && d.kus === vyber.usek)) vyber.usek = null; vsetko(); });
  const velkost = new ResizeObserver(() => { const r = obraz.getBoundingClientRect(), prvy = V.w <= 1; V.w = r.width; V.h = r.height; if (prvy) cely(); else kresli(); });
  plocha.append(koren); plocha.classList.add('v-reze'); velkost.observe(obraz); vsetko();
  return {V: priestor, zavri() { clearTimeout(zmizne); odhlas(); velkost.disconnect(); PL.zastav(); cancelAnimationFrame(raf); document.removeEventListener('keydown', klavesy); document.removeEventListener('keyup', zamkni); plocha.classList.remove('v-reze'); koren.remove(); }};
}
