// Okno a dvere na obrazovke: ukážem na stenu, vidím otvor s kótami k rohu, stene alebo susednému otvoru; klik = vložené, ďalší klik ďalší. Číslo + Enter = presná vzdialenosť od bližšej strany, Tab = od druhej; v strede steny, medzery a úseku sa chytí presne.
//   Otvor je časť steny (model/otvory.js), preto nemá vlastný prvok – vybratý má id „stena:o1“ a jeho panel dáva vyberOtvorov(). Úchopy: zakazka/uchopyOtvorov.js.
// Vlastník: tento súbor; zvonka OTVOR_UI (nástroje okno, dvere), vyberOtvorov(c, ids, zmiesane) → riadky panelu (c.konce = názvy začiatku a konca steny v pohľade na stenu, meria sa po ráme), panelNastroja(d, voľby, daj, kde?) → riadky nástroja (kde 'von' | 'dnu' = stena je známa), vlozOtvor(model, stena, {…}) → návrh nového otvoru, nazovOtvoru(o), kotyVybrateho(m, id) → kóty jedného vybratého otvoru.
import {h} from '../spolocne/ui.js';
import {cast, dvojica, hodnota, pole, prepinac, seg, spolocne, dalsie, dole, upravy} from '../zakazka/polia.js';
import {mriezkaVzorov, nazovVzoru} from '../zakazka/vzoryStien.js';
import {ramOtvoru, zmenRam, vyskaPrekladu} from '../model/ramOtvoru.js';
import {PONUKA, OTVOR, OTVOR_DNU, idOtvoru, pridajOtvor, najdiOtvor, zmenOtvor} from '../model/otvory.js';
import {stenaPod, miesto, osad, odstupy, usekyLica, kotyOtvoru, smery} from '../model/miestoOtvoru.js';
import {vonkajsia} from '../model/drevostena.js';
import {castPrekladu} from './murivo.js';
import {jeDrevena, typSteny} from '../model/typSteny.js';
import {rolaSteny} from '../model/rolaSteny.js';
import {odcitaj, plus, jednotkovy} from '../model/rovina.js';

const mm = v => Math.round(v).toLocaleString('sk-SK'), DOSAH = 400, PRI_PX = 12;      // mm: v pôdoryse sa stena chytí aj kúsok vedľa; px: na toľko sa otvor chytí stredu alebo úseku
export const nazovOtvoru = o => o.d === 'okno' ? 'Okno' : 'Dvere';
const KRIDLA = {okno: [['1', '1'], ['2', '2'], ['0', 'Pevné']], dvere: [['1', '1'], ['2', '2'], ['s', 'Posuvné'], ['0', 'Otvor', 'len otvor bez dverí']]}, zKr = v => v === 's' ? 's' : +v;
// ľavé dvere = pánty vľavo pri pohľade zo strany, kam sa otvárajú
const ruka = o => (o.zav === 'a') === (o.str === -1) ? 'l' : 'p', zavPodla = (r, str) => (r === 'l') === (str === -1) ? 'a' : 'b';
let zvonka = true;      // vzdialenosti sa merajú po vonkajšom alebo vnútornom líci steny

// riadky spoločné pre nástroj aj vybraté otvory: H = hodnoty (null = rôzne), daj(fn(otvor))
function riadkyRozmeru(d, H, daj) {
  const kluc = r => r.join('|'), sel = h('select', {trieda: 'rp-sel', 'aria-label': 'rozmer z ponuky', 'data-ponuka': '', onchange: () => { const r = PONUKA[d].find(q => kluc(q) === sel.value); if (r) daj(o => { [o.w, o.h, o.p] = r; }); }}), akt = kluc([H.w, H.h, H.p]);
  sel.append(...(PONUKA[d].some(r => kluc(r) === akt) ? [] : [h('option', {value: '', selected: true, disabled: true}, H.w == null || H.h == null ? 'rôzne' : 'vlastný')]), ...PONUKA[d].map(r => h('option', {value: kluc(r), selected: kluc(r) === akt}, mm(r[0]) + ' × ' + mm(r[1]))));
  return [dole(dvojica('Šírka × výška', [['šírka otvoru', H.w, v => daj(o => { o.w = v; }), {min: 100}], ['výška otvoru', H.h, v => daj(o => { o.h = v; }), {min: 100}]]), 'miera'),
    d === 'okno' || H.p ? dole(pole(d === 'okno' ? 'Parapet' : 'Nad podlahou', H.p, 'mm', v => daj(o => { o.p = v; }), {min: 0}), d === 'okno' ? 'drz' : 'uprava') : null,
    dole(h('div', {trieda: 'rp-r'}, h('span', {}, 'Rozmer'), sel), 'miera'), dole(seg('Krídla', H.kr == null ? null : String(H.kr), KRIDLA[d], v => daj(o => { o.kr = zKr(v); }), 'data-kridla'), 'druh')];
}

