// Skladby konštrukcií po vrstvách (23. 12. používateľ: „pre drevené domy skús spraviť aj skladby“): stena zvonka dnu, strop, strecha a podlaha zhora nadol.
//   skladba {id: 's1', n (názov), d: 'stena' | 'strop' | 'strecha' | 'podlaha' | null, vrstvy: [vrstva…]}   (v zadaní projektu – model.zadanie.skladby)
//   vrstva  {k (látka – latky.js | null = vlastná), m (názov), t (hrúbka mm | null), g (objemová tiaž kN/m³ | null), b?, roz? (rošt: šírka a rozstup lát), v? (látka výplne medzi latami alebo v nosnej vrstve), jadro?: true (nosná vrstva: rám steny, stropnice, krokvy, s látkou k murivo alebo železobetón – jej rozmer dáva prvok), tv? (hrúbka výplne nosnej vrstvy, keď je nižšia ako drevo), OSB a preglejka aj f?, vod?, sp?, skara? (kladenie dosiek – dosky.js)}
//   Skladba má najviac jednu nosnú vrstvu; vrstvy pred ňou sú zvonka (hore), za ňou zvnútra (dole). Predvolené skladby sú obvyklé príklady (SKLADBY.md), nie posúdenie.
// Vlastník: tento súbor (čistý výpočet); zvonka DRUHY_SKLADIEB, PREDVOLENE, NOSNE (názvy nosnej vrstvy), vrstvaZ(kľúč, zmeny?) → vrstva, platneSkladby(L), platnaVrstva(v), idSkladby(v) → id | null, strany(s) → {von, jadro, dnu} (vrstvy od nosnej vrstvy smerom von a dnu), hrubka(s, jadro?) → mm, tiaz(s, jadro?) → kN/m², tiazVrstvy(v, jadro?), popisVrstvy(v, jadro?) → text do výkresu, sJadrom(s, jadro?) → vrstvy s doplneným rozmerom nosnej vrstvy.
//   jadro = rozmer nosnej vrstvy z prvku: {t (hĺbka), b (šírka dreva), roz (rozstup)} | null.
import {latka} from './latky.js';

