// Test drevodomu: typ steny, rám (rohy, styky, raster, otvory, ručné úpravy), panely, značky, okná a dvere v murovanej aj drevenej stene, strop, vrstvy a dosky, kontroly; na konci skúška v prehliadači (skusobna.mjs).
// Rozmery sú vymyslené. Spustenie: cd api && node test/drevodom.test.mjs (len výpočty: node test/drevodom.test.mjs vypocty)
import {TYPY_STIEN, platneTypyStien, typSteny, vyskaPrahu, vyskaVrchu} from '../../app/model/typSteny.js';
import {ramSteny, stykyKusov} from '../../app/model/ram.js';
import {ramy, ocislujSteny, dosadRohy, prehod, zmenTyp, deliaceMiesta, cislaKusov, hmotnost, stuzenie, znackaSteny} from '../../app/model/drevostena.js';
import {kontrolaDrevodomu} from '../../app/model/kontrolaDrevodomu.js'; import {rozdel} from '../../app/model/ciaraPrvku.js';
const rozdelStenu = (M, w, s) => { const R = rozdel(M.prvky, w.id, s, M.typy); return R.ids ? M.prvky.find(p => p.id === R.ids[1]) : null; };
import {rohyDriev, rohyPomurnic} from '../../app/model/steny.js';
import {kolizie, kolizieTelies, telesaModelu, prienikyVnutri} from '../../app/model/kolizie.js';
import {drevaModelu} from '../../app/model/dreva.js';
import {posunKoniec, posunRovnobezne} from '../../app/model/upravy.js';
import {obratCasti, daSaRozdelit, spojCasti} from '../../app/model/castiSteny.js';
import {jeUpravena, rozsahKusu, pridajStojku, posunStojku, sirkaStojky, zmazKus, vratKus, vratVsetko, poleOtvoru, miestoStojky} from '../../app/model/upravyRamu.js';
import {miesto, osad, odstupy, potiahni, stenaPod} from '../../app/model/miestoOtvoru.js';
import {STROP, TYP_STROPU, rozlozStrop, smerStropnic, navrhVysky} from '../../app/model/strop.js';
import {vrstvySteny, doskySteny, vykazVrstiev} from '../../app/model/oplastenie.js';
import {premen, posunT} from '../../app/model/premena.js';
import {kopirujPrvky, kopirovatelne} from '../../app/model/kopia.js';
import {zmazVybrate} from '../../app/model/zmazanie.js';
import {kvadre} from '../../app/model/otvory.js';
import {podklady} from '../../app/model/podklad.js';
import {novaStrecha, vyskaOdkvapu} from '../../app/model/odkvap.js';
import {doplnModel} from '../../app/projekt/model.js';
import {vykazReziva} from '../../app/model/vykaz.js';
let ok = 0, zle = 0; const chk = (n, c, d = '') => { if (c) ok++; else { zle++; console.log('ZLE:', n, d); } };
const blizko = (a, b, t = 0.6) => Math.abs(a - b) <= t, J = JSON.stringify, kopia = x => JSON.parse(J(x));
const [AW, IW, IN] = TYPY_STIEN, PD = [{id: 'p1', n: '1.NP', z: 0, h: 3000}];
const st = (id, a, b, x = {}) => { const tid = 'tid' in x ? x.tid : 'DS1', t = tid ? typSteny([], tid).h : 300; return {id, typ: 'stena', pd: 'p1', hl: 'h1', a, b, t, v: 3000, ...(tid ? {tid} : {}), pom: tid ? null : {s: 145, v: 45}, ...x}; };
const otvor = (id, d, s, w, p, h, x = {}) => ({id, d, s, w, p, h, kr: 1, zav: 'a', str: 1, ...x});
const ram = x => ramSteny({typ: AW, L0: 0, L1: 6000, v: 3000, ...x}), kus = (R, k) => R.kusy.find(q => q.k === k), stojky = R => R.kusy.filter(q => q.meno === 'stojka');
// kusy rámu sa neprekrývajú (obrys po výrezoch: porovná sa plocha spoločného prieniku obdĺžnikov so započítaným zapustením)
const cezSeba = (R, zap = 0) => { const K = R.kusy, out = []; for (let i = 0; i < K.length; i++) for (let j = i + 1; j < K.length; j++) { const a = K[i], b = K[j], s = Math.min(a.s1, b.s1) - Math.max(a.s0, b.s0), z = Math.min(a.z1, b.z1) - Math.max(a.z0, b.z0); if (s > 0.6 && z > 0.6 + ((a.meno === 'stojka') !== (b.meno === 'stojka') ? zap : 0)) out.push(a.k + '×' + b.k); } return out; };