// voľby nástroja Okno / Dvere (pôdorys, 3D aj pohľad na stenu); daj(fn(voľby)). Obvodová a vnútorná stena majú svoje rozmery – použijú sa tie, ku ktorým stena pod kurzorom patrí
export function panelNastroja(d, o, daj, kde = null) {
  const sada = q => (kde || q.kde) === 'dnu' ? q.dnu : q, rozmer = fn => daj(q => { const c = {...q, ...sada(q)}; fn(c); for (const k of ['w', 'h', 'p']) sada(q)[k] = c[k]; q.kr = c.kr; });
  return [cast(kde ? 'Rozmer' : 'Výplň otvoru'), kde ? null : dole(seg('V stene', o.kde, [['von', 'Obvodová'], ['dnu', 'Vnútorná']], v => daj(q => { q.kde = v; }), 'data-kde')), ...riadkyRozmeru(d, {...o, ...sada(o)}, rozmer),
    d === 'dvere' && o.kr === 1 ? dole(seg('Pánty', o.ruka, [['l', 'Ľavé'], ['p', 'Pravé']], v => daj(q => { q.ruka = v; }), 'data-ruka'), 'drz') : null, ...upravy(pole('Krok posunu', o.krok, 'mm', v => daj(q => { q.krok = v; }), {max: 1000}),
    pole('Rozdeliť stenu na', o.useky || null, 'úsekov', v => daj(q => { q.useky = v || 0; }), {prazdne: true, max: 20, placeholder: '–'}))].filter(Boolean);
}
const nastroj = d => ({
  moznosti: {...OTVOR[d], dnu: {...OTVOR_DNU[d]}, kde: 'von', ruka: 'l', krok: 10}, bezCiary: true, volny: true,      // miesto si nájde sám – rohy, hrany a stredy iných prvkov sa pri ňom nechytajú (24. 12. používateľ: „vyskakujú nejaké čierne body, neviem načo“)
  panel: c => panelNastroja(d, c.o, fn => c.K.nastav(M => fn(M[d]))),
  tab: o => { o.druha = !o.druha; },      // číslo platí pre druhú stranu; pánty: Shift + koliesko (druhyNastrojov.js) alebo panel
  navrh(c) { const N = c.cislo >= 0 ? poloz(c, d, c.cislo) : null; return N && !N.chyba ? N : poloz(c, d, null); },
  cislo: (c, body, K, L) => poloz(c, d, L), cisloHned: true,
});
// otvor v stene pod kurzorom; L = napísaná vzdialenosť (inak podľa kurzora)
function poloz(c, d, L) {
  const m = c.m, pd = w => m.podlazia.find(x => x.id === w.pd) || m.podlazia[0], steny = m.prvky.filter(p => p.typ === 'stena' && c.Z.viditelny(p, 'stena') && (c.pohlad === '3d' || pd(p) === c.pd)), luc = c.luc(), X = luc && stenaPod(steny, luc, w => pd(w).z, DOSAH); if (!X) return {chyba: 'Ukáž na stenu.'};
  const {w, strana, s} = X, u = jednotkovy(odcitaj(w.b, w.a)); return vlozOtvor(m, w, {d, o: c.o, strana, s, L, dosah: c.naMm(PRI_PX, [...plus(w.a, u, s), pd(w).z])});
}
// nový otvor so stredom v s: {prvky, ids, o, D (odstupy), koty, miery [{v (smer k tomu, od čoho sa meria), B (kraj otvoru), d, akt (túto určí číslo)}…], von (smer od steny ku kótam), pri (čoho sa chytil), useky [{s, X, co}…] (steny rozdelenej na úseky), popis, hotovo} | {chyba} – pôdorys, 3D aj pohľad na stenu
//   strana = na ktorej strane steny sa meria (miestoOtvoru.js), str = kam sa otvára, dosah = mm, na ktoré sa chytí stredu a úseku, L = napísaná vzdialenosť od bližšej strany (o.druha: od druhej), presne = stred presne v s
export function vlozOtvor(m, w, {d, o: volby, strana, str = strana, s: kde, L = null, dosah, presne = false}) {
  const M = miesto(m.prvky, m.typy, m.podlazia, w), {ruka: r, krok, dnu, kde: _, druha, useky = 0, ...rozmer} = volby, vonku = rolaSteny(w, m.prvky.filter(p => p.typ === 'stena'), m.typy).vonku, nova = {...w}, o = pridajOtvor(nova, {d, s: 0, ...rozmer, ...(vonku ? {} : dnu), zav: zavPodla(r, str), str});
  const R = osad(M, o, kde - o.w / 2, {krok: presne ? 0 : krok, strana, stred: dosah, useky}); if (!R) return {chyba: nazovOtvoru(o) + ' ' + mm(o.w) + ' sa sem nezmestí.'};
  const D0 = odstupy(M, {...o, s: R.s}, strana), od = D0.l.d <= D0.p.d === !druha ? 'l' : 'p'; let {s, pri} = R;
  if (L != null) { const chce = od === 'l' ? D0.l.s + L : D0.p.s - L - o.w, P = osad(M, o, chce, {krok: 0}); if (Math.abs(P.s - chce) > 1) return {chyba: 'Vo vzdialenosti ' + mm(L) + ' sa ' + nazovOtvoru(o).toLowerCase() + ' nezmestí.'}; s = P.s; pri = null; }
  o.s = s; const D = odstupy(M, o, strana), na = q => plus(plus(w.a, M.u, q), M.n, strana * w.t / 2), miery = [['l', o.s, -1], ['p', o.s + o.w, 1]].map(([k, kraj, zn]) => ({v: [M.u[0] * zn, M.u[1] * zn], B: na(kraj), d: D[k].d, akt: k === od})), OD = {roh: 'od rohu', stena: 'od steny', otvor: 'od otvoru'};
  return {prvky: m.prvky.map(p => p === w ? nova : p), ids: [idOtvoru(w, o)], hotovo: true, o, D, koty: kotyOtvoru(M, o, strana), miery, von: [M.n[0] * strana, M.n[1] * strana], pri, useky: useky > 1 ? usekyLica(M, o.s + o.w / 2, strana, useky).map(q => ({...q, X: na(q.s)})) : [], popis: mm(o.w) + ' × ' + mm(o.h) + ' · ' + mm(D[od].d) + ' ' + OD[D[od].co] + (pri ? ' · ' + pri : '')};
}
export const OTVOR_UI = {typ: 'otvor', nazov: 'Otvor', nastroje: {okno: nastroj('okno'), dvere: nastroj('dvere')}};

