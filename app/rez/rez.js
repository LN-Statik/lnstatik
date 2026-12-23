// Rez väzby = vlastný priestor cez celú plochu (22. 12. používateľ: „v starej appke sa mi otvoril zvlášť priestor pre rez… časom tam chcem vedieť kresliť presne a pozrieť aj statiku“).
// Otvorí ho len dvojklik na väzbu; hore svieti jej značka a prepnutím na 2D / 3D zmizne. Lišty a pomôcky pôdorysu sa v ňom neukazujú, má svoje: Výber · tri druhy dreva (väzník SP · HP · Diag, krov Krokva · Klieština · Prút) · Zrkadliť · Meranie · Os súmernosti · Filter prvkov · Celý pohľad – šírka lišty sa nemení.
//   Koliesko približuje k bodu, stredné / pravé tlačidlo posúva, dvojklik kolieskom = celý pohľad. Prút: bod → bod, ide za sebou; číslo + Enter = dĺžka; Shift alebo Ctrl = rovno v smere kurzora; Esc ukončí.
//   Klik na drevo alebo pomúrnicu ho vyberie a panel ukáže jeho nastavenia, Delete zmaže prút alebo lom; vybratý pás má konce, lomy a stredy úsekov (stred = nový lom); uzol alebo väznica: klik zoberie, ďalší klik položí (číslo + Enter = posun, Esc vráti). Zmena patrí typu – platí pre všetky jeho kusy. Dvojklik na väznicu otvorí jej rez.
// Drevená stena (pohľad na stenu, stena.js) používa to isté okno: jej druh má navyše zrkadlo(x) → 1 | −1 (kam ide os s), okraj {hore, dole, boky} (miesto na kóty, mm), kresli(x, V, D, voľby) → svg, prichyt(x, úchop, [s, z], dosah) → {p, druh, vod, popis}, popis(x, úchop),
//   zmaz(m, x, výber), panel(…) → riadky nastavení, info(…) → riadky údajov, nastroje {kľúč: {navrh({m, x, o, V, dosah, body, zamok}, [s, z], číslo) → {chyba} | {bod (klikne sa ďalší), znak, popis} | {tvar | skutocne (náhľad = čo v stene pribudne), koty, kotyZ (výška čiary), zvislo? [od, po, s], popis, zmen(m) → výber}, tab?(), cislo?(text) → čo napísané číslo znamená (inak mm)}} (číslo + Enter = vzdialenosť od kraja, výška alebo dĺžka).
// Vlastník: tento súbor (pohľad, nástroj, výber); kresba.js kreslí, druhy.js mení model, info.js je ľavý panel s údajmi, bok.js pravý s nastaveniami, pudorys.js malý pôdorys. Zvonka rez(plocha, {stav, id, moznosti (voľby nástrojov okno, dvere), naZnacku(značka), naZavri}) → {zavri()} | null (väzba nemá tvar).
import {h, s, vymen} from '../spolocne/ui.js';
import {ikonaK} from '../spolocne/ikonyK.js';
import {ZAREZ, plynule} from '../spolocne/plynule.js';
import {OKRAJ as OKRAJ_POHLADU, ODDIALENIE, drz} from '../zakazka/medze.js';
import {druhKolieska} from '../zakazka/koliesko.js';
import {drevaModelu} from '../model/dreva.js';
import {koniecZBodu, koncePrutu, rovnaky} from '../model/pruty.js';
import {odcitaj, dlzka, jednotkovy, plus} from '../model/rovina.js';
import {deleniePasov} from '../model/delenie.js';
import {vyskaV} from '../model/pasy.js';
import {prierezy} from '../model/prierez.js';
import {DRUHY, typVModeli, vyplnX, zapisVypln, jeNaVazbe, nastavStyk, zmazDruh} from './druhy.js';
import {cieleRezu, cieleDiagonaly, bodRezu, uzolNaPase, lomPasu} from './prichytenie.js';
import {kresliRez, znackaRezu, kota, kotaZ, mm, cisloTextom, KOTY} from './kresba.js';
import {osZapnuta, zapniOs, rozmerRezu, ulozRozmerRezu} from '../spolocne/skratky.js';
import {osX, zmenaSumerne, zmazLomSumerne, zrkadlo, naprotivok, stykSumerne} from './sumernost.js';
import {riadkyRezu} from './bok.js';
import {infoRezu} from './info.js';
import {nadpis} from '../zakazka/polia.js';
import {NASTROJE_STENY} from './stena.js';
import {zamokKlaves, smerZamku} from '../zakazka/vodiace.js';
import {pudorys} from './pudorys.js';

