// Kontrola kresby: čo pri kreslení ľahko ujde a neskôr narobí chyby (23. 12. používateľ: „prejsť, aké chyby pri kreslení vieme vychytať, a prispôsobiť ich k jednotlivým sekciám“).
//   Nič sa neopravuje samo: každý nález je krátka veta a tam, kde je riešenie jednoznačné, tlačidlo. Prieniky telies má kolizie.js, tu sú ostatné chyby.
//   Stavba: koniec steny kúsok od inej steny, stena skoro rovná, tá istá stena dvakrát, kríženie, drobný kúsok · Strecha: obrys mimo líca stien, dve strechy cez seba · Kresba: to isté dvakrát, skoro uzavretý obrys · Kóty: bod kóty kúsok od modelu.
// Vlastník: tento súbor (čisté výpočty); zvonka SEKCIE [[kľúč, názov]…], kontrola(m, {medzera (mm), uhol (°), body: [[x, y]…], hrany: [[P, Q]…]}, V, T) → [{sekcia, ids, text, oprava?: {n, fn(model)}}], opravVsetko(m, sekcia, najdi(m)) → počet opráv.
//   medzera, uhol = hranice, ktoré nastavuje používateľ; body a hrany = kam sa dá v modeli chytiť (prichytenie.js) – pre kóty. Murivo, drevodom, väzníky a krov majú svoje súbory (kontrolaMuriva.js, kontrolaDrevodomu.js, kontrolaVaznikov.js, kontrolaKrovu.js), vlastné druhy prvkov kontrolu v rozhraní (prvky.js).
import {odcitaj, jednotkovy, kolmy, plus, skalar, vektorovy, priesecnik, dlzka, rovnake} from './rovina.js';
import {koniecSteny} from './steny.js';
import {posunKoniec} from './upravy.js';
import {rozdel} from './ciaraPrvku.js';
import {zmazVybrate} from './zmazanie.js';
import {prekryvajuSa} from './prekrytie.js';
import {jeKresba, druhKresby} from './kresba.js';
import {VLASTNE} from './prvky.js';
import {rozdielSteny, osadStranu} from './odkvap.js';
import {plochyStrechy} from './strecha.js';
import {kontrolaDrevodomu} from './kontrolaDrevodomu.js';
import {kontrolaVaznikov} from './kontrolaVaznikov.js';
import {kontrolaKrovu} from './kontrolaKrovu.js';
import {kontrolaMuriva} from './kontrolaMuriva.js';
import {kontrolaPomurnic} from './kontrolaPomurnic.js';

export const SEKCIE = [['stavba', 'Stavba'], ['drevodom', 'Drevodom'], ['strecha', 'Strecha'], ['vazniky', 'Väzníky'], ['krov', 'Krov'], ['kresba', 'Kresba'], ['koty', 'Kóty']];
const DROBNA = 50, KRIVA = 2, PRICHYT = 300;      // mm: kratšia stena je omyl; menšie vychýlenie konca je len zaokrúhlenie; najďalej sa bod kóty ponúkne prichytiť
const mm = v => Math.round(v).toLocaleString('sk-SK') + '\u00a0mm', Z = id => id.toUpperCase(), najdi = (m, id) => m.prvky.find(p => p.id === id), smer = w => jednotkovy(odcitaj(w.b, w.a)), uholSmeru = v => Math.atan2(v[1], v[0]) * 180 / Math.PI;
const nalez = (sekcia, ids, text, n, fn) => ({sekcia, ids, text, ...(n ? {oprava: {n, fn}} : {})}), zmaz = (...ids) => m => zmazVybrate(m, ids);

