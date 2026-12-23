// Kreslenie na list: kóta (reťaz), výšková kóta, text, popis so šípkou, čiara, obdĺžnik, kruh, šrafa a detail. Náhľad je ten istý list s prvkom navyše – čo vidno, to sa uloží.
//   Prvý bod v pohľade = prvok patrí k pohľadu (chytá sa na jeho body, meria mm modelu, ide s ním pri posune aj zmene mierky); mimo pohľadov = kresba na papieri. Kóta a detail sú len na pohľade (nie na 3D).
//   Číslo + Enter = presná dĺžka, Shift vodorovne, Ctrl zvislo, Tab smer kóty, Enter ukončí čiaru a šrafu, Esc krok späť.
// Vlastník: tento súbor; zvonka NASTROJE ([kľúč, ikona, názov, návod]), kresli(A, pisanie) → {zapni(k), pohyb(ev), klik(ev), klaves(ev) → true (spracované), ukonci() → true (niečo sa zrušilo), znacky() → prvky náhľadu, tip() → text pri kurzore, bodka()}.
import {tvarKresby, smerKoty} from '../model/kresba.js';
import {osKoty} from '../model/kresbaTvary.js';
import {vlozBod, vyrovnaj, uroven, rad, odstup} from '../model/koty.js';
import {odcitaj, plus, skalar, jednotkovy, dlzka} from '../model/rovina.js';
import {chyt} from '../zakazka/prichytenie.js';
import {znackaRezu} from '../rez/kresba.js';
import {s} from '../spolocne/ui.js';
import {noveId, PREDVOLENE} from '../model/vykresy/udaje.js';
import {PAPIER} from '../model/vykresy/kresbaListu.js';
import {cieleBodov, klucBodu, kVrcholu} from '../model/vykresy/body.js';
import {naPapier, zPapiera} from '../model/vykresy/pohlad.js';
import {ramListu} from '../model/vykresy/peciatka.js';
import {DETAIL} from './akcie.js';

const PX = 10, VSETKO = {koncove: true, stredy: true, priesecnik: true, kolmo: true, hrany: true}, KROKY = {obdlznik: 2, kruh: 2, popis: 2, text: 1, vyska: 1, detail: 2}, mm = v => Math.round(v).toLocaleString('sk-SK');
export const NASTROJE = [['kota', 'kota', 'Kóta', 'dva body v pohľade a poloha; ďalšie body = reťaz; Tab = smer; Esc ukončí'], ['vyska', 'vyska', 'Výšková kóta', 'klikni na bod v pohľade'], ['text', 'text', 'Text', 'bod, napíš text a Enter'], ['popis', 'popis', 'Popis', 'šípka, koleno, napíš text a Enter'],
  ['ciara', 'ciara', 'Čiara', 'klikaj body; Enter ukončí; číslo + Enter = dĺžka'], ['obdlznik', 'obdlznik', 'Obdĺžnik', 'dva protiľahlé rohy'], ['kruh', 'kruh', 'Kruh', 'stred a bod na obvode; číslo + Enter = polomer'], ['srafa', 'srafa', 'Šrafa', 'klikaj obrys; klik na prvý bod alebo Enter = hotovo']];

