// Test drevodomu: typ steny, rám (rohy, styky, raster, otvory, ručné úpravy), panely, značky, okná a dvere v murovanej aj drevenej stene, strop, vrstvy a dosky, kontroly; na konci skúška v prehliadači (skusobna.mjs).
// Rozmery sú vymyslené. Spustenie: cd api && node test/drevodom.test.mjs (len výpočty: node test/drevodom.test.mjs vypocty)
import {TYPY_STIEN, platneTypyStien, typSteny, vyskaPrahu, vyskaVrchu} from '../../app/model/typSteny.js';
import {ramSteny, stykyKusov} from '../../app/model/ram.js';
import {ramy, ocislujSteny, vonkajsia, dosadRohy, prehod, zmenTyp, rozdelStenu, deliaceMiesta, cislaKusov, hmotnost, stuzenie, kontrolaDrevodomu, znackaSteny} from '../../app/model/drevostena.js';
import {telesaStien, koniecSteny, rohyDriev, rohyPomurnic} from '../../app/model/steny.js';
import {kolizie, kolizieTelies, telesaModelu, prienikyVnutri} from '../../app/model/kolizie.js';
import {drevaModelu, platneTypy} from '../../app/model/dreva.js';
import {posunKoniec, posunRovnobezne, zmenHrubku} from '../../app/model/upravy.js';
import {posunPrvky} from '../../app/model/posun.js';
import {kopirujPrvky, kopirovatelne} from '../../app/model/kopia.js';
import {zmazVybrate} from '../../app/model/zmazanie.js';
import {medzeOtvoru, useky, kvadre, pridajOtvor, najdiOtvor} from '../../app/model/otvory.js';
import {podklady} from '../../app/model/podklad.js';
import {novaStrecha, vyskaOdkvapu} from '../../app/model/odkvap.js';
import {novyProjekt, doplnModel} from '../../app/projekt/model.js';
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

console.log(`DREVODOM: OK ${ok} · ZLE ${zle}`); if (zle) process.exitCode = 1;
