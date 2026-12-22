// Rez väzby = vlastný priestor cez celú plochu (22. 12. používateľ: „v starej appke sa mi otvoril zvlášť priestor pre rez… časom tam chcem vedieť kresliť presne a pozrieť aj statiku“).
// Otvorí ho len dvojklik na väzbu; hore svieti jej značka a prepnutím na 2D / 3D zmizne. Lišty a pomôcky pôdorysu sa v ňom neukazujú, má svoje: Výber · Prút · Zrkadliť · Meranie · Celý pohľad.
//   Koliesko približuje k bodu, stredné / pravé tlačidlo posúva, dvojklik kolieskom = celý pohľad. Prút: bod → bod, ide za sebou; číslo + Enter = dĺžka; Shift vodorovne, Ctrl zvislo; Esc ukončí.
//   Klik na drevo alebo pomúrnicu ho vyberie a panel ukáže jeho nastavenia, Delete zmaže prút alebo lom; vybratý pás má konce, lomy a stredy úsekov (stred = nový lom); uzol alebo väznica: klik zoberie, ďalší klik položí (číslo + Enter = posun, Esc vráti). Zmena patrí typu – platí pre všetky jeho kusy. Dvojklik na väznicu otvorí jej rez.
// Vlastník: tento súbor (pohľad, nástroj, výber); kresba.js kreslí, druhy.js mení model, bok.js je panel, pudorys.js malý pôdorys. Zvonka rez(plocha, {stav, id, naZnacku(značka), naZavri}) → {zavri()} | null (väzba nemá tvar).
import {h, s, vymen} from '../spolocne/ui.js';
import {ikonaK} from '../spolocne/ikonyK.js';
import {ZAREZ, plynule} from '../spolocne/plynule.js';
import {druhKolieska} from '../zakazka/koliesko.js';
import {drevaModelu} from '../model/dreva.js';
import {koniecZBodu, rovnaky} from '../model/pruty.js';
import {odcitaj, dlzka, jednotkovy, plus} from '../model/rovina.js';
import {DRUHY, typVModeli, vyplnX, zapisVypln} from './druhy.js';
import {cieleRezu, bodRezu, polohaUzla} from './prichytenie.js';
import {kresliRez, znackaRezu, mm, KOTY} from './kresba.js';
import {riadkyRezu} from './bok.js';
import {pudorys} from './pudorys.js';

const CHYT_PX = 10, DVOJKLIK_MS = 400, OKRAJ = {l: 70, p: 380, h: 60, d: 90}, K_MIN = 0.005, K_MAX = 4;      // okraje celého pohľadu (výšky vľavo, panel vpravo, lišta dole; miesto na kóty sa ráta zvlášť); px na mm
const NASTROJE = [['vyber', 'vyber', 'Výber'], ['prut', 'prut', 'Prút – bod, bod; číslo + Enter = dĺžka; Shift vodorovne, Ctrl zvislo'], ['zrkadlo', 'zrkadlo', 'Zrkadliť vybratý prút na druhú stranu'], ['meranie', 'meranie', 'Meranie – dva body']];

const NIC = {druh: null, prut: null, uchop: null, opora: null};      // nič vybraté