export const DRUHY_SKLADIEB = [['stena', 'Stena'], ['strop', 'Strop'], ['strecha', 'Strecha'], ['podlaha', 'Podlaha']];
export const NOSNE = {stena: 'Drevený rám', strop: 'Stropnice', strecha: 'Krokvy', podlaha: 'Nosná vrstva'};
const G_DREVA = 4.5;      // kN/m³: rám, krokvy, stropnice (smrek s vlhkosťou zabudovania)
export const vrstvaZ = (k, o = {}) => { const x = latka(k); return {k, m: x.n, t: x.t, g: x.g, ...(x.rost ? {b: x.rost[0], roz: x.rost[1], v: null} : {}), ...o}; };
const jadro = (v, t, o = {}) => ({k: null, m: '', t, g: null, jadro: true, v, ...o}), S = (d, n, ...L) => ({d, n, vrstvy: L.map(q => typeof q === 'string' ? vrstvaZ(q) : Array.isArray(q) ? vrstvaZ(q[0], q[1]) : q)});
export const PREDVOLENE = [
  S('stena', 'Obvodová, difúzne otvorená', 'omietkaF', 'dvi', 'dhf', jadro('mw', 140), 'osb', ['rost', {v: 'mw'}], 'sdk'),
  S('stena', 'Obvodová, minerálna fasáda', 'omietkaF', 'mwf', 'dhf', jadro('mw', 140), 'parobrzda', 'osb', ['rost', {v: 'mw'}], 'sdk'),
  S('stena', 'Obvodová, polystyrén', 'omietkaF', 'eps', 'osb', jadro('mw', 140), 'parozabrana', 'osb', ['rost', {v: 'mw'}], 'sdk'),
  S('stena', 'Obvodová, drevený obklad', 'obklad', ['rost', {v: null}], 'difuzna', 'dhf', jadro('mw', 140), 'osb', ['rost', {v: 'mw'}], 'sdk'),
  S('stena', 'Vnútorná nosná', 'sdk', 'osb', jadro('mw', 140), 'osb', 'sdk'),
  S('stena', 'Priečka', 'sdk', jadro('mw', 120), 'sdk'),
  S('strop', 'Medzi podlažiami, poter', 'drevoPodl', 'poter', 'separacna', 'krocaj', ['osb', {t: 22}], jadro('mw', 240, {tv: 100}), ['rost', {t: 30, roz: 400}], 'sdk'),
  S('strop', 'Medzi podlažiami, suchá podlaha', 'laminat', 'suchaPodl', ['dvi', {t: 40}], ['osb', {t: 22}], jadro('mw', 240, {tv: 100}), ['rost', {t: 30, roz: 400}], 'sdk'),
  S('strop', 'Pod nevykurovanou povalou', ['osb', {t: 22}], jadro('mw', 240), 'parozabrana', ['rost', {t: 30, roz: 400}], 'sdk'),
  S('strop', 'Podhľad pod väzníkmi', ['mw', {t: 200}], jadro('mw', 100, {m: 'Dolný pás väzníka'}), 'parozabrana', ['rost', {t: 40, roz: 400}], 'sdk'),
  S('strecha', 'Škridla, nezateplená', 'skridla', 'laty', 'kontralaty', 'difuzna', jadro(null, 180)),
  S('strecha', 'Škridla, vlna medzi a pod krokvami', 'skridla', 'laty', 'kontralaty', 'difuzna', jadro('mw', 200), ['rost', {t: 60, v: 'mw'}], 'parozabrana', 'cd', 'sdk'),
  S('strecha', 'Škridla, drevovlákno nad krokvami', 'skridla', 'laty', 'kontralaty', 'dvi', jadro('mw', 200), 'osb', ['rost', {v: 'mw'}], 'sdk'),
  S('strecha', 'Škridla, PIR nad krokvami', 'skridla', 'laty', 'kontralaty', 'difuzna', ['pir', {t: 160}], 'parozabrana', 'debnenie', jadro(null, 180)),
  S('strecha', 'Plech, vlna medzi a pod krokvami', 'plech', 'rohoz', 'debnenie', 'kontralaty', 'difuzna', jadro('mw', 200), ['rost', {t: 60, v: 'mw'}], 'parozabrana', 'cd', 'sdk'),
  S('strecha', 'Trapézový plech, nezateplená', 'trapez', 'laty', 'kontralaty', 'difuzna', jadro(null, 180)),
  S('strecha', 'Asfaltový šindeľ, nezateplená', 'sindel', ['osb', {t: 22}], 'kontralaty', 'difuzna', jadro(null, 180)),
  S('strecha', 'Škridla na väzníkoch', 'skridla', 'laty', 'kontralaty', 'difuzna', jadro(null, 120, {m: 'Väzník'})),
  S('strecha', 'Plech na väzníkoch', 'plech', 'rohoz', 'debnenie', 'kontralaty', 'difuzna', jadro(null, 120, {m: 'Väzník'})),
  S('strecha', 'Plochá na drevených stropniciach', 'stresna', 'geotextilia', ['eps', {t: 240, m: 'EPS so spádom'}], 'parozabrana', ['osb', {t: 22}], jadro(null, 240, {m: 'Stropnice'}), ['rost', {t: 30, roz: 400}], 'sdk'),
  S('strecha', 'Plochá so štrkom na železobetóne', 'strk', 'geotextilia', 'stresna', ['eps', {t: 240, m: 'EPS so spádom'}], 'parozabrana', ['zb', {jadro: true}], 'omietkaV'),
  S('strecha', 'Zelená extenzívna na železobetóne', 'rozchodnik', 'substrat', 'geotextilia', 'nopova', 'stresna', ['eps', {t: 240, m: 'EPS so spádom'}], 'parozabrana', ['zb', {jadro: true}], 'omietkaV'),
  S('podlaha', 'Na teréne, dlažba', 'dlazba', 'lepidlo', 'poter', 'separacna', ['eps', {t: 150}], 'hydro', 'beton', 'strkL', 'zemina'),
  S('podlaha', 'Na teréne, drevená podlaha', 'drevoPodl', 'poter', 'separacna', ['eps', {t: 150}], 'hydro', 'beton', 'strkL', 'zemina'),
];