// strana, na ktorej sa merajú vzdialenosti vybratého otvoru
const stranaMerania = (m, w) => vonkajsia(w, m.prvky.filter(p => p.typ === 'stena')) * (zvonka ? 1 : -1);
export function kotyVybrateho(m, id) { const N = najdiOtvor(m.prvky, id); return N ? kotyOtvoru(miesto(m.prvky, m.typy, m.podlazia, N.w), N.o, stranaMerania(m, N.w)) : []; }

export function vyberOtvorov(c, ids, zmiesane) {
  const m = c.m, N = ids.map(id => najdiOtvor(m.prvky, id)).filter(Boolean), sp = f => spolocne(N, f), d = sp(({o}) => o.d), daj = fn => c.S.zmen(M => { for (const {w, o} of N) { const W = M.prvky.find(p => p.id === w.id); zmenOtvor(W, o.id, q => { const w0 = q.w; fn(q, W); if (q.w !== w0) q.s += (w0 - q.w) / 2; }); } });      // zmena šírky: stred otvoru ostane na mieste
  const H = Object.fromEntries(['w', 'h', 'p', 'kr'].map(k => [k, sp(({o}) => o[k])])), out = [cast(zmiesane || N.length > 1 ? (d === 'okno' ? 'Okná' : d === 'dvere' ? 'Dvere' : 'Okná a dvere') + ' (' + N.length + ')' : c.konce ? 'Rozmer' : 'Výplň otvoru')];      // v pohľade na stenu sú rozmery v paneli, inak v lište
  if (d) out.push(...riadkyRozmeru(d, H, daj)); else out.push(dole(dvojica('Šírka × výška', [['šírka otvoru', H.w, v => daj(o => { o.w = v; }), {min: 100}], ['výška otvoru', H.h, v => daj(o => { o.h = v; }), {min: 100}]]), 'miera'));
  if (d === 'dvere' && [1, 2].includes(H.kr)) { const von = w => vonkajsia(w, m.prvky.filter(p => p.typ === 'stena'));
    if (H.kr === 1) out.push(dole(seg('Pánty', sp(({o}) => ruka(o)), [['l', 'Ľavé'], ['p', 'Pravé']], v => daj(o => { o.zav = zavPodla(v, o.str); }), 'data-ruka'), 'drz'));
    out.push(dole(seg('Otvárajú sa', sp(({w, o}) => o.str === von(w) ? 'von' : 'dnu'), [['dnu', 'Dnu'], ['von', 'Von']], v => daj((o, W) => { const r = ruka(o); o.str = von(W) * (v === 'von' ? 1 : -1); o.zav = zavPodla(r, o.str); }), 'data-otvara'))); }
  if (N.length === 1) { const {w, o} = N[0], M = miesto(m.prvky, m.typy, m.podlazia, w), zn = c.konce ? 0 : stranaMerania(m, w), D = odstupy(M, o, zn), [a, b] = c.konce || smery(w), P = [[a, D.l, v => D.l.s + v], [b, D.p, v => D.p.s - v - o.w]]; if (a === 'Vpravo' || a === 'Hore') P.reverse();
    out.push(...upravy(c.konce ? null : seg('Merané', zvonka ? 'von' : 'dnu', [['von', 'Zvonka'], ['dnu', 'Zvnútra']], v => { zvonka = v === 'von'; c.K.vyber(ids); }, 'data-merane'), P.map(([n, q, naS]) => pole(n, q.d, 'mm', v => daj(x => { x.s = naS(v); }), {min: -1e5})))); }
  const V = N.filter(({w}) => jeDrevena(w)); if (N.length && V.length === N.length) out.push(...castRamu(c, N, d, sp, daj));
  if (!V.length && N.length) out.push(...castPrekladu(c, N)); return out.filter(Boolean);
}
// orámovanie v drevenej stene: spôsob obrázkom, výška prekladu a koľko stĺpikov ho nesie; zriedkavé voľby po rozbalení
function castRamu(c, N, d, sp, daj) {
  const m = c.m, typ = w => typSteny(m.typy, w.tid), R = f => sp(({w, o}) => f(ramOtvoru(typ(w), o, m.typy))), zmen = (k, v) => daj((o, W) => zmenRam(o, typ(W), m.typy, k, v)), pocet = (n, k, moz) => seg(n, String(R(r => r[k])), moz.map(v => [String(v), String(v)]), v => zmen(k, +v), 'data-ram-' + k), {w, o} = N[0], ma = R(r => r.preklad !== null), uloz = R(r => r.uloz);
  // vybratý spôsob patrí týmto otvorom; vlastný má všetko vo svojich kusoch, preto sa jeho počty menia v okne detailu
  const ids = N.map(({w, o}) => w.id + ':' + o.id), prirad = (M, k) => ids.forEach(id => { const q = najdiOtvor(M.prvky, id); if (q) zmenRam(q.o, typSteny(M.typy, q.w.tid), M.typy, 'v', k); }), ram = M => { const q = najdiOtvor(M.prvky, ids[0]); return q ? ramOtvoru(typSteny(M.typy, q.w.tid), q.o, M.typy) : {}; }, hotovy = !R(r => !!r.vlastny);
  return [cast('Orámovanie'), ...mriezkaVzorov({druh: d || 'okno', typ: typ(w), hodnota: R(r => r.v), detaily: {S: c.S, typy: m.typy, prirad, otvor: novy => c.naDetail({druh: 'otvor', typy: [w.tid], otvor: {...o}, vyska: w.v, ram, kluc: M => ram(M).v, prirad, novy})}}), hodnota('Spôsob', nazovVzoru('okno', R(r => r.v), m.typy)),
    ma ? pole('Výška prekladu', sp(({o}) => o.pr == null ? undefined : o.pr), 'mm', v => daj(o => { if (v) o.pr = v; else delete o.pr; }), {prazdne: true, min: 20, max: 1999, placeholder: mm(vyskaPrekladu(typ(w), {...o, pr: null}))}) : null, hotovy && uloz === 'stlp' ? pocet('Pod prekladom', 'n', [0, 1, 2, 3]) : null,
    ...dalsie('ram', [hotovy ? pocet('Priebežných stĺpikov', 'k', [1, 2]) : null, !hotovy ? null : uloz === 'zarez' ? pole('Zapustenie', R(r => r.z), 'mm', v => zmen('z', v), {min: 5, max: 60}) : null, R(r => r.np > 0 && r.preklad === 'otvor') ? pole('Medzera pod prekladom', R(r => r.m), 'mm', v => zmen('m', v), {min: 0, max: 100}) : null,
      hotovy && d === 'okno' ? pocet('Parapetných priečok', 'pa', [1, 2]) : null, hotovy && d === 'okno' ? prepinac('Krajné pod parapetom', R(r => r.kr), v => zmen('kr', v)) : null, d === 'dvere' ? prepinac('Prah aj cez dvere', R(r => r.prah), v => zmen('prah', v)) : null].filter(Boolean))].filter(Boolean);
}