// ── Stavba: steny jedného podlažia
const napojeny = (w, k, W) => koniecSteny(w, k, W).druh !== 'volny';
function medzery(W, H) {
  const out = [], hotove = new Set();
  for (const w of W) for (const k of ['a', 'b']) { const E = w[k], u = smer(w), von = k === 'b' ? u : [-u[0], -u[1]]; if (hotove.has(w.id + k) || napojeny(w, k, W)) continue; let naj = null;
    for (const o of W) { if (o === w) continue; const uo = smer(o), sin = Math.abs(vektorovy(u, uo)), Lo = dlzka(odcitaj(o.b, o.a));
      if (sin < 0.02) {      // pokračovanie v jednej priamke: chýba kúsok medzi koncami
        for (const kO of ['a', 'b']) { const d = odcitaj(o[kO], E), pozdlz = skalar(d, von), vedla = Math.abs(vektorovy(u, d)); if (pozdlz > 0 && pozdlz <= H.medzera && vedla <= 1 && (!naj || pozdlz < naj.d)) naj = {d: pozdlz, o, X: o[kO].slice()}; } continue; }
      const X = priesecnik(w.a, u, o.a, uo), s = skalar(odcitaj(X, E), von), d = Math.abs(s) - o.t / 2 / sin, t = skalar(odcitaj(X, o.a), uo), zaKoncom = Math.max(-t, t - Lo, 0); if (d <= 0 || d > H.medzera) continue;
      if (zaKoncom <= 5) { if (!naj || d < naj.d) naj = {d, o, X, za: s < 0}; }
      else { const kO = t < 0 ? 'a' : 'b'; if (zaKoncom - w.t / 2 <= H.medzera && !napojeny(o, kO, W) && (!naj || d < naj.d)) naj = {d, o, X, kO}; } }      // roh: obe steny končia kúsok pred ním
    if (!naj) continue; if (naj.kO) hotove.add(naj.o.id + naj.kO); const {o, X, kO, d, za} = naj;
    out.push(nalez('stavba', [w.id, o.id], `${Z(w.id)} ${za ? 'prečnieva ' + mm(d) + ' za stenu ' : 'končí ' + mm(d) + ' od steny '}${Z(o.id)}`, za ? 'Skrátiť' : 'Spojiť', m => { const a = najdi(m, w.id), b = najdi(m, o.id); if (a && b) { posunKoniec(m.prvky, a, k, X, true); if (kO) posunKoniec(m.prvky, b, kO, X, true); } })); }
  return out;
}
// hlavný smer domu (° v rozsahu 0–90): smer, v ktorom je najviac metrov stien; presne podľa najdlhšej z nich
const uhol90 = w => ((uholSmeru(smer(w)) % 90) + 90) % 90, dlzkaSteny = w => dlzka(odcitaj(w.b, w.a));
function hlavnySmer(W) {
  const S = new Map(); for (const w of W) { const k = Math.round(uhol90(w) * 5) % 450, x = S.get(k) || S.set(k, {L: 0, w}).get(k); x.L += dlzkaSteny(w); if (dlzkaSteny(w) > dlzkaSteny(x.w)) x.w = w; }
  const [naj] = [...S.values()].sort((a, b) => b.L - a.L); return naj ? uhol90(naj.w) : 0;
}
// čiara a → b skoro v niektorom zo smerov (° po štvrť otáčke) = omyl ruky → {d (o koľko °), o (o koľko mm na konci), b (rovný koniec)} | null
function krivo({a, b}, smery, H) {
  const e = odcitaj(b, a), D = smery.map(z => { const d = uholSmeru(e) - z; return d - 90 * Math.round(d / 90); }), d = D.reduce((p, q) => Math.abs(q) < Math.abs(p) ? q : p), r = -d * Math.PI / 180, o = Math.round(dlzka(e) * Math.abs(Math.sin(r))); if (Math.abs(d) > H.uhol || o < KRIVA) return null;
  const c = Math.cos(r), s = Math.sin(r); return {o, text: `${Math.abs(d).toFixed(2).replace('.', ',')}° (${mm(o)})`, b: plus(a, [e[0] * c - e[1] * s, e[0] * s + e[1] * c])};
}
function krive(W, H) {
  const S = [0, hlavnySmer(W)]; return W.flatMap(w => { const k = krivo(w, S, H); return k ? [nalez('stavba', [w.id], `${Z(w.id)} je krivá o ${k.text}`, 'Vyrovnať', m => { const x = najdi(m, w.id); if (x) posunKoniec(m.prvky, x, 'b', k.b); })] : []; });
}
// krov nakreslený skoro kolmo na steny: na obrazovke to nevidno, dĺžky dreva áno; čo ide rovnobežne s niektorou stenou alebo hranou strechy, je v poriadku. Rad krivo o to isté = jeden riadok
const V_KROVE = {vaznik: 'vazniky', krov: 'krov', vaznica: 'krov', nosnik: 'krov'}, MENO = {krov: 'Krokva', vaznica: 'Väznica', nosnik: 'Nosník'};
function krivyKrov(P, W, H, V) {
  const K = P.filter(p => V_KROVE[p.typ] && dlzka(odcitaj(p.b, p.a)) >= DROBNA); if (!K.length) return [];
  const S = [0, hlavnySmer(W), ...W.map(uhol90), ...P.filter(p => p.typ === 'strecha').flatMap(r => r.body.map((a, i) => uholSmeru(odcitaj(r.body[(i + 1) % r.body.length], a))))], M = new Map(), rovno = p => krivo(p, S, H);
  for (const p of K) { const k = rovno(p); if (!k) continue; const x = V.find(q => q.p.id === p.id), text = `${p.typ === 'vaznik' ? x && x.znacka || p.tid : MENO[p.typ]} je krivo o ${k.text}`, q = M.get(text); if (q) { q.ids.push(p.id); continue; }
    const ids = [p.id]; M.set(text, nalez(V_KROVE[p.typ], ids, text, 'Vyrovnať', m => { for (const id of ids) { const y = najdi(m, id), z = y && rovno(y); if (z) y.b = z.b.map(Math.round); } })); }
  return [...M.values()];
}
function steny(W, H) {
  const out = [], dvakrat = new Set();
  W.forEach((w, i) => { const L = dlzka(odcitaj(w.b, w.a)); if (L < DROBNA) out.push(nalez('stavba', [w.id], `${Z(w.id)} má len ${mm(L)}`, 'Zmazať', zmaz(w.id)));
    for (const o of W.slice(i + 1)) { if ((rovnake(w.a, o.a, 5) && rovnake(w.b, o.b, 5)) || (rovnake(w.a, o.b, 5) && rovnake(w.b, o.a, 5))) { if (dvakrat.has(o.id)) continue; dvakrat.add(o.id); out.push(nalez('stavba', [o.id, w.id], `${Z(o.id)} leží na ${Z(w.id)} – je tam dvakrát`, 'Zmazať ' + Z(o.id), zmaz(o.id))); continue; }
      const u = smer(w), uo = smer(o), X = Math.abs(vektorovy(u, uo)) > 0.02 && priesecnik(w.a, u, o.a, uo); if (!X) continue; const t = skalar(odcitaj(X, w.a), u), s = skalar(odcitaj(X, o.a), uo), Lo = dlzka(odcitaj(o.b, o.a)), kraj = o.t / 2 + H.medzera, krajO = w.t / 2 + H.medzera;
      if (t > kraj && t < L - kraj && s > krajO && s < Lo - krajO) out.push(nalez('stavba', [w.id, o.id], `${Z(w.id)} a ${Z(o.id)} sa krížia`, 'Rozdeliť v krížení', m => { rozdel(m.prvky, w.id, X); rozdel(m.prvky, o.id, X); })); } });
  const bez = W.filter(w => !dvakrat.has(w.id) && dlzka(odcitaj(w.b, w.a)) >= DROBNA); return out.concat(medzery(bez, H), krive(bez, H));
}

