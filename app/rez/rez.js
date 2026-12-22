// Rez väzby = vlastný priestor cez celú plochu (22. 12. používateľ: „v starej appke sa mi otvoril zvlášť priestor pre rez… časom tam chcem vedieť kresliť presne a pozrieť aj statiku“).
// Otvorí ho len dvojklik na väzbu; hore svieti jej značka a prepnutím na 2D / 3D zmizne. Lišty a pomôcky pôdorysu sa v ňom neukazujú, má svoje: Výber · Prút · Zrkadliť · Meranie · Celý pohľad.
//   Koliesko približuje k bodu, stredné / pravé tlačidlo posúva, dvojklik kolieskom = celý pohľad. Prút: bod → bod, ide za sebou; číslo + Enter = dĺžka; Shift vodorovne, Ctrl zvislo; Esc ukončí.
//   Klik na prút ho vyberie, Delete zmaže; uzly a väznice sa ťahajú. Zmena patrí typu – platí pre všetky jeho kusy. Dvojklik na väznicu otvorí jej rez.
// Vlastník: tento súbor (pohľad, nástroj, výber); kresba.js kreslí, druhy.js mení model, bok.js je panel, pudorys.js malý pôdorys. Zvonka rez(plocha, {stav, id, naZnacku(značka), naZavri}) → {zavri()} | null (väzba nemá tvar).
import {h, s, vymen} from '../spolocne/ui.js';
import {ikonaK} from '../spolocne/ikonyK.js';
import {ZAREZ, plynule} from '../spolocne/plynule.js';
import {druhKolieska} from '../zakazka/koliesko.js';
import {drevaModelu} from '../model/dreva.js';
import {koniecZBodu, rovnaky} from '../model/pruty.js';
import {odcitaj, dlzka, jednotkovy, plus} from '../model/rovina.js';
import {DRUHY, typVModeli, vyplnX} from './druhy.js';
import {cieleRezu, bodRezu, polohaUzla} from './prichytenie.js';
import {kresliRez, znackaRezu, mm} from './kresba.js';
import {riadkyRezu} from './bok.js';
import {pudorys} from './pudorys.js';

const CHYT_PX = 10, DVOJKLIK_MS = 400, OKRAJ = {l: 130, p: 400, h: 96, d: 160}, K_MIN = 0.005, K_MAX = 4;      // okraje celého pohľadu (výšky vľavo, panel vpravo, lišta dole); px na mm
const NASTROJE = [['vyber', 'vyber', 'Výber'], ['prut', 'prut', 'Prút – bod, bod; číslo + Enter = dĺžka; Shift vodorovne, Ctrl zvislo'], ['zrkadlo', 'zrkadlo', 'Zrkadliť vybratý prút na druhú stranu'], ['meranie', 'meranie', 'Meranie – dva body']];

