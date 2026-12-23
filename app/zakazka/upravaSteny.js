// Úprava drevenej steny ako objektu priamo v 3D (23. 12. používateľ: „ako keby to bol sketchup… v 3D viem daj ako upraviť objekt a nech si tam viem pridať prvky, upraviť prvky“): dvojklik na stenu do nej vojde, ostatný model stmavne a dá sa vybrať, posunúť, zmazať a pridať každý jej kus.
//   Klik = kus, dvojklik = všetky rovnakého druhu, bodka vybratého kusu: klik zoberie a ďalší klik položí (alebo sa ťahá), číslo + Enter = posun. Nástroje: stojka, priečnik, diagonála, voľný kus, okno, dvere; náhľad je vždy skutočná stena po zmene.
//   Klik mimo steny alebo Esc = von; dvojklik na inú drevenú stenu ju otvorí. Otáčanie, posun a koliesko fungujú ako vždy. Čo sa dá s kusom spraviť, je spoločné s pohľadom na stenu (rez/stena.js).
// Vlastník: tento súbor; zvonka upravaSteny(plocha, {SC, stav, m3, id, moznosti (okno, dvere), naZnacku(značka | null), naZavri()}) → {zavri()} | null.
import * as THREE from '../vendor/three.module.min.js';
import {h, s, vymen} from '../spolocne/ui.js';
import {ikonaK} from '../spolocne/ikonyK.js';
import {drevaModelu} from '../model/dreva.js';
import {odcitaj, skalar, plus, vObryse, jednotkovy} from '../model/rovina.js';
import {kotySteny} from '../model/kotySteny.js';
import {STENA, NASTROJE_STENY} from '../rez/stena.js';
import {pudorys} from '../rez/pudorys.js';
import {mm, cisloTextom} from '../rez/kresba.js';
import {UCHOP, ZNACKY} from './materialy.js';
import {zamokKlaves, smerZamku} from './vodiace.js';

const M = 0.001, NAD_STENOU = 250, CHYT_PX = 10, DOSAH_PX = 9, DVOJKLIK_MS = 400, NIC = {druh: null, kus: null, cislo: null, uchop: null}, kopia = q => JSON.parse(JSON.stringify(q));
// kde lúč (v osiach steny: po stene, kolmo, hore) prvý raz vojde do dreva d – vzdialenosť po lúči alebo null
export function zasahKusu({o, d: l}, {B, k0, k1}) {
  let naj = null; const daj = t => { if (t > 0 && (naj == null || t < naj)) naj = t; };
  if (Math.abs(l[1]) > 1e-9) for (const k of [k0, k1]) { const t = (k - o[1]) / l[1]; if (vObryse(B, [o[0] + l[0] * t, o[2] + l[2] * t])) daj(t); }
  B.forEach((p, i) => { const q = B[(i + 1) % B.length], e = [q[0] - p[0], q[1] - p[1]], w = [p[0] - o[0], p[1] - o[2]], c = l[0] * e[1] - l[2] * e[0]; if (Math.abs(c) < 1e-9) return; const t = (w[0] * e[1] - w[1] * e[0]) / c, r = (w[0] * l[2] - w[1] * l[0]) / c, k = o[1] + l[1] * t; if (r >= 0 && r <= 1 && k >= k0 && k <= k1) daj(t); });
  return naj;
}