// ── Strecha: obrys má ísť po vonkajšom líci stien
function obrysMimoStien(r, W) {
  const n = r.body.length, ccw = Math.sign(r.body.reduce((s, p, i) => s + vektorovy(p, r.body[(i + 1) % n]), 0)) || 1;
  const D = r.body.map((P, i) => { const Q = r.body[(i + 1) % n], u = jednotkovy(odcitaj(Q, P)), von = kolmy(u).map(v => -v * ccw), L = dlzka(odcitaj(Q, P)); let naj = null;
    for (const w of W) { if (Math.abs(vektorovy(u, smer(w))) > 0.01) continue; const S = [w.a, w.b].map(q => skalar(odcitaj(q, P), u)), spolu = Math.min(L, Math.max(...S)) - Math.max(0, Math.min(...S)); if (spolu < L / 3) continue; const d = skalar(odcitaj(w.a, P), von) + w.t / 2; if (r.hrany[i].d === 'stit' && Math.abs(d - w.t) <= 1) return 0; if (Math.abs(d) <= w.t + 1 && (naj == null || d > naj)) naj = d; }      // d = o koľko treba hranu posunúť von; štít môže končiť aj na bližšom líci (nižšia strecha pri vyššej stene)
    return naj == null ? 0 : naj; });
  if (!D.some(d => Math.abs(d) > 1)) return null;
  const C = r.body.map((P, i) => { const u = jednotkovy(odcitaj(r.body[(i + 1) % n], P)); return {P: plus(P, kolmy(u).map(v => -v * ccw), D[i]), u}; }), body = C.map((c, i) => priesecnik(C[(i - 1 + n) % n].P, C[(i - 1 + n) % n].u, c.P, c.u)); return body.every(Boolean) ? {D, body: body.map(q => q.map(Math.round))} : null;
}
function strechy(R, W, m) {
  const out = []; R.forEach((r, i) => { const o = obrysMimoStien(r, W); if (o) out.push(nalez('strecha', [r.id], `Obrys ${Z(r.id)} nie je na líci stien (${[...new Set(o.D.filter(d => Math.abs(d) > 1).map(d => mm(Math.abs(d))))].slice(0, 2).join(', ')})`, 'Zarovnať na steny', m => { const x = najdi(m, r.id); if (x) x.body = o.body; }));
    if (r.uloz) r.hrany.forEach((h, k) => { if (h.d === 'stit' || h.z) return; const d = rozdielSteny(m, r, k); if (d != null && Math.abs(d) > 1) out.push(nalez('strecha', [r.id + ':p' + k], `Strecha ${Z(r.id)} je na jednej strane ${mm(Math.abs(d))} ${d < 0 ? 'nad' : 'pod'} svojou stenou`, 'Osadiť na stenu', M => { const x = najdi(M, r.id); if (x) osadStranu(M, x, k); })); });
    if (plochyStrechy(r, 0).skratene) out.push(nalez('strecha', [r.id], `Presahy ${Z(r.id)} sa v úzkej medzere stretli – sú tam kratšie`));
    for (const s of R.slice(i + 1)) if (prekryvajuSa(r.body, s.body)) out.push(nalez('strecha', [r.id, s.id], `Strechy ${Z(r.id)} a ${Z(s.id)} idú cez seba`)); });
  return out;
}

