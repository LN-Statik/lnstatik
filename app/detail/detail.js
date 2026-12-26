// Okno detailu cez celú plochu: roh a styk drevených stien v pôdoryse, orámovanie okna a dverí v pohľade – z čoho je, od čoho sa ktorý kus meria, a všetko sa dá zmeniť (24. 12. používateľ: „chcem si vedieť tvoriť vlastné.. upraviť existujúce.. vedieť, ako fungujú veci a nech má užívateľ čo najväčšiu kontrolu“).
//   Hotový detail sa prvou zmenou stane vlastným (hotový ostane, ako bol) a hneď platí tam, odkiaľ sa okno otvorilo. Vlastné detaily si pamätá aj počítač, preto sú v každom projekte (zakazka/pamatStien.js).
//   Vpravo je jeden panel: hore nastavenia, pod nimi údaje (25. 12.: ľavá tabuľka preč).
//   Klik vyberie kus, bodka v strede ho posúva, bodky na krajoch menia rozmer; hrana sa chytí hrany iného kusa, steny alebo otvoru – a kus sa odvtedy meria od nej. Číslo + Enter = presná vzdialenosť, Tab = od čoho, Delete zmaže, Esc späť.
// Vlastník: tento súbor (pohľad, myš, klávesy, uloženie); čo v detaile je, ako sa kreslí a mení, vie jeho druh – stenovy.js (roh, styk) a otvorovy.js (orámovanie). Zvonka detail(plocha, {stav, druh: 'roh' | 'styk' | 'otvor', kluc(m) → ktorý detail tam teraz platí (null = to miesto už nie je), prirad(m, kľúč), typy: [id typu steny…], novy? (začať prázdnym), naZavri, naZmenu() (obal sa má pozrieť znova), …(čo potrebuje druh)}) → {zavri(), V (čo má obal ukázať, zakazka/volba.js)}.
//   Druh detailu dá: nastroje [[kľúč, ikona, popis, nápis]…], prazdny (kusy nového), okraj {l, p, h, d} (px voľného miesta medzi lištami a panelom), nacitaj(m, kľúč) → {kluc, nazov, K}, rozsah() → [x0, y0, x1, y1] mm, kresli({K, V, v, tah, miera}) → [svg…], uchopy(K, v) → [{co, i, x, y, tichy, …}…], vyberZ(prvok svg) → v | null (v = {i, …} vybratý kus), zacni(K, v, úchop | null, bod | null) → {v, co, …}, tahaj(tah, bod, dosah) → {K, nazov},
//     miery(K, v, tah) → [{kl, popis, d (mm), …}…] (od čoho kus je; vlastna = podľa toho leží), cislom(K, v, miera, číslo, tah) → K, navrh(K, nástroj, bod, voľby, dosah) → {K, v, nazov, miery: áno?} | {chyba} | null (nový kus pri kurzore), zmaz(K, v) → K, tipNad(K, v) → tabuľka nad kurzorom?, udaje(c), nastavenia(c) → riadky panelov.
import {h, s, vymen} from '../spolocne/ui.js';
import {volne} from '../obal/volne.js';
import {ZAREZ, plynule} from '../spolocne/plynule.js';
import {druhKolieska} from '../zakazka/koliesko.js';
import {jePrst, prstyKresby} from '../zakazka/prsty.js';
import {riadokMiery} from '../zakazka/mieryKladenia.js';
import {zapamatajDetail, zabudniDetail} from '../zakazka/pamatStien.js';
import {pisCislo} from '../rez/kotaPis.js';
import {druhDetailu} from '../model/detailSteny.js';
import {novyDetail, nahrad} from '../model/vlastneDetaily.js';
import {stenovy} from './stenovy.js';
import {otvorovy} from './otvorovy.js';