const text = (v, max = 80) => typeof v === 'string' ? v.slice(0, max) : '', cislo = (v, min, max) => Number.isFinite(v) && v >= min && v <= max ? v : null;
export function platnaVrstva(w) {
  const x = w && latka(w.k), dvoje = (q, min, max) => Array.isArray(q) && q.length === 2 && q.every(c => Number.isFinite(c) && c >= min && c <= max), v = {k: x ? x.k : null, m: text(w && w.m), t: cislo(w && w.t, 0, 5000), g: cislo(w && w.g, 0, 200)}; if (w && w.jadro === true) { v.jadro = true; if (x) return v; v.v = latka(w.v) ? w.v : null; const tv = cislo(w.tv, 1, 5000); if (tv) v.tv = tv; } else if (x && x.rost || w && w.b > 0 && w.roz > 0) { v.b = cislo(w.b, 5, 1000) || 60; v.roz = cislo(w.roz, 20, 5000) || 625; v.v = latka(w.v) ? w.v : null; }
  if (x && x.kl) { if (dvoje(w.f, 300, 7000)) v.f = w.f.slice(); if (typeof w.vod === 'boolean') v.vod = w.vod; if (Number.isFinite(w.zac) && w.zac >= 0 && w.zac <= 7000) v.zac = w.zac; if (dvoje(w.sp, 20, 1000)) v.sp = w.sp.slice(); if (Number.isFinite(w.skara) && w.skara >= 0 && w.skara <= 20) v.skara = w.skara; } return v;
}
export const idSkladby = v => typeof v === 'string' && /^s\d{1,6}$/.test(v) ? v : null;
export const platneSkladby = L => (Array.isArray(L) ? L : []).slice(0, 200).map(r => { let mam = false; return {id: idSkladby(r && r.id), n: text(r && r.n), d: r && DRUHY_SKLADIEB.some(q => q[0] === r.d) ? r.d : null, vrstvy: (r && Array.isArray(r.vrstvy) ? r.vrstvy : []).slice(0, 40).map(platnaVrstva).filter(v => !v.jadro || !mam && (mam = true))}; }).filter(s => s.id);

// nosná vrstva s rozmerom prvku; bez prvku jej vlastná hrúbka a obvyklé drevo 60 po 625
const RAM = {b: 60, roz: 625};
export const sJadrom = (s, J = null) => s.vrstvy.map(v => { if (!v.jadro) return v; const {b, roz} = {...RAM, ...J}, t = J ? J.t : v.t; return v.k ? {...v, t} : {...v, t, b, roz}; });
export function strany(s) { const i = s.vrstvy.findIndex(v => v.jadro); return i < 0 ? {von: [], jadro: null, dnu: s.vrstvy} : {von: s.vrstvy.slice(0, i).reverse(), jadro: s.vrstvy[i], dnu: s.vrstvy.slice(i + 1)}; }
export const hrubka = (s, J = null) => sJadrom(s, J).reduce((a, v) => a + (v.t || 0), 0);
// tiaž vrstvy: plná látka, alebo laty (rám) a výplň medzi nimi v pomere šírky k rozstupu
export function tiazVrstvy(v) {
  if (v.t == null) return 0; const x = latka(v.v), pas = v.b && v.roz ? Math.min(1, v.b / v.roz) : 0; if (v.jadro && !v.k) return v.t / 1000 * pas * G_DREVA + (x ? Math.min(v.t, v.tv || v.t) / 1000 * (1 - pas) * x.g : 0);
  return v.b && v.roz ? v.t / 1000 * (pas * (v.g || 0) + (x ? (1 - pas) * x.g : 0)) : v.t / 1000 * (v.g || 0);
}
export const tiaz = (s, J = null) => sJadrom(s, J).reduce((a, v) => a + tiazVrstvy(v), 0);
const mm = v => String(Math.round(v * 10) / 10).replace('.', ',');
// text vrstvy do popisu a tabuľky: „OSB 3 – 15 mm“, „Drevený rošt 60/40 po 625 mm, minerálna vlna 40 mm“
export function popisVrstvy(v, druh = null) {
  const x = latka(v.v), vypln = x ? x.n[0].toLowerCase() + x.n.slice(1) + ' ' + mm(v.jadro && v.tv ? Math.min(v.tv, v.t) : v.t) + ' mm' : '', meno = v.m || (v.jadro ? NOSNE[druh] || NOSNE.podlaha : 'Vrstva');
  if (v.b && v.roz) return meno + ' ' + mm(v.b) + '/' + mm(v.t || 0) + ' po ' + mm(v.roz) + ' mm' + (vypln ? ', ' + vypln : ''); if (v.jadro && !v.k) return meno + (v.t ? ' ' + mm(v.t) + ' mm' : '') + (vypln ? ', ' + vypln : ''); const l = latka(v.k); return meno + (v.t && !(l && l.folia && v.t < 1) ? ' ' + mm(v.t) + ' mm' : '');
}