export function rez(plocha, {stav: S, id: prveId, naZnacku, naZavri}) {
  let id = prveId, vsetky = [], x = null, C = null;      // vsetky = väzby tohto druhu, x = táto, C = ciele prichytenia
  const nacitaj = (m = S.p.model) => { const V = drevaModelu(m.prvky, m.typy, m.podlazia).map(q => { if (q.dreva && q.tvar && q.tvar.pruty) q.dreva.forEach((d, i) => { d.os = q.tvar.pruty[i].os; }); return q; }), n = V.find(q => q.p.id === id && q.tvar); if (!n) return false; vsetky = V.filter(q => q.p.typ === n.p.typ && q.tvar); x = n; C = cieleRezu(x); return true; };
  if (!nacitaj()) return null;
  const D = () => DRUHY[x.p.typ];
  let nastroj = 'vyber', body = [], kurzor = null, pisane = '', vyber = {prut: null, uchop: null}, tah = null, posun = null, stredne = 0, rozmer = null, posledny = null, dvoj = {w: null, cas: 0};
  const V = {k: 0.1, s: 0, z: 0, w: 1, h: 1, X: v => V.w / 2 + (v - V.s) * V.k, Y: v => V.h / 2 - (v - V.z) * V.k};
  const zPx = (px, py) => [V.s + (px - V.w / 2) / V.k, V.z - (py - V.h / 2) / V.k];

  const model = s('g'), nahlad = s('g', {'pointer-events': 'none'}), obraz = s('svg', {class: 'rz-obr'}, model, nahlad), tip = h('div', {trieda: 'zp-tip', hidden: true}), bok = h('aside', {trieda: 'rp rz-bok'}), mini = h('div', {trieda: 'rz-dole'});
  const tl = NASTROJE.map(([k, ik, n]) => h('button', {type: 'button', title: n, 'aria-label': n.split(' – ')[0], 'data-rez-nastroj': k, onclick: () => k === 'zrkadlo' ? zrkadli() : zapni(nastroj === k ? 'vyber' : k)}, ikonaK(ik)));
  const lista = h('div', {trieda: 'zd rz-lista'}, h('div', {trieda: 'zd-panel'}, h('div', {trieda: 'zd-g'}, tl[0], h('i', {trieda: 'zd-odd'}), tl.slice(1), h('i', {trieda: 'zd-odd'}), h('button', {type: 'button', title: 'celý pohľad', 'aria-label': 'celý pohľad', 'data-rez-cely': '', onclick: () => cely()}, ikonaK('celyPohlad')))));
  const koren = h('div', {trieda: 'rz'}, obraz, tip, mini, bok, lista);

  // ── kreslenie: raz za snímok
  let raf = 0; const kresli = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; nakresli(); }); };
  function nakresli() { model.replaceChildren(...kresliRez(x, V, D(), {vybrane: vyber.prut, uchop: vyber.uchop, model: S.p.model})); kresliNahlad(); }
  const obr = P => [V.X(P[0]), V.Y(P[1])];
  function kresliNahlad() {
    const N = [], K = kurzor, a = body[body.length - 1], c = (P, Q, trieda) => { const [p, q] = [obr(P), obr(Q)]; return s('path', {d: `M${p}L${q}`, class: trieda}); };
    if (K && nastroj !== 'vyber') { for (const [Q, P] of K.vod) N.push(c(Q, P, 'rz-vod'));
      if (a) { if (nastroj === 'prut') N.push(Object.assign(c(a, K.p, 'rz-novy'), {})); if (nastroj === 'prut') N[N.length - 1].setAttribute('stroke-width', Math.max(2, rozmer.v * V.k)); N.push(c(a, K.p, 'rz-os')); }
      if (K.druh) N.push(znackaRezu(K.druh, obr(K.p))); }
    if (nastroj === 'meranie' && body.length === 2) N.push(c(body[0], body[1], 'rz-os'));
    for (const b of body) { const [X, Y] = obr(b); N.push(s('circle', {cx: X, cy: Y, r: 3, class: 'rz-bod'})); }
    nahlad.replaceChildren(...N.filter(Boolean));
    const [P, Q] = nastroj === 'meranie' && body.length === 2 ? body : [a, K && K.p]; tip.hidden = !(P && Q && nastroj !== 'vyber'); if (tip.hidden) return;
    const e = odcitaj(Q, P), u = Math.abs(Math.atan2(e[1], e[0]) * 180 / Math.PI), [X, Y] = obr(Q); tip.textContent = pisane ? pisane + ' mm' : mm(dlzka(e)) + ' mm · ' + Math.min(u, 180 - u).toFixed(1).replace('.', ',') + '°' + (nastroj === 'meranie' ? ' · ↔ ' + mm(Math.abs(e[0])) + ' ↕ ' + mm(Math.abs(e[1])) : '');
    tip.style.left = Math.min(X + 18, V.w - tip.offsetWidth - 8) + 'px'; tip.style.top = Y + 16 + 'px';
  }
  function kresliBok() {
    tl.forEach(b => { const k = b.dataset.rezNastroj; b.classList.toggle('on', k === nastroj); if (k === 'prut') b.disabled = x.p.typ === 'vaznica'; if (k === 'zrkadlo') b.disabled = vyber.prut == null; });
    if (bok.contains(document.activeElement) && document.activeElement.tagName === 'INPUT' && document.activeElement.type !== 'checkbox') return;      // nerušiť písanie
    vymen(bok, riadkyRezu({S, x, D: D(), vyber, zmenVyplne, zmazPrut, nastroj, rozmer, zmenRozmer: r => { Object.assign(rozmer, r); kresliBok(); kresli(); }}));
  }
  const vsetko = () => { naZnacku(x.znacka); vymen(mini, pudorys(S.p.model, vsetky, id, naIny)); kresliBok(); kresli(); };
  function cely() { PL.zastav(); const t = x.tvar, z1 = Math.max(...t.H.map(p => p[1])), z0 = D().spodok(x), L = t.S[1] - t.S[0], w = Math.max(200, V.w - OKRAJ.l - OKRAJ.p), v = Math.max(150, V.h - OKRAJ.h - OKRAJ.d);
    V.k = Math.min(w / L, v / Math.max(1, z1 - z0)); V.s = (t.S[0] + t.S[1]) / 2 + (OKRAJ.p - OKRAJ.l) / 2 / V.k; V.z = (z0 + z1) / 2 + (OKRAJ.h - OKRAJ.d) / 2 / V.k; kresli(); }

  // ── zmeny modelu
  const zmenVyplne = fn => S.zmen(m => { const P = vyplnX(x); fn(P); const t = typVModeli(m, x); t.pruty = P; delete t.uzly; });
  function zmazPrut() { const i = vyber.prut; if (i == null) return; vyber = {prut: null, uchop: null}; zmenVyplne(P => { P.splice(i, 1); }); }
  function pridajPrut(A, B) { const W = x.tvar.W, p = {a: koniecZBodu(A, W), b: koniecZBodu(B, W), v: rozmer.v, ...(x.p.typ === 'krov' ? {s: rozmer.s} : {})}; if (!vyplnX(x).some(q => rovnaky(p, q))) zmenVyplne(P => { P.push(p); }); }
  function zrkadli() { const p = vyplnX(x)[vyber.prut]; if (!p) return; const f = k => [1 - k[0], ...k.slice(1)], q = {...p, a: f(p.a), b: f(p.b)}; if (!vyplnX(x).some(r => rovnaky(q, r))) zmenVyplne(P => { P.push(q); }); }
  function zapni(k) { nastroj = k; body = []; pisane = ''; kurzor = null; if (k !== 'vyber') vyber = {prut: null, uchop: null}; if (k === 'prut') rozmer = x.p.typ === 'vaznik' ? {v: x.typ.di} : {v: x.typ.kv, s: x.typ.ks}; obraz.classList.toggle('kresli', k !== 'vyber'); kresliBok(); kresli(); }
  function naIny(n) { const stare = id; id = n; if (!nacitaj()) { id = stare; nacitaj(); return; } vyber = {prut: null, uchop: null}; zapni('vyber'); vsetko(); cely(); }
  function daj(P) {      // bod nástroja
    const a = body[body.length - 1]; pisane = '';
    if (nastroj === 'meranie') body = body.length === 2 ? [P] : [...body, P];
    else if (!a) body = [P]; else if (dlzka(odcitaj(P, a)) >= 1) { pridajPrut(a, P); body = [P]; }
    kresli();
  }
  const bodPodla = ev => { const r = obraz.getBoundingClientRect(), mx = ev.clientX - r.left, my = ev.clientY - r.top, W = x.tvar.W, a = nastroj === 'meranie' && body.length === 2 ? null : body[body.length - 1];
    const v = bodRezu(C, {p: zPx(mx, my), a, obr, mx, my, zamok: ev.shiftKey ? 'x' : ev.ctrlKey ? 'y' : null}); if (!v.druh) v.p = v.p.map(Math.round); if (nastroj === 'prut' && W) v.p = [Math.max(W.S0, Math.min(W.S1, v.p[0])), v.p[1]]; return v; };

  // ── myš
  const kopia = q => JSON.parse(JSON.stringify(q));
  obraz.addEventListener('contextmenu', ev => ev.preventDefault()); obraz.addEventListener('mousedown', ev => { if (ev.button === 1) ev.preventDefault(); });
  obraz.addEventListener('pointerdown', ev => { if (document.activeElement && bok.contains(document.activeElement)) document.activeElement.blur();
    if (ev.button) { const t = performance.now(); if (ev.button === 1) { if (t - stredne < DVOJKLIK_MS) { stredne = 0; return cely(); } stredne = t; } posun = {x: ev.clientX, y: ev.clientY, x0: ev.clientX, y0: ev.clientY, tl: ev.button}; obraz.setPointerCapture(ev.pointerId); return; }
    if (nastroj !== 'vyber') { kurzor = bodPodla(ev); return daj(kurzor.p); }
    // dvojklik na väznicu = jej rez (podľa dvoch stlačení – kresba sa po výbere prekreslí a systémový dvojklik by prvok stratil)
    const {uzol, prut, vaznica} = ev.target.dataset || {}, w = vaznica || (x.p.typ === 'krov' && uzol) || null, cas = performance.now(), dvojity = w && dvoj.w === w && cas - dvoj.cas < DVOJKLIK_MS; dvoj = {w, cas}; if (dvojity) return naIny(w);
    const q = uzol && D().uchopy(x).find(u => u.kluc === uzol); vyber = {prut: !uzol && prut != null ? +prut : null, uchop: uzol && !(q && q.pevny) ? uzol : null};
    if (vyber.uchop) { tah = {q, x0: x, C0: C, sx: ev.clientX, sy: ev.clientY, ciel: null}; obraz.setPointerCapture(ev.pointerId); } kresliBok(); kresli(); });
  obraz.addEventListener('pointermove', ev => { posledny = ev;
    if (posun) { V.s -= (ev.clientX - posun.x) / V.k; V.z += (ev.clientY - posun.y) / V.k; posun.x = ev.clientX; posun.y = ev.clientY; return kresli(); }
    if (tah) { const {q, x0, C0, sx, sy} = tah, chytit = CHYT_PX / V.k, v = polohaUzla({zvisle: C0.zvisle.filter(b => Math.abs(b[0] - q.s) > 1)}, q.s + (ev.clientX - sx) / V.k, chytit), z = q.zvisle ? q.vrch - (ev.clientY - sy) / V.k : null, m = kopia(S.p.model);
      if (Math.hypot(ev.clientX - sx, ev.clientY - sy) < 3 && !tah.ciel) return; if (DRUHY[x0.p.typ].zmena(m, x0, q.kluc, v, z, chytit) && nacitaj(m)) { tah.ciel = [v, z, chytit]; kresli(); } return; }
    if (nastroj !== 'vyber') { kurzor = bodPodla(ev); kresliNahlad(); } });
  const pusti = ev => { if (posun) { const klik = ev.type === 'pointerup' && posun.tl === 2 && Math.hypot(ev.clientX - posun.x0, ev.clientY - posun.y0) < 4; posun = null; if (klik) ukonci(); return; }      // pravé bez posunu ukončí prút, potom nástroj
    if (!tah) return; const {q, x0, ciel} = tah; tah = null; nacitaj(); if (ciel && ev.type === 'pointerup') S.zmen(m => { DRUHY[x0.p.typ].zmena(m, x0, q.kluc, ...ciel); }); else kresli(); };
  obraz.addEventListener('pointerup', pusti); obraz.addEventListener('pointercancel', pusti);
  let pri = null; const priblizenie = (f, px, py) => { const [a, b] = zPx(px, py); V.k = Math.max(K_MIN, Math.min(K_MAX, V.k / f)); const [c, d] = zPx(px, py); V.s += a - c; V.z += b - d; kresli(); };
  const PL = plynule(f => { if (pri) priblizenie(f, ...pri); });
  obraz.addEventListener('wheel', ev => { ev.preventDefault(); const r = obraz.getBoundingClientRect(), d = ev.deltaMode ? 33 : 1, druh = druhKolieska(ev), P = [ev.clientX - r.left, ev.clientY - r.top];
    if (druh === 'posun') { V.s += ev.deltaX * d / V.k; V.z -= ev.deltaY * d / V.k; kresli(); } else if (druh === 'priblizenie') priblizenie(Math.exp(Math.max(-0.5, Math.min(0.5, ev.deltaY * 0.01))), ...P);
    else { pri = P; PL.pridaj(Math.max(-3, Math.min(3, ev.deltaY * d / 100)) * ZAREZ); } }, {passive: false});
  ['pointerdown', 'pointerup', 'wheel', 'dblclick', 'click'].forEach(t => koren.addEventListener(t, ev => ev.stopPropagation(), {passive: true}));      // nič sa nedostane na plochu pod rezom

  // ── klávesy
  function ukonci() { if (body.length) { body = []; pisane = ''; kresli(); } else if (nastroj !== 'vyber') zapni('vyber'); else if (vyber.prut != null || vyber.uchop) { vyber = {prut: null, uchop: null}; kresliBok(); kresli(); } }
  const klavesy = ev => { if ((ev.target.closest && ev.target.closest('input, select, textarea')) || document.querySelector('.ok, .zpn') || ev.metaKey || (ev.ctrlKey && ev.key !== 'Control')) return;
    if (ev.key === 'Escape') return ukonci();
    if (ev.key === 'Delete' || (ev.key === 'Backspace' && nastroj === 'vyber')) { ev.preventDefault(); return zmazPrut(); }
    if ((ev.key === 'Shift' || ev.key === 'Control') && nastroj !== 'vyber' && posledny) { kurzor = bodPodla({clientX: posledny.clientX, clientY: posledny.clientY, shiftKey: ev.key === 'Shift', ctrlKey: ev.key === 'Control'}); return kresliNahlad(); }
    const a = body[body.length - 1]; if (nastroj !== 'prut' || !a) return;
    if (/^[0-9]$/.test(ev.key) || (/^[.,]$/.test(ev.key) && !/[.,]/.test(pisane))) { ev.preventDefault(); pisane += ev.key; return kresliNahlad(); }
    if (ev.key === 'Backspace') { ev.preventDefault(); pisane = pisane.slice(0, -1); return kresliNahlad(); }
    if (ev.key === 'Enter') { ev.preventDefault(); const L = parseFloat(pisane.replace(',', '.')); if (L > 0 && kurzor) daj(plus(a, jednotkovy(odcitaj(kurzor.p, a)), L)); else ukonci(); } };
  document.addEventListener('keydown', klavesy);

  const odhlas = S.naZmenu(() => { if (!nacitaj()) return naZavri(); if (!(vyber.prut < vyplnX(x).length)) vyber.prut = null; vsetko(); });
  const velkost = new ResizeObserver(() => { const r = obraz.getBoundingClientRect(), prvy = V.w <= 1; V.w = r.width; V.h = r.height; if (prvy) cely(); else kresli(); });
  plocha.append(koren); plocha.classList.add('v-reze'); velkost.observe(obraz); vsetko();
  return {zavri() { odhlas(); velkost.disconnect(); PL.zastav(); cancelAnimationFrame(raf); document.removeEventListener('keydown', klavesy); plocha.classList.remove('v-reze'); koren.remove(); naZnacku(null); }};
}
