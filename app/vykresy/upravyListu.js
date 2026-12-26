// Úpravy na liste – tie isté kroky a klávesy ako na ploche (23. 12. používateľ: „posun, kópia a tieto veci nefungujú vo výkresovom priestore“): Posunúť (V) · Kopírovať (C) · Zrkadliť (Z) · Otočiť (O) · Predĺžiť / skrátiť · Odsadiť · Rozdeliť. Výpočty sú spoločné s plochou (model/premena.js, ciaraPrvku.js).
//   Body sa chytajú v pohľadoch aj na papieri a pamätajú sa v mm papiera. Číslo je v mm modelu, keď sa upravuje kresba jedného pohľadu, inak v mm papiera; pri otočení sú to stupne. Pohľad a tabuľka sa dajú posunúť a kopírovať, zrkadliť a otáčať len kresba.
// Vlastník: tento súbor; zvonka UPRAVY ([kľúč, názov, návod, skratka]), jeUprava(k), upravy(A, chytanie) → {prekazka(k) → veta | null, sVyberom(k) (pracuje s vybratými), zapni(k), pohyb(ev), klik(ev), klaves(ev) → true (spracované), pustene(ev), ukonci() → true (niečo sa zrušilo), krokSpat() → true, znacky(), tip()}.
import {premen, otocT, zrkadloT, uholOtocenia} from '../model/premena.js';
import {predlzPo, odsad, rozdel, vzdialenost, maCiaru} from '../model/ciaraPrvku.js';
import {jeKresba} from '../model/kresba.js';
import {dlzka, odcitaj} from '../model/rovina.js';
import {znackaRezu} from '../rez/kresba.js';
import {s} from '../spolocne/ui.js';
import {stopa, zamokKlaves} from '../zakazka/vodiace.js';
import {PAPIER, zListu} from '../model/vykresy/kresbaListu.js';
import {naPapier, zPapiera} from '../model/vykresy/pohlad.js';
import {vZasahu} from './mys.js';

export const UPRAVY = [['posun', 'Posunúť', 'vyber, čo sa má posunúť, klikni bod odkiaľ a kam; číslo + Enter = vzdialenosť', 'V'], ['kopia', 'Kopírovať', 'vyber, klikni bod odkiaľ; každý ďalší bod = kópia; číslo + Enter = vzdialenosť', 'C'], ['zrkadlo', 'Zrkadliť', 'vyber kresbu, klikni dva body osi', 'Z'],
  ['otoc', 'Otočiť', 'vyber kresbu, klikni stred, bod, ktorý sa má otočiť, a kam; alebo stred a uhol + Enter', 'O'], ['predlz', 'Predĺžiť / skrátiť', 'klikni hranicu (aj hranu v pohľade), potom čiary, ktoré majú siahať po ňu; Esc = iná hranica'], ['odsad', 'Odsadiť', 'klikni čiaru, ukáž stranu; číslo + Enter = vzdialenosť'], ['rozdel', 'Rozdeliť', 'klikni čiaru v mieste rozdelenia; číslo + Enter = od bližšieho konca']];
export const jeUprava = k => UPRAVY.some(q => q[0] === k);
const S_VYBEROM = new Set(['posun', 'kopia', 'zrkadlo', 'otoc']), LEN_KRESBA = new Set(['zrkadlo', 'otoc']), kopia = o => JSON.parse(JSON.stringify(o)), jednaDes = v => (Math.round(v * 10) / 10).toLocaleString('sk-SK');