export function rez(plocha, {stav: S, id: prveId, naZnacku, naZavri}) {
  let id = prveId, vsetky = [], x = null, C = null;      // vsetky = väzby tohto druhu, x = táto, C = ciele prichytenia
  const nacitaj = (m = S.p.model) => { const V = drevaModelu(m.prvky, m.typy, m.podlazia).map(q => { if (q.dreva && q.tvar && q.tvar.pruty) q.dreva.forEach((d, i) => { d.os = q.tvar.pruty[i].os; }); return q; }), n = V.find(q => q.p.id === id && q.tvar); if (!n) return false; vsetky = V.filter(q => q.p.typ === n.p.typ && q.tvar); x = n; C = cieleRezu(x); return true; };
  if (!nacitaj()) return null;
  const D = () => DRUHY[x.p.typ];
  let nastroj = 'vyber', body = [], kurzor = null, pisane = '', vyber = {...NIC}, filter = null, tah = null, posun = null, stredne = 0, rozmer = null, posledny = null, dvoj = {w: null, cas: 0};
  const V = {k: 0.1, s: 0, z: 0, w: 1, h: 1, X: v => V.w / 2 + (v - V.s) * V.k, Y: v => V.h / 2 - (v - V.z) * V.k};
  const zPx = (px, py) => [V.s + (px - V.w / 2) / V.k, V.z - (py - V.h / 2) / V.k];

  const model = s('g'), nahlad = s('g', {'pointer-events': 'none'}), obraz = s('svg', {class: 'rz-obr'}, model, nahlad), tip = h('div', {trieda: 'zp-tip', hidden: true}), bok = h('aside', {trieda: 'rp rz-bok'}), mini = h('div', {trieda: 'rz-dole'});
  const tl = NASTROJE.map(([k, ik, n]) => h('button', {type: 'button', title: n, 'aria-label': n.split(' – ')[0], 'data-rez-nastroj': k, onclick: () => k === 'zrkadlo' ? zrkadli() : zapni(nastroj === k ? 'vyber' : k)}, ikonaK(ik)));
  // filter: klik = len tento druh (celý vybratý, ostatné stlmené), znova klik = všetko (22. 12. používateľ: „nejaký filter prvkov… spodné pásy… horné pásy… diagonály“)
  const filtre = h('div', {trieda: 'zd-rez rz-filter'});
  const nastavFilter = k => { if (tah) zrusTah(); if (nastroj !== 'vyber') zapni('vyber'); filter = filter === k ? null : k; vyber = {...NIC, druh: filter}; kresliFiltre(); kresliBok(); kresli(); };
  const kresliFiltre = () => vymen(filtre, D().skupiny.map(([k, n]) => h('button', {type: 'button', 'data-filter': k, trieda: filter === k ? 'on' : '', 'aria-pressed': String(filter === k), onclick: () => nastavFilter(k)}, n)));
  const lista = h('div', {trieda: 'zd rz-lista'}, h('div', {trieda: 'zd-panel'}, h('div', {trieda: 'zd-g'}, tl[0], h('i', {trieda: 'zd-odd'}), tl.slice(1), h('i', {trieda: 'zd-odd'}), filtre, h('i', {trieda: 'zd-odd'}), h('button', {type: 'button', title: 'celý pohľad', 'aria-label': 'celý pohľad', 'data-rez-cely': '', onclick: () => cely()}, ikonaK('celyPohlad')))));
  const koren = h('div', {trieda: 'rz'}, obraz, tip, mini, bok, lista);

  // ── kreslenie: raz za snímok
  let raf = 0; const kresli = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; nakresli(); }); };
  function nakresli() { model.replaceChildren(...kresliRez(x, V, D(), {vyber, filter, model: S.p.model})); kresliNahlad(); }
  const obr = P => [V.X(P[0]), V.Y(P[1])];
  function kresliNahlad() {
    const N = [], K = kurzor, a = body[body.length - 1], c = (P, Q, trieda) => { const [p, q] = [obr(P), obr(Q)]; return s('path', {d: `M${p}L${q}`, class: trieda}); };
    if (K && nastroj !== 'vyber') { for (const [Q, P] of K.vod) N.push(c(Q, P, 'rz-vod'));
      if (a) { if (nastroj === 'prut') N.push(Object.assign(c(a, K.p, 'rz-novy'), {})); if (nastroj === 'prut') N[N.length - 1].setAttribute('stroke-width', Math.max(2, rozmer.v * V.k)); N.push(c(a, K.p, 'rz-os')); }
      if (K.druh) N.push(znackaRezu(K.druh, obr(K.p))); }
    if (nastroj === 'meranie' && body.length === 2) N.push(c(body[0], body[1], 'rz-os'));
    for (const b of body) { const [X, Y] = obr(b); N.push(s('circle', {cx: X, cy: Y, r: 3, class: 'rz-bod'})); }
    nahlad.replaceChildren(...N.filter(Boolean));
    if (tah) { tip.hidden = !(tah.ciel || pisane); if (tip.hidden) return; const q = D().uchopy(x, vyber).find(u => u.kluc === tah.q.kluc) || tah.q, [X, Y] = obr([tah.ciel ? tah.ciel[0] : q.s, q.z]); tip.textContent = pisane ? pisane + ' mm' : 'posun ' + mm(Math.hypot(...tah.posun)) + ' mm'; tip.style.left = X + 18 + 'px'; tip.style.top = Y + 16 + 'px'; return; }
    const [P, Q] = nastroj === 'meranie' && body.length === 2 ? body : [a, K && K.p]; tip.hidden = !(P && Q && nastroj !== 'vyber'); if (tip.hidden) return;
    const e = odcitaj(Q, P), u = Math.abs(Math.atan2(e[1], e[0]) * 180 / Math.PI), [X, Y] = obr(Q); tip.textContent = pisane ? pisane + ' mm' : mm(dlzka(e)) + ' mm · ' + Math.min(u, 180 - u).toFixed(1).replace('.', ',') + '°' + (nastroj === 'meranie' ? ' · ↔ ' + mm(Math.abs(e[0])) + ' ↕ ' + mm(Math.abs(e[1])) : '');
    tip.style.left = Math.min(X + 18, V.w - tip.offsetWidth - 8) + 'px'; tip.style.top = Y + 16 + 'px';
  }
  function kresliBok() {
    tl.forEach(b => { const k = b.dataset.rezNastroj; b.classList.toggle('on', k === nastroj); if (k === 'prut') b.disabled = x.p.typ === 'vaznica'; if (k === 'zrkadlo') b.disabled = vyber.prut == null; });
    if (bok.contains(document.activeElement) && document.activeElement.tagName === 'INPUT' && document.activeElement.type !== 'checkbox') return;      // nerušiť písanie
    vymen(bok, riadkyRezu({S, x, D: D(), vyber, zmenVyplne, zmaz, nastroj, rozmer, zmenRozmer: r => { Object.assign(rozmer, r); kresliBok(); kresli(); }, obnov: () => kresliBok()}));
  }
  const vsetko = () => { naZnacku(x.znacka); vymen(mini, pudorys(S.p.model, vsetky, id, naIny)); kresliFiltre(); kresliBok(); kresli(); };
  function cely() { PL.zastav(); const t = x.tvar, z1 = Math.max(...t.H.map(p => p[1])) + KOTY.hore + 150, z0 = D().spodok(x) - KOTY.celkova - 100, L = t.S[1] - t.S[0] + 900, w = Math.max(200, V.w - OKRAJ.l - OKRAJ.p), v = Math.max(150, V.h - OKRAJ.h - OKRAJ.d);
    V.k = Math.min(w / L, v / Math.max(1, z1 - z0)); V.s = (t.S[0] + t.S[1]) / 2 + (OKRAJ.p - OKRAJ.l) / 2 / V.k; V.z = (z0 + z1) / 2 + (OKRAJ.h - OKRAJ.d) / 2 / V.k; kresli(); }

  // ── zmeny modelu
  const zmenVyplne = fn => S.zmen(m => { const P = vyplnX(x); fn(P); const t = typVModeli(m, x); zapisVypln(t, P); });
  // Delete / tlačidlo v paneli: vybratý lom pásu alebo prút
  function zmaz() { const i = vyber.prut, q = vyber.uchop && D().uchopy(x, vyber).find(u => u.kluc === vyber.uchop);
    if (q && q.vlastny) { vyber = {...vyber, uchop: null}; S.zmen(m => D().zmazUchop(m, x, q)); } else if (i != null) { vyber = {...NIC, druh: filter}; zmenVyplne(P => { P.splice(i, 1); }); } }
  function pridajPrut(A, B) { const W = x.tvar.W, p = {a: koniecZBodu(A, W), b: koniecZBodu(B, W), v: rozmer.v, ...(x.p.typ === 'krov' ? {s: rozmer.s} : {})}; if (!vyplnX(x).some(q => rovnaky(p, q))) zmenVyplne(P => { P.push(p); }); }
  function zrkadli() { const p = vyplnX(x)[vyber.prut]; if (!p) return; const f = k => [1 - k[0], ...k.slice(1)], q = {...p, a: f(p.a), b: f(p.b)}; if (!vyplnX(x).some(r => rovnaky(q, r))) zmenVyplne(P => { P.push(q); }); }
  function zapni(k) { nastroj = k; body = []; pisane = ''; kurzor = null; if (k !== 'vyber') { vyber = {...NIC}; filter = null; kresliFiltre(); } if (k === 'prut') rozmer = x.p.typ === 'vaznik' ? {v: x.typ.di} : {v: x.typ.kv, s: x.typ.ks}; obraz.classList.toggle('kresli', k !== 'vyber'); kresliBok(); kresli(); }
  function naIny(n) { const stare = id; id = n; if (!nacitaj()) { id = stare; nacitaj(); return; } vyber = {...NIC}; filter = null; zapni('vyber'); vsetko(); cely(); }
  function daj(P) {      // bod nástroja
    const a = body[body.length - 1]; pisane = '';
    if (nastroj === 'meranie') body = body.length === 2 ? [P] : [...body, P];
    else if (!a) body = [P]; else if (dlzka(odcitaj(P, a)) >= 1) { pridajPrut(a, P); body = [P]; }
    kresli();
  }
  const bodPodla = ev => { const r = obraz.getBoundingClientRect(), mx = ev.clientX - r.left, my = ev.clientY - r.top, W = x.tvar.W, a = nastroj === 'meranie' && body.length === 2 ? null : body[body.length - 1];
    const v = bodRezu(C, {p: zPx(mx, my), a, obr, mx, my, zamok: ev.shiftKey ? 'x' : ev.ctrlKey ? 'y' : null}); if (!v.druh) v.p = v.p.map(Math.round); if (nastroj === 'prut' && W) v.p = [Math.max(W.S0, Math.min(W.S1, v.p[0])), v.p[1]]; return v; };

  // ── uzol alebo väznica v ruke (22. 12. používateľ: „kliknem na bodku a ťahám, pokým nepotvrdím nové miesto“)
  const kopia = q => JSON.parse(JSON.stringify(q));
  function skus(ds, dz, chytit) { const {q, x0} = tah, ciel = [q.s + ds, q.z + dz, chytit], m = kopia(S.p.model); if (DRUHY[x0.p.typ].zmena(m, x0, q, ...ciel) && nacitaj(m)) { tah.ciel = ciel; tah.posun = [ds, q.volny ? dz : 0]; kresli(); return true; } nacitaj(); return false; }
  // koniec prúta sa chytá ako pri kreslení (uzly, osi pásov); lom a uzol na zvislicu ostatných bodov a ich zrkadlo, lom aj na výšku susedných lomov
  function tahaj(ev) { const {q, x0, C0, sx, sy} = tah, chytit = CHYT_PX / V.k, px = ev.ctrlKey && q.volny ? 0 : ev.clientX - sx, py = ev.shiftKey ? 0 : ev.clientY - sy; if (!tah.ciel && Math.hypot(px, py) < 3) return;
    if (q.prut) { const X = V.X(q.s) + px, Y = V.Y(q.z) + py, v = bodRezu(C0, {p: zPx(X, Y), a: null, obr, mx: X, my: Y, zamok: null}); return skus(v.p[0] - q.s, v.p[1] - q.z, chytit); }
    const U = q.pas ? DRUHY[x0.p.typ].uchopy(x0, {druh: q.pas}).filter(u => u.lom && u.kluc !== q.kluc) : [], [a, b] = x0.tvar.W ? x0.tvar.W.N : x0.tvar.S, Z = [...C0.zvisle, ...U.map(u => [a + b - u.s])], z = q.z - py / V.k, zz = U.find(u => Math.abs(u.z - z) <= chytit);
    skus(px ? polohaUzla({zvisle: Z}, q.s + px / V.k, chytit) - q.s : 0, (zz ? zz.z : z) - q.z, chytit); }
  function poloz() { const {q, x0, ciel} = tah; tah = null; pisane = ''; nacitaj(); if (!ciel) return kresli(); S.zmen(m => { DRUHY[x0.p.typ].zmena(m, x0, q, ...ciel); });
    const n = D().uchopy(x, vyber).filter(u => !u.stred && u.pas === q.pas && u.uzol === q.uzol && u.kon === q.kon && u.k === q.k).sort((u, w) => Math.abs(u.s - ciel[0]) - Math.abs(w.s - ciel[0]))[0]; vyber.uchop = n ? n.kluc : null; kresliBok(); kresli(); }      // nový lom ostane vybratý
  function zrusTah() { tah = null; pisane = ''; nacitaj(); kresli(); }

  // ── myš
  obraz.addEventListener('contextmenu', ev => ev.preventDefault()); obraz.addEventListener('mousedown', ev => { if (ev.button === 1) ev.preventDefault(); });
  obraz.addEventListener('pointerdown', ev => { if (document.activeElement && bok.contains(document.activeElement)) document.activeElement.blur();
    if (ev.button) { const t = performance.now(); if (ev.button === 1) { if (t - stredne < DVOJKLIK_MS) { stredne = 0; return cely(); } stredne = t; } posun = {x: ev.clientX, y: ev.clientY, x0: ev.clientX, y0: ev.clientY, tl: ev.button}; obraz.setPointerCapture(ev.pointerId); return; }
    if (nastroj !== 'vyber') { kurzor = bodPodla(ev); return daj(kurzor.p); }
    if (tah && !(dvoj.w && performance.now() - dvoj.cas < DVOJKLIK_MS && !tah.ciel)) return poloz();
    if (tah) zrusTah();
    // dvojklik na väznicu = jej rez (podľa dvoch stlačení – kresba sa po výbere prekreslí a systémový dvojklik by prvok stratil)
    const {uzol, prut, vaznica} = ev.target.dataset || {}, w = vaznica || (x.p.typ === 'krov' && uzol) || null, cas = performance.now(), dvojity = w && dvoj.w === w && cas - dvoj.cas < DVOJKLIK_MS; dvoj = {w, cas}; if (dvojity) return naIny(w);
    const {druh, opora} = ev.target.dataset || {}, q = uzol && D().uchopy(x, vyber).find(u => u.kluc === uzol);
    if (q) vyber = {...vyber, uchop: uzol}; else if (druh && (!filter || filter === druh)) vyber = {druh, prut: prut != null ? +prut : null, uchop: null, opora: opora || null}; else vyber = {...NIC, druh: vyber.prut != null || vyber.opora || vyber.uchop ? filter : null};
    if (vyber.uchop) { tah = {q, x0: x, C0: C, sx: ev.clientX, sy: ev.clientY, ciel: null}; pisane = ''; } kresliBok(); kresli(); });
  obraz.addEventListener('pointermove', ev => { posledny = ev;
    if (posun) { V.s -= (ev.clientX - posun.x) / V.k; V.z += (ev.clientY - posun.y) / V.k; posun.x = ev.clientX; posun.y = ev.clientY; return kresli(); }
    if (tah) return tahaj(ev);
    if (nastroj !== 'vyber') { kurzor = bodPodla(ev); kresliNahlad(); } });
  const pusti = ev => { if (posun) { const klik = ev.type === 'pointerup' && posun.tl === 2 && Math.hypot(ev.clientX - posun.x0, ev.clientY - posun.y0) < 4; posun = null; if (klik) ukonci(); } };      // pravé bez posunu ukončí prút, potom nástroj
  obraz.addEventListener('pointerup', pusti); obraz.addEventListener('pointercancel', pusti);
  let pri = null; const priblizenie = (f, px, py) => { const [a, b] = zPx(px, py); V.k = Math.max(K_MIN, Math.min(K_MAX, V.k / f)); const [c, d] = zPx(px, py); V.s += a - c; V.z += b - d; kresli(); };
  const PL = plynule(f => { if (pri) priblizenie(f, ...pri); });
  obraz.addEventListener('wheel', ev => { ev.preventDefault(); const r = obraz.getBoundingClientRect(), d = ev.deltaMode ? 33 : 1, druh = druhKolieska(ev), P = [ev.clientX - r.left, ev.clientY - r.top];
    if (druh === 'posun') { V.s += ev.deltaX * d / V.k; V.z -= ev.deltaY * d / V.k; kresli(); } else if (druh === 'priblizenie') priblizenie(Math.exp(Math.max(-0.5, Math.min(0.5, ev.deltaY * 0.01))), ...P);
    else { pri = P; PL.pridaj(Math.max(-3, Math.min(3, ev.deltaY * d / 100)) * ZAREZ); } }, {passive: false});
  ['pointerdown', 'pointerup', 'wheel', 'dblclick', 'click'].forEach(t => koren.addEventListener(t, ev => ev.stopPropagation(), {passive: true}));      // nič sa nedostane na plochu pod rezom

  // ── klávesy
  function ukonci() { if (tah) return zrusTah(); if (body.length) { body = []; pisane = ''; kresli(); } else if (nastroj !== 'vyber') zapni('vyber'); else if (vyber.druh || vyber.uchop || filter) { const casti = vyber.prut != null || vyber.opora || vyber.uchop || vyber.druh !== filter; if (!casti) filter = null; vyber = {...NIC, druh: filter}; kresliFiltre(); kresliBok(); kresli(); } }      // Esc: najprv vybratý kus, potom filter
  const klavesy = ev => { if ((ev.target.closest && ev.target.closest('input, select, textarea')) || document.querySelector('.ok, .zpn') || ev.metaKey || (ev.ctrlKey && ev.key !== 'Control')) return;
    if (ev.key === 'Escape') return ukonci();
    if (!tah && ev.key === 'Delete' || !tah && (ev.key === 'Backspace' && nastroj === 'vyber')) { ev.preventDefault(); return zmaz(); }
    if ((ev.key === 'Shift' || ev.key === 'Control') && nastroj !== 'vyber' && posledny) { kurzor = bodPodla({clientX: posledny.clientX, clientY: posledny.clientY, shiftKey: ev.key === 'Shift', ctrlKey: ev.key === 'Control'}); return kresliNahlad(); }
    const a = body[body.length - 1]; if (!tah && (nastroj !== 'prut' || !a)) return;
    if (/^[0-9]$/.test(ev.key) || (/^[.,]$/.test(ev.key) && !/[.,]/.test(pisane))) { ev.preventDefault(); pisane += ev.key; return kresliNahlad(); }
    if (ev.key === 'Backspace') { ev.preventDefault(); pisane = pisane.slice(0, -1); return kresliNahlad(); }
    if (ev.key === 'Enter') { ev.preventDefault(); const L = parseFloat(pisane.replace(',', '.'));
      if (tah) { const [ds, dz] = tah.posun || [1, 0], u = jednotkovy([ds, dz]); if (!(L > 0) || skus(u[0] * L, u[1] * L, 0)) poloz(); return; }      // číslo = posun v smere ťahu
      if (L > 0 && kurzor) daj(plus(a, jednotkovy(odcitaj(kurzor.p, a)), L)); else ukonci(); } };
  document.addEventListener('keydown', klavesy);

  const odhlas = S.naZmenu(() => { tah = null; if (!nacitaj()) return naZavri(); if (!(vyber.prut < vyplnX(x).length)) vyber.prut = null; vsetko(); });
  const velkost = new ResizeObserver(() => { const r = obraz.getBoundingClientRect(), prvy = V.w <= 1; V.w = r.width; V.h = r.height; if (prvy) cely(); else kresli(); });
  plocha.append(koren); plocha.classList.add('v-reze'); velkost.observe(obraz); vsetko();
  return {zavri() { odhlas(); velkost.disconnect(); PL.zastav(); cancelAnimationFrame(raf); document.removeEventListener('keydown', klavesy); plocha.classList.remove('v-reze'); koren.remove(); naZnacku(null); }};
}