const CHYT_PX = 10, DOSAH_PX = 9, DOSAH_PRSTA = 18, POHNUTE_PX = 4, DVOJKLIK_MS = 400, K_MIN = 0.1, K_MAX = 8;      // px, ms, px na mm
const mm = v => Math.round(v).toLocaleString('sk-SK'), podpis = q => JSON.stringify(q, (_, v) => v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort()) : v);      // rovnaké kusy bez ohľadu na poradie údajov

export function detail(plocha, {stav: S, druh, kluc: klucV, prirad, novy = false, naZavri, naZmenu = () => {}, ...ine}) {
  const D = (druh === 'otvor' ? otvorovy : stenovy)({druh, ...ine}), stare = plocha.classList.contains('v-reze'); let kluc, nazov, K, vyber = null, nastroj = 'vyber', volby = {...D.volby}, tah = null, kurzor = null, pisane = '', akt = null, posledny = null, posunO = null, stredne = 0;      // akt = od čoho platí číslo (kľúč miery)
  const V = {k: 1, x: 0, y: 0, w: 1, h: 1, X: v => V.w / 2 + (v - V.x) * V.k, Y: v => V.h / 2 - (v - V.y) * V.k}, zPx = (px, py) => [V.x + (px - V.w / 2) / V.k, V.y - (py - V.h / 2) / V.k], dosah = () => CHYT_PX / V.k;
  function nacitaj() { ({kluc, nazov, K} = D.nacitaj(S.p.model, klucV(S.p.model))); if (vyber && !K.some(k => k.i === vyber.i)) vyber = null; }
  const vlastny = () => !!druhDetailu(kluc), typTu = () => S.p.model.typy.find(q => q.id === kluc);
  // zmena: hotový detail sa stane vlastným a hneď sa použije; kus položený tam, kde bol, nič nemení
  function zmen(K1, v = vyber) { vyber = v; tah = null; pisane = ''; if (podpis(K1) === podpis(K)) { tip.hidden = true; return vsetko(); } S.zmen(m => { const t = vlastny() && m.typy.find(q => q.id === kluc); if (t) t.K = K1; else prirad(m, novyDetail(m, druh, K1).id); }); if (typTu()) zapamatajDetail(typTu()); }

  const model = s('g'), nahlad = s('g', {'pointer-events': 'none'}), obraz = s('svg', {class: 'rz-obr dt-obr'}, model, nahlad), tip = h('div', {trieda: 'zp-tip rz-presne', hidden: true}), bok = h('div', {trieda: 'rp rz-bok', role: 'group', 'aria-label': 'Nastavenia detailu'}), info = h('div', {trieda: 'rp rz-info', role: 'group', 'aria-label': 'Údaje detailu'}), ktory = h('div', {trieda: 'rz-ktora'});
  const koren = h('div', {trieda: 'rz dt'}, obraz, tip);
  // čo má obal ukázať, kým je detail otvorený: jeho kusy v stĺpci a jeden panel vpravo (ktorý detail to je a Hotovo, nastavenia, pod nimi údaje)
  const VYBER = 'Výber – klik vyberie kus, bodka ho posúva, Delete zmaže', nast = ([k, ik, n, kratko]) => ({k, ik, n, kratko, on: nastroj === k, klik: () => zapni(nastroj === k ? 'vyber' : k), data: {'data-detail-nastroj': k}}), zapnuty = () => D.nastroje.find(q => q[0] === nastroj);
  const priestor = {k: 'detail', cast: 'stavba', stlpec: () => [D.nastroje.map(nast)], pomocky: () => null,
    stred() { const q = zapnuty(); return q ? {ik: q[1], n: q[3] + ' – klik ukončí kreslenie', klik: () => zapni('vyber')} : {ik: null, n: VYBER, klik() {}}; }, lista() { const q = zapnuty(), t = q && q[2].split(' – ')[1]; return q ? {n: q[3], rada: t[0].toUpperCase() + t.slice(1), kroky: [], miera: null, drz: null} : null; },
    kraj: () => [{k: 'len', n: 'Len toto podlažie', vyp: true, klik() {}}, {k: 'cely', n: 'Celý detail – aj dvojklik kolieskom', klik: () => cely(), data: {'data-detail-cely': ''}}], prvok: {prvok: h('div', {trieda: 'rz-panel'}, ktory, bok, info), plny: () => true}};

  // ── kreslenie: raz za snímok
  let raf = 0; const kresli = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; nakresli(); }); };
  const aktivna = M => M.find(q => q.kl === akt) || M.find(q => q.vlastna) || M[0] || null, cisloZ = () => parseFloat(pisane.replace(',', '.'));
  function podlaCisla(K1, v, t = null) { const A = aktivna(D.miery(K1, v, t)), x = cisloZ(); return x >= 0 && A ? D.cislom(K1, v, A, x, t) : null; }
  function nakresli() {
    const v = tah ? tah.v : vyber, K1 = tah && (pisane && podlaCisla(tah.K || K, tah.v, tah) || tah.K) || K, M = v ? D.miery(K1, v, tah) : [], A = aktivna(M); model.replaceChildren(...D.kresli({K: K1, V, v, tah, miera: A})); kresliNahlad(); if (tah) tabulka(K1, v, M, A);
  }
  const kdeTip = (dx, dy) => { const r = obraz.getBoundingClientRect(); tip.hidden = false; tip.style.left = Math.max(8, Math.min(posledny.clientX - r.left + dx, V.w - tip.offsetWidth - 8)) + 'px'; tip.style.top = Math.max(8, Math.min(posledny.clientY - r.top + dy, V.h - tip.offsetHeight - 8)) + 'px'; };
  function tabulka(K1, v, M, A) { if (!M.length || !posledny) { tip.hidden = true; return; } const j = M.indexOf(A); vymen(tip, [...M.map((q, l) => riadokMiery(q.popis, l === j && pisane ? pisane : mm(Math.abs(q.d)), {akt: l === j, tab: M.length > 1 && l === (j + 1) % M.length})), tah && tah.nazov ? h('i', {}, 'chytené: ' + tah.nazov) : null].filter(Boolean)); tip.hidden = false; kdeTip(18, D.tipNad(K1, v) ? -tip.offsetHeight - 18 : 18); }

  // ── nový kus: kam by šiel z miesta kurzora
  const navrh = () => kurzor && nastroj !== 'vyber' ? D.navrh(K, nastroj, kurzor, volby, dosah()) : null;
  function kresliNahlad() {
    const N = navrh(); nahlad.replaceChildren(); if (nastroj === 'vyber') { if (!tah) tip.hidden = true; return; } if (!N) { tip.hidden = true; return; }
    if (N.chyba) { vymen(tip, [h('i', {}, N.chyba)]); return kdeTip(18, 18); }
    const K1 = pisane && podlaCisla(N.K, N.v) || N.K, M = N.miery ? D.miery(K1, N.v, null) : [], A = aktivna(M); model.replaceChildren(...D.kresli({K: K1, V, v: N.v, tah: true, miera: A})); tabulka(K1, N.v, M, A);
  }
  function vloz() { const N = navrh(); if (!N || N.chyba) return; zmen(pisane && podlaCisla(N.K, N.v) || N.K, N.v); kresliNahlad(); }

  function zapni(k) { nastroj = k; tah = null; pisane = ''; akt = null; if (k !== 'vyber') vyber = null; obraz.classList.toggle('kresli', k !== 'vyber'); vsetko(); }
  function kresliPanely() {
    naZmenu(); const c = {m: S.p.model, druh, kluc, nazov, vlastny: vlastny(), K, vyber: vyber && vyber.i, v: vyber, nastroj, volby, zvol(i) { nastroj = 'vyber'; vyber = i == null ? null : {i}; akt = null; vsetko(); }, zmen: K1 => zmen(K1), obnov() { nacitaj(); vsetko(); cely(); },
      premenuj(t) { if (!t) return false; S.zmen(m => { m.typy.find(q => q.id === kluc).n = t.slice(0, 40); }); zapamatajDetail(typTu()); return true; }, kopia() { vyber = null; S.zmen(m => { prirad(m, novyDetail(m, druh, K).id); }); zapamatajDetail(typTu()); }, zmaz() { const id = kluc; vyber = null; S.zmen(m => { nahrad(m, id); m.typy = m.typy.filter(t => t.id !== id); }); zabudniDetail(id); }, zmazKus, nastavVolby(v) { volby = {...volby, ...v}; vsetko(); }};
    vymen(ktory, h('header', {}, h('span', {}, {roh: 'Detail rohu', styk: 'Detail styku', otvor: 'Orámovanie'}[druh] + ' ', h('b', {}, '· ' + nazov)), h('button', {type: 'button', trieda: 'rz-hotovo', title: 'Hotovo – späť; aj Esc', 'data-detail-hotovo': '', onclick: () => naZavri()}, 'Hotovo'))); vymen(info, D.udaje(c)); if (bok.contains(document.activeElement) && document.activeElement.tagName === 'INPUT') return; vymen(bok, D.nastavenia(c));
  }
  const vsetko = () => { kresliPanely(); kresli(); };
  function zmazKus() { if (vyber) zmen(D.zmaz(K, vyber), null); }
  let kCely = 0; function cely() { PL.zastav(); const [x0, y0, x1, y1] = D.rozsah(), zakryte = volne(plocha), O = Object.fromEntries(Object.entries(D.okraj).map(([k, v]) => [k, v + zakryte[k]])), w = Math.max(200, V.w - O.l - O.p), v = Math.max(150, V.h - O.h - O.d); V.k = kCely = Math.min(w / (x1 - x0), v / (y1 - y0)); V.x = (x0 + x1) / 2 + (O.p - O.l) / 2 / V.k; V.y = (y0 + y1) / 2 + (O.h - O.d) / 2 / V.k; kresli(); }

  // ── myš: bodku alebo kus chytím klikom a ďalším klikom položím, alebo držím a pustím
  const naPlatne = ev => { const r = obraz.getBoundingClientRect(); return [ev.clientX - r.left, ev.clientY - r.top]; };
  function uchopPod(px, py, prst = false) { let naj = prst ? DOSAH_PRSTA : DOSAH_PX, out = null; for (const u of D.uchopy(K, vyber)) { const d = Math.hypot(V.X(u.x) - px, V.Y(u.y) - py) + (u.tichy ? 2 : 0); if (d < naj) { naj = d; out = u; } } return out; }
  function tahaj(ev) { const [px, py] = naPlatne(ev); if (!tah.zacal && Math.hypot(px - tah.px, py - tah.py) < 3) return; tah.zacal = true; pisane = ''; Object.assign(tah, D.tahaj(tah, zPx(px, py), dosah())); kresli(); }
  function poloz() { const K1 = tah.K, v = tah.v; tah = null; tip.hidden = true; if (K1) zmen(K1, v); else kresli(); }
  function zrusTah() { tah = null; pisane = ''; tip.hidden = true; kresli(); }
  obraz.addEventListener('contextmenu', ev => ev.preventDefault()); obraz.addEventListener('mousedown', ev => { if (ev.button === 1) ev.preventDefault(); });
  obraz.addEventListener('pointerdown', ev => { posledny = ev; if (document.activeElement && bok.contains(document.activeElement)) document.activeElement.blur(); if (jePrst(ev)) return;
    if (ev.button) { const t = ev.timeStamp; if (ev.button === 1) { if (t - stredne < DVOJKLIK_MS) { stredne = 0; return cely(); } stredne = t; } posunO = {x: ev.clientX, y: ev.clientY, x0: ev.clientX, y0: ev.clientY, tl: ev.button}; obraz.setPointerCapture(ev.pointerId); return; }
    stlac(ev); });
  function stlac(ev) {      // ľavé tlačidlo, pero alebo ťuknutie
    const [px, py] = naPlatne(ev); if (nastroj !== 'vyber') { kurzor = zPx(px, py); return vloz(); } if (tah) { tahaj(ev); return poloz(); }
    const e = ev.target.closest('[data-miera]'); if (e) { ev.preventDefault(); return pisMieru(e); } const u = uchopPod(px, py, jePrst(ev)), v = u ? D.vyberZ(u) : ev.target.dataset && ev.target.dataset.kus ? D.vyberZ({...ev.target.dataset, i: +ev.target.dataset.kus}) : null; vyber = v; akt = null; if (v) { tah = {...D.zacni(K, v, u, zPx(px, py)), K0: K, K: null, px, py, zacal: false, stlacene: true, zBodky: !!u}; if (!jePrst(ev)) obraz.setPointerCapture(ev.pointerId); } vsetko(); }
  obraz.addEventListener('pointermove', ev => { if (jePrst(ev)) return; posledny = ev; const [px, py] = naPlatne(ev); if (posunO) { V.x -= (ev.clientX - posunO.x) / V.k; V.y += (ev.clientY - posunO.y) / V.k; posunO.x = ev.clientX; posunO.y = ev.clientY; return kresli(); } if (tah) return tahaj(ev); if (nastroj !== 'vyber') { kurzor = zPx(px, py); pisane = ''; return kresli(); } const u = uchopPod(px, py); model.querySelectorAll('.rz-uzol').forEach(e => e.classList.toggle('nad', !!u && e.dataset.uchop === u.co + ':' + u.i + (u.S || ''))); });
  const pusti = ev => { if (posunO) { const klik = ev.type === 'pointerup' && posunO.tl === 2 && Math.hypot(ev.clientX - posunO.x0, ev.clientY - posunO.y0) < POHNUTE_PX; posunO = null; if (klik) ukonci(); return; } if (!tah || !tah.stlacene) return; tah.stlacene = false; if (tah.zacal && tah.K && Math.hypot(naPlatne(ev)[0] - tah.px, naPlatne(ev)[1] - tah.py) >= POHNUTE_PX) return poloz(); if (!tah.zBodky) zrusTah(); };      // klik na telo kusa len vyberie, klik na bodku ju zoberie
  for (const t of ['pointerup', 'pointercancel']) obraz.addEventListener(t, ev => { if (!jePrst(ev)) pusti(ev); });
  // klik na číslo miery = napíš iné
  function pisMieru(e) { const A = aktivna(D.miery(K, vyber, null)); if (!A) return; pisCislo({plocha: koren, kde: e, text: String(Math.round(Math.abs(A.d))), hotovo: kresli, uloz: v => { if (!(v >= 0)) return false; zmen(D.cislom(K, vyber, A, v, null)); return true; }}); }
  let pri = null; const priblizNa = ([a, b], f, px, py) => { V.k = Math.max(Math.min(K_MIN, kCely / 2), Math.min(K_MAX, V.k / f)); const [c, d] = zPx(px, py); V.x += a - c; V.y += b - d; kresli(); }, priblizenie = (f, px, py) => priblizNa(zPx(px, py), f, px, py), PL = plynule(f => { if (pri) priblizenie(f, ...pri); });
  obraz.addEventListener('wheel', ev => { ev.preventDefault(); const d = ev.deltaMode ? 33 : 1, k = druhKolieska(ev), P = naPlatne(ev); if (k === 'posun') { V.x += ev.deltaX * d / V.k; V.y -= ev.deltaY * d / V.k; kresli(); } else if (k === 'priblizenie') priblizenie(Math.exp(Math.max(-0.5, Math.min(0.5, ev.deltaY * 0.01))), ...P); else { pri = P; PL.pridaj(Math.max(-3, Math.min(3, ev.deltaY * d / 100)) * ZAREZ); } }, {passive: false});
  // tablet: rovnaké pohyby prstov ako v 2D; dvojité ťuknutie mimo kusov = celý detail
  prstyKresby(obraz, {zastav: () => PL.zastav(), posun(dx, dy) { V.x -= dx / V.k; V.y += dy / V.k; kresli(); }, bod: zPx, drz: priblizNa, klik(ev) { posledny = ev; stlac(ev); pusti(ev); },
    dvojtuk(ev) { const {kus} = ev.target.dataset || {}; if (nastroj === 'vyber' && !tah && kus == null && !uchopPod(...naPlatne(ev), true)) return cely(); posledny = ev; stlac(ev); pusti(ev); }});
  ['pointerdown', 'pointerup', 'wheel', 'dblclick', 'click'].forEach(t => koren.addEventListener(t, ev => ev.stopPropagation(), {passive: true}));      // nič sa nedostane na plochu ani do rezu pod oknom

  // ── klávesy: okno ich berie pred všetkým pod sebou, Ctrl + Z a podobné púšťa ďalej
  function ukonci() { if (tah) return zrusTah(); if (pisane) { pisane = ''; return kresli(); } if (nastroj !== 'vyber') return zapni('vyber'); if (vyber) { vyber = null; akt = null; return vsetko(); } naZavri(); }
  const klavesy = ev => { if (ev.target.closest && ev.target.closest('input, select, textarea') || ev.ctrlKey || ev.metaKey || ev.altKey || ['Shift', 'Control'].includes(ev.key)) return; ev.stopPropagation(); const v = tah ? tah.v : vyber, hotovo = () => { ev.preventDefault(); return true; };
    if (ev.key === 'Escape') return ukonci(); if (ev.key === 'Delete' || ev.key === 'Backspace' && !pisane && nastroj === 'vyber') { hotovo(); if (tah) zrusTah(); return zmazKus(); }
    if (ev.key === 'Tab') { hotovo(); const N = navrh(), M = N && N.K ? D.miery(N.K, N.v, null) : v ? D.miery(tah && tah.K || K, v, tah) : []; if (M.length) { akt = M[(M.indexOf(aktivna(M)) + (ev.shiftKey ? M.length - 1 : 1)) % M.length].kl; kresli(); } return; }
    if (/^[0-9]$/.test(ev.key) || /^[.,]$/.test(ev.key) && !/[.,]/.test(pisane)) { if (nastroj === 'vyber' && !v) return; hotovo(); pisane += ev.key; if (nastroj === 'vyber' && !tah) tah = {...D.zacni(K, v, null, null), K0: K, K, px: 0, py: 0, zacal: true, stlacene: false, zBodky: true}; return kresli(); }
    if (ev.key === 'Backspace') { hotovo(); pisane = pisane.slice(0, -1); return kresli(); }
    if (ev.key === 'Enter') { hotovo(); if (nastroj !== 'vyber') return vloz(); if (tah && pisane) { const K1 = podlaCisla(tah.K || K, tah.v, tah); return K1 ? zmen(K1) : zrusTah(); } if (tah) return poloz(); if (!vyber) naZavri(); } };
  document.addEventListener('keydown', klavesy, true);

  const odhlas = S.naZmenu(() => { tah = null; if (klucV(S.p.model) == null) return naZavri(); nacitaj(); vsetko(); });
  const velkost = new ResizeObserver(() => { const r = obraz.getBoundingClientRect(), prvy = V.w <= 1; V.w = r.width; V.h = r.height; if (prvy) cely(); else kresli(); });
  if (novy) S.zmen(m => { prirad(m, novyDetail(m, druh, D.prazdny).id); }); nacitaj(); if (novy) zapamatajDetail(typTu());
  plocha.append(koren); plocha.classList.add('v-reze'); velkost.observe(obraz); vsetko();
  return {V: priestor, zavri() { odhlas(); velkost.disconnect(); PL.zastav(); cancelAnimationFrame(raf); document.removeEventListener('keydown', klavesy, true); if (!stare) plocha.classList.remove('v-reze'); koren.remove(); }};
}