export function upravy(A, CH) {
  const ST = stopa(); let k = null, body = [], kurzor = null, znak = null, vod = [], pisane = '', posledny = null, zamok = null, RS = PAPIER, N = null, kroky = [];      // body a kurzor v mm papiera; RS = rovina, v ktorej sú zapamätané chytené body; N = návrh pod kurzorom; kroky = na krok späť [{body pred klikom, ulozene}]
  const O = A.volby.upravy, reset = () => { body = []; kroky = []; kurzor = null; znak = null; vod = []; pisane = ''; N = null; ST.zabudni(); };
  const ids = () => A.vybrate().filter(i => i !== 'peciatka' && A.prvok(i)), rovinaPrvku = p => p.pd ? A.prvok(p.pd) || PAPIER : PAPIER;
  // mierka čísla: kresba jedného pohľadu v mm modelu, inak mm papiera
  const mierka = () => { const P = ids().map(i => A.prvok(i)), pd = P.length && P.every(jeKresba) ? P[0].pd || null : null; return pd && P.every(p => p.pd === pd) ? A.prvok(pd).m : 1; }, dl = v => (mierka() === 1 ? jednaDes(v) : Math.round(v * mierka()).toLocaleString('sk-SK')) + ' mm', vRovine = (R, v) => (R === PAPIER ? jednaDes(v / PAPIER.m) : Math.round(v).toLocaleString('sk-SK')) + ' mm';
  function bod(ev) {
    const [mx, my] = A.px(ev), delena = k === 'rozdel' && ciaraPod(mx, my); if (!S_VYBEROM.has(k) && !delena) { znak = null; vod = []; return A.zPx(mx, my); } const v = A.pohladPod(mx, my), R = delena ? rovinaPrvku(delena) : v && v.druh !== '3d' ? v : PAPIER, a = k === 'otoc' ? body[0] : body[body.length - 1]; if (RS !== R) { ST.body = ST.body.map(q => zPapiera(R, naPapier(RS, q))); RS = R; }
    const c = CH.bod(R, mx, my, {a: a ? zPapiera(R, a) : null, zamok: zamok || zamokKlaves(ev), body: body.map(q => zPapiera(R, q)), stopa: ST}); znak = c.znak; vod = c.vod.map(V => V.map(q => naPapier(R, q))); return naPapier(R, c.q);
  }
  // kresba v každej rovine zvlášť: premena(R) → T v súradniciach roviny R; text má výšku písma v mm papiera
  function premenKresbu(l, I, nechat, premena) {
    const C = nechat ? A.akcie.zdvoj(l, I) : I, P = l.prvky.filter(p => C.includes(p.id) && jeKresba(p)); for (const R of new Set(P.map(p => p.pd || null))) { const v = R ? l.prvky.find(p => p.id === R) : PAPIER, L = P.filter(p => (p.pd || null) === R), vp = L.map(p => p.vp); for (const p of L) { p.vp = zListu(p, v.m, A.V()).vp; delete p.kl; } premen(L, L.map(p => p.id), premena(v)); L.forEach((p, i) => { p.vp = vp[i]; }); } return C;
  }
  const posunuty = (d, n, krok) => Array.from({length: n}, (_, i) => d.map(v => v * (krok ? i + 1 : (i + 1) / n)));
  // návrh nástroja s kurzorom K: {zmena(list) → [id výsledku], popis, skoncit?, dalej? (body, ktoré ostanú)} | {bod?, popis, caka? (klik nič nerobí)} | {chyba}
  const NAVRH = {
    posun(K) { if (!body.length) return {popis: ''}; const I = ids(), d = odcitaj(K, body[0]); return {zmena: l => { A.akcie.posun(l, I, d); return I; }, popis: dl(dlzka(d)), skoncit: true}; },
    kopia(K) { if (!body.length) return {popis: ''}; const I = ids(), d = odcitaj(K, body[0]), L = dlzka(d); return {zmena: l => posunuty(d, O.n, O.rozmer === 'krok').flatMap(e => { const J = A.akcie.zdvoj(l, I); A.akcie.posun(l, J, e); return J; }), popis: O.n > 1 ? O.n + ' ks po ' + dl(O.rozmer === 'koniec' ? L / O.n : L) : dl(L), dalej: [body[0]]}; },
    zrkadlo(K) { if (!body.length || dlzka(odcitaj(K, body[0])) < 0.1) return {popis: ''}; const I = ids(), [a, b] = [body[0], K]; return {zmena: l => premenKresbu(l, I, O.nechat.zrkadlo, R => zrkadloT(zPapiera(R, a), zPapiera(R, b))), popis: 'os zrkadlenia', skoncit: true}; },
    otoc(K, v = null) { if (!body.length) return {popis: ''}; const S = body[0]; if (v == null && body.length < 2) return {popis: 'bod, ktorý sa má otočiť, alebo napíš uhol'}; const I = ids(), u = v != null ? v : dlzka(odcitaj(S, K)) < 0.1 ? 0 : uholOtocenia(S, body[1], K); return {zmena: l => premenKresbu(l, I, O.nechat.otoc, R => otocT(zPapiera(R, S), u)), popis: jednaDes(u) + '°', skoncit: true}; },
    predlz(K, v, [mx, my]) {
      if (!body.length) { const H = CH.hrana(mx, my); return H ? {bod: Object.assign(K.slice(), {hranica: H}), ciary: [H], popis: 'hranica'} : {popis: 'ukáž na hranicu', caka: true}; }
      const h = body[0].hranica, p = ciaraPod(mx, my); if (!p) return {ciary: [h], popis: 'ukáž na čiaru', caka: true}; const R = rovinaPrvku(p), H = h.map(q => zPapiera(R, q)), kde = zPapiera(R, K), skus = predlzPo(kopia(A.l().prvky.filter(jeKresba)), p.id, kde, H); if (skus.chyba) return {ciary: [h], chyba: skus.chyba}; return {zmena: l => { predlzPo(l.prvky, p.id, kde, H); return []; }, ciary: [h], popis: vRovine(R, skus.L), dalej: body};
    },
    odsad(K, v, [mx, my]) {
      if (!body.length) { const p = ciaraPod(mx, my); return p ? {bod: Object.assign(K.slice(), {id: p.id}), popis: 'odsadiť'} : {popis: 'ukáž na čiaru', caka: true}; } const p = A.prvok(body[0].id); if (!p) return {popis: '', caka: true};
      const R = rovinaPrvku(p), d0 = vzdialenost(p, zPapiera(R, K)), d = v == null ? d0 : (Math.sign(d0) || 1) * v * (R === PAPIER ? PAPIER.m : 1), skus = odsad(kopia(A.l().prvky.filter(jeKresba)), p.id, d); if (skus.chyba) return {chyba: skus.chyba}; return {zmena: l => { const K1 = l.prvky.filter(jeKresba), n = K1.length, J = odsad(K1, p.id, d); l.prvky.push(...K1.slice(n)); return [J.id]; }, popis: vRovine(R, Math.abs(d)), dalej: []};
    },
    rozdel(K, v, [mx, my]) {
      const p = ciaraPod(mx, my); if (!p) return {popis: 'ukáž na čiaru', caka: true}; const R = rovinaPrvku(p), skus = kde => rozdel(kopia(A.l().prvky.filter(jeKresba)), p.id, kde); let kde = zPapiera(R, K), N = skus(kde);
      if (v != null) { const d = v * (R === PAPIER ? PAPIER.m : 1); kde = N.chyba || !N.L2 || N.L1 <= N.L2 ? d : N.L1 + N.L2 - d; N = skus(kde); } if (N.chyba) return {chyba: N.chyba};      // číslo sa meria od bližšieho konca
      return {zmena: l => rozdel(l.prvky, p.id, kde).ids.slice(-1), popis: N.L2 ? vRovine(R, N.L1).replace(' mm', '') + ' | ' + vRovine(R, N.L2) : 'obrys sa tu otvorí', dalej: []};
    },
  };
  function ciaraPod(mx, my) { const w = vZasahu({...A, vrstvy: A.ulozeneVrstvy}, mx, my), p = w && A.prvok(w.id);      // podľa listu bez náhľadu – skrátená ani rozdelená čiara pod kurzorom nepreblikuje
    return p && jeKresba(p) && maCiaru(p) ? p : null; }
  const bezZmeny = () => { if (N && N.zmena) A.nahlad(null); };
  function obnov(ev, v = null) { if (!k || !kurzor) return A.nahlad(null); N = NAVRH[k](kurzor, v, A.px(ev)); A.nahlad(N.zmena ? l => { N.zmena(l); } : null); }
  function potvrd() {
    if (N.chyba) return A.hlas(N.chyba); if (N.caka) return; const pred = body; if (!N.zmena) { body = body.concat([N.bod || kurzor]); kroky.push({body: pred}); return obnov(posledny); }
    const n = N, konci = n.skoncit; let J; N = null; A.zmen(l => { J = n.zmena(l); }); body = n.dalej || []; if (body.length) kroky.push({body: pred, ulozene: true}); else kroky = []; pisane = ''; if (konci) { A.zapni('vyber'); return A.vyber(J); } if (posledny) obnov(posledny);
  }
  return {
    sVyberom: n => S_VYBEROM.has(n),
    prekazka(n) { if (!S_VYBEROM.has(n)) return null; const [, nazov, , kl] = UPRAVY.find(q => q[0] === n), P = ids().map(i => A.prvok(i)); return !P.length ? `Najprv vyber, čo chceš upraviť, potom ${nazov} (${kl}).` : LEN_KRESBA.has(n) && !P.some(jeKresba) ? `${nazov} sa dá len kresba – čiary, šrafy, texty a kóty.` : null; },
    zapni(n) { k = jeUprava(n) ? n : null; bezZmeny(); reset(); },
    pohyb(ev) { posledny = ev; kurzor = bod(ev); obnov(ev); }, klik(ev) { posledny = ev; kurzor = bod(ev); pisane = ''; obnov(ev); potvrd(); },
    klaves(ev) {
      if ((ev.key === 'Shift' || ev.key === 'Control') && posledny) { zamok = ev.key === 'Shift' ? 'x' : 'y'; kurzor = bod(posledny); obnov(posledny); return true; }
      const zacate = body.length || k === 'rozdel'; if (zacate && (/^[0-9]$/.test(ev.key) || (/^[.,]$/.test(ev.key) && !/[.,]/.test(pisane)) || (k === 'otoc' && ev.key === '-' && !pisane))) { pisane += ev.key; return true; } if (ev.key === 'Backspace' && pisane) { pisane = pisane.slice(0, -1); return true; }
      if (ev.key !== 'Enter') return false; const v = parseFloat(pisane.replace(',', '.')); if (!zacate || !kurzor || !Number.isFinite(v)) return true;
      if (k === 'posun' || k === 'kopia') { const a = body[body.length - 1], d = odcitaj(kurzor, a), L = dlzka(d) || 1; if (v > 0) { kurzor = a.map((q, i) => q + d[i] / L * v / mierka()); obnov(posledny); potvrd(); } } else if (k === 'otoc' || v > 0 && (k === 'odsad' || k === 'rozdel')) { obnov(posledny, v); potvrd(); } return true;
    },
    pustene(ev) { if ((ev.key === 'Shift' || ev.key === 'Control') && zamok) { zamok = null; if (k && posledny) { kurzor = bod(posledny); obnov(posledny); } } },
    krokSpat() { const q = k && kroky.pop(); if (!q) return false; if (q.ulozene) A.S.spat(); body = q.body; pisane = ''; if (posledny) obnov(posledny); return true; },      // posledný klik aj s tým, čo ním vzniklo
    ukonci() { if (!body.length) return false; reset(); if (posledny) { kurzor = bod(posledny); obnov(posledny); } return true; },
    znacky() {
      if (!k || !kurzor) return []; const q = P => A.naPx(P).map(v => v.toFixed(1)).join(' '), ciara = (P, Q, trieda) => s('path', {d: `M${q(P)}L${q(Q)}`, class: trieda}), S = S_VYBEROM.has(k), konce = !S ? [] : k === 'otoc' ? body.slice(1).concat([kurzor]).map(P => [body[0], P]) : body.length ? [[body[body.length - 1], kurzor]] : [];
      return [...((N && N.ciary) || []).map(([P, Q]) => ciara(P, Q, 'vk-hranica')), ...(body.length ? konce : []).map(([P, Q]) => ciara(P, Q, 'vk-vod')), ...vod.map(([P, Q]) => ciara(P, Q, 'vk-vod')), ...(S ? body : []).map(P => { const [x, y] = A.naPx(P); return s('circle', {cx: x, cy: y, r: 3, class: 'vk-bod'}); }), znak ? znackaRezu(znak, A.naPx(kurzor)) : null].filter(Boolean);
    },
    tip: () => !k ? '' : pisane ? pisane + (k === 'otoc' ? '°' : ' mm') : N ? N.chyba || N.popis || '' : '',
  };
}