{ // plná stena 6 m: prah, vrch, rohové stojky, raster osí 625 od začiatku
  const R = ram({konce: ['roh', 'roh']}), S = stojky(R).map(q => q.s0);
  chk('rám: rohové stojky 140 na koncoch', blizko(kus(R, 'ka').s1, 140) && blizko(kus(R, 'kb').s0, 5860));
  chk('rám: stojky v osiach rastra', S.filter(s => s > 0 && s < 5860).every(s => blizko((s + 30) % 625, 0) || blizko((s + 30) % 625, 625)) && stojky(R).length === 11, J(S));
  chk('rám: prah 60, vrch 140, stojka medzi nimi', kus(R, 'prah0.0.0').z1 === 60 && kus(R, 'vrch0.0').z0 === 2860 && kus(R, 'r1').z0 === 60 && kus(R, 'r1').z1 === 2860);
  chk('rám: bez chýb a bez prekrytia', !R.chyby.length && !cezSeba(R).length, J([R.chyby, cezSeba(R)]));
  const Z = ram({konce: ['roh', 'roh'], typ: {...AW, zap: 5}}); chk('zapustenie: stojka dlhšia o 5 mm na oboch koncoch, prah má výrezy', blizko(kus(Z, 'r1').z0, 55) && blizko(kus(Z, 'r1').z1, 2865) && kus(Z, 'prah0.0.0').B.length > 40);
  const K = ram({smer: -1, r0: 6000}); chk('raster od konca steny', stojky(K).some(q => blizko(q.s0 + 30, 6000 - 625)));
}
{ // okno: priebežná + krátka stojka, preklad na krátkych, parapet medzi nimi, skrátené stojky v rastri
  const R = ram({otvory: [otvor('o1', 'okno', 2000, 1500, 900, 1400)]});
  chk('okno: krátke stojky tesne pri svetlosti, priebežné za nimi', blizko(kus(R, 'o1:l0').s1, 2000) && blizko(kus(R, 'o1:p0').s0, 3500) && blizko(kus(R, 'o1:kl').s1, 1940) && blizko(kus(R, 'o1:kp').s0, 3560));
  chk('okno: preklad leží na krátkych stojkách', blizko(kus(R, 'o1:pr').s0, 1940) && blizko(kus(R, 'o1:pr').s1, 3560) && kus(R, 'o1:pr').z0 === 2300 && kus(R, 'o1:l0').z1 === 2300 && kus(R, 'o1:pr').z1 === 2440);
  chk('okno: parapet medzi krátkymi stojkami, vrch vo výške parapetu', blizko(kus(R, 'o1:pa').s0, 2000) && kus(R, 'o1:pa').z1 === 900 && kus(R, 'o1:pa').z0 === 840);
  chk('okno: skrátené stojky v osiach 2500 a 3125 nad aj pod', ['r4d', 'r4h', 'r5d', 'r5h'].every(k => kus(R, k)) && !kus(R, 'r4') && blizko(kus(R, 'r4d').s0, 2470));
  chk('okno: bez prekrytia', !cezSeba(R).length, J(cezSeba(R)));
  const S = ram({otvory: [otvor('o1', 'okno', 2000, 2000, 900, 1400)]}); chk('preklad nad širším otvorom je vyšší (typ: nad 1600 → 200)', kus(S, 'o1:pr').z1 - kus(S, 'o1:pr').z0 === 200);
  const P = ram({otvory: [otvor('o1', 'okno', 2000, 1500, 900, 1400, {pr: 240})]}); chk('vlastná výška prekladu', kus(P, 'o1:pr').z1 - kus(P, 'o1:pr').z0 === 240);
  const D = ram({otvory: [otvor('o1', 'dvere', 2000, 900, 0, 2100)]}); chk('dvere: bez parapetu, prah pokračuje', !kus(D, 'o1:pa') && D.kusy.filter(q => q.meno === 'prah').length === 1);
  const E = ram({typ: {...AW, prahDvere: false}, otvory: [otvor('o1', 'dvere', 2000, 900, 0, 2100)]}); chk('dvere: prah prerušený, keď to typ chce', E.kusy.filter(q => q.meno === 'prah').length === 2 && !cezSeba(E).length);
  const N = ram({typ: {...AW, prb: 60, prn: 2}, otvory: [otvor('o1', 'okno', 2000, 1500, 900, 1400)]}); chk('preklad z dvoch kusov vedľa seba', N.kusy.filter(q => q.meno === 'preklad').length === 2);
}
{ // raster a styky: os pod stykom dosiek musí byť krytá; stojka, ktorej niečo prekáža, dosadne vedľa
  const T = ram({T: [{id: 's9', s: 3000, t: 120}]}); chk('styk T: dve stojky na osi vnútornej steny', blizko(kus(T, 'ts9:0').s0, 2940) && blizko(kus(T, 'ts9:1').s1, 3060));
  const U = ram({T: [{id: 's9', s: 3185, t: 120}]}); chk('raster: prekáža styk → stojka tesne vedľa kryje os 3125', blizko(kus(U, 'r5').s1, kus(U, 'ts9:0').s0) && kus(U, 'r5').s1 >= 3125 - 0.5, J([kus(U, 'r5'), kus(U, 'ts9:0')]));
  const V = ram({T: [{id: 's9', s: 3125, t: 120}]}); chk('raster: os krytá stykom → ďalšia stojka netreba', !kus(V, 'r5'));
  const W = ram({typ: IW, L1: 3000, T: [{id: 's9', s: 60, t: 120}]}); chk('styk pri konci steny: koncová stojka sa počíta, pridá sa jedna', kus(W, 'ts9:0') && !kus(W, 'ts9:1') && blizko(kus(W, 'ts9:0').s0, 45));
  const X = ram({konce: ['roh', 'roh'], T: [{id: 's9', s: 70, t: 140}]}); chk('rohová stojka 140 stačí pre stenu, ktorá na roh dosadá', !X.kusy.some(q => q.k.startsWith('ts9')));
  const Y = ram({T: [{id: 's9', s: 2500, t: 120}], otvory: [otvor('o1', 'okno', 2000, 1500, 900, 1400)]}); chk('vnútorná stena v mieste okna = veta', Y.chyby.some(c => c.o === 'o1' && /vnútorná stena/.test(c.t)));
}
{ // chyby otvorov
  const c = o => ram({konce: ['roh', 'roh'], otvory: [].concat(o)}).chyby.map(x => x.t).join('; ');
  chk('otvor mimo steny', /mimo steny/.test(c(otvor('o1', 'okno', 5500, 900, 900, 1200)))); chk('otvor pri konci steny', /blízko konca/.test(c(otvor('o1', 'okno', 160, 900, 900, 1200))));
  chk('otvory cez seba', /cez seba/.test(c([otvor('o1', 'okno', 1000, 900, 900, 1200), otvor('o2', 'okno', 1500, 900, 900, 1200)]))); chk('otvory príliš blízko', /príliš blízko pri sebe/.test(c([otvor('o1', 'okno', 1000, 900, 900, 1200), otvor('o2', 'okno', 1950, 900, 900, 1200)])));
  chk('preklad vyššie ako vrch', /preklad je vyššie/.test(c(otvor('o1', 'okno', 2000, 900, 900, 1900)))); chk('otvor vyšší ako stena', /vyšší ako stena/.test(c(otvor('o1', 'okno', 2000, 900, 900, 2100))));
  chk('dobrý otvor bez chyby', c(otvor('o1', 'okno', 2000, 900, 900, 1200)) === '', c(otvor('o1', 'okno', 2000, 900, 900, 1200)));
}
{ // ručné úpravy: zrušená, pridaná, posunutá stojka
  const R = ram({bez: ['r4'], st: [{id: 'x1', s: 2600, b: 60}]}); chk('zrušená stojka rastra chýba, vlastná je na mieste', !kus(R, 'r4') && blizko(kus(R, 'x1').s0, 2600) && kus(R, 'x1').rucna === 'x1');
  chk('chýbajúca stojka = veta o rozostupe', ram({bez: ['r4']}).chyby.some(x => /viac ako raster/.test(x.t)));
  chk('vlastná stojka na osi rastra: raster ďalšiu nepridá', !kus(ram({st: [{id: 'x1', s: 2450, b: 100}]}), 'r4'));
  const O = ram({otvory: [otvor('o1', 'okno', 2000, 1500, 900, 1400)], st: [{id: 'x1', s: 2700, b: 60}]}); chk('vlastná stojka v poli okna = kus pod a nad', O.kusy.filter(q => q.k === 'x1').length === 2 && !cezSeba(O).length);
}
{ // kusy sa neprekrývajú pri žiadnej kombinácii (stovky stien); kde rám nevyjde, je veta
  let n = 0, zlych = 0, prve = '', nahoda = 7; const r = (a, b) => { nahoda = (nahoda * 1103515245 + 12345) % 2147483648; return a + Math.round(nahoda / 2147483648 * (b - a)); };
  for (let i = 0; i < 900; i++) { const typ = {...TYPY_STIEN[i % 3], zap: i % 4 === 0 ? 5 : 0, trn: i % 7 === 0 ? 2 : i % 11 === 0 ? 0 : 1, tn: r(0, 3), prahDvere: i % 5 !== 0, kus: i % 2 ? 4970 : 13000, vrchn: 1 + i % 2}, L1 = r(400, 12000), v = r(2500, 3400), O = [], T = [], st1 = []; let s = r(100, 900);
    for (let k = 0; k < 4 && s < L1; k++) { const w = r(500, 2600), dv = r(0, 1); O.push(otvor('o' + (k + 1), dv ? 'dvere' : 'okno', s, w, dv ? 0 : r(200, 1900), r(500, 2100))); s += w + r(60, 2500); }
    for (let k = 0; k < 3; k++) T.push({id: 't' + k, s: r(0, L1), t: r(100, 200)}); if (i % 6 === 0) st1.push({id: 'x1', s: r(200, Math.max(300, L1 - 300)), b: r(40, 160)});
    const R = ramSteny({typ, L0: r(-70, 70), L1, v, konce: [i % 2 ? 'roh' : 'volny', i % 3 ? 'roh' : 'styk'], r0: -r(0, 140), smer: 1, otvory: O, T, st: st1}), C = cezSeba(R, typ.zap); n++;
    if (C.length && !R.chyby.some(c => /ručne/.test(c.t)) || R.kusy.some(q => !(q.s1 - q.s0 > 1) || !(q.z1 - q.z0 > 1))) { zlych++; prve = prve || i + ': ' + C.slice(0, 3).join(', ') + ' ' + J(R.chyby.slice(0, 2)); } }
  chk('900 náhodných stien: kusy cez seba nejdú a majú kladné rozmery', zlych === 0, zlych + ' z ' + n + ' – ' + prve);
}
{ // delenie prahu a vrchu na kusy
  chk('styky: 5 932 → 4 970 + 962, vrch opačne', J(stykyKusov(5932, 4970, 625)) === '[4970]' && J(stykyKusov(5932, 4970, 625, 1000)) === '[962]');
  let zleS = 0; for (let L = 1000; L < 26000; L += 137) { const A = stykyKusov(L, 4970, 625), B = stykyKusov(L, 4970, 625, 1000), kusy = S => [0, ...S, L].slice(1).map((x, i) => x - [0, ...S][i]); if ([A, B].some(S => kusy(S).some(d => d > 4970.6 || d < Math.min(L, 624.4))) || (A.length && Math.min(...A.flatMap(a => B.map(b => Math.abs(a - b)))) < 990)) zleS++; }
  chk('styky na každej dĺžke: kus najviac 4 970, najmenej raster, vystriedané aspoň o 1 000', zleS === 0, String(zleS));
}