const CHYT_PX = 10, DOSAH_PX = 9, DVOJKLIK_MS = 400, OKRAJ = {l: 350, p: 310, h: 60, d: 90}, K_MAX = 4;      // okraje celého pohľadu (panel a výšky vľavo, panel vpravo, lišta dole; miesto na kóty sa ráta zvlášť); px na mm
// kreslenie dreva: vo väzníku tri druhy (22. 12. používateľ: „to jedno rezivo rozdeľ na 3 časti – SP / HP / Diag“), v priečnej väzbe tiež tri; miesto v lište je vždy rovnaké (v pozdĺžnej väzbe sa nekreslí – stlmené)
const KRESLI = ' – klikni dva body; číslo + Enter = dĺžka; Shift = rovno; rozmer nastavíš vpravo', KRESLIACE = {vaznik: ['dp', 'hp', 'di'], krov: ['kr', 'kl', 'prut'], vaznica: [], stena: NASTROJE_STENY.map(q => q[0])}, jeKresliaci = k => Object.values(KRESLIACE).some(L => L.includes(k)), jePrut = k => ['dp', 'hp', 'di', 'kr', 'kl', 'prut'].includes(k);
const STANDARD = {dp: t => ({v: t.dp}), hp: t => ({v: t.hp}), di: t => ({v: t.di}), kr: t => ({s: t.ks, v: t.kv}), kl: t => ({s: t.kls, v: t.klv}), prut: t => ({s: t.ks, v: t.kv})};      // kým si používateľ nezadá vlastný štandard, platí rozmer z typu
const NASTROJE = [['vyber', 'vyber', 'Výber – klik = jeden kus; dvojklik = všetky rovnaké; bodku chyť klikom, polož ďalším klikom'], ['dp', 'rezSP', 'Spodný pás' + KRESLI, 'SP'], ['hp', 'rezHP', 'Horný pás' + KRESLI, 'HP'], ['di', 'rezDiag', 'Diagonála' + KRESLI, 'Diag'], ['kr', 'rezKrokva', 'Krokva' + KRESLI, 'Krokva'], ['kl', 'rezKliestina', 'Klieština 2 ×' + KRESLI, 'Klieš.'], ['prut', 'rezPrut', 'Prút' + KRESLI, 'Prút'], ...NASTROJE_STENY, ['zrkadlo', 'zrkadlo', 'Zrkadliť – vybratý prút na druhú stranu'], ['meranie', 'meranie', 'Meranie – klikni dva body']];

const kopia = q => JSON.parse(JSON.stringify(q));
const NIC = {druh: null, prut: null, iste: null, usek: null, uchop: null, opora: null, kus: null, cislo: null};      // nič vybraté; iste = viac prútov naraz (riadok výpisu)

