// Kreslenie na list: kóta (reťaz), výšková kóta, text, popis so šípkou, čiara, obdĺžnik, kruh, šrafa a detail. Náhľad je ten istý list s prvkom navyše – čo vidno, to sa uloží.
//   Prvý bod v pohľade = prvok patrí k pohľadu (chytá sa na jeho body, meria mm modelu, ide s ním pri posune aj zmene mierky); mimo pohľadov = kresba na papieri. Kóta a detail sú len na pohľade (nie na 3D).
//   Číslo + Enter = presná dĺžka (obdĺžnik: šírka, Tab, výška), Shift = rovno v smere kurzora, Tab smer kóty, klik na prvý bod čiaru uzavrie, Enter alebo Esc ju ukončí, Ctrl + Z vráti posledný bod.
// Vlastník: tento súbor; zvonka NASTROJE ([kľúč, názov, návod]), kresli(A, pisanie, chytanie) → {zapni(k), pohyb(ev), klik(ev), klaves(ev) → true (spracované), ukonci() → true (niečo sa zrušilo), krokSpat() → true (vrátil sa bod), znacky() → prvky náhľadu, tip() → text pri kurzore, bodka()}.
import {tvarKresby, smerKoty, jeUzavreta} from '../model/kresba.js';
import {osKoty} from '../model/kresbaTvary.js';
import {vlozBod, vyrovnaj, rad, odstup} from '../model/koty.js';
import {odcitaj, plus, skalar, jednotkovy, dlzka} from '../model/rovina.js';
import {znackaRezu} from '../rez/kresba.js';
import {s} from '../spolocne/ui.js';
import {stopa, zamokKlaves} from '../zakazka/vodiace.js';
import {noveId, PREDVOLENE} from '../model/vykresy/udaje.js';
import {PAPIER} from '../model/vykresy/kresbaListu.js';
import {kluceKresby} from '../model/vykresy/body.js';
import {popisMerania} from '../prvky/meranie.js';
import {zPapiera} from '../model/vykresy/pohlad.js';
import {oblasti} from '../model/oblast.js';
import {hraniceListu} from '../model/vykresy/oblastListu.js';
import {DETAIL} from './akcie.js';
import {castiPod, novyPopis} from '../model/vykresy/popisyListu.js';
import {CASTI} from '../model/oznacenie.js';

const KROKY = {obdlznik: 2, kruh: 2, obluk: 3, pomocna: 2, kotaU: 4, kotaR: 2, popis: 2, text: 1, vyska: 1}, V_POHLADE = new Set(['kota', 'vyska', 'kotaU', 'kotaR', 'detail']), mm = v => Math.round(v).toLocaleString('sk-SK');
export const NASTROJE = [['kota', 'Kóta', 'dva body v pohľade a poloha; ďalšie body = reťaz; Tab = smer; Esc ukončí'], ['vyska', 'Výšková kóta', 'klikni na bod v pohľade'], ['kotaU', 'Uhlová kóta', 'v pohľade vrchol, dve ramená a poloha oblúka'], ['kotaR', 'Kóta polomeru', 'v pohľade stred a bod na obvode'], ['text', 'Text', 'bod, napíš text a Enter'], ['popis', 'Popis', 'klikni na prvok v pohľade – označenie sa napíše samo; druhý klik = miesto textu; Tab = iná časť alebo vlastný text'],
  ['ciara', 'Čiara', 'klikaj body; Enter ukončí; číslo + Enter = dĺžka'], ['obdlznik', 'Obdĺžnik', 'dva protiľahlé rohy'], ['kruh', 'Kruh', 'stred a bod na obvode; číslo + Enter = polomer'], ['obluk', 'Oblúk', 'začiatok, bod na oblúku, koniec'],
  ['pomocna', 'Pomocná čiara', 'priamka cez celý list na dva kliky; pomáha pri kreslení, v PDF nie je'], ['meranie', 'Meranie', 'klikaj body – dĺžka, X, Y a uhol; od troch bodov aj plocha; nič sa nekreslí'], ['detail', 'Detail', 'klikni stred v pohľade a potom veľkosť; Tab = kruh / obdĺžnik'], ['srafa', 'Šrafa', 'klikni dovnútra uzavretej plochy = celá aj s otvormi; inde (alebo po zapnutí obrysu v nastaveniach) klikaj obrys, klik na prvý bod alebo Enter = hotovo']];