// ── celý model: steny v pôdoryse
const dom = (x = {}) => kopia([st('s1', [0, 0], [9000, 0], x), st('s2', [9000, 0], [9000, 6000], x), st('s3', [9000, 6000], [0, 6000], x), st('s4', [0, 6000], [0, 0], x)]), vnut = (id, a, b, x = {}) => st(id, a, b, {tid: 'DS2', ...x});
const R0 = (P, typy = []) => ramy(P, typy, PD), najdi = (R, id) => R.find(x => x.p.id === id), V0 = (P, typy = []) => drevaModelu(P, typy, PD), KOL = (P, typy = []) => kolizie(P, () => 0, V0(P, typy)), M0 = (prvky, x = {}) => ({prvky, typy: [], podlazia: kopia(PD), hladiny: [{id: 'h1'}], ...x});
{ // rohy na tupo: práve jedna stena ide cez roh, druhá na ňu dosadá; šípka ich prehodí a dĺžka to už nezmení
  const P = dom(); dosadRohy(P); const R = R0(P), S = id => najdi(R, id).tvar.S; chk('roh: dlhšia ide cez roh po vonkajší líc, kratšia končí na jej vnútornom', J(S('s1')) === '[-70,9070]' && J(S('s2')) === '[70,5930]', J([S('s1'), S('s2')]));
  chk('roh: voľba je zapísaná v oboch stenách', P[0].rohy.b === 'p' && P[1].rohy.a === 's'); chk('roh: šípka len na dosadajúcich', J(rohyDriev(P).map(r => r.w.id + r.k).sort()) === '["s2a","s2b","s4a","s4b"]');
  prehod(P[1], 'a', P[0], 'b'); const Q = R0(P); chk('šípka: roh sa prehodí', J(najdi(Q, 's1').tvar.S) === '[-70,8930]' && J(najdi(Q, 's2').tvar.S) === '[-70,5930]', J(Q.map(x => x.tvar.S)));
  posunKoniec(P, P[0], 'a', [-3000, 0], true); chk('roh sa po zmene dĺžky sám neprehodí', najdi(R0(P), 's1').tvar.S[1] === 11930, J(najdi(R0(P), 's1').tvar.S)); chk('dom: žiadny prienik', !KOL(dom()).length, J(KOL(dom()).slice(0, 2)));
  chk('šikmý roh 60°: rámy sa neprekryjú', !KOL([st('s1', [0, 0], [6000, 0]), st('s2', [6000, 0], [4000, 3464])]).length); chk('pomúrnice murovaných stien majú svoju šípku ďalej', rohyPomurnic(dom({tid: null})).length === 4);
}
{ // styk T a uzol troch stien: rám končí na líci, v prechádzajúcej stene sú stojky na jeho osi
  const P = [...dom(), vnut('s5', [4000, 0], [4000, 6000])], R = R0(P), x = najdi(R, 's5'); chk('styk T: vnútorná stena od líca po líce', J(x.tvar.S) === '[70,5930]', J(x.tvar.S)); chk('styk T: dve stojky v obvodovej', najdi(R, 's1').dreva.filter(d => d.kluc.startsWith('ts5')).length === 2); chk('styk T: bez prieniku', !KOL(P).length, J(KOL(P)[0]));
  const U = [st('s1', [0, 0], [5000, 0]), st('s2', [5000, 0], [9000, 0]), vnut('s3', [5000, 0], [5000, 4000])]; chk('uzol: panely v priamke a priečna stena sa neprekryjú', !KOL(U).length, J(KOL(U)[0]));
  const K = [...dom(), st('s5', [-1000, 3000], [10000, 3000])]; chk('drevené steny cez seba = prienik s vetou', KOL(K).some(k => /drevené steny idú cez seba/.test(k.preco)), J(KOL(K)));
}
{ // starý projekt bez drevených stien sa otvorí a počíta rovnako
  const stary = () => ({typ: 'lnstatik-projekt', cislo: 'SKUSKA', model: {prvky: dom({tid: null}).concat([{id: 'v1', typ: 'vaznik', pd: 'p1', hl: 'h1', a: [1000, -150], b: [1000, 6150], tid: 'V1'}])}}), a = stary(), b = doplnModel(stary());
  chk('starý projekt: steny bez nových údajov', J(b.model.prvky.slice(0, 4)) === J(a.model.prvky.slice(0, 4)) && !b.model.typy.some(t => /^(DS|ST)/.test(t.id)), J(b.model.prvky[0]));
  const p = doplnModel({model: {prvky: [st('s1', [0, 0], [5000, 0], {tid: 'DS7', t: 999, otvory: [otvor('o1', 'okno', 1000, 900, 900, 1200), {id: 'zle', w: 'x'}, otvor('o1', 'okno', 1, 900, 900, 1200)]})], typy: [{id: 'DS7', n: 'Moja', b: 80, h: 160, roz: -5}]}}), t = p.model.typy.find(x => x.id === 'DS7');
  chk('otvorenie: chybné hodnoty typu nahradí predvolené, hrúbka steny je podľa typu', t.b === 80 && t.h === 160 && t.roz === 625 && p.model.prvky[0].t === 160 && p.model.prvky[0].c === 1); chk('otvorenie: nezmyselné a zdvojené otvory preč', p.model.prvky[0].otvory.length === 1);
}
{ // okná držia miesto v dome; posun, kópia a zmazanie ich nesú so stenou
  const P = dom({otvory: [otvor('o1', 'okno', 2000, 900, 900, 1200)]}), stred = (w, o) => { const L = Math.hypot(w.b[0] - w.a[0], w.b[1] - w.a[1]), s = o.s + o.w / 2; return [w.a[0] + (w.b[0] - w.a[0]) / L * s, w.a[1] + (w.b[1] - w.a[1]) / L * s].map(Math.round); }, kde = () => J(stred(P[0], P[0].otvory[0])), pred = kde();
  posunKoniec(P, P[0], 'a', [-1500, 0]); chk('predĺženie začiatku steny: okno ostane na mieste', kde() === pred && P[0].otvory[0].s === 3500); posunRovnobezne(P, P[1], -400); chk('posun susednej steny: okno ostane na mieste', kde() === pred);
  premen(P, ['s1'], posunT([500, 200])); chk('posun steny: okno ide s ňou', P[0].otvory[0].s === 3500); premen(P, ['s1:o1'], posunT([300, 50])); chk('posun samotného okna: po stene', P[0].otvory[0].s === 3800);
  const Q = dom({otvory: [otvor('o1', 'okno', 2000, 900, 900, 1200)]}); ocislujSteny(Q, []); const [n] = kopirujPrvky(Q, ['s1'], posunT([0, 9000]), []), k = Q.find(p => p.id === n); chk('kópia drevenej steny: nová značka aj s oknom', k.c === 5 && k.otvory.length === 1 && Q[0].c === 1); const nove = kopirujPrvky(Q, ['s2:o1'], posunT([0, 1500]), []); chk('kópia okna = ďalšie okno v tej istej stene', J(nove) === '["s2:o2"]' && Q[1].otvory[1].s === 3500 && kopirovatelne(Q, ['s2:o1']).length === 1);
  const M = M0(Q); zmazVybrate(M, ['s2:o1', 's3']); chk('zmazanie okna a steny', M.prvky.find(p => p.id === 's2').otvory.length === 1 && !M.prvky.some(p => p.id === 's3'));
}
{ // čo sa meria po čiare steny: zrkadlenie (konce sa vymenia), rozdelenie a spojenie
  const w = st('s1', [0, 0], [9000, 0], {rk: 'b', ro: 40, rohy: {a: 'p'}, otvory: [otvor('o1', 'okno', 1500, 1200, 900, 1400), otvor('o2', 'dvere', 5000, 900, 0, 2100)], st: [{id: 'x1', s: 3300, b: 60}], bez: ['r3', 'o1:kl', 'ka']}), tvar = (x, f = s => s) => J(x.dreva.map(d => { const [a, b] = [f(Math.min(...d.B.map(q => q[0]))), f(Math.max(...d.B.map(q => q[0])))], Z = d.B.map(q => q[1]); return [d.meno, Math.round(Math.min(a, b)), Math.round(Math.max(a, b)), Math.min(...Z), Math.max(...Z)].join(); }).sort());
  const z = kopia(w); [z.a, z.b] = [[-w.b[0], w.b[1]], [-w.a[0], w.a[1]]]; obratCasti(z); const [A, B] = [w, z].map(p => R0([p])[0]); chk('zrkadlenie steny: rám je presný zrkadlový obraz', tvar(A, s => 9000 - s) === tvar(B), tvar(A, s => 9000 - s).slice(0, 200) + ' / ' + tvar(B).slice(0, 200)); chk('zrkadlenie: pánty sa vymenia, strana otvárania nie', z.otvory[0].zav === 'b' && z.otvory[0].str === 1 && z.rohy.b === 'p'); obratCasti(z); chk('dvakrát obrátená = pôvodná', J([z.otvory, z.st, z.bez, z.rohy, z.rk]) === J([w.otvory, w.st, w.bez, w.rohy, w.rk]));
  const M = M0([kopia(w)]); ocislujSteny(M.prvky, []); const q = rozdelStenu(M, M.prvky[0], 4000), p = M.prvky[0]; chk('rozdelenie: otvory a vlastné stojky idú do svojej časti, nová značka', p.otvory.length === 1 && q.otvory[0].s === 1000 && p.st.length === 1 && !q.st && q.c === 2 && p.rohy.a === 'p' && !q.rohy, J([p, q])); chk('rozdeliť v okne sa nedá', !daSaRozdelit(w, 1600) && rozdelStenu(M0([kopia(w)]), kopia(w), 1600) === null);
  const S = kopia(p); spojCasti(S, q, 'b', 'a', 4000, 5000); chk('spojenie: otvory späť na svojich miestach', J(S.otvory.map(o => o.s)) === '[1500,5000]' && new Set(S.otvory.map(o => o.id)).size === 2, J(S.otvory)); const q2 = kopia(q); [q2.a, q2.b] = [q2.b, q2.a]; obratCasti(q2); const S2 = kopia(p); spojCasti(S2, q2, 'b', 'b', 4000, 5000); chk('spojenie s opačne kreslenou stenou', J(S2.otvory.map(o => [o.s, o.zav])) === J(S.otvory.map(o => [o.s, o.zav])), J(S2.otvory));
  const S3 = kopia(q); spojCasti(S3, p, 'a', 'b', 5000, 4000); chk('spojenie pred začiatok steny', J(S3.otvory.map(o => o.s).sort((a, b) => a - b)) === '[1500,5000]', J(S3.otvory));
}
{ // strecha, odkvap a väzníky ležia na drevenej stene ako na murovanej
  const P = dom(), body = [[-70, -70], [9070, -70], [9070, 6070], [-70, 6070]], m = M0(P), r = {id: 'r1', ...novaStrecha(m, {u: 30, presah: 500, uloz: 'sp', vyska: null}, {pd: 'p1', hl: 'h1', body})}; r.hrany = [{d: 'sklon', u: 30}, {d: 'stit', u: 30}, {d: 'sklon', u: 30}, {d: 'stit', u: 30}]; P.push(r, {id: 'v1', typ: 'vaznik', pd: 'p1', hl: 'h1', a: [3000, -70], b: [3000, 6070], tid: 'V1'});
  const v = V0(P).find(x => x.p.id === 'v1'); chk('väzník leží na vrchu rámu', v.tvar && v.tvar.z0 === 3000 && v.tvar.opory.length === 2, J([v.chyba, v.tvar && v.tvar.z0])); chk('väzník na drevenej stene bez prieniku', !KOL(P).length, J(KOL(P)[0])); chk('výška odkvapu je číslo', Number.isFinite(vyskaOdkvapu(m, r))); chk('podpera drevenej steny je vrch rámu', podklady(P, PD).opory('p1').every(o => o.drevena && o.z === 3000 && o.zs === 3000));
  chk('výkaz reziva pozná prierezy rámu', ['60x140', '140x140'].every(k => vykazReziva(V0(P), {dl: 13000, rez: 0, prierezy: []}).some(q => q.a + 'x' + q.b === k)));
}
{ // panely: návrh miest delenia mimo okien, značky sa samy nemenia
  const P = [st('s1', [0, 0], [14000, 0], {otvory: [otvor('o1', 'okno', 6400, 1500, 900, 1400)]})], x = R0(P)[0], D = deliaceMiesta(x); chk('dlhá stena: veta a miesto delenia mimo okna', x.chyby.some(c => c.dlha) && D.length === 1 && (D[0] < 6200 || D[0] > 8100), J(D)); const M = M0(P); ocislujSteny(P, []); const K = kontrolaDrevodomu(M, V0(P)); chk('kontrola: panel s opravou jedným tlačidlom', K.some(k => /dlhšia ako panel/.test(k.text) && k.oprava)); K.find(k => k.oprava).oprava.fn(M); chk('oprava: dva panely, dĺžka spolu rovnaká', M.prvky.length === 2 && blizko(M.prvky.reduce((s, w) => s + Math.hypot(w.b[0] - w.a[0], w.b[1] - w.a[1]), 0), 14000) && !kontrolaDrevodomu(M, V0(M.prvky)).some(k => k.oprava));
  const Z = dom(); ocislujSteny(Z, []); Z.splice(1, 1); ocislujSteny(Z, []); Z.push(st('s9', [0, 9000], [5000, 9000]), vnut('s10', [2000, 0], [2000, 6000])); ocislujSteny(Z, []); chk('značky: zmazaním sa neposunú, nová dostane ďalšie číslo, vnútorné majú svoje', J(Z.map(w => znackaSteny(w, []))) === '["AW01","AW03","AW04","AW05","IW01"]', J(Z.map(w => znackaSteny(w, []))));
  const C = cislaKusov(V0(dom())); chk('rovnaké kusy majú v celom dome jedno číslo', new Set(C.values()).size < C.size / 4 && Math.min(...C.values()) === 1); chk('hmotnosť: 6 m plná stena', (h => h > 150 && h < 260)(hmotnost(R0([st('s1', [0, 0], [6000, 0])])[0])), String(hmotnost(R0([st('s1', [0, 0], [6000, 0])])[0])));
}
{ // kontrola: každá chyba má prvok a vetu; murovaná stena s oknami tiež
  const T = (P, typy = []) => kontrolaDrevodomu(M0(P, {typy}), V0(P, typy)).map(k => k.ids.join() + ' ' + k.text);
  const M = T([st('s1', [0, 0], [6000, 0], {tid: null, otvory: [otvor('o1', 'okno', -200, 900, 900, 1200), otvor('o2', 'okno', 2000, 900, 900, 2500), otvor('o3', 'okno', 2500, 900, 900, 1200)]})]); chk('murovaná: otvor v rohu, vyšší ako stena, cez iný', M.length === 3 && /s1:o1 .*do rohu/.test(M.join('\n')) && /s1:o2 .*vyšší/.test(M.join('\n')) && /s1:o3 .*cez seba/.test(M.join('\n')), J(M)); chk('v poriadku = nič', !T(dom()).length, J(T(dom())));
  const S = stuzenie(R0([st('s1', [0, 0], [5000, 0], {otvory: [otvor('o1', 'okno', 1000, 3500, 0, 2400)]})])[0]); chk('stuženie: úsek kratší ako štvrtina výšky sa neráta', S.useky.length === 2 && S.useky[0][2] && !S.useky[1][2], J(S)); chk('žiadny úsek do stuženia = veta', T([st('s1', [0, 0], [4400, 0], {otvory: [otvor('o1', 'okno', 500, 3400, 0, 2400)]})]).some(t => /štvrtinu výšky/.test(t)));
}
{ // ručné úpravy rámu ako v pohľade na stenu
  const P = [st('s1', [0, 0], [6000, 0], {otvory: [otvor('o1', 'okno', 3000, 1200, 900, 1400)]})], w = P[0], x = () => R0(P)[0], kus = k => x().dreva.find(d => d.kluc === k); const k = posunStojku(w, kus('r2'), 1400); chk('posun stojky: pôvodná je zrušená, vlastná na novom mieste', k === 'x1' && !kus('r2') && rozsahKusu(kus('x1'))[0] === 1400 && jeUpravena(w)); posunKoniec(P, w, 'b', [7000, 0]); chk('ručná úprava prežije zmenu dĺžky', rozsahKusu(kus('x1'))[0] === 1400 && !kus('r2'));
  vratKus(w, kus('x1')); chk('vrátiť podľa pravidiel', kus('r2') && !jeUpravena(w), J([w.st, w.bez])); sirkaStojky(w, kus('ka'), 140); chk('šírka koncovej stojky: kraj ostane pri konci', J(rozsahKusu(x().dreva.find(d => d.rucna))) === '[0,140]', J(rozsahKusu(x().dreva.find(d => d.rucna)))); vratVsetko(w); zmazKus(w, kus('r1')); chk('zmazaná stojka = veta o rozostupe', !kus('r1') && x().chyby.some(c => /viac ako raster/.test(c.t))); vratVsetko(w);
  const pole = poleOtvoru(x(), 3500, 400); chk('stojka pod oknom ide len pod parapet', pole.p === 'd' && poleOtvoru(x(), 3500, 1500).p === null); pridajStojku(w, 3700, 60, 'd'); chk('pridaná pod oknom: jeden kus', x().dreva.filter(d => d.kluc === 'x1').length === 1); const m = miestoStojky(x(), 1230, 60, 40); chk('chytanie stojky na raster', m.s === 1220 && /raster/.test(m.popis), J(m));
}
{ // miesto okna: kóty k rohu domu zvonka, k priečnej stene zvnútra; nezmestí sa = null
  const P = [...dom(), vnut('s5', [4000, 0], [4000, 6000])], m = miesto(P, [], PD, P[0]), o = {id: 'o9', w: 1200, h: 1400, p: 900}; const von = odstupy(m, {...o, s: 1000}, -1), dnu = odstupy(m, {...o, s: 1000}, 1); chk('zvonka od rohu domu', von.l.d === 1070 && von.p.d === 9070 - 2200 && von.l.co === 'roh', J(von)); chk('zvnútra od líca steny po priečnu', dnu.l.d === 930 && dnu.p.d === 3940 - 2200 && dnu.p.co === 'stena', J(dnu));
  chk('krok 10 od bližšej strany', (osad(m, o, 1003.7, {krok: 10, strana: -1}) + 70) % 10 === 0); chk('na kraji ostane miesto na stojky', osad(m, o, -500, {krok: 0}) === 130, String(osad(m, o, -500, {krok: 0}))); chk('okno nejde cez pripojenú priečnu stenu', [3300, 3700, 4100].every(s => { const q = osad(m, o, s, {krok: 0}); return q + 1200 <= 3880.5 || q >= 4119.5; }), J([3300, 3700, 4100].map(s => osad(m, o, s, {krok: 0})))); chk('okno širšie ako stena', osad(m, {...o, w: 9500}, 0, {}) === null); const p = potiahni(m, {...o, s: 1000}, 'p', 2500, {krok: 10}); chk('ťahanie kraja: druhý ostane', p.s === 1000 && p.w === 1500, J(p));
  const X = stenaPod(P, {o: [2000, -5000, 5000], d: [0, 0.7, -0.5]}, () => 0); chk('stena pod kurzorom v 3D: najbližšia', X.w.id === 's1' && X.strana === -1, J([X.w.id, X.strana]));
}
{ // murovaná stena s dverami a oknom: hmota okolo otvorov
  const w = st('s1', [0, 0], [6000, 0], {tid: null, otvory: [otvor('o1', 'okno', 1000, 1200, 900, 1400), otvor('o2', 'dvere', 4000, 900, 0, 2100)]}), K = kvadre(w, 0, 6000, 3000), S = K.reduce((s, k) => s + (k.s1 - k.s0) * (k.z1 - k.z0), 0); chk('murivo: plocha = stena bez otvorov', S === 6000 * 3000 - 1200 * 1400 - 900 * 2100, String(S)); const T = telesaModelu([w], () => 0)[0]; chk('murivo: teleso má časti okolo otvorov', T.casti.length === K.length);
  const prut = {id: 'sl1', typ: 'stlp', pd: 'p1', hl: 'h1', a: [1600, 0], s: [100, 100], u: 0, od: 1000, v: 1000}; chk('stĺp v okne sa so stenou neprenikne, v stene áno', !KOL([w, prut]).length && KOL([w, {...prut, a: [3000, 0]}]).length === 1, J(KOL([w, prut])));
}
{ // strop: stropnice v rastri, čelá, otvor s výmenami, podpery
  const S = {id: 'st1', typ: 'strop', pd: 'p1', hl: 'h1', body: [[-70, -70], [9070, -70], [9070, 6070], [-70, 6070]], u: 90, tid: 'ST1'}, O = {id: 'so1', typ: 'otvorStropu', pd: 'p1', hl: 'h1', a: [3000, 2500], s: [2600, 900], u: 90, d: 'schody'}, R = rozlozStrop(S, TYP_STROPU, []), k0 = Math.min(...R.J.map(x => x.k0)); chk('strop: krajné stropnice a raster 625', R.J.length === 16 && R.J.filter(x => blizko((x.k0 + 30 - k0) % 625, 0) || blizko((x.k0 + 30 - k0) % 625, 625)).length === 14 && R.C.length === 2, J([R.J.length, R.C.length]));
  const Q = rozlozStrop(S, TYP_STROPU, [O]); chk('otvor: výmena z oboch strán medzi stropnicami pri otvore', Q.W.length === 2 && Q.W.every(x => blizko(x.k1 - x.k0, 900)) && !Q.chyby.length, J(Q.W)); chk('otvor je prázdny', !Q.J.some(x => Math.min(x.k1, -2620) - Math.max(x.k0, -3520) > 1 && Math.min(x.s1, 3870) - Math.max(x.s0, 1270) > 1));
  const P = [...dom(), S, O], T = telesaModelu(P, () => 0), V = V0(P); chk('strop na stenách: bez prieniku a s podperami', !kolizieTelies(T, V).length && !STROP.kontrola({}, V, T).length, J([kolizieTelies(T, V)[0], STROP.kontrola({}, V, T)])); chk('strop bez protiľahlej steny = veta', STROP.kontrola({}, V0([P[0], S]), telesaModelu([P[0], S], () => 0)).some(k => /nemá na čom ležať/.test(k.text)));
  let zlych = 0, prvy = ''; for (let i = 0; i < 160; i++) { const w = 3000 + i * 37, h = 2500 + i * 23, B = i % 3 === 0 ? [[0, 0], [w, 0], [w, h / 2], [w / 2, h / 2], [w / 2, h], [0, h]] : i % 3 === 1 ? [[0, 0], [w, 0], [w - 600, h], [0, h]] : [[0, 0], [w, 0], [w, h], [0, h]], p = {...S, body: B, u: i % 2 ? 0 : 90, ro: i % 5 * 90}, o = {...O, a: [w / 4, h / 4], s: [Math.min(w, h) / 4, 500 + i], u: p.u}, x = V0([p, o]).find(y => y.p.id === 'st1'), Z = prienikyVnutri(x); if (Z.length || x.dreva.some(d => !(d.rozmer.L > 1))) { zlych++; prvy = prvy || i + ' ' + J(Z[0]); } } chk('160 stropov rôznych tvarov: drevá sa neprekrývajú', !zlych, zlych + ': ' + prvy);
  chk('otočený otvor = veta', V0([S, {...O, u: 40}]).find(x => x.p.id === 'st1').chyby.some(c => /rovnobežný/.test(c.t))); chk('smer po kratšej strane, výška na pomúrnicu', smerStropnic(S.body) === 90 && navrhVysky(dom({tid: null}), PD, PD[0], S.body) === 45);
  const st1 = {...S}; STROP.otoc(st1, 90); chk('otočenie stropu otočí smer stropníc', st1.u === 0); STROP.zrkadli(Object.assign(st1, {u: 30}), ([x, y]) => [-x, y]); chk('zrkadlenie stropu obráti smer', blizko(st1.u, 150)); chk('platný strop: nezmysel sa neotvorí', !STROP.platny({body: [[0, 0], [1, 1]]}) && STROP.platny({body: S.body.slice()}));
  const vaz = [1000, 2000].map((x, i) => ({id: 'v' + i, typ: 'vaznik', pd: 'p1', hl: 'h1', a: [x, -150], b: [x, 6150], tid: 'V1'})), strecha = {id: 'r1', typ: 'strecha', pd: 'p1', hl: 'h1', body: [[-150, -150], [9150, -150], [9150, 6150], [-150, 6150]], hrany: [{d: 'sklon', u: 30}, {d: 'stit', u: 30}, {d: 'sklon', u: 30}, {d: 'stit', u: 30}], presah: 500, dz: 45, uloz: 'sp'}, H = {...O, id: 'so2', a: [1500, 3000], s: [1200, 700], d: 'vylez'}, PV = [...dom({tid: null}), strecha, ...vaz], y = V0([...PV, H]).find(q => q.p.id === 'so2');
  chk('výlez medzi väzníkmi: rám medzi dolnými pásmi bez prieniku', y.dreva.length === 4 && !y.chyby.length && !KOL([...PV, H]).length, J([y.dreva.length, y.chyby, KOL([...PV, H])[0]])); chk('výlez cez väzník = veta', V0([...PV, {...H, a: [1900, 3000]}]).find(q => q.p.id === 'so2').chyby.some(c => /do väzníka/.test(c.t)));
}
{ // vrstvy a dosky
  const SK = [{id: 's1', n: 'Von', vrstvy: [{m: 'OSB', t: 15}, {m: 'Izolácia', t: 100}]}, {id: 's2', n: 'Dnu', vrstvy: [{m: 'OSB', t: 15}]}], T = [{...AW, von: 's1', dnu: 's2'}, {...IW, von: 's2', dnu: 's2'}], P = [...dom(), vnut('s5', [4000, 0], [4000, 6000])], V = V0(P, T), x = najdi(V, 's1'), L = vrstvySteny(x, V, SK), v = (s, i) => L.find(q => q.strana === s && q.i === i);
  chk('vrstvy obídu roh po rovnakú vrstvu suseda', J(v('von', 0).S) === '[-85,9085]' && J(v('von', 1).S) === '[-185,9185]' && J(v('dnu', 0).S) === '[85,8915]', J(L.map(q => q.S))); chk('zvnútra medzera na rám priečnej steny', J(v('dnu', 0).medzery) === '[[3940,4060]]' && !v('von', 0).medzery.length); chk('m² bez medzery', blizko(v('dnu', 0).plocha, (8830 - 120) * 3 / 1000, 0.01), String(v('dnu', 0).plocha)); const y = vrstvySteny(najdi(V, 's5'), V, SK); chk('vnútorná stena: vrstva po vrstvu obvodovej', J(y[0].S) === '[85,5915]', J(y[0].S));
  chk('dosky: 9 170 × 3 000 po 1 250 = 8, od rastra', doskySteny(x, [-85, 9085]) === 9 || doskySteny(x, [-85, 9085]) === 8, String(doskySteny(x, [-85, 9085]))); const C = vykazVrstiev(V, SK); chk('výkaz vrstiev: materiál a hrúbka spolu, izolácia nie sú dosky', C.length === 2 && C.find(q => q.m === 'OSB').dosiek > 0 && C.find(q => q.m === 'Izolácia').dosiek === 0, J(C)); chk('bez skladby nič', !vrstvySteny(R0(dom())[0], R0(dom()), SK).length);
}