export function rez(plocha, {stav: S, id: prveId, moznosti = {}, naZnacku, naZavri}) {
  let id = prveId, vsetky = [], x = null, C = null;      // vsetky = väzby tohto druhu, x = táto, C = ciele prichytenia (počítajú sa, až keď ich treba)
  const ciele = (diag = false) => { C = C || {}; const k = diag ? 'diag' : 'vsetko'; return C[k] || (C[k] = diag ? cieleDiagonaly(x) : cieleRezu(x)); };
  // otvorená väzba je kópia s údajmi výplne (os, uzly, styk) a poradím kusov rovnakého mena (strojený väzník: len prvá vrstva) – spoločné drevá modelu (pamat.js) sa nemenia
  const doplnene = q => { const N = {}; return q.dreva.filter(d => !d.vrstva).map((d, i) => { const v = q.tvar.pruty && q.tvar.pruty[i], e = v ? {...d, os: v.os, uz: v.uz, styk: v.styk} : {...d}; if (e.i == null && e.kus == null) e.kus = N[d.meno] = N[d.meno] == null ? 0 : N[d.meno] + 1; return e; }); };
  const vazby = m => { const V = drevaModelu(m.prvky, m.typy, m.podlazia), k = V.findIndex(q => q.p.id === id && q.tvar), n = k < 0 ? undefined : V[k] = {...V[k], dreva: doplnene(V[k])}; if (n) { if (n.p.typ === 'vaznik') n.delenie = deleniePasov(n, m.rezivo); n.ine = prierezy(V, n); } return [V, n]; };
  const nacitaj = (m = S.p.model) => { const [V, n] = vazby(m); if (!n) return false; vsetky = V.filter(q => q.p.typ === n.p.typ && q.tvar); x = n; C = null; return true; };
  if (!nacitaj()) return null;
  const D = () => DRUHY[x.p.typ];
  // os súmernosti (sumernost.js): zmeny úchopov idú cez uprav – zapnutá ich urobí aj zrkadlovo
  let os = osZapnuta(); const sOsou = (y = x) => os && osX(y) != null, znova = m => vazby(m)[1], uprav = (m, y, q, s, z, chytit) => sOsou(y) ? zmenaSumerne(m, y, q, s, z, chytit, znova) : DRUHY[y.p.typ].zmena(m, y, q, s, z, chytit);
  const bOs = h('button', {type: 'button', trieda: 'rz-pomocka', 'data-rez-os': '', onclick: () => { os = !os; zapniOs(os); kresliBok(); kresli(); }}, ikonaK('sumernost'));
  let nastroj = 'vyber', body = [], kurzor = null, pisane = '', vyber = {...NIC}, filter = null, tah = null, posun = null, stredne = 0, rozmer = null, posledny = null, dvoj = {w: null, cas: 0}, nadUchop = null;
  const V = {k: 0.1, s: 0, z: 0, w: 1, h: 1, get zn() { return D().zrkadlo ? D().zrkadlo(x) : 1; }, X: v => V.w / 2 + (v - V.s) * V.k * V.zn, Y: v => V.h / 2 - (v - V.z) * V.k};
  const zPx = (px, py) => [V.s + (px - V.w / 2) / V.k * V.zn, V.z - (py - V.h / 2) / V.k];

  const model = s('g'), nahlad = s('g', {'pointer-events': 'none'}), obraz = s('svg', {class: 'rz-obr'}, model, nahlad), tip = h('div', {trieda: 'zp-tip', hidden: true}), bok = h('aside', {trieda: 'rp rz-bok', 'aria-label': 'Nastavenie', onobnov: () => kresliBok()}), info = h('aside', {trieda: 'rp rz-info', 'aria-label': 'Údaje'}), mini = h('div', {trieda: 'rz-dole'});
  const tl = NASTROJE.map(([k, ik, n, znak]) => h('button', {type: 'button', trieda: znak ? 'rz-druh' : '', title: n, 'aria-label': n.split(' – ')[0], 'data-rez-nastroj': k, onclick: () => k === 'zrkadlo' ? zrkadli() : zapni(nastroj === k ? 'vyber' : k)}, ikonaK(ik), znak ? h('small', {}, znak) : null));
  // filter prvkov: jedno tlačidlo pevnej šírky, ponuka nad ním ukáže len to, čo na väzbe naozaj je (22. 12. používateľ: „sú tam aj prvky, čo v streche ani nemám… nemám rád, ak sa lišta zväčšuje či zmenšuje“)
  //   vybratý druh je celý označený a ostatné stlmené; to isté znova alebo „Všetky prvky“ = všetko
  const nazovF = h('span'), bF = h('button', {type: 'button', 'data-rez-filter': '', 'aria-haspopup': 'true', title: 'filter prvkov – vyberie jeden druh, ostatné stlmí', onclick: () => otvorF(zoz.hidden)}, nazovF, s('svg', {viewBox: '0 0 10 10'}, s('path', {d: 'M2 6.5 5 3.5l3 3'}))), zoz = h('div', {trieda: 'zd-okno rz-zoz', hidden: true}), filtre = h('div', {trieda: 'rz-filter'}, bF, zoz);
  const mimoF = ev => { if (!filtre.contains(ev.target)) otvorF(false); }; function otvorF(on) { zoz.hidden = !on; bF.setAttribute('aria-expanded', String(on)); document[on ? 'addEventListener' : 'removeEventListener']('pointerdown', mimoF, true); }
  const nastavFilter = k => { if (tah) zrusTah(); if (nastroj !== 'vyber') zapni('vyber'); filter = filter === k ? null : k; otvorF(false); vyber = {...NIC, druh: filter}; kresliFiltre(); kresliBok(); kresli(); };
  function kresliFiltre() { const F = D().skupiny.map(([k, n]) => [k, n, jeNaVazbe(x, k)]).filter(q => q[2]), akt = F.find(q => q[0] === filter); if (filter && !akt) { filter = null; vyber = {...NIC}; }
    nazovF.textContent = akt ? akt[1] : 'Všetky prvky'; bF.classList.toggle('on', !!akt); vymen(zoz, [[null, 'Všetky prvky', ''], ...F].map(([k, n, ks]) => h('button', {type: 'button', 'data-filter': k || 'vsetko', trieda: filter === k ? 'on' : '', 'aria-pressed': String(filter === k), onclick: () => nastavFilter(k)}, n, h('small', {}, ks ? String(ks) : '')))); }
  const lista = h('div', {trieda: 'zd rz-lista'}, h('div', {trieda: 'zd-panel'}, h('div', {trieda: 'zd-g'}, tl[0], h('i', {trieda: 'zd-odd'}), tl.slice(1), bOs, h('i', {trieda: 'zd-odd'}), filtre, h('i', {trieda: 'zd-odd'}), h('button', {type: 'button', title: 'celý pohľad – aj dvojklik kolieskom', 'aria-label': 'celý pohľad', 'data-rez-cely': '', onclick: () => cely()}, ikonaK('celyPohlad')))));
  const koren = h('div', {trieda: 'rz'}, obraz, tip, mini, bok, info, lista);

  // ── kreslenie: raz za snímok
  let raf = 0; const kresli = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; nakresli(); }); };
  function nakresli() { model.replaceChildren(...(D().kresli || kresliRez)(x, V, D(), {vyber, filter, vsetky, nastroj, os: sOsou() ? osX(x) : null, model: S.p.model})); kresliNahlad(); }
  const obr = P => [V.X(P[0]), V.Y(P[1])];
  // úchop najbližšie ku kurzoru (body obrysu a uzly sú blízko seba)
  function uchopPod(ev) { if (filter && !vyber.druh) return null; const r = obraz.getBoundingClientRect(), mx = ev.clientX - r.left, my = ev.clientY - r.top; let naj = DOSAH_PX, out = null; for (const q of D().uchopy(x, vyber, filter)) { const d = Math.hypot(V.X(q.s) - mx, V.Y(q.z) - my); if (d < naj) { naj = d; out = q; } } return out; }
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
    if (tah && tah.znak) { const v = tah.znak; for (const [Q, P] of v.vod) N.push(c(Q, P, 'rz-vod')); N.push(znackaRezu(v.druh, obr(v.p))); }
    nahlad.replaceChildren(...N.filter(Boolean));
    if (tah) { tip.hidden = !(tah.ciel || pisane); if (tip.hidden) return; const q = D().uchopy(x, vyber).find(u => u.kluc === tah.q.kluc) || tah.q, [X, Y] = obr([tah.ciel ? tah.ciel[0] : q.s, q.z]); tip.textContent = pisane ? pisane + ' mm' : (D().popis && D().popis(x, tah.q) || 'posun ' + mm(Math.hypot(...tah.posun)) + ' mm') + (tah.znak && tah.znak.popis ? ' · ' + tah.znak.popis : ''); tip.style.left = X + 18 + 'px'; tip.style.top = Y + 16 + 'px'; return; }
    const [P, Q] = nastroj === 'meranie' && body.length === 2 ? body : [a, K && K.p]; tip.hidden = !(P && Q && nastroj !== 'vyber'); if (tip.hidden) return;
    const e = odcitaj(Q, P), u = Math.abs(Math.atan2(e[1], e[0]) * 180 / Math.PI), [X, Y] = obr(Q); tip.textContent = pisane ? pisane + ' mm' : mm(dlzka(e)) + ' mm · ' + Math.min(u, 180 - u).toFixed(1).replace('.', ',') + '°' + (nastroj === 'meranie' ? ' · ↔ ' + mm(Math.abs(e[0])) + ' ↕ ' + mm(Math.abs(e[1])) : '');
    tip.style.left = Math.min(X + 18, V.w - tip.offsetWidth - 8) + 'px'; tip.style.top = Y + 16 + 'px';
  }
  function kresliBok() {
    tl.forEach(b => { const k = b.dataset.rezNastroj; b.classList.toggle('on', k === nastroj); if (jeKresliaci(k)) { b.disabled = !KRESLIACE[x.p.typ].length; b.hidden = !KRESLIACE[b.disabled ? 'krov' : x.p.typ].includes(k); } if (k === 'zrkadlo') b.disabled = vyber.prut == null; });
    const o = osX(x); bOs.disabled = o == null; bOs.classList.toggle('on', os && o != null); bOs.title = o == null ? 'os súmernosti – strecha nad väzbou nie je súmerná' : 'os súmernosti – čo spravíš vľavo, spraví sa aj vpravo; znova klik = vypnúť'; bOs.setAttribute('aria-label', 'os súmernosti');
    const zvol = v => { vyber = {...NIC, ...v}; kresliBok(); kresli(); }; vymen(info, (D().info || infoRezu)({S, x, D: D(), vyber, vsetky, zvol})); ukazVybrate();
    if (bok.contains(document.activeElement) && document.activeElement.tagName === 'INPUT' && document.activeElement.type !== 'checkbox') return;      // nerušiť písanie
    const R = D().panel ? D().panel({S, x, vyber, vsetky, nastroj, moznosti, obnov: () => kresliBok(), cely, zmaz, zvol}) : riadkyRezu({S, x, D: D(), uprav, styk, sumerne: sOsou(), vyber, zmenVyplne, zmaz, nastroj, rozmer, zmenRozmer: r => { Object.assign(rozmer, r); ulozRozmerRezu(nastroj, rozmer); kresliBok(); kresli(); }, obnov: () => kresliBok()}); bok.hidden = !R.length; vymen(bok, [nadpis('Nastavenie'), ...R]);
  }
  // vybratý riadok výpisu má byť vidno, aj keď sa kus vybral v kresbe
  function ukazVybrate() { const e = info.querySelector('.rz-vypis .on'); if (!e) return; const a = info.getBoundingClientRect(), b = e.getBoundingClientRect(); if (b.top < a.top + 8) info.scrollTop -= a.top + 8 - b.top; else if (b.bottom > a.bottom - 14) info.scrollTop += b.bottom - a.bottom + 14; }
  const vsetko = () => { naZnacku(x.znacka); vymen(mini, pudorys(S.p.model, vsetky, id, naIny)); kresliFiltre(); kresliBok(); kresli(); };
  // väzba sa nedá posunúť celá mimo obrazu ani oddialiť na bodku (medze.js)
  let kCely = 0; function naMiesto(a, b) { const {S: [s0, s1], H} = x.tvar, w = V.w / 2 / V.k * OKRAJ_POHLADU, v = V.h / 2 / V.k * OKRAJ_POHLADU; V.s = drz(V.s, a, s0 - w, s1 + w); V.z = drz(V.z, b, D().spodok(x) - v, Math.max(...H.map(p => p[1])) + v); }
  function cely() { PL.zastav(); const t = x.tvar, O = D().okraj || {hore: KOTY.hore + 150, dole: KOTY.celkova + 100, boky: 450}, z1 = Math.max(...t.H.map(p => p[1])) + O.hore, z0 = D().spodok(x) - O.dole, L = t.S[1] - t.S[0] + 2 * O.boky, w = Math.max(200, V.w - OKRAJ.l - OKRAJ.p), v = Math.max(150, V.h - OKRAJ.h - OKRAJ.d);
    V.k = kCely = Math.min(w / L, v / Math.max(1, z1 - z0)); V.s = (t.S[0] + t.S[1]) / 2 + (OKRAJ.p - OKRAJ.l) / 2 / V.k * V.zn; V.z = (z0 + z1) / 2 + (OKRAJ.h - OKRAJ.d) / 2 / V.k; kresli(); }

  // ── zmeny modelu
  const zmenVyplne = fn => S.zmen(m => { const P = vyplnX(x); fn(P); const t = typVModeli(m, x); zapisVypln(t, P); });
  // Delete / tlačidlo v paneli: vybratý lom pásu, prút alebo celý vybratý druh
  function zmaz() { if (D().zmaz) { const v = vyber; vyber = {...NIC, druh: filter}; if (v.druh) S.zmen(m => D().zmaz(m, x, v, vsetky)); return kresliBok(); }
    const I = vyber.iste || (vyber.prut == null ? [] : [vyber.prut]), q = vyber.uchop && D().uchopy(x, vyber).find(u => u.kluc === vyber.uchop);
    if (q && q.vlastny) { vyber = {...vyber, uchop: null}; S.zmen(m => sOsou() ? zmazLomSumerne(m, x, q, znova) : D().zmazUchop(m, x, q)); } else if (I.length) { vyber = {...NIC, druh: filter}; zmenVyplne(P => { const L = new Set(I.flatMap(i => [i, sOsou() ? naprotivok(P, i) : -1])); [...L].filter(n => n >= 0).sort((a, b) => b - a).forEach(n => P.splice(n, 1)); }); }
    else if (vyber.druh && (vyber.usek == null || x.p.typ !== 'vaznik')) { const f = zmazDruh(x, vyber.druh); if (f) { filter = null; vyber = {...NIC}; S.zmen(f); } } }      // dvojklikom vybraté všetky (22. 12. používateľ)
  function pridajPrut(A, B) {
    const o = sOsou() ? osX(x) : null; if (o != null && Math.abs(A[1] - B[1]) <= 3 && (A[0] - o) * (B[0] - o) < 0) { const k = Math.abs(A[0] - o) > Math.abs(B[0] - o) ? A : B; A = k; B = [2 * o - k[0], k[1]]; }      // vodorovné drevo cez os = jeden súmerný kus (inak by dva ležali cez seba)
    const W = x.tvar.W, p = {...(nastroj === 'di' ? koncePrutu(A, B, W) : {a: koniecZBodu(A, W), b: koniecZBodu(B, W)}), v: rozmer.v, ...(rozmer.s ? {s: rozmer.s} : {}), ...(nastroj === 'di' || nastroj === 'prut' ? {} : {d: nastroj})}; const N = [p, ...(sOsou() ? [zrkadlo(p)] : [])].filter((q, i, A) => !vyplnX(x).some(r => rovnaky(q, r)) && !(i && rovnaky(q, A[0]))); if (N.length) zmenVyplne(P => { P.push(...N); }); }
  const styk = (i, kon, co, v) => zmenVyplne(P => (sOsou() ? stykSumerne : nastavStyk)(P, x, i, kon, co, v));
  // šípky na konci prúta: v osi = celý / zarezaný, bočná = tá hrana na uzol (znova = os)
  function sipka(kon, co) { const i = vyber.prut, S = x.dreva.find(q => q.i === i).styk[kon]; if (co === 'os') return styk(i, kon, 'p', !S.plny); styk(i, kon, 'o', S.poloha === co ? 's' : co); }
  function zrkadli() { const p = vyplnX(x)[vyber.prut]; if (!p) return; const q = zrkadlo(p); if (!vyplnX(x).some(r => rovnaky(q, r))) zmenVyplne(P => { P.push(q); }); }
  function zapni(k) { nastroj = k; body = []; pisane = ''; kurzor = null; if (k !== 'vyber') { vyber = {...NIC}; filter = null; kresliFiltre(); } if (jePrut(k)) rozmer = {...STANDARD[k](x.typ), ...rozmerRezu(k)};
    obraz.classList.toggle('kresli', k !== 'vyber'); kresliBok(); kresli(); }
  function naIny(n) { const stare = id; id = n; if (!nacitaj()) { id = stare; nacitaj(); return; } vyber = {...NIC}; filter = null; zapni('vyber'); vsetko(); cely(); }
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
  function skus(ds, dz, chytit) { const {q, x0} = tah, ciel = [q.s + ds, q.z + dz, chytit], m = kopia(S.p.model); if (uprav(m, x0, q, ...ciel) && nacitaj(m)) { tah.ciel = ciel; tah.posun = [ds, q.volny ? dz : 0]; kresli(); return true; } nacitaj(); return false; }
  // bod v ruke je presne pod kurzorom a kurzor pri ťahu nevidno – pred očami ostane jeden bod (22. 12. používateľ: „nech mi myška ostane na tom bode… behajú mi 2 body“); chytí sa len na to, čo má pre daný bod zmysel, a popis povie na čo
  function tahaj(ev) { const {q, x0, C0, sx, sy} = tah, chytit = CHYT_PX / V.k; if (!tah.ciel && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 3) return; obraz.classList.add('taha');
    const r = obraz.getBoundingClientRect(), mx = ev.clientX - r.left, my = ev.clientY - r.top, os = smerZamku(zamokKlaves(ev), mx - V.X(q.s), q.volny ? my - V.Y(q.z) : 0), X = os === 'y' ? V.X(q.s) : mx, Y = os === 'x' ? V.Y(q.z) : my, [s, z] = zPx(X, Y), daj = (v, ch = 0) => { tah.znak = v.druh ? v : null; return skus(v.p[0] - q.s, v.p[1] - q.z, ch); };
    if (D().prichyt) return daj(D().prichyt(x0, q, [s, z], chytit), chytit);
    if (q.vaznica) return daj({...uzolNaPase({body: [], zvisle: C0.zvisle}, () => z, s, chytit, []), popis: null}, chytit);
    if (q.spoj) return daj({p: [s, q.z]});
    if (q.vlastnost) { const n = q.smer[1] && q.na.filter(v => Math.abs(v[0] - z) <= chytit).sort((a, b) => Math.abs(a[0] - z) - Math.abs(b[0] - z))[0]; return daj(n ? {p: [q.s, n[0]], druh: 'vodiace', vod: [], popis: n[1]} : {p: q.smer[0] ? [s, q.z] : [q.s, z]}); }
    if (q.uzol) return daj(uzolNaPase(C0, x0.tvar.W.na[q.uzol], s, chytit, tah.oproti));
    if (q.prut) { const v = bodRezu(C0, {p: [s, z], a: tah.oproti[0] || null, obr, mx: X, my: Y, zamok: null}); return daj(v); }
    if (q.kon != null) return daj({...uzolNaPase({body: [], zvisle: C0.zvisle.concat(hrany(x0))}, () => q.z, s, chytit, [])}, chytit);
    const hp = q.pas === 'hp', K = x0.tvar[hp ? 'H' : 'G'], bod = m => K.find(p => Math.abs(p[0] - m) < 1e-6), U = K.slice(1, -1).filter(p => Math.abs(p[0] - q.s) > 1), [a, b] = x0.tvar.W.N;
    daj(lomPasu(C0, {A: bod(q.od), B: bod(q.po), zaklad: m => vyskaV(x0.tvar[hp ? 'Rh' : 'Gz'], m), menoZ: hp ? 'na streche' : 'na uložení', zvisle: [...hrany(x0), ...U.map(u => [a + b - u[0], null, 'súmerne'])]}, s, z, chytit, U)); }
  const hrany = y => y.tvar.opory.flatMap(o => o.nosnik ? [[o.s0, o.z, 'kraj nosníka'], [o.s1, o.z, 'kraj nosníka']] : [...(o.z > o.zs ? [[o.s0, o.z, 'kraj pomúrnice'], [o.s1, o.z, 'kraj pomúrnice']] : []), [o.w0 == null ? o.s0 : o.w0, o.zs, 'kraj steny'], [o.w1 == null ? o.s1 : o.w1, o.zs, 'kraj steny']]);
  function poloz() { obraz.classList.remove('taha'); const {q, x0, ciel} = tah; tah = null; pisane = ''; nacitaj(); if (!ciel) return kresli(); let kus = null; S.zmen(m => { kus = uprav(m, x0, q, ...ciel); }); if (typeof kus === 'string') { vyber = {...vyber, kus, uchop: null}; kresliBok(); return kresli(); }
    if (q.pas && vyber.usek != null) { const C = x.tvar[q.pas === 'hp' ? 'H' : 'G'], i = C.findIndex((p, j) => j && ciel[0] <= p[0] + 2) - 1; vyber.usek = Math.max(0, i); }      // vybratý ostane kus pri položenom lome
   
    const n = D().uchopy(x, vyber).filter(u => !u.stred && u.pas === q.pas && u.uzol === q.uzol && u.kon === q.kon && u.k === q.k && u.vlastnost === q.vlastnost).sort((u, w) => Math.abs(u.s - ciel[0]) - Math.abs(w.s - ciel[0]))[0]; vyber.uchop = n ? n.kluc : null; kresliBok(); kresli(); }      // nový lom ostane vybratý
  function zrusTah() { obraz.classList.remove('taha'); tah = null; pisane = ''; nacitaj(); kresli(); }

  // ── myš
  obraz.addEventListener('contextmenu', ev => ev.preventDefault()); obraz.addEventListener('mousedown', ev => { if (ev.button === 1) ev.preventDefault(); });
  obraz.addEventListener('pointerdown', ev => { if (document.activeElement && bok.contains(document.activeElement)) document.activeElement.blur();
    if (ev.button) { const t = performance.now(); if (ev.button === 1) { if (t - stredne < DVOJKLIK_MS) { stredne = 0; return cely(); } stredne = t; } posun = {x: ev.clientX, y: ev.clientY, x0: ev.clientX, y0: ev.clientY, tl: ev.button}; obraz.setPointerCapture(ev.pointerId); return; }
    if (nastroj !== 'vyber') { kurzor = bodPodla(ev); return daj(kurzor.p); }
    if (tah && !(dvoj.w && performance.now() - dvoj.cas < DVOJKLIK_MS && !tah.ciel)) return poloz();
    if (tah) zrusTah();
    // klik = len ten kus, dvojklik = všetky rovnaké (22. 12. používateľ); dvojklik na väznicu = jej rez (podľa dvoch stlačení – kresba sa po výbere prekreslí a systémový dvojklik by prvok stratil)
    const sip = ev.target.closest('[data-koniec]'); if (sip) return sipka(sip.dataset.koniec, sip.dataset.co);
    const q = uchopPod(ev), uzol = q && q.kluc, {prut, usek, vaznica, druh, opora, kus} = ev.target.dataset || {}, vaz = vaznica || (q && q.vaznica ? q.kluc : null), w = vaz || (q ? null : druh) || null, cas = performance.now(), dvojity = w && dvoj.w === w && cas - dvoj.cas < DVOJKLIK_MS; dvoj = {w, cas}; if (dvojity && vaz) return naIny(w);
    if (dvojity) { vyber = {...NIC, druh}; kresliBok(); return kresli(); }
    if (q) vyber = {...(q.vyber ? {...NIC, ...q.vyber} : vyber), uchop: uzol}; else if (druh && (!filter || filter === druh)) vyber = {druh, prut: prut != null ? +prut : null, usek: usek != null ? +usek : null, uchop: null, opora: opora || vaznica || null, kus: kus || null, cislo: null}; else vyber = {...NIC, druh: vyber.prut != null || vyber.usek != null || vyber.opora || vyber.uchop || vyber.kus ? filter : null};
    if (vyber.uchop) { tah = {q, x0: x, C0: D().prichyt ? null : x.p.typ === 'vaznica' ? ciele() : ciele(true), oproti: oproti(q), sx: ev.clientX, sy: ev.clientY, ciel: null}; pisane = ''; } kresliBok(); kresli(); });
  obraz.addEventListener('pointermove', ev => { posledny = ev;
    if (posun) { naMiesto(V.s - (ev.clientX - posun.x) / V.k * V.zn, V.z + (ev.clientY - posun.y) / V.k); posun.x = ev.clientX; posun.y = ev.clientY; return kresli(); }
    if (tah) return tahaj(ev);
    if (nastroj !== 'vyber') { kurzor = bodPodla(ev); return kresliNahlad(); } zvyrazni(uchopPod(ev)); });
  const pusti = ev => { if (posun) { const klik = ev.type === 'pointerup' && posun.tl === 2 && Math.hypot(ev.clientX - posun.x0, ev.clientY - posun.y0) < 4; posun = null; if (klik) ukonci(); } };      // pravé bez posunu ukončí prút, potom nástroj
  obraz.addEventListener('pointerup', pusti); obraz.addEventListener('pointercancel', pusti);
  let pri = null; const priblizenie = (f, px, py) => { const [a, b] = zPx(px, py); V.k = Math.max(kCely / ODDIALENIE, Math.min(K_MAX, V.k / f)); const [c, d] = zPx(px, py); naMiesto(V.s + a - c, V.z + b - d); if (tah && tah.ciel && posledny) tahaj(posledny); kresli(); };
  const PL = plynule(f => { if (pri) priblizenie(f, ...pri); });      // pri ťahu bod ostáva pod kurzorom aj počas približovania
  obraz.addEventListener('wheel', ev => { ev.preventDefault(); const r = obraz.getBoundingClientRect(), d = ev.deltaMode ? 33 : 1, druh = druhKolieska(ev), P = [ev.clientX - r.left, ev.clientY - r.top];
    if (druh === 'posun') { naMiesto(V.s + ev.deltaX * d / V.k * V.zn, V.z - ev.deltaY * d / V.k); kresli(); } else if (druh === 'priblizenie') priblizenie(Math.exp(Math.max(-0.5, Math.min(0.5, ev.deltaY * 0.01))), ...P);
    else { pri = P; PL.pridaj(Math.max(-3, Math.min(3, ev.deltaY * d / 100)) * ZAREZ); } }, {passive: false});
  ['pointerdown', 'pointerup', 'wheel', 'dblclick', 'click'].forEach(t => koren.addEventListener(t, ev => ev.stopPropagation(), {passive: true}));      // nič sa nedostane na plochu pod rezom

  // ── klávesy
  function ukonci() { if (tah) return zrusTah(); if (body.length) { body = []; pisane = ''; kresli(); } else if (nastroj !== 'vyber') zapni('vyber'); else if (vyber.druh || vyber.uchop || filter) { const casti = vyber.prut != null || vyber.iste || vyber.usek != null || vyber.opora || vyber.uchop || vyber.kus || vyber.cislo || vyber.druh !== filter; if (!casti) filter = null; vyber = {...NIC, druh: filter}; kresliFiltre(); kresliBok(); kresli(); } }      // Esc: najprv vybratý kus, potom filter
  // Shift / Ctrl stlačený alebo pustený, keď myš stojí
  const zamkni = ev => { if (ev.key !== 'Shift' && ev.key !== 'Control') return false; if (posledny && (tah || nastroj !== 'vyber')) { const dole = ev.type === 'keydown', e = {clientX: posledny.clientX, clientY: posledny.clientY, shiftKey: dole && ev.key === 'Shift', ctrlKey: dole && ev.key === 'Control'}; if (tah) tahaj(e); else { kurzor = bodPodla(e); kresliNahlad(); } } return true; };
  const klavesy = ev => { if ((ev.target.closest && ev.target.closest('input, select, textarea')) || document.querySelector('.ok, .zpn') || ev.metaKey || (ev.ctrlKey && ev.key !== 'Control')) return;
    if (ev.key === 'Escape') return zoz.hidden ? ukonci() : otvorF(false);
    if (!tah && ev.key === 'Delete' || !tah && (ev.key === 'Backspace' && nastroj === 'vyber')) { ev.preventDefault(); return zmaz(); }
    if (zamkni(ev)) return;
    if (ev.key === 'Tab' && vlastny() && vlastny().tab) { ev.preventDefault(); vlastny().tab(); kresliBok(); return kresliNahlad(); }
    const a = body[body.length - 1]; if (!tah && !vlastny() && (!jePrut(nastroj) || !a)) return;
    if (/^[0-9]$/.test(ev.key) || (/^[.,]$/.test(ev.key) && !/[.,]/.test(pisane))) { ev.preventDefault(); pisane += ev.key; return kresliNahlad(); }
    if (ev.key === 'Backspace') { ev.preventDefault(); pisane = pisane.slice(0, -1); return kresliNahlad(); }
    if (ev.key === 'Enter') { ev.preventDefault(); const L = parseFloat(pisane.replace(',', '.'));
      if (tah) { const [ds, dz] = tah.posun || [1, 0], u = jednotkovy([ds, dz]); if (!(L > 0) || skus(u[0] * L, u[1] * L, 0)) poloz(); return; }      // číslo = posun v smere ťahu
      if (vlastny()) return kurzor && pisane ? vlozNavrh(kurzor.p, cisloZ()) : ukonci();
      if (L > 0 && kurzor) daj(plus(a, jednotkovy(odcitaj(kurzor.p, a)), L)); else ukonci(); } };
  document.addEventListener('keydown', klavesy); document.addEventListener('keyup', zamkni);

  const odhlas = S.naZmenu(() => { obraz.classList.remove('taha'); tah = null; if (!nacitaj()) return naZavri(); if (!(vyber.prut < vyplnX(x).length)) vyber.prut = null; if (vyber.iste && !vyber.iste.every(i => i < vyplnX(x).length)) vyber = {...NIC, druh: filter}; if (vyber.usek != null && !x.dreva.some(d => D().druhDreva(d) === vyber.druh && d.kus === vyber.usek)) vyber.usek = null; vsetko(); });
  const velkost = new ResizeObserver(() => { const r = obraz.getBoundingClientRect(), prvy = V.w <= 1; V.w = r.width; V.h = r.height; if (prvy) cely(); else kresli(); });
  plocha.append(koren); plocha.classList.add('v-reze'); velkost.observe(obraz); vsetko();
  return {zavri() { otvorF(false); odhlas(); velkost.disconnect(); PL.zastav(); cancelAnimationFrame(raf); document.removeEventListener('keydown', klavesy); document.removeEventListener('keyup', zamkni); plocha.classList.remove('v-reze'); koren.remove(); naZnacku(null); }};
}