export function kresli(A, pisanie, CH) {
  let k = 'vyber', body = [], R = null, kurzor = null, znak = null, vod = [], pisane = '', posledny = null, retaz = [], smerRucne = null, zamok = null, rozmer1 = null, kroky = []; const ST = stopa();      // R = pohľad alebo papier, na ktorom sa kreslí; retaz = id kót práve kreslenej reťaze; rozmer1 = napísaná šírka obdĺžnika; kroky = na krok späť [{body, retaz pred klikom, ulozene: koľko zmien ním vzniklo}]
  const naPohlade = () => R && R !== PAPIER, G = () => naPohlade() ? A.G(R) : null, reset = () => { rozmer1 = null; kroky = []; body = []; R = null; kurzor = null; znak = null; vod = []; pisane = ''; retaz = []; smerRucne = null; };
  const obr = q => CH.naPx(R, q), potrebujePohlad = () => V_POHLADE.has(k);
  function rovina(px, py) { const v = A.pohladPod(px, py), N = v && v.druh !== '3d' ? v : potrebujePohlad() ? null : PAPIER; if ((N && N.id) !== (R && R.id)) ST.zabudni(); return N; }
  function bod(ev) {      // bod v rovine R pod kurzorom s prichytením
    const [mx, my] = A.px(ev), kota = polohaKoty(zPapiera(R, A.zPx(mx, my))), c = kota ? CH.poloha(R, kota, mx, my) : CH.bod(R, mx, my, {a: k === 'kota' ? null : body[body.length - 1] || null, zamok: k === 'kota' ? null : zamok || zamokKlaves(ev), body, stopa: ST}); znak = c.znak; vod = c.vod; return c.q;
  }

  // ── kóta: 2 body → poloha → ďalšie body predlžujú reťaz (výpočty model/koty.js)
  function polohaKoty(K) { if (k !== 'kota' || retaz.length || body.length !== 2) return null; const p = tvarKresby('kota', body, K); p.smer = smerRucne || smerKoty(body[0], body[1], K, PREDVOLENE.rozKot * R.m); return p; }
  const styl = t => { Object.assign(t, A.volby.styl); if (t.vypln && !jeUzavreta(t)) delete t.vypln; return t; };
  function pridajKotu(l, K) { const id = noveId(l.prvky, 'k'), nova = polohaKoty(K); if (nova) { l.prvky.push(vyrovnaj(Object.assign({id, pd: R.id}, styl(nova)))); } else if (!vlozBod(l.prvky, retaz, K, id)) return null; const g = G(); for (const p of l.prvky) if (p.id === id || retaz.includes(p.id)) p.kl = kluceKresby(g, p); return id; }

  const pd = () => naPohlade() ? R.id : null;
  // prvok z bodov a kurzora (náhľad aj výsledok)
  function prvok(B, K, t = 'Text') {
    if (k === 'vyska') { const v = R.druh === 'prvok' ? K[1] : A.Z().pd(R.pd).z; return styl({typ: 'vyska', body: [K], v: Math.round(v)}); }
    const p = tvarKresby(k, B, K, t); if (!p) return null; if (p.typ === 'srafa') srafou(p); if (p.typ === 'text') p.u = 0; return styl(p);
  }
  const srafou = p => { Object.assign(p, A.volby.srafa); delete p.tvar; return p; };
  // šrafa klikom dovnútra: uzavretá plocha pod kurzorom (skutočná poloha, nie chytený bod); inde sa kreslí obrys. Hranice raz po zmene listu
  let hranice = null;
  function plnaSrafa() {
    if (k !== 'srafa' || body.length || !R || !posledny || A.volby.srafa.tvar !== 'plocha') return null; const v = naPohlade() ? R : null, kl = (v ? v.id : '') + '|' + A.verzia();
    if (!hranice || hranice.kl !== kl) hranice = {kl, O: oblasti(hraniceListu(v && A.G(v), v, A.l().prvky.filter(p => (p.pd || null) === (v ? v.id : null)).map(p => (A.vrstva(p.id) || {}).p || p), v && v.druh === 'podorys' ? A.Z().m.prvky.filter(p => p.typ === 'stena' && p.otvory && A.Z().pd(p.pd) === A.Z().pd(v.pd)) : []))};
    const O = hranice.O.najdi(zPapiera(R, A.zPx(...A.px(posledny)))); return O && styl(srafou({typ: 'srafa', body: O.body, ...(O.diery.length ? {diery: O.diery} : {})}));
  }
  // popis prvku: čo je pod šípkou (Tab = ďalšia časť, posledná možnosť = vlastný text); mimo pohľadu len vlastný text
  let casti = null, posledna = null; const VLASTNY = {id: null, c: null};
  function hladajCasti() { if (k !== 'popis' || body.length) return; const q = naPohlade() && kurzor, L = q ? castiPod(A.Z().m, A.G(R), R, zPapiera(R, A.zPx(...A.px(posledny))), 1.2 * R.m) : [], kl = L.map(x => x.id + x.c).join(); if (casti && casti.kl === kl) return; const i = L.findIndex(x => x.c === posledna && x.id === L[0].id); casti = {kl, L: [...(i > 0 ? [L[i], ...L.filter((_, j) => j !== i)] : L), VLASTNY], i: 0}; }
  const cast = () => k === 'popis' && casti ? casti.L[casti.i] : VLASTNY, popisPrvku = K => { const e = cast(); return e.id && body.length ? novyPopis({Z: A.Z(), V: A.V(), l: A.l(), vrstvy: A.vrstvy().filter(w => w.id !== 'k0'), v: R, e: {...e, ...(A.volby.kratky ? {k: true} : {})}, a: body[0], K, mierka: A.volby.styl.mierka}) : null; };
  const ulozPrvok = p => { const q = {...p, pd: pd()}, g = G(), kl = g && !p.e && kluceKresby(g, q); if (kl) q.kl = kl; let id; A.zmen(l => { id = noveId(l.prvky, 'k'); l.prvky.push({id, ...q}); }); return id; };
  function hotovo(p) { if (p) ulozPrvok(p); const kk = k; reset(); k = kk; obnov(); }
  function daj(K) { const pred = {body: body.slice(), retaz: retaz.slice()}, v = A.verzia(), n = body.length; poloz(K); if ((body.length || retaz.length) && (A.verzia() > v || body.length !== n)) kroky.push({...pred, ulozene: A.verzia() - v}); }
  function poloz(K) {
    pisane = ''; const plna = plnaSrafa(); if (plna) return hotovo(plna);
    if (k === 'kota') { if (retaz.length || body.length === 2) { let id = null; const dalej = retaz.length ? K : body[1]; A.zmen(l => { id = pridajKotu(l, K); }); if (id) { retaz.push(id); smerRucne = null; body = [dalej]; } return obnov(); } if (body.length && dlzka(odcitaj(K, body[0])) < 1) return; body.push(K); return obnov(); }
    if (k === 'detail') { if (!body.length) { body = [K]; return obnov(); } const v = R, o = A.volby.detail, a = body[0], r = o === 'kruh' ? dlzka(odcitaj(K, a)) : 0, c = o === 'kruh' ? [a[0] - r, a[1] - r, a[0] + r, a[1] + r] : [Math.min(a[0], K[0]), Math.min(a[1], K[1]), Math.max(a[0], K[0]), Math.max(a[1], K[1])]; if (Math.min(c[2] - c[0], c[3] - c[1]) / v.m < DETAIL.najmensi) return; reset(); A.zapni('vyber'); return A.akcie.vlozDetail(v, c, o === 'kruh'); }
    if (body.length && dlzka(odcitaj(K, body[body.length - 1])) < 1) return; if (k === 'meranie') { body.push(K); return obnov(); } const oznaceny = popisPrvku(K); if (oznaceny) return hotovo(Object.assign(oznaceny, {hrubka: A.volby.styl.hrubka, vp: A.volby.styl.vp, farba: A.volby.styl.farba}));
    const n = KROKY[k]; if (n === body.length + 1) { if (k !== 'text' && k !== 'popis') return hotovo(prvok(body, K)); const B = body.slice(); body.push(K); obnov(); return pisanie.otvor(t => styl(tvarKresby(k, B, K, t)), R, '', t => { if (t) hotovo(prvok(B, K, t)); else { reset(); obnov(); } }); }
    if (body.length > (k === 'srafa' ? 2 : 1) && dlzka(odcitaj(K, body[0])) < 1) return hotovo(k === 'srafa' ? prvok(body.slice(0, -1), body[body.length - 1]) : styl({typ: 'ciara', body: body.slice(), zavreta: true}));
    body.push(K); obnov();
  }
  const ukonciTah = () => { if (k === 'ciara' && body.length > 1) { hotovo(styl({typ: 'ciara', body: body.slice(), zavreta: false})); return true; } if (k === 'srafa' && body.length > 2) { hotovo(prvok(body.slice(0, -1), body[body.length - 1])); return true; } return false; };
  // náhľad = list s rozkresleným prvkom
  function obnov() {
    if (k === 'vyber' || !R || !kurzor || pisanie.otvorene()) { if (!pisanie.otvorene()) A.nahlad(null); return; } if (k === 'meranie') return A.nahlad(null);      // čiary merania sú len pri kurzore (znacky)
    if (k === 'kota') { if (!retaz.length && body.length < 2) return A.nahlad(body.length ? l => l.prvky.push(styl({id: 'k0', typ: 'ciara', body: [body[0], kurzor], zavreta: false, pd: R.id, hrubka: null})) : null); return A.nahlad(l => { pridajKotu(l, kurzor); }); }
    if (k === 'detail') { if (!body.length) return A.nahlad(null); const a = body[0]; return A.nahlad(l => l.prvky.push({...styl(A.volby.detail === 'kruh' ? {typ: 'kruh', s: a, r: Math.max(1, dlzka(odcitaj(kurzor, a)))} : tvarKresby('obdlznik', [a], kurzor)), id: 'k0', pd: R.id})); }
    hladajCasti(); const p = plnaSrafa() || popisPrvku(kurzor) || prvok(body, kurzor); A.nahlad(p && (p.typ !== 'kruh' || p.r >= 1) ? l => l.prvky.push({...p, id: 'k0', pd: pd()}) : null);
  }
  return {
    zapni(n) { pisanie.zavri(); k = n; reset(); ST.zabudni(); obnov(); }, pokracuj(p) { k = 'kota'; reset(); R = A.prvok(p.pd); retaz = rad(A.l().prvky, p.id); body = [p.body[1].slice()]; obnov(); },
    pohyb(ev) { posledny = ev; if (pisanie.otvorene()) return; if (retaz.length && !A.l().prvky.some(p => retaz.includes(p.id))) reset(); if (!body.length && !retaz.length) R = rovina(...A.px(ev)); kurzor = R ? bod(ev) : null; obnov(); },
    klik(ev) { posledny = ev; if (pisanie.otvorene()) return pisanie.potvrd(); if (!body.length && !retaz.length) R = rovina(...A.px(ev)); if (!R) return; kurzor = bod(ev); hladajCasti(); daj(kurzor); },
    klaves(ev) {
      if (k === 'vyber') return false; if ((ev.key === 'Shift' || ev.key === 'Control') && posledny) { zamok = ev.key === 'Shift' ? 'x' : 'y'; if (R) { kurzor = bod(posledny); obnov(); } return true; } if (k === 'meranie') return false;
      if (ev.key === 'Tab' && k === 'kota' && body.length === 2 && kurzor) { const T = ['h', 'v', 'z'], p = polohaKoty(kurzor); smerRucne = T[(T.indexOf(p.smer) + 1) % 3]; if (posledny) kurzor = bod(posledny); obnov(); return true; }
      if (ev.key === 'Tab' && k === 'popis') { if (casti) { casti.i = (casti.i + 1) % casti.L.length; posledna = cast().c; } obnov(); A.znacky(); return true; }
      if (ev.key === 'Tab' && k === 'obdlznik' && body.length) { if (parseFloat(pisane.replace(',', '.')) > 0) { rozmer1 = pisane; pisane = ''; } return true; }
      if (ev.key === 'Tab' && k === 'detail') { A.volby.detail = A.volby.detail === 'kruh' ? 'obdlznik' : 'kruh'; A.ozvi(); obnov(); return true; }
      if (body.length && (/^[0-9]$/.test(ev.key) || (/^[.,]$/.test(ev.key) && !/[.,]/.test(pisane)))) { pisane += ev.key; return true; } if (ev.key === 'Backspace' && pisane) { pisane = pisane.slice(0, -1); return true; }
      if (ev.key === 'Enter' && k === 'obdlznik' && body.length && (pisane || rozmer1) && kurzor) { const a = body[0], j = naPohlade() ? 1 : PAPIER.m, n = t => parseFloat(String(t).replace(',', '.')) * j, d = odcitaj(kurzor, a), w = n(rozmer1 || pisane), v = rozmer1 && pisane ? n(pisane) : Math.abs(d[1]); if (w > 0 && v > 0) daj([a[0] + (d[0] < 0 ? -w : w), a[1] + (d[1] < 0 ? -v : v)]); return true; }
      if (ev.key === 'Enter') { const L = parseFloat(pisane.replace(',', '.')) * (naPohlade() ? 1 : R === PAPIER ? PAPIER.m : 1), a = body[body.length - 1]; if (L > 0 && a && kurzor) { if (k === 'kota' && body.length === 2 && !retaz.length) { const p = polohaKoty(kurzor), {n, c} = osKoty(p), T = [0, 1].map(i => skalar(body[i], n)), od = L * R.m, ur = c >= (T[0] + T[1]) / 2 ? Math.max(...T) + od : Math.min(...T) - od; daj(plus(kurzor, n, ur - c)); } else daj(plus(a, jednotkovy(odcitaj(kurzor, a)), L)); } else ukonciTah(); return true; }
      return false;
    },
    krokSpat() { const q = k !== 'vyber' && !pisanie.otvorene() && kroky.pop(); if (!q) return false; for (let i = 0; i < q.ulozene; i++) A.S.spat(); ({body, retaz} = q); pisane = ''; rozmer1 = null; if (!body.length && !retaz.length) reset(); else if (posledny) kurzor = bod(posledny); obnov(); return true; },      // ako na ploche: posledný bod aj s tým, čo ním vzniklo (kóta reťaze)
    pustene(ev) { if ((ev.key === 'Shift' || ev.key === 'Control') && zamok) { zamok = null; if (posledny && R && k !== 'vyber') { kurzor = bod(posledny); obnov(); } } },
    ukonci() { if (pisanie.otvorene()) { pisanie.zavri(); reset(); obnov(); return true; } if (ukonciTah()) return true; if (body.length || retaz.length) { const kk = k; reset(); k = kk; obnov(); return true; } return false; },
    znacky() { if (!R || !kurzor || k === 'vyber') return []; const q = b => obr(b).map(v => v.toFixed(1)).join(' '); const merane = k === 'meranie' ? body.map((a, i) => [a, body[i + 1] || kurzor]) : []; return [...[...vod, ...merane].map(([a, b]) => s('path', {d: `M${q(a)}L${q(b)}`, class: 'vk-vod'})), ...(retaz.length ? [] : body.map(b => s('circle', {cx: obr(b)[0], cy: obr(b)[1], r: 3, class: 'vk-bod'}))), znak && !plnaSrafa() ? znackaRezu(znak, obr(kurzor)) : null].filter(Boolean); },
    tip() { if (k === 'vyber' || pisanie.otvorene()) return ''; if (k === 'popis' && naPohlade() && casti) { const e = cast(), t = e.id && A.Z().oznac(e); return (body.length ? CASTI[e.c] || 'vlastný text' : t ? t.split('\n')[0] : 'vlastný text') + (casti.L.length > 1 ? ' · Tab' : ''); } if (!R) return potrebujePohlad() ? 'klikni do pohľadu' : ''; if (!kurzor || !body.length) return ''; if (pisane || rozmer1) return (rozmer1 ? rozmer1 + ' × ' + (pisane || '…') : pisane) + ' mm'; const a = body[body.length - 1], j = R === PAPIER ? 1 / PAPIER.m : 1;
      if (k === 'kota' && body.length === 2 && !retaz.length) return mm(odstup(polohaKoty(kurzor)) / R.m) + ' mm od obrysu'; if (k === 'detail' || k === 'text' || k === 'kotaU') return ''; if (k === 'meranie') return popisMerania([...body, kurzor].map(b => b.map(v => v * j)), false, j !== 1); const cislo = L => j === 1 ? mm(L) : (Math.round(L * j * 10) / 10).toLocaleString('sk-SK'); return (k === 'obdlznik' ? cislo(Math.abs(kurzor[0] - a[0])) + ' × ' + cislo(Math.abs(kurzor[1] - a[1])) : cislo(dlzka(odcitaj(kurzor, a)))) + ' mm'; },
  };
}
