// Report (výkresy) = tretí priestor vedľa 2D a 3D: listy papiera, na ktoré sa voľne ukladajú pohľady z modelu v mierke, kóty, texty a tabuľky; jedným tlačidlom PDF. Nič sa nekreslí samo – čo na liste je, vložil používateľ.
//   Koliesko približuje k bodu, stredné / pravé tlačidlo posúva, dvojklik kolieskom = celý list – ako všade. Mierku pohľadu koliesko nikdy nezmení. Prsty na tablete rovnako ako v 2D (zakazka/prsty.js).
//   Kým na liste nič nie je, v projekte sa neukladá nič; prvý list vznikne prvou zmenou.
// Vlastník: tento súbor (list, pohľad na papier, výber, prekreslenie); čo na liste je a ako vyzerá počíta model/vykresy/, kreslí platno.js, prichytenie chytanie.js, myš mys.js, nástroje kresli.js, zmeny akcie.js, čo ukáže obal okolo listu lista.js, ľavý panel listy.js a nastavenia.js, zoznamy, čo vložiť, ponuky.js.
//   Pomôcky (prichytenie, orto, uhol, Shift, Ctrl, F8) a úpravy (V, C, Z, O…) sú tie isté ako na ploche (23. 12. používateľ).
// Zvonka vykresy(plocha, {stav, spoje, smer3d() → [azimut, náklon] °, naRez(id), subor, kreslenie (jeho pomôcky), krok(co, údaje) (diagnostika), naZmenu() (obal sa má pozrieť znova), spatKrok(), dopreduKrok() (Ctrl + Z a Y)}) → {zavri(), V (čo má obal ukázať, zakazka/volba.js), spat() → true (vrátil sa posledný bod rozkresleného), prerus() (zahodí rozkreslené)}, vPokoji(S, spoje) – pripraví list, ktorý sa otvorí (pripravene.js).
import {h} from '../spolocne/ui.js';
import {ZAREZ, plynule} from '../spolocne/plynule.js';
import {OKRAJ as OKRAJ_POHLADU, drz} from '../zakazka/medze.js';
import {druhKolieska} from '../zakazka/koliesko.js';
import {jePrst, prstyKresby} from '../zakazka/prsty.js';
import {mierkyListu, nazovPohladu} from '../model/vykresy/list.js';
import {novyVykres, novyList, PREDVOLENE} from '../model/vykresy/udaje.js';
import {ramPohladu} from '../model/vykresy/pohlad.js';
import {hodnotyPolia} from '../model/vykresy/peciatka.js';
import {em} from '../model/vykresy/pismo.js';
import {zmazRoh} from '../model/rohObrysu.js';
import {platno} from './platno.js';
import {pripravene, sModelom, novySkladac, priprav} from './pripravene.js';
import {akcie} from './akcie.js';
import {chytanie} from './chytanie.js';
import {kresli} from './kresli.js';
import {UPRAVY, jeUprava, upravy} from './upravyListu.js';
import {pisanie} from './pisanie.js';
import {mys, vZasahu} from './mys.js';
import {volne} from '../obal/volne.js';
import {lista} from './lista.js';
import {straz} from './straz.js';

const OKRAJ = 20, NAJBLIZSIE = 60, DVOJKLIK_MS = 400;      // px voľného miesta okolo listu medzi lištami a panelmi pri celom pohľade; px na mm; dvojklik kolieskom
const kopia = o => JSON.parse(JSON.stringify(o));
let poslednyList = null;      // list, na ktorom sa naposledy robilo (prepnutie na 2D a späť)
export const vPokoji = (S, SP) => priprav(S, SP, poslednyList);