export function kresli(A, pisanie) {
  let k = 'vyber', body = [], R = null, kurzor = null, znak = null, vod = [], pisane = '', posledny = null, retaz = [], smerRucne = null, zamok = null, ciele = null;      // R = pohľad alebo papier, na ktorom sa kreslí; retaz = id kót práve kreslenej reťaze
  const naPohlade = () => R && R !== PAPIER, G = () => naPohlade() ? A.G(R) : null, reset = () => { body = []; R = null; kurzor = null; znak = null; vod = []; pisane = ''; retaz = []; smerRucne = null; ciele = null; };
  // na čo sa v rovine R chytá: body pohľadu, na papieri rám listu, okraje pohľadov a tabuliek
  function cieleRoviny() {
    if (ciele && ciele.R === R && ciele.v === A.verzia()) return ciele.C; let C; if (naPohlade()) C = cieleBodov(A.G(R), R); else { C = {body: [], hrany: [], kruhy: []}; const daj = ([a, b, c, d]) => { const V = [[a, b], [c, b], [c, d], [a, d]].map(q => zPapiera(PAPIER, q)); V.forEach((P, i) => { const Q = V[(i + 1) % 4]; C.body.push([...P, 0, 'koncove'], [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2, 0, 'stredy']); C.hrany.push([P, Q, 0]); }); }; daj(ramListu(A.l())); for (const w of A.vrstvy()) if (['pohlad', 'tabulka', 'peciatka'].includes(w.typ)) daj(w.ram); }
    for (const p of A.l().prvky) if (p.body && (p.pd || null) === (naPohlade() ? R.id : null) && (p.typ === 'ciara' || p.typ === 'srafa')) p.body.forEach((q, i) => { C.body.push([...q, 0, 'koncove']); if (i) C.hrany.push([p.body[i - 1], q, 0]); });
    ciele = {R, v: A.verzia(), C}; return C;
  }
  // voľný bod: v pohľade na celé mm modelu, na papieri na desatiny mm; chytený bod ostáva presný
  const naCele = q => { const d = naPohlade() ? 1 : PAPIER.m / 10; return q.map(v => Math.round(v / d) * d); };
  const obr = q => A.naPx(naPapier(R, q)), potrebujePohlad = () => k === 'kota' || k === 'detail' || k === 'vyska';
  function rovina(px, py) { const v = A.pohladPod(px, py); return v && v.druh !== '3d' ? v : potrebujePohlad() ? null : PAPIER; }
  function bod(ev) {      // bod v rovine R pod kurzorom s prichytením
    const [mx, my] = A.px(ev), p = zPapiera(R, A.zPx(mx, my)), a = body[body.length - 1] || null; znak = null; vod = [];
    const kp = polohaKoty(p); if (kp) { const {n, c} = osKoty(kp), X = q => plus(p, n, q - c), U = uroven(A.l().prvky.filter(q => q.typ === 'kota' && q.pd === R.id), kp, PREDVOLENE.rozKot * R.m, q => { const [x, y] = obr(X(q)); return Math.hypot(x - mx, y - my); }, PX); if (U) { znak = U.zdroj ? 'vodiace' : null; const Y = X(U.c); if (U.zdroj) vod = [[U.zdroj, Y]]; return Y; } return p; }
    const C = cieleRoviny(), blizke = blizkeHrany(C, mx, my), ch = chyt({...C, body: C.body.concat(blizke)}, {p, a, typy: VSETKO, obr, mx, my, px: PX}); let q = ch ? ch.p : naCele(p); if (ch) { znak = ch.druh; vod = ch.vod; const V = znak === 'koncove' || !naPohlade() ? null : kVrcholu(C, q); if (V) { q = [V[0], V[1]]; znak = 'koncove'; } }
    const z = zamok || (ev.shiftKey ? 'x' : ev.ctrlKey ? 'y' : null); if (a && z && k !== 'kota') { const Z = ch ? q : null; q = z === 'x' ? [q[0], a[1]] : [a[0], q[1]]; znak = Z ? 'vodiace' : null; vod = Z ? [[Z, q]] : []; } return q;
  }
  // priesečníky hrán pri kurzore (počítajú sa len tie, ktoré sú na dosah)
  function blizkeHrany(C, mx, my) { const N = C.hrany.filter(([P, Q]) => { const a = obr(P), b = obr(Q), e = [b[0] - a[0], b[1] - a[1]], L2 = e[0] * e[0] + e[1] * e[1] || 1, t = Math.max(0, Math.min(1, ((mx - a[0]) * e[0] + (my - a[1]) * e[1]) / L2)); return Math.hypot(mx - a[0] - e[0] * t, my - a[1] - e[1] * t) < PX; }).slice(0, 40), out = [];
    N.forEach(([P, Q], i) => N.slice(i + 1).forEach(([S, T]) => { const e = odcitaj(Q, P), f = odcitaj(T, S), d = e[0] * f[1] - e[1] * f[0]; if (Math.abs(d) < 1e-6) return; const g = odcitaj(S, P), t = (g[0] * f[1] - g[1] * f[0]) / d, u = (g[0] * e[1] - g[1] * e[0]) / d; if (t > 0.001 && t < 0.999 && u > 0.001 && u < 0.999) out.push([P[0] + e[0] * t, P[1] + e[1] * t, 0, 'priesecnik']); })); return out; }

  // ── kóta: 2 body → poloha → ďalšie body predlžujú reťaz (výpočty model/koty.js)
  function polohaKoty(K) { if (k !== 'kota' || retaz.length || body.length !== 2) return null; const p = tvarKresby('kota', body, K); p.smer = smerRucne || smerKoty(body[0], body[1], K, PREDVOLENE.rozKot * R.m); return p; }
  const styl = t => Object.assign(t, A.volby.styl);
  const kluce = (p, g) => { p.kl = [klucBodu(g, p.body[0]), klucBodu(g, p.body[1]), null]; };
  function pridajKotu(l, K) { const id = noveId(l.prvky, 'k'), nova = polohaKoty(K); if (nova) { l.prvky.push(vyrovnaj(Object.assign({id, pd: R.id}, styl(nova)))); } else if (!vlozBod(l.prvky, retaz, K, id)) return null; const g = G(); for (const p of l.prvky) if (p.id === id || retaz.includes(p.id)) kluce(p, g); return id; }

  const pd = () => naPohlade() ? R.id : null;
  // prvok z bodov a kurzora (náhľad aj výsledok)
  function prvok(B, K, t = 'Text') {
    if (k === 'vyska') { const v = R.druh === 'prvok' ? K[1] : A.Z().pd(R.pd).z; return styl({typ: 'vyska', body: [K], v: Math.round(v)}); }
    const p = tvarKresby(k, B, K, t); if (!p) return null; if (p.typ === 'srafa') Object.assign(p, A.volby.srafa); if (p.typ === 'text') p.u = 0; return styl(p);
  }
  const ulozPrvok = p => { const q = {...p, pd: pd()}, g = G(); if (g && (p.typ === 'popis' || p.typ === 'vyska' || p.typ === 'text')) q.kl = [klucBodu(g, q.body[0])]; let id; A.zmen(l => { id = noveId(l.prvky, 'k'); l.prvky.push({id, ...q}); }); return id; };
  function hotovo(p) { if (p) ulozPrvok(p); const kk = k; reset(); k = kk; obnov(); }
  function daj(K) {
    pisane = '';
    if (k === 'kota') { if (retaz.length || body.length === 2) { let id = null; const dalej = retaz.length ? K : body[1]; A.zmen(l => { id = pridajKotu(l, K); }); if (id) { retaz.push(id); smerRucne = null; body = [dalej]; } return obnov(); } if (body.length && dlzka(odcitaj(K, body[0])) < 1) return; body.push(K); return obnov(); }
    if (k === 'detail') { if (!body.length) { body = [K]; return obnov(); } const v = R, o = A.volby.detail, a = body[0], r = o === 'kruh' ? dlzka(odcitaj(K, a)) : 0, c = o === 'kruh' ? [a[0] - r, a[1] - r, a[0] + r, a[1] + r] : [Math.min(a[0], K[0]), Math.min(a[1], K[1]), Math.max(a[0], K[0]), Math.max(a[1], K[1])]; if (Math.min(c[2] - c[0], c[3] - c[1]) / v.m < DETAIL.najmensi) return; reset(); A.zapni('vyber'); return A.akcie.vlozDetail(v, c, o === 'kruh'); }
    if (body.length && dlzka(odcitaj(K, body[body.length - 1])) < 1) return;
    const n = KROKY[k]; if (n === body.length + 1) { if (k !== 'text' && k !== 'popis') return hotovo(prvok(body, K)); const B = body.slice(); body.push(K); obnov(); return pisanie.otvor(t => styl(tvarKresby(k, B, K, t)), R, '', t => { if (t) hotovo(prvok(B, K, t)); else { reset(); obnov(); } }); }
    if (body.length > (k === 'srafa' ? 2 : 1) && dlzka(odcitaj(K, body[0])) < 1) return hotovo(k === 'srafa' ? prvok(body.slice(0, -1), body[body.length - 1]) : styl({typ: 'ciara', body: body.slice(), zavreta: true}));
    body.push(K); obnov();
  }
  const ukonciTah = () => { if (k === 'ciara' && body.length > 1) { hotovo(styl({typ: 'ciara', body: body.slice(), zavreta: false})); return true; } if (k === 'srafa' && body.length > 2) { hotovo(prvok(body.slice(0, -1), body[body.length - 1])); return true; } return false; };
  // náhľad = list s rozkresleným prvkom
  function obnov() {
    if (k === 'vyber' || !R || !kurzor || pisanie.otvorene()) { if (!pisanie.otvorene()) A.nahlad(null); return; }
    if (k === 'kota') { if (!retaz.length && body.length < 2) return A.nahlad(body.length ? l => l.prvky.push(styl({id: 'k0', typ: 'ciara', body: [body[0], kurzor], zavreta: false, pd: R.id, hrubka: null})) : null); return A.nahlad(l => { pridajKotu(l, kurzor); }); }
    if (k === 'detail') { if (!body.length) return A.nahlad(null); const a = body[0]; return A.nahlad(l => l.prvky.push({...styl(A.volby.detail === 'kruh' ? {typ: 'kruh', s: a, r: Math.max(1, dlzka(odcitaj(kurzor, a)))} : tvarKresby('obdlznik', [a], kurzor)), id: 'k0', pd: R.id})); }
    const p = prvok(body, kurzor); A.nahlad(p && (p.typ !== 'kruh' || p.r >= 1) ? l => l.prvky.push({...p, id: 'k0', pd: pd()}) : null);
  }
  return {
    zapni(n) { pisanie.zavri(); k = n; reset(); obnov(); }, pokracuj(p) { k = 'kota'; reset(); R = A.prvok(p.pd); retaz = rad(A.l().prvky, p.id); body = [p.body[1].slice()]; obnov(); },
    pohyb(ev) { posledny = ev; if (pisanie.otvorene()) return; if (retaz.length && !A.l().prvky.some(p => retaz.includes(p.id))) reset(); if (!body.length && !retaz.length) R = rovina(...A.px(ev)); kurzor = R ? bod(ev) : null; obnov(); },
    klik(ev) { if (pisanie.otvorene()) return pisanie.potvrd(); if (!body.length && !retaz.length) R = rovina(...A.px(ev)); if (!R) return; kurzor = bod(ev); daj(kurzor); },
    klaves(ev) {
      if (k === 'vyber') return false; if ((ev.key === 'Shift' || ev.key === 'Control') && posledny) { zamok = ev.key === 'Shift' ? 'x' : 'y'; if (R) { kurzor = bod(posledny); obnov(); } return true; }
      if (ev.key === 'Tab' && k === 'kota' && body.length === 2 && kurzor) { const T = ['h', 'v', 'z'], p = polohaKoty(kurzor); smerRucne = T[(T.indexOf(p.smer) + 1) % 3]; if (posledny) kurzor = bod(posledny); obnov(); return true; }
      if (ev.key === 'Tab' && k === 'detail') { A.volby.detail = A.volby.detail === 'kruh' ? 'obdlznik' : 'kruh'; A.ozvi(); obnov(); return true; }
      if (body.length && (/^[0-9]$/.test(ev.key) || (/^[.,]$/.test(ev.key) && !/[.,]/.test(pisane)))) { pisane += ev.key; return true; } if (ev.key === 'Backspace' && pisane) { pisane = pisane.slice(0, -1); return true; }
      if (ev.key === 'Enter') { const L = parseFloat(pisane.replace(',', '.')) * (naPohlade() ? 1 : R === PAPIER ? PAPIER.m : 1), a = body[body.length - 1]; if (L > 0 && a && kurzor) { if (k === 'kota' && body.length === 2 && !retaz.length) { const p = polohaKoty(kurzor), {n, c} = osKoty(p), T = [0, 1].map(i => skalar(body[i], n)), ur = c >= (T[0] + T[1]) / 2 ? Math.max(...T) + L : Math.min(...T) - L; daj(plus(kurzor, n, ur - c)); } else daj(plus(a, jednotkovy(odcitaj(kurzor, a)), L)); } else ukonciTah(); return true; }
      return false;
    },
    pustene(ev) { if ((ev.key === 'Shift' || ev.key === 'Control') && zamok) { zamok = null; if (posledny && R && k !== 'vyber') { kurzor = bod(posledny); obnov(); } } },
    ukonci() { if (pisanie.otvorene()) { pisanie.zavri(); reset(); obnov(); return true; } if (ukonciTah()) return true; if (body.length || retaz.length) { const kk = k; reset(); k = kk; obnov(); return true; } return false; },
    znacky() { if (!R || !kurzor || k === 'vyber') return []; const q = b => obr(b).map(v => v.toFixed(1)).join(' '); return [...vod.map(([a, b]) => s('path', {d: `M${q(a)}L${q(b)}`, class: 'vk-vod'})), ...(retaz.length ? [] : body.map(b => s('circle', {cx: obr(b)[0], cy: obr(b)[1], r: 3, class: 'vk-bod'}))), znak ? znackaRezu(znak, obr(kurzor)) : null].filter(Boolean); },
    tip() { if (k === 'vyber' || pisanie.otvorene()) return ''; if (!R) return potrebujePohlad() ? 'klikni do pohľadu' : ''; if (!kurzor || !body.length) return ''; if (pisane) return pisane + ' mm'; const a = body[body.length - 1], j = R === PAPIER ? 1 / PAPIER.m : 1;
      if (k === 'kota' && body.length === 2 && !retaz.length) return mm(odstup(polohaKoty(kurzor)) / R.m) + ' mm od obrysu'; if (k === 'detail' || k === 'text') return ''; const L = dlzka(odcitaj(kurzor, a)) * j; return (j === 1 ? mm(L) : (Math.round(L * 10) / 10).toLocaleString('sk-SK')) + ' mm'; },
  };
}