// ── skutočná obrazovka v prehliadači (skusobna.mjs): kreslenie v 2D aj 3D, úchopy, panel, pohľad na stenu, späť a dopredu
if (process.argv[2] !== 'vypocty') {
  const {skusobna} = await import('./skusobna.mjs'), X = await skusobna({sirka: 1500, vyska: 900, model: {podlazia: [{id: 'p1', n: '1.NP', z: 0, h: 2800}]}}), P = async () => (await X.model()).prvky, S = async (typ, f = () => true) => (await P()).filter(p => p.typ === typ && f(p)), stena = async id => (await P()).find(p => p.id === id);
  const text = q => X.p.$eval(q, e => e.textContent).catch(() => ''), klikni = async q => { await X.p.$eval(q, e => e.click()); await X.pockaj(150); }, pole = async (nazov, v) => { const e = await X.p.$(`.rp input[aria-label="${nazov}"]`); await e.click({clickCount: 3}); await X.p.keyboard.type(String(v)); await X.p.keyboard.press('Enter'); await X.pockaj(200); };
  const klaves = async (...k) => { for (const q of k) await X.klaves(q); await X.pockaj(120); }, sCtrl = async k => { await X.p.keyboard.down('Control'); await X.p.keyboard.press(k); await X.p.keyboard.up('Control'); await X.pockaj(200); };
  try {
    // lišta: režim Drevodom, šírka a poloha sa pri prepínaní nemenia
    const miery = async () => J(await X.p.evaluate(() => [...document.querySelectorAll('.zd-panel, [data-rezim-l], .zd-stav button')].map(e => { const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.width), Math.round(r.height)]; }))), M = []; for (const r of ['stavba', 'krov', 'drevodom', 'kresba', 'koty', 'upravy', 'drevodom']) { await klikni(`[data-rezim-l=${r}]`); M.push(await miery()); }
    chk('lišta 1120 × 52, nič v nej neposkočí', new Set(M).size === 1 && await X.p.$eval('.zd-panel', e => { const r = e.getBoundingClientRect(); return r.width === 1120 && r.height === 52 && [...e.children].every(c => c.scrollWidth <= c.clientWidth); }), M[0].slice(0, 80)); chk('Drevodom má svoje nástroje', J(await X.p.$$eval('.zd-panel [data-nastroj]', L => L.map(b => b.dataset.nastroj))) === '["vyber","dstena","okno","dvere","strop","otvorStropu","stlp","nosnik"]');
    await klikni('[data-nastroj=okno]'); chk('nástroj z viacerých režimov nechá aktívny režim', await X.p.$eval('[data-rezim-l=drevodom]', b => b.classList.contains('on'))); await klaves('Escape');
    // drevené steny: uzavretá reťaz a vnútorná stena
    await klikni('[data-nastroj=dstena]'); for (const b of [[0, 0], [9000, 0], [9000, 6000], [0, 6000], [0, 0]]) await X.klik(b); await X.p.select('.rp [data-typ-steny]', 'DS2'); await X.pockaj(150); await X.klik([4000, 0]); await X.klik([4000, 6000]); await klaves('Escape', 'Escape'); await X.cely();
    let W = await S('stena'); chk('drevené steny: typ, hrúbka, značka, bez pomúrnice', W.length === 5 && W.every(w => w.pom === null) && J(W.map(w => [w.tid, w.t, w.c])) === '[["DS1",140,1],["DS1",140,2],["DS1",140,3],["DS1",140,4],["DS2",120,1]]', J(W.map(w => [w.tid, w.t, w.c]))); chk('typ steny je v projekte', J((await X.model()).typy.map(t => t.id)) === '["DS1","DS2"]');
    chk('značky v pôdoryse', J(await X.p.evaluate(() => { const L = []; window.__P.SC.vrstva.traverse(o => { if (o.userData.znacka) L.push(o.userData.znacka); }); return L.sort(); })) === '["AW01","AW02","AW03","AW04","IW01"]');
    // okno klikom a číslom, dvere s Tab; v 3D to isté
    await klikni('[data-nastroj=okno]'); await X.klik([1700, 60]); await X.pohyb([6500, 60]); await X.pis('1500'); await klaves('Enter'); await klikni('[data-nastroj=dvere]'); await X.klik([4080, 3000]); await klaves('Tab'); await X.klik([4080, 1200]); await klaves('Escape', 'Escape');
    const o1 = (await stena('s1')).otvory; chk('okno klikom: krok 10 od steny', o1.length === 2 && (o1[0].s - 70) % 10 === 0, J(o1)); chk('okno číslom: 1 500 od bližšej strany', Math.abs(8930 - o1[1].s - o1[1].w - 1500) <= 1 || Math.abs(o1[1].s - 4060 - 1500) <= 1, J(o1[1])); const D = (await stena('s5')).otvory; chk('dvere: Tab prehodí pánty, otvárajú sa ku kurzoru', D.length === 2 && D[0].zav !== D[1].zav && D[0].str === D[1].str, J(D));
    await X.klik([o1[0].s + 600, 0]); chk('klik na okno vyberie okno', J(await X.vybrane()) === '["s1:o1"]', J(await X.vybrane())); chk('panel okna', /Okno/.test(await text('.rp')) && /Parapet/.test(await text('.rp'))); await pole('Parapet', 1000); await pole('šírka otvoru', 1400); let o = (await stena('s1')).otvory[0]; chk('panel: parapet a šírka, stred ostane', o.p === 1000 && o.w === 1400 && o.s === o1[0].s - 100, J(o));
    // ťahanie úchopu, späť a dopredu, zmazanie
    const s0 = o.s; await X.klik([o.s + 700, 0]); await X.pohyb([o.s + 1000, 0]); await X.klik([o.s + 1000, 0]); o = (await stena('s1')).otvory[0]; chk('úchop: okno sa posunie po stene', o.s > s0 + 200, J([s0, o.s])); await sCtrl('z'); chk('späť', (await stena('s1')).otvory[0].s === s0); await sCtrl('y'); chk('dopredu', (await stena('s1')).otvory[0].s === o.s); await X.vyber(['s1:o1']); await klaves('Delete'); chk('Delete zmaže len okno', (await stena('s1')).otvory.length === 1);
    await X.klik([700, 0]); chk('drevená stena sa vyberie celá', J(await X.vybrane()) === '["s1"]'); chk('panel drevenej steny', /Drevená stena/.test(await text('.rp')) && /AW01/.test(await text('.rp')) && await X.p.$('.rp [data-pohlad-steny]') !== null); await pole('Raster', 500); chk('typ: raster sa zmení', (await X.model()).typy[0].roz === 500); await sCtrl('z');
    // šípka v rohu: druhá stena pôjde cez roh
    const roh = await X.p.evaluate(() => { const P = window.__P.S.p.model.prvky; return P.find(p => p.id === 's1').rohy.b; }), sipka = [9000, 380]; await X.vyber(['s1']); await X.klik(sipka, 2805); chk('šípka v rohu prehodí, kto ide cez roh', (await stena('s1')).rohy.b !== roh, J([(await stena('s1')).rohy, (await stena('s2')).rohy])); await sCtrl('z'); await X.vyber([]);
    // strop dvoma rohmi, otvor v strope, steny pod ním sa dajú vybrať
    await klikni('[data-nastroj=strop]'); await X.klik([-70, -70]); await X.klik([9070, 6070]); await klikni('[data-nastroj=otvorStropu]'); await X.klik([2000, 3000]); await klaves('Escape', 'Escape'); const st1 = (await S('strop'))[0], so = (await S('otvorStropu'))[0]; chk('strop: obrys a smer po kratšej strane', J(st1.body) === '[[-70,-70],[9070,-70],[9070,6070],[-70,6070]]' && st1.u === 90, J(st1)); chk('otvor v strope: rovnobežne so stropnicami', so && so.u === 90 && J(so.s) === '[2600,900]'); await X.klik([6000, 0]); chk('stena pod stropom sa dá vybrať', J(await X.vybrane()) === '["s1"]', J(await X.vybrane())); await X.vyber([]);
    // 3D: okno na stenu pod kurzorom, výber okna, strop klikaným obrysom
    await X.p.evaluate(() => window.__P.Z.nastav(z => { z.skryte.add('strop'); z.skryte.add('otvorStropu'); })); await X.pohlad('3d'); await X.cely(); await klikni('[data-nastroj=okno]'); await X.klik([2000, 0], 1500); await klaves('Escape', 'Escape'); const o3 = (await stena('s1')).otvory.find(q => q.id !== 'o2'); chk('3D: okno na stene pod kurzorom', o3 && Math.abs(o3.s + 600 - 2000) < 60, J(o3)); await X.klik([2000, 0], 1650); chk('3D: klik na sklo vyberie okno', J(await X.vybrane()) === J(['s1:' + o3.id]), J(await X.vybrane())); await X.vyber([]);
    const pred = (await S('strop')).length; await klikni('[data-nastroj=strop]'); await klikni('.rp [data-sposob=obrys]'); for (const b of [[0, 0], [4000, 0], [4000, 3000], [0, 3000]]) await X.klik(b, 2800); await klaves('Enter', 'Escape', 'Escape'); chk('3D: strop klikaným obrysom', (await S('strop')).length === pred + 1, String((await S('strop')).length)); await sCtrl('z');
    // vzhľad: výber mení farbu, nie priesvitnosť
    chk('výber nemení podstatu: sklo, krídlo a pôdorys steny', await X.p.evaluate(async () => { const V = (await import('/app/zakazka/materialy.js')).VZHLAD; return ['3d', '2d'].every(k => { const M = V[k].MAT; return [['okno', 'vyberOtvoru'], ['dvere', 'vyberOtvoru'], ['drevo', 'vyberPom'], ['opl', 'vyberPom'], ...(k === '2d' ? [['vypln', 'vyberVyplne']] : [])].every(([a, b]) => !!M[a].transparent === !!M[b].transparent); }); }));
    // pohľad na stenu: dvojklik, kóty a čísla kusov, pridať / zmazať / vrátiť stojku, ďalšia stena
    await X.pohlad('2d'); await X.cely(); const b = await X.px([700, 0]); await X.p.mouse.move(...b); await X.p.mouse.click(...b, {count: 2}); await X.pockaj(500); chk('dvojklik otvorí pohľad na stenu', await X.p.$('.rz .rz-prut') !== null && /AW01/.test(await text('.rz-mini'))); const kusov = await X.p.$$eval('.rz .rz-prut', L => L.length); chk('pohľad: každý kus má číslo, kóty a výpis', await X.p.$$eval('.rz .rz-cislo', L => L.length) >= kusov * 0.6 && await X.p.$$eval('.rz .rz-kota', L => L.length) > 10 && await X.p.$$eval('.rz-vypis button', L => L.length) > 5, String(kusov));
    const stred = async k => X.p.$eval(`.rz [data-kus="${k}"]`, e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height * 0.3]; }), kl = async q => { await X.p.mouse.move(...q); await X.p.mouse.down(); await X.p.mouse.up(); await X.pockaj(150); }, r = await X.p.$$eval('.rz .rz-prut', L => L.map(e => e.dataset.kus).filter(k => /^r\d+$/.test(k)).pop()); await kl(await stred(r)); chk('pohľad: vybratá stojka a jej rozmer', /Stojka č\. \d+/.test(await text('.rz-bok')) && /Od kraja/.test(await text('.rz-bok'))); await klaves('Delete'); chk('pohľad: Delete zruší stojku', J((await stena('s1')).bez) === J([r]) && await X.p.$(`.rz [data-kus=${r}]`) === null); await klikni('.rz [data-vrat-ram]'); chk('pohľad: vrátiť rám podľa pravidiel', !(await stena('s1')).bez && await X.p.$(`.rz [data-kus=${r}]`) !== null);
    await kl(await stred(r)); const u = await X.p.$eval('.rz .rz-uzol', e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }); await kl(u); await X.p.mouse.move(u[0] + 14, u[1]); await X.pockaj(80); await X.p.mouse.down(); await X.p.mouse.up(); await X.pockaj(200); const w1 = await stena('s1'); chk('pohľad: posun stojky úchopom', w1.st && w1.st.length === 1 && w1.st[0].z === r && J(w1.bez) === J([r]), J([w1.st, w1.bez])); await sCtrl('z'); chk('pohľad: späť', !(await stena('s1')).st);
    await klikni('[data-rez-nastroj=stojka]'); await X.p.mouse.move(...await stred(r)); await X.p.keyboard.type('700'); await klaves('Enter'); chk('pohľad: stojka vo vzdialenosti od kraja', (await stena('s1')).st.length === 1, J((await stena('s1')).st)); await klaves('Escape'); await klikni('.rz-mini header button:last-child'); chk('pohľad: › ďalšia stena podľa značky', /AW02/.test(await text('.rz-mini')), await text('.rz-mini header')); await X.pohlad('2d'); chk('pohľad sa zavrie prepnutím na 2D', await X.p.$('.rz') === null);
    chk('v konzole nie je chyba', !X.chyby.length, X.chyby.slice(0, 3).join(' | '));
  } catch (e) { chk('skúška v prehliadači dobehla', false, e.message + ' ' + (e.stack || '').split('\n')[1]); await X.snimka('/tmp/drevodom-chyba.png').catch(() => null); } finally { await X.zavri(); }
}

console.log(`DREVODOM: OK ${ok} · ZLE ${zle}`); if (zle) process.exitCode = 1;