// ── Kresba a kóty
const odtlacok = p => { const {id, hl, hrubka, farba, ciara, mierka, vp, ...t} = p; return JSON.stringify(t, (k, v) => typeof v === 'number' ? Math.round(v) : v); };      // tvar bez vzhľadu
const NAZVY = {ciara: 'Čiara', kruh: 'Kruh', obluk: 'Oblúk', srafa: 'Šrafa', pomocna: 'Pomocná čiara', kota: 'Kóta', vyska: 'Výšková kóta', text: 'Text'}, sekciaKresby = p => ['kota', 'vyska', 'text'].includes(druhKresby(p)) ? 'koty' : 'kresba';
function kresba(K, H) {
  const out = [], V = new Map(); for (const p of K) { const o = odtlacok(p); if (V.has(o)) out.push(nalez(sekciaKresby(p), [p.id, V.get(o)], `${NAZVY[druhKresby(p)]} ${Z(p.id)} je na tom istom mieste ako ${Z(V.get(o))}`, 'Zmazať ' + Z(p.id), zmaz(p.id))); else V.set(o, p.id); }
  for (const p of K) if (p.typ === 'ciara' && !p.zavreta && p.body.length > 2) { const d = dlzka(odcitaj(p.body[0], p.body[p.body.length - 1])); if (d > 0 && d <= H.medzera) out.push(nalez('kresba', [p.id], `Obrys ${Z(p.id)} nie je uzavretý, chýba ${mm(d)}`, 'Uzavrieť', m => { const x = najdi(m, p.id); if (x) { x.body.pop(); x.zavreta = true; } })); }
  return out;
}
const kHrane = ([P, Q], K) => { const e = odcitaj(Q, P), L = dlzka(e) || 1, u = [e[0] / L, e[1] / L], t = Math.max(0, Math.min(L, skalar(odcitaj(K, P), u))); return dlzka(odcitaj(K, plus(P, u, t))); };
function koty(K, H) {      // bod kóty kúsok od modelu: stena sa po okótovaní posunula
  if (!H.body || !H.body.length) return []; return K.filter(p => p.typ === 'kota').flatMap(p => { const N = [0, 1].map(i => { const q = p.body[i]; let naj = null; for (const b of H.body) { const d = Math.hypot(b[0] - q[0], b[1] - q[1]); if (!naj || d < naj.d) naj = {d, b: [b[0], b[1]]}; } return naj.d <= 1.5 || naj.d > PRICHYT || H.hrany.some(h => kHrane(h, q) <= 1.5) ? null : naj; });
    if (!N.some(Boolean)) return []; return [nalez('koty', [p.id], `Kóta ${Z(p.id)} je ${mm(Math.max(...N.map(x => x ? x.d : 0)))} vedľa bodu modelu`, 'Prichytiť', m => { const x = najdi(m, p.id); if (x) N.forEach((v, i) => { if (v) x.body[i] = v.b.map(Math.round); }); })]; });
}