export function upravaSteny(plocha, {SC, stav: S, m3, id: prveId, moznosti, naZnacku, naZavri}) {
  let id = prveId, x = null, steny = [], nastroj = 'vyber', vyber = {...NIC}, body = [], pisane = '', tah = null, nad = null, nadU = null, posledny = null, zamok = null, dvoj = {k: null, cas: 0};      // x = stena, ako je na ploche (aj náhľad), nad = kľúč kusu pod kurzorom, nadU = kľúč úchopu pod kurzorom
  const nacitaj = (m = S.p.model) => { const V = drevaModelu(m.prvky, m.typy, m.podlazia).filter(q => q.p.typ === 'stena' && q.tvar), n = V.find(q => q.p.id === id); if (!n) return false; steny = V; x = n; return true; };
  if (!nacitaj()) return null;

  const G = new THREE.Group(), svg = s('svg', {class: 'us-kresba'}), tip = h('div', {trieda: 'zp-tip', hidden: true}), bok = h('aside', {trieda: 'rp rz-bok', onobnov: () => kresliBok()}), mini = h('div', {trieda: 'rz-dole'}); SC.vrstva.add(G);
  const tl = [['vyber', 'vyber', 'Výber – klik = jeden kus, dvojklik = všetky rovnaké; bodku chyť klikom, polož ďalším klikom'], ...NASTROJE_STENY].map(([k, ik, n, znak]) => h('button', {type: 'button', trieda: znak ? 'rz-druh' : '', title: n, 'aria-label': n.split(' – ')[0], 'data-us-nastroj': k, onclick: () => zapni(nastroj === k ? 'vyber' : k)}, ikonaK(ik), znak ? h('small', {}, znak) : null)), odd = () => h('i', {trieda: 'zd-odd'});
  const lista = h('div', {trieda: 'zd rz-lista'}, h('div', {trieda: 'zd-panel'}, h('div', {trieda: 'zd-g'}, tl[0], odd(), tl.slice(1), odd(), h('button', {type: 'button', title: 'celá stena – pohľad zvonka', 'aria-label': 'celá stena', 'data-us-cely': '', onclick: () => cely()}, ikonaK('celyPohlad')), odd(), h('button', {type: 'button', trieda: 'us-hotovo', title: 'späť do modelu – aj Esc alebo klik mimo steny', 'data-us-hotovo': '', onclick: () => naZavri()}, 'Hotovo'))));
  const koren = h('div', {trieda: 'us'}, svg, tip, mini, bok, lista);

  // ── rovina steny: líc, ktorý vidno; body steny ↔ obrazovka
  const vOsiach = ev => { const {o, d} = SC.luc(ev), e = odcitaj(o, x.p.a); return {o: [skalar(e, x.u), skalar(e, x.n), o[2]], d: [skalar(d, x.u), skalar(d, x.n), d[2]]}; }, stredPlochy = () => { const r = plocha.getBoundingClientRect(); return {clientX: r.left + r.width / 2, clientY: r.top + r.height / 2}; };
  const lic = () => (vOsiach(stredPlochy()).o[1] >= 0 ? 1 : -1) * x.typ.h / 2, naRovine = (ev, k = lic()) => { const {o, d} = vOsiach(ev), t = Math.abs(d[1]) > 1e-3 ? (k - o[1]) / d[1] : -1; return t > 0 ? [o[0] + d[0] * t, o[2] + d[2] * t] : null; };
  const svet = ([a, z], k = lic()) => { const p = plus(plus(x.p.a, x.u, a), x.n, k); return new THREE.Vector3(p[0] * M, p[1] * M, z * M); }, px = (b, k) => SC.naObrazovku(svet(b, k)), dosah = ([a, z]) => { const p = px([a, z]), d = Math.max(...[[a + 100, z], [a, z + 100]].map(b => { const q = px(b); return Math.hypot(q[0] - p[0], q[1] - p[1]); })); return CHYT_PX * 100 / Math.max(0.5, d); };
  const vStene = b => b && b[0] >= x.tvar.S[0] - 50 && b[0] <= x.tvar.S[1] + 50 && b[1] >= x.tvar.z0 - 50 && b[1] <= x.tvar.vrch + 50;

  // ── čo je pod kurzorom: drevo steny, inak okno a dvere v poli otvoru
  function kusPod(ev) { const L = vOsiach(ev); let naj = null; for (const d of x.dreva) { const t = zasahKusu(L, d); if (t != null && (!naj || t < naj.t)) naj = {t, druh: STENA.druhDreva(d), kus: d.kluc}; }
    for (const o of x.p.otvory || []) { const t = zasahKusu(L, {B: [[o.s, x.tvar.z0 + o.p], [o.s + o.w, x.tvar.z0 + o.p], [o.s + o.w, x.tvar.z0 + o.p + o.h], [o.s, x.tvar.z0 + o.p + o.h]], k0: -1, k1: 1}); if (t != null && (!naj || t < naj.t)) naj = {t, druh: 'otvor', kus: o.id}; } return naj; }
  function uchopPod(ev) { const r = plocha.getBoundingClientRect(), mx = ev.clientX - r.left, my = ev.clientY - r.top; let naj = DOSAH_PX, out = null; for (const q of STENA.uchopy(x, vyber)) { const [a, b] = px([q.s, q.z]), d = Math.hypot(a - mx, b - my); if (d < naj) { naj = d; out = q; } } return out; }
  const vybrate = () => new Set(!vyber.druh ? [] : x.dreva.filter(d => STENA.druhDreva(d) === vyber.druh && (!vyber.kus || d.kluc === vyber.kus) && (!vyber.cislo || STENA.cislo(d, steny) === vyber.cislo)).map(d => d.kluc)), stavKusov = () => { const V = vybrate(), n = nad; return d => V.has(d.kluc) ? 'vyber' : d.kluc === n ? 'nad' : null; };
  const ukaz = (prvky = null) => m3.uprav({id, stav: stavKusov()}, prvky);

  // ── kresba navrchu: úchopy, značka prichytenia, kóty a popis pri kurzore
  const bodky = (L, mat) => { if (!L.length) return; const o = new THREE.Points(new THREE.BufferGeometry().setFromPoints(L.map(b => svet(b))), mat); o.renderOrder = 1000; o.layers.set(1); G.add(o); };
  function kota(A, B) { const [p, q] = [px(A), px(B)], L = Math.hypot(q[0] - p[0], q[1] - p[1]); if (L < 14) return null; const e = jednotkovy(odcitaj(q, p)); let u = Math.atan2(e[1], e[0]) * 180 / Math.PI; if (u > 90) u -= 180; else if (u <= -90) u += 180; const c = ([a, b]) => `M${a - e[1] * 5} ${b + e[0] * 5}L${a + e[1] * 5} ${b - e[0] * 5}`, t = s('text', {x: 0, y: -6}); t.textContent = mm(Math.hypot(B[0] - A[0], B[1] - A[1]));
    return s('g', {class: 'rz-kota'}, s('path', {d: `M${p}L${q}${c(p)}${c(q)}`}), L > 34 ? s('g', {transform: `translate(${(p[0] + q[0]) / 2} ${(p[1] + q[1]) / 2}) rotate(${u})`}, t) : null); }
  let N = null;      // návrh nástroja pri kurzore
  const naBody = q => [q.s, q.z]; let strana = 0;      // strana = na ktorom líci bodky sú (pri otočení na druhú stranu sa prenesú)
  function navrchu() {
    G.children.forEach(o => o.geometry.dispose()); G.clear(); strana = Math.sign(lic()); const U = nastroj === 'vyber' ? STENA.uchopy(x, vyber) : []; bodky(U.filter(q => q.tichy && q.kluc !== nadU).map(naBody), UCHOP.stred); bodky(U.filter(q => !q.tichy && q.kluc !== nadU).map(naBody), UCHOP.bod); bodky(U.filter(q => q.kluc === nadU).map(naBody), UCHOP.nad); bodky(body, UCHOP.bod);
    const z = tah ? tah.znak : N && N.znak; if (z && z.druh && ZNACKY[z.druh]) bodky([z.p], ZNACKY[z.druh]); popisky(); SC.kresli();
  }
  // osové kóty, kóty nástroja a popis pri kurzore – idú s obrazom po každom prekreslení
  function popisky() {
    const osi = nastroj === 'vyber' ? [x.tvar.S[0], ...kotySteny(x).osi, x.tvar.S[1]] : [], zOsi = x.tvar.vrch + NAD_STENOU;      // osové vzdialenosti nad stenou – menia sa aj počas ťahania
    svg.replaceChildren(...osi.slice(1).map((v, i) => kota([osi[i], zOsi], [v, zOsi])).filter(Boolean), ...(N && !N.chyba && !N.bod ? [...N.koty.map(([a, b]) => kota([a, N.kotyZ], [b, N.kotyZ])), N.zvislo ? kota([N.zvislo[2], N.zvislo[0]], [N.zvislo[2], N.zvislo[1]]) : null] : []).filter(Boolean));
    const t = pisane ? cisloTextom(!tah && STENA.nastroje[nastroj], pisane) : tah ? tah.ciel && ((STENA.popis(x, tah.q) || '') + (tah.znak && tah.znak.popis ? ' · ' + tah.znak.popis : '')) : N && (N.chyba || N.popis); tip.hidden = !t || !posledny; if (tip.hidden) return; const r = plocha.getBoundingClientRect(); tip.textContent = t; tip.style.left = Math.min(posledny.clientX - r.left + 18, r.width - tip.offsetWidth - 8) + 'px'; tip.style.top = posledny.clientY - r.top + 16 + 'px';
  }
  function kresliBok() { tl.forEach(b => b.classList.toggle('on', b.dataset.usNastroj === nastroj)); if (bok.contains(document.activeElement) && document.activeElement.tagName === 'INPUT' && document.activeElement.type !== 'checkbox') return;
    vymen(bok, STENA.panel({S, x, vyber, vsetky: steny, nastroj, moznosti, v3d: true, obnov: () => { kresliBok(); nahladNastroja(); }, cely, zmaz, zvol: v => { vyber = {...NIC, ...v}; vsetko(); }})); }
  const vsetko = () => { naZnacku(x.znacka); ukaz(); vymen(mini, pudorys(S.p.model, steny, id, naInu)); kresliBok(); navrchu(); };
  // zvonka, mierne zboku a zhora
  function cely() { const [a, b] = x.tvar.S, von = x.n.map(v => v * x.von), z = Math.atan2(von[1], von[0]); SC.domov(new THREE.Box3().setFromPoints([svet([a, x.tvar.z0]), svet([b, x.tvar.vrch])]), [z - 0.35, 0.22]); navrchu(); }

  // ── nástroje: náhľad = stena po zmene
  const navrh = (b, L = null) => STENA.nastroje[nastroj].navrh({m: S.p.model, x, o: moznosti[nastroj], V: {zn: lic() > 0 ? -1 : 1}, dosah: dosah(b), body, zamok}, b, L), cislo = () => { const L = parseFloat(pisane.replace(',', '.')); return L >= 0 ? L : null; };
  function nahladNastroja() { if (nastroj === 'vyber') return; const b = posledny && naRovine(posledny); N = b ? navrh(b) : null; if (N && N.zmen) { const m = kopia(S.p.model), v = N.zmen(m), bolo = new Set((x.p.k || []).map(k => k.id)); nad = v && v.kus; m3.uprav({id, stav: d => d.kluc === nad || d.vlastny && !bolo.has(d.vlastny) ? 'vyber' : null}, m.prvky); }      // zvýraznené je všetko, čo pribudne
    else { nad = null; ukaz(); } navrchu(); }
  function vloz(b, L) { const R = navrh(b, L); pisane = ''; if (R.chyba) { N = R; return navrchu(); } if (R.bod) { body = [...body, R.bod]; return nahladNastroja(); } body = []; let v = null; S.zmen(m => { v = R.zmen(m); }); vyber = {...NIC, ...v}; N = null; nad = null; vsetko(); }
  function zapni(k) { nastroj = k; body = []; pisane = ''; N = null; nad = null; tah = null; nacitaj(); if (k !== 'vyber') vyber = {...NIC}; vsetko(); }
  function naInu(n) { const stare = id; id = n; if (!nacitaj()) { id = stare; nacitaj(); return; } zapni('vyber'); }
  function zmaz() { const v = vyber; vyber = {...NIC}; nad = null; if (v.druh) S.zmen(m => { if (v.kus) STENA.zmaz(m, x, v); else for (const k of [...new Set(x.dreva.filter(d => STENA.druhDreva(d) === v.druh && (!v.cislo || STENA.cislo(d, steny) === v.cislo)).map(d => d.kluc))]) STENA.zmaz(m, x, {druh: v.druh, kus: k}); }); }

  // ── bodka v ruke
  function vezmi(q) { vyber = {...(q.vyber ? {...NIC, ...q.vyber} : vyber), uchop: q.kluc}; tah = {q, x0: x, ciel: null, znak: null}; nadU = q.kluc; pisane = ''; navrchu(); }
  function skus(a, b, chytit) { const m = kopia(S.p.model), v = STENA.zmena(m, tah.x0, tah.q, a, b, chytit); if (v === false) return false; const V = vybrate(); if (!nacitaj(m)) return false; tah.ciel = [a, b, chytit]; if (typeof v === 'string') V.add(v); m3.uprav({id, stav: d => V.has(d.kluc) ? 'vyber' : null}, m.prvky); return true; }
  function tahaj(ev) { const b = naRovine(ev); if (!b) return; const os = smerZamku(zamokKlaves(ev), b[0] - tah.q.s, tah.q.volny ? b[1] - tah.q.z : 0); if (os === 'x') b[1] = tah.q.z; else if (os) b[0] = tah.q.s; const C = STENA.prichyt(tah.x0, tah.q, b, dosah(b)); tah.znak = C; skus(C.p[0], C.p[1], 1); navrchu(); }
  function poloz() { const {q, x0, ciel} = tah; tah = null; pisane = ''; nadU = null; nacitaj(); if (!ciel) { ukaz(); return navrchu(); } const V0 = vyber; let v = null; S.zmen(m => { v = STENA.zmena(m, x0, q, ...ciel); }); if (typeof v === 'string') vyber = {...V0, kus: v, uchop: null}; vsetko(); }
  function zrusTah() { tah = null; pisane = ''; nadU = null; nacitaj(); ukaz(); navrchu(); }

  // ── myš: ľavé tlačidlo patrí stene, ostatné scéne
  const vrat = SC.prevezmi({
    stlacenie: ev => nastroj === 'vyber' && !tah && !ev.ctrlKey && !ev.metaKey && uchopPod(ev) ? 'tahaj' : null,
    tahanie: (st, ev) => { if (st === 'zaciatok') { const q = uchopPod(ev); if (q) vezmi(q); } else if (tah) { if (st === 'zrus') zrusTah(); else { tahaj(ev); poloz(); } } },
    pohyb: ev => { posledny = ev; if (tah) return tahaj(ev); if (nastroj !== 'vyber') return nahladNastroja(); const q = uchopPod(ev), k = q ? null : kusPod(ev), n = k && k.druh !== 'otvor' ? k.kus : null, u = q ? q.kluc : null; if (n === nad && u === nadU) return; nad = n; nadU = u; ukaz(); navrchu(); },
    klik: ev => { posledny = ev; if (document.activeElement && bok.contains(document.activeElement)) document.activeElement.blur(); if (nastroj !== 'vyber') { const b = naRovine(ev); return b && vloz(b, null); } if (tah) { tahaj(ev); return poloz(); } const q = uchopPod(ev); if (q) return vezmi(q);
      const k = kusPod(ev), cas = performance.now(), kl = k && k.druh + k.kus, dvojity = kl && dvoj.k === kl && cas - dvoj.cas < DVOJKLIK_MS; dvoj = {k: kl, cas}; if (k) { vyber = dvojity ? {...NIC, druh: k.druh} : {...NIC, druh: k.druh, kus: k.kus}; return vsetko(); }
      if (vyber.druh) { vyber = {...NIC}; return vsetko(); } if (vStene(naRovine(ev))) return; const Z = SC.zasahy(ev, m3.objekty()).map(z => z.object.userData.id).find(i => steny.some(w => w.p.id === i)); if (!Z) return naZavri(); const ina = 'stena' + Z; if (ina === predosla.k && cas - predosla.cas < DVOJKLIK_MS) return naInu(Z); predosla = {k: ina, cas}; },
    pravyKlik: () => ukonci(true),
  }); let predosla = {k: null, cas: 0};      // prvý klik na inú stenu – druhý ju otvorí

  // ── klávesy
  function ukonci(mys = false) { if (tah) return zrusTah(); if (body.length || pisane) { body = []; pisane = ''; return nahladNastroja(); } if (nastroj !== 'vyber') return zapni('vyber'); if (vyber.druh) { vyber = {...NIC}; return vsetko(); } if (!mys) naZavri(); }      // Esc: rozkreslené → nástroj → výber → von
  const naZamok = () => { if (tah && posledny) tahaj({clientX: posledny.clientX, clientY: posledny.clientY, shiftKey: zamok === 'x', ctrlKey: zamok === 'y'}); else if (nastroj !== 'vyber') nahladNastroja(); };      // Shift / Ctrl, keď myš stojí
  const klavesy = ev => { if ((ev.target.closest && ev.target.closest('input, select, textarea')) || document.querySelector('.ok, .zpn') || ev.metaKey || (ev.ctrlKey && ev.key !== 'Control')) return;
    if (ev.key === 'Escape') { ev.preventDefault(); return ukonci(); } if (ev.key === 'Shift' || ev.key === 'Control') { zamok = ev.key === 'Shift' ? 'x' : 'y'; naZamok(); return; }
    if (!tah && nastroj === 'vyber') { if ((ev.key === 'Delete' || ev.key === 'Backspace') && vyber.druh) { ev.preventDefault(); zmaz(); } return; }
    if (ev.key === 'Tab' && !tah && STENA.nastroje[nastroj].tab) { ev.preventDefault(); STENA.nastroje[nastroj].tab(); kresliBok(); return nahladNastroja(); } if (/^[0-9]$/.test(ev.key) || (/^[.,]$/.test(ev.key) && !/[.,]/.test(pisane))) { ev.preventDefault(); pisane += ev.key; return navrchu(); } if (ev.key === 'Backspace') { ev.preventDefault(); pisane = pisane.slice(0, -1); return navrchu(); }
    if (ev.key === 'Enter') { ev.preventDefault(); const L = cislo(); if (tah) { const c = tah.ciel || [tah.q.s + 1, tah.q.z], e = jednotkovy([c[0] - tah.q.s, c[1] - tah.q.z]); if (!(L > 0) || skus(tah.q.s + e[0] * L, tah.q.z + e[1] * L, 0)) poloz(); return; } const b = posledny && naRovine(posledny); if (b && pisane) vloz(b, L); else ukonci(); } };
  const pustene = ev => { if (ev.key === 'Shift' || ev.key === 'Control') { zamok = null; naZamok(); } }; document.addEventListener('keydown', klavesy); document.addEventListener('keyup', pustene);
  const odhlas = S.naZmenu(() => { tah = null; if (!nacitaj()) return naZavri(); if (vyber.kus && vyber.druh !== 'otvor' && !x.dreva.some(d => d.kluc === vyber.kus) || vyber.druh === 'otvor' && vyber.kus && !(x.p.otvory || []).some(o => o.id === vyber.kus)) vyber = {...NIC}; vsetko(); }), odhlasP = SC.naKreslenie(() => { if (Math.sign(lic()) !== strana) navrchu(); else popisky(); });
  plocha.append(koren); plocha.classList.add('v-uprave'); SC.sustred(true); vsetko();
  return {zavri() { odhlas(); odhlasP(); vrat(); document.removeEventListener('keydown', klavesy); document.removeEventListener('keyup', pustene); G.children.forEach(o => o.geometry.dispose()); G.removeFromParent(); m3.uprav(null); SC.sustred(false); plocha.classList.remove('v-uprave'); koren.remove(); naZnacku(null); }};
}