export function vykresy(plocha, {stav: S, spoje: SP, smer3d, naRez, subor, kreslenie, krok, naZmenu, spatKrok, dopreduKrok}) {
  const X = pripravene(S), {SK, O3} = X, PL = platno({obrazok: k => k === 'logo' ? A.V().logo || null : O3.url(k)}), posluchaci = [], vybrane = [];
  const tip = h('div', {trieda: 'zp-tip', hidden: true}), koren = h('div', {trieda: 'vk'}, PL.prvok, tip), P = {k: 1, x: 0, y: 0, w: 1, h: 1}; let idL = poslednyList, nastroj = 'vyber', vrstvy = [], ulozene = [], virtualny = null, docasna = null, verzia = 0, kCely = 1, hlasT = 0, hlas = null;
  const ozvi = () => { posluchaci.slice().forEach(f => f()); naZmenu(); };
  // kde na papieri pohľad je – keby jeho prvok z modelu zmizol, ostane na mieste s vetou
  const pamataj = v => { if (v.typ !== 'pohlad') return; const G = SK.Z().geometria(v); if (!G.chyba) v.posl = ramPohladu(G, v).map(q => Math.round(q * 100) / 100); };
  // údaje v projekte; bez listov pracovný (neuložený) výkres s jedným prázdnym listom
  const V = () => { const v = S.p.model.vykresy; if (v && v.listy.length) { virtualny = null; return v; } if (!virtualny) { virtualny = {...novyVykres(), ...(v ? kopia(v) : {}), listy: []}; virtualny.listy.push(novyList(virtualny)); } return virtualny; };
  const l = () => V().listy.find(q => q.id === idL) || V().listy[0];
  const A = {
    S, V, l, K: kreslenie, smer3d, naRez, subor, volby: {detail: 'kruh', upravy: {n: 1, rozmer: 'krok', nechat: {zrkadlo: true, otoc: false}}, styl: {hrubka: null, vp: null, farba: '#000000', ciara: 'plna', mierka: PREDVOLENE.vzor}, srafa: {tvar: 'plocha', vzor: 'sikma', roz: PREDVOLENE.srafa, uhol: 0}}, verzia: () => verzia, Z: () => SK.Z(), G: v => SK.Z().geometria(v), okolieKot: v => SK.okolieKot(V(), v), vrstvy: () => vrstvy, ulozeneVrstvy: () => ulozene, vrstva: id => vrstvy.find(w => w.id === id), prvok: id => l().prvky.find(p => p.id === id), nazov: v => nazovPohladu(SK.Z(), v),
    polia: () => ({V: V(), l: l(), projekt: S.p, mierky: mierkyListu(l())}), druhy: v => SK.obsah(V(), v).druhy || new Set(),
    // zmena projektu: fn(list, výkres) – jeden krok späť; najprv sa uloží pracovný výkres
    zmenV(fn) { S.zmen(m => { if (!m.vykresy || !m.vykresy.listy.length) m.vykresy = kopia(V()); fn(m.vykresy); l().prvky.forEach(pamataj); }); },
    zmen(fn) { const id = l().id; A.zmenV(v => fn(v.listy.find(q => q.id === id), v)); },
    nahlad(fn) { if (!fn && !docasna) return A.znacky(); docasna = fn; prekresli(); },      // list so zmenou, kým sa neuloží
    vybrate: () => vybrane.slice(), vyber(ids) { vybrane.splice(0, 1e6, ...ids); ozvi(); A.znacky(); },
    nastroj: () => nastroj,
    zapni(k) { const veta = UP.prekazka(k); if (veta) return A.hlas(veta); nastroj = k; if (k !== 'vyber' && !UP.sVyberom(k)) vybrane.length = 0; M.koniecObsahu(); KR.zapni(jeUprava(k) ? 'vyber' : k); UP.zapni(k); koren.classList.toggle('kresli', k !== 'vyber'); ozvi(); A.znacky(); }, pokracujKotu(p) { A.zapni('kota'); KR.pokracuj(p); },
    prepni(id) { idL = poslednyList = id; vybrane.length = 0; M.zabudni(); SK.novyList(); PL.vycisti(); PL.svetlo(null); docasna = null; prekresliHned(); ozvi(); A.cely(); }, cely, doMiesta: () => { if (sedi) cely(); }, svetlo: id => PL.svetlo(id),
    px(ev) { const r = koren.getBoundingClientRect(); return [ev.clientX - r.left, ev.clientY - r.top]; }, k: () => P.k, naPx: ([x, y]) => [P.x + x * P.k, P.y + (l().v - y) * P.k], zPx: (px, py) => [(px - P.x) / P.k, l().v - (py - P.y) / P.k],
    pohladPod(px, py) { const w = vZasahu({...A, vrstvy: () => vrstvy.filter(q => q.typ === 'pohlad' && !q.chyba)}, px, py); return w && A.prvok(w.id); },
    pisText(p) { const R = p.pd ? A.prvok(p.pd) : null, w = A.vrstva(p.id); PI.otvor(t => ({...w.p, t}), R || {o: [0, 0], m: 100}, p.t, t => { if (t && t !== p.t) A.zmen(L => { const q = L.prvky.find(q => q.id === p.id); q.t = t; delete q.e; }); }); },
    pisNazov(v, w) { const q = w.nazov.T[0]; PI.vPoli({p: [w.o[0] + q.p[0], w.o[1] + q.p[1]], em: q.em}, v.n || '', t => { if (t !== null) A.akcie.uprav([v.id], p => { p.n = t || null; }); }, A.nazov(v)); },
    pisPole({k, r, v}) { const pole = A.poleP(k); if (!pole) return; PI.vPoli({p: [r[0] + 1.5, r[1] + 1.7], em: em(v), s: r[2] - r[0] - 2.5}, pole.rucne || '', t => { if (t !== null) pole.uloz(t); }, pole.auto); },
    // pole pečiatky: ručná a automatická hodnota, zápis (prázdne = automaticky); názov výkresu je názov listu
    poleP(k) { const u = A.polia(), H = hodnotyPolia({...u, V: {...u.V, polia: {}}, l: {...u.l, polia: {}}}); if (!(k in H) || k === 'format' || k === 'list') return null; const spolocne = ['projekt', 'cislo', 'klient', 'miesto', 'projektant', 'kontroloval', 'stupen'].includes(k); if (k === 'vykres') return {rucne: u.l.n, auto: '', uloz: t => t && A.akcie.nazovListu(u.l.id, t)};
      return {rucne: (spolocne ? u.V : u.l).polia[k] || '', auto: H[k], uloz: t => A.zmen((L, v) => { const o = spolocne ? v.polia : L.polia; if (t) o[k] = t; else delete o[k]; })}; },
    hlas(t) { veta(t, 'zp-chyba', 'alert'); }, oznam(t) { veta(t, 'zp-chyba vk-oznam', 'status'); },
    // do PDF: vrstvy zadaných listov (počítané zvlášť, obrazovka sa ich netýka) a obrázok 3D pohľadu v plnom rozlíšení
    vrstvyListov(L) { const N = novySkladac(); N.model(S.p.model, SP.V()); return L.map(q => { N.novyList(); return {l: q, vrstvy: N.list({V: V(), l: q, projekt: S.p}).filter(w => !w.pomocna)}; }); }, pixely3d: k => O3.pixely(k), pripravene: () => SP.pripravene(), over: L => ST.over(L),
    znacky, ozvi, naZmenu(f) { posluchaci.push(f); return () => { const i = posluchaci.indexOf(f); if (i >= 0) posluchaci.splice(i, 1); }; },
  };
  function veta(t, trieda, rola) { if (hlas) hlas.remove(); const e = hlas = h('p', {trieda, role: rola}, t); koren.append(e); clearTimeout(hlasT); hlasT = setTimeout(() => { e.remove(); if (hlas === e) hlas = null; }, 3500); }
  A.akcie = akcie(A); const PI = pisanie(koren, A), CH = chytanie(A), KR = kresli(A, PI, CH), UP = upravy(A, CH), M = mys(A, PI, CH), ST = straz(A, {koren, krok}), NA = () => jeUprava(nastroj) ? UP : KR;      // NA = zapnutý nástroj (kreslenie alebo úprava)

  // ── prekreslenie: najviac raz za snímok
  let raf = 0; const prekresli = () => { if (!raf) raf = requestAnimationFrame(prekresliHned); };
  function prekresliHned() {
    cancelAnimationFrame(raf); raf = 0; let L = l(); if (docasna) { L = kopia(L); docasna(L); } vrstvy = SK.list({V: V(), l: L, projekt: S.p}); if (!docasna) ulozene = vrstvy; PL.kresli(vrstvy, L); PL.napoveda(L.prvky.length ? '' : 'Vlož prvý pohľad – Pôdorys, Prvok alebo 3D vpravo.'); ukazPohlad(); if (!docasna) ST.naskor();
  }
  function ukazPohlad() { PL.pohlad(P); PI.umiestni(); znacky(); }
  function znacky() {
    PL.nahlad.replaceChildren(...M.znacky(), ...NA().znacky()); const t = NA().tip() || M.tip(); tip.hidden = !t; if (t && posledny) { const [x, y] = A.px(posledny); tip.textContent = t; tip.style.left = Math.min(x + 18, P.w - tip.offsetWidth - 8) + 'px'; tip.style.top = y + 16 + 'px'; }
    const on = new Set(vybrane); for (const e of PL.prvok.querySelectorAll('.vk-vrstvy > .on, .vk-vrstvy > .nad')) e.classList.remove('on', 'nad'); for (const e of PL.prvok.querySelectorAll('.vk-vrstvy > g')) { const w = A.vrstva(e.dataset.id); if (w && w.typ === 'kresba') { if (on.has(w.id)) e.classList.add('on'); else if (M.nadId() === w.id) e.classList.add('nad'); } }
  }
  // ── pohľad na papier
  let sedi = true;      // je vidno celý list – po zmene okna alebo zbalení listov sa znova zmestí celý; keď si pohľad nastavil používateľ, ostane
  function naMiesto(x, y) { sedi = false; const L = l(), w = P.w / 2 * OKRAJ_POHLADU, v = P.h / 2 * OKRAJ_POHLADU; P.x = drz(P.x, x, P.w / 2 - w - L.s * P.k, P.w / 2 + w); P.y = drz(P.y, y, P.h / 2 - v - L.v * P.k, P.h / 2 + v); }
  function cely() { PLYN.zastav(); const L = l(), O = volne(plocha), w = Math.max(200, P.w - O.l - O.p - 2 * OKRAJ), v = Math.max(150, P.h - O.h - O.d - 2 * OKRAJ); P.k = kCely = Math.min(w / L.s, v / L.v); P.x = O.l + OKRAJ + (w - L.s * P.k) / 2; P.y = O.h + OKRAJ + (v - L.v * P.k) / 2; sedi = true; ukazPohlad(); }
  const priblizNa = ([X, Y], f, px, py) => { const k = P.k = Math.max(kCely / 4, Math.min(NAJBLIZSIE, P.k / f)); naMiesto(px - X * k, py - (l().v - Y) * k); ukazPohlad(); }, priblizenie = (f, px, py) => priblizNa(A.zPx(px, py), f, px, py); let pri = null;      // miesto papiera [X, Y] ostane v bode px, py
  const PLYN = plynule(f => { if (pri) priblizenie(f, ...pri); });

  // ── myš a klávesy
  let posun = null, stredne = 0, posledny = null; const O = PL.prvok;
  O.addEventListener('contextmenu', ev => ev.preventDefault()); O.addEventListener('mousedown', ev => ev.preventDefault());      // stredné tlačidlo neposúva stránku a políčku textu, ktoré klik otvorí, prehliadač nevezme písanie
  O.addEventListener('pointerdown', ev => { posledny = ev; if (document.activeElement && document.activeElement !== document.body && koren.contains(document.activeElement)) document.activeElement.blur(); if (jePrst(ev)) return; O.setPointerCapture(ev.pointerId);
    if (ev.button) { const t = ev.timeStamp; if (ev.button === 1) { if (t - stredne < DVOJKLIK_MS) { stredne = 0; return cely(); } stredne = t; } posun = {x: ev.clientX, y: ev.clientY, x0: ev.clientX, y0: ev.clientY, tl: ev.button}; return; }
    stlac(ev); });
  function stlac(ev) { if (PI.otvorene()) return PI.potvrd(); if (nastroj !== 'vyber') return NA().klik(ev); M.dolu(ev); znacky(); }      // ľavé tlačidlo, pero alebo ťuknutie
  O.addEventListener('pointermove', ev => { if (jePrst(ev)) return; posledny = ev; if (posun) { naMiesto(P.x + ev.clientX - posun.x, P.y + ev.clientY - posun.y); posun.x = ev.clientX; posun.y = ev.clientY; return ukazPohlad(); } if (nastroj !== 'vyber') { NA().pohyb(ev); return znacky(); } M.pohyb(ev); });
  const pusti = ev => { if (jePrst(ev)) return; if (O.hasPointerCapture(ev.pointerId)) O.releasePointerCapture(ev.pointerId); if (posun) { const klik = posun.tl === 2 && Math.hypot(ev.clientX - posun.x0, ev.clientY - posun.y0) < 4; posun = null; if (klik) spat(); return; } if (nastroj === 'vyber') M.hore(ev); };
  O.addEventListener('pointerup', pusti); O.addEventListener('pointercancel', pusti); O.addEventListener('dblclick', ev => { if (nastroj === 'vyber' && ev.button === 0 && !jePrst(posledny)) M.dvojklik(ev); });
  prstyKresby(O, {zastav: () => PLYN.zastav(), posun(dx, dy) { naMiesto(P.x + dx, P.y + dy); ukazPohlad(); }, bod: A.zPx, drz: priblizNa, klik(ev) { posledny = ev; stlac(ev); if (nastroj === 'vyber') M.hore(ev); },
    dvojtuk(ev) { posledny = ev; if (nastroj === 'vyber' && !vZasahu(A, ...A.px(ev))) return cely(); if (nastroj === 'vyber') M.dvojklik(ev); else stlac(ev); }});      // dvojité ťuknutie mimo pohľadov = celý list
  O.addEventListener('wheel', ev => { ev.preventDefault(); const d = ev.deltaMode ? 33 : 1, druh = druhKolieska(ev), Q = A.px(ev); if (druh === 'posun') { naMiesto(P.x - ev.deltaX * d, P.y - ev.deltaY * d); ukazPohlad(); } else if (druh === 'priblizenie') priblizenie(Math.exp(Math.max(-0.5, Math.min(0.5, ev.deltaY * 0.01))), ...Q); else { pri = Q; PLYN.pridaj(Math.max(-3, Math.min(3, ev.deltaY * d / 100)) * ZAREZ); } }, {passive: false});
  ['pointerdown', 'pointerup', 'wheel', 'dblclick', 'click'].forEach(t => koren.addEventListener(t, ev => ev.stopPropagation(), {passive: true}));      // nič sa nedostane na plochu pod výkresom
  const spat = () => { if (nastroj !== 'vyber') { if (!NA().ukonci()) A.zapni('vyber'); } else M.zrus(); znacky(); };      // Esc a pravý klik: krok späť – rozkreslené, nástroj, obsah, výber
  const SIPKY = {ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1]};
  const klavesy = ev => {
    if ((ev.target.closest && ev.target.closest('input, select, textarea')) || document.querySelector('.ok, .zpn')) return; const hotovo = () => { ev.preventDefault(); znacky(); };
    if ((ev.ctrlKey || ev.metaKey) && !['Control', 'Meta'].includes(ev.key)) { const k = ev.key.toLowerCase(); if (nastroj === 'vyber' && (k === 'c' ? A.akcie.odloz(A.vybrate()) : k === 'v' && A.akcie.vloz())) hotovo(); return; }      // Ctrl + C / V – aj na iný list
    if (ev.key === 'Escape') { spat(); return hotovo(); } if (ev.key === 'F8') { A.K.nastav((_, Q) => { Q.orto = !Q.orto; }); return hotovo(); } if (nastroj !== 'vyber' ? NA().klaves(ev) : M.klaves(ev)) return hotovo(); if (nastroj !== 'vyber') return;
    const U = UPRAVY.find(q => q[3] && q[3] === ev.key.toUpperCase()); if (U) { A.zapni(U[0]); return hotovo(); } if (!vybrane.length) return;
    if (ev.key === 'Delete' || ev.key === 'Backspace') { const u = M.vRuke(), ids = A.vybrate(); if (u) M.zrus(); if (u && zmazRoh(JSON.parse(JSON.stringify(l().prvky)), u)) A.zmen(l => { zmazRoh(l.prvky, u); }); else A.akcie.zmaz(ids); return hotovo(); } if (vybrane[0] === 'peciatka') return;
    if (SIPKY[ev.key]) { const d = SIPKY[ev.key].map(q => q * (ev.shiftKey ? 10 : 1)), ids = A.vybrate(); A.zmen(L => A.akcie.posun(L, ids, d)); return hotovo(); }
  }, pustene = ev => { if (nastroj === 'vyber') M.pustene(ev); else NA().pustene(ev); };
  document.addEventListener('keydown', klavesy); document.addEventListener('keyup', pustene);

  // po zmene projektu (aj krok späť): model prepočítať, len ak sa zmenil; vo výbere ostane, čo existuje
  let spojeV = null; function obnov() { sModelom(X, S.p.model, spojeV = SP.V()); verzia++; docasna = null; const ids = new Set(l().prvky.map(p => p.id)); for (let i = vybrane.length - 1; i >= 0; i--) if (vybrane[i] !== 'peciatka' && !ids.has(vybrane[i])) vybrane.splice(i, 1); prekresliHned(); ozvi(); }
  O3.naHotovy(() => PL.obrazky()); sModelom(X, S.p.model, spojeV = SP.V()); const pustiSpoje = SP.drz(), odhlasSpoje = SP.naZmenu(() => { if (SP.V() !== spojeV) obnov(); }), odhlas = S.naZmenu(obnov), odhlasPomocky = A.K.naZmenu(ozvi), LI = lista(A, {plocha, spat: spatKrok, dopredu: dopreduKrok}); plocha.append(koren); plocha.classList.add('v-reze', 'na-papieri'); obnov();
  const velkost = new ResizeObserver(() => { const r = koren.getBoundingClientRect(), prvy = P.w <= 1; P.w = r.width; P.h = r.height; if (prvy || sedi) cely(); else ukazPohlad(); }); velkost.observe(koren);
  return {V: LI.V, spat: () => nastroj !== 'vyber' && NA().krokSpat() && (znacky(), true), prerus() { if (nastroj !== 'vyber') A.zapni(nastroj); }, zavri() { odhlas(); odhlasPomocky(); odhlasSpoje(); pustiSpoje(); velkost.disconnect(); PLYN.zastav(); cancelAnimationFrame(raf); clearTimeout(hlasT); ST.zrus(); PI.zavri(); LI.zrus(); O3.naHotovy(null); O3.zastav(); document.removeEventListener('keydown', klavesy); document.removeEventListener('keyup', pustene); plocha.classList.remove('v-reze', 'na-papieri'); koren.remove(); }};
}