// kontroly jednotlivých častí konštrukcie – každá má svoj súbor
const CASTI = [['stavba', kontrolaMuriva], ['drevodom', kontrolaDrevodomu], ['vazniky', kontrolaVaznikov], ['krov', kontrolaKrovu], ['krov', kontrolaPomurnic], ...VLASTNE.filter(d => d.kontrola).map(d => ['stavba', d.kontrola])];
export function kontrola(m, H, V = [], T = []) {
  const pd = p => (m.podlazia.find(x => x.id === p.pd) || m.podlazia[0]).id;
  return m.podlazia.flatMap(x => { const P = m.prvky.filter(p => pd(p) === x.id), W = P.filter(p => p.typ === 'stena'), K = P.filter(jeKresba); return [...steny(W, H), ...strechy(P.filter(p => p.typ === 'strecha'), W, m), ...krivyKrov(P, W, H, V), ...kresba(K, H), ...koty(K, H)]; })
    .concat(CASTI.flatMap(([sekcia, f]) => f(m, V, T).map(k => ({sekcia, ...k}))));
}
// opraví všetko, čo má v sekcii jednoznačné riešenie; po každej oprave sa hľadá znova (oprava jednej steny mení susedné)
export function opravVsetko(m, sekcia, najdiVsetky) {
  let n = 0, pred = null; for (; n < 500; n++) { const x = najdiVsetky(m).find(k => k.sekcia === sekcia && k.oprava), s = JSON.stringify(m); if (!x || s === pred) break; pred = s; x.oprava.fn(m); } return n;
}
