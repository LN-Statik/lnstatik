// Test geometrie modelu: steny (rohy L, T, pokračovanie), strecha (valba, sedlo, pult, presah, chyby), späť / dopredu.
import {telesaStien, rohyPomurnic} from '../../app/model/steny.js';
import {kolizie, prienikyVnutri} from '../../app/model/kolizie.js';
import {prevezmi, koniecKus, posunKus, rozdel, naviaz, telesaPom, zmazPom, platnaPom, idPom} from '../../app/model/pomurnica.js';
import {plochyStrechy, obrysStrechy, zmazPlochy, nastavPresah, presahHrany, uprat} from '../../app/model/strecha.js';
import {premen, posunT} from '../../app/model/premena.js';
import {platneZadanie} from '../../app/projekt/zadanie.js';
import {tiaz} from '../../app/model/skladba.js';
import {prichytenie, chyt, TYPY_PRICHYTENIA} from '../../app/zakazka/prichytenie.js';
import {tvarKresby, smerKoty, dlzkaKresby, platnaKresba} from '../../app/model/kresba.js';
import {castiKoty, osKoty} from '../../app/model/kresbaTvary.js';
import {pomocneKot, uroven, vlozBod, upravKotu, rad, odstup, zmenSmer} from '../../app/model/koty.js';
import {navrhKresby} from '../../app/zakazka/uchopyKresby.js';
import {uchopyStrechy, navrhStrechy, popisStrechy} from '../../app/zakazka/uchopyStrechy.js';
import {vlozRoh} from '../../app/model/rohObrysu.js';
import {stav} from '../../app/model/stav.js';
import {obrys} from '../../app/model/obrys.js';
import {zoznamUchopov, navrh, popisNavrhu} from '../../app/zakazka/uchopy.js';
import {posunKoniec, posunRovnobezne, zmenHrubku, zmenLic, osZLica, napojNaRoh} from '../../app/model/upravy.js';
import {zoznamPrutov} from '../../app/model/tvarVaznika.js';
import {vazniky, TYP_VAZNIKA} from '../../app/model/vaznik.js'; import {radVazieb, novyRozostup, rozostup} from '../../app/model/rad.js';
import {drevaModelu, platneTypy, predvolenyTyp} from '../../app/model/dreva.js';
import {novaStrecha, vyskaOdkvapu, nastavVysku, upravStrechu, jeAutomaticka, osadStrechu} from '../../app/model/odkvap.js';
import {kopirujPrvky} from '../../app/model/kopia.js';
import {bodPresahu, navrhPresahu} from '../../app/zakazka/presahy.js';
import {tvarPasu, nastavTvarPasu} from '../../app/rez/tvarPasu.js'; import {osiDreva} from '../../app/rez/osi.js'; import {cieleDiagonaly, bodRezu, uzolNaPase, lomPasu} from '../../app/rez/prichytenie.js'; import {medzi, vyskaV} from '../../app/model/pasy.js'; import {koniecZBodu, rovnaky, telesaPrutov, koncePrutu} from '../../app/model/pruty.js';
import {DRUHY, vyplnX, zmenVyskuKusu} from '../../app/rez/druhy.js';
import {osX, zmenaSumerne, zmazLomSumerne, zrkadlo, naprotivok} from '../../app/rez/sumernost.js';
import {TYP_KROVU, TYP_VAZNICE, osadenie, hreben, dosadnutie} from '../../app/model/krov.js';
import {platneRezivo, dovolene, kusyPasu} from '../../app/model/delenie.js';
import {vyskaKusu, pridajReziva} from '../../app/model/ciapka.js';
import {miestoZnacky} from '../../app/model/znacky.js';
import {panely} from '../../app/model/panel.js';
import {rovinaRezu} from '../../app/model/ukosy.js';
import {ukonceny} from '../../app/model/nadvaznost.js'; import {navrhKrovu, navrhPanel, typNastroja} from '../../app/zakazka/kreslenieKrovu.js';
import {dosky} from '../../app/zakazka/doska.js';
import {novyProjekt, noveId} from '../../app/projekt/model.js';
let ok = 0, zle = 0; const chk = (n, c, d = '') => { if (c) ok++; else { zle++; console.log('ZLE:', n, d); } };
const BEZ_TELIES = {drevo: () => null, teleso: () => null, plochy: () => []};      // úchopy bez vypočítaných telies: ostanú na čiare prvku
const blizko = (a, b) => Math.abs(a - b) < 0.01, bod = (p, x, y) => blizko(p[0], x) && blizko(p[1], y);
const st = (id, a, b, pd = 'p1') => ({id, typ: 'stena', pd, a, b, t: 300, v: 2800, pom: {s: 145, v: 145}});

{ // roh L: pokos – obe steny končia na uhlopriečke vnútorný roh (4850, 150) → vonkajší roh (5150, −150)
  const T = telesaStien([st('s1', [0, 0], [5000, 0]), st('s2', [5000, 0], [5000, 4000])]), a = T.get('s1').stena, b = T.get('s2').stena;
  chk('L pokos: prvá stena po uhlopriečku', bod(a[2], 4850, 150) && bod(a[3], 5150, -150), JSON.stringify(a));
  chk('L pokos: druhá stena od tej istej uhlopriečky', bod(b[0], 5150, -150) && bod(b[1], 4850, 150), JSON.stringify(b));
  const pa = T.get('s1').pom, pb = T.get('s2').pom; chk('L: pomúrnice kolmo – staršia predĺžená, novšia skrátená (nie šikmo)', bod(pa[2], 5072.5, 72.5) && bod(pa[3], 5072.5, -72.5) && bod(pb[0], 5072.5, 72.5) && bod(pb[1], 4927.5, 72.5), JSON.stringify([pa, pb]));
}
{ // T: koniec s2 na strede s1 končí na bližšom líci; rovný koniec bez styku
  const T = telesaStien([st('s1', [0, 0], [6000, 0]), st('s2', [3000, 0], [3000, 3000])]), b = T.get('s2').stena;
  chk('T: na líci', bod(b[0], 3150, 150) && bod(b[1], 2850, 150), JSON.stringify(b));
  chk('voľný koniec rovný', bod(b[2], 2850, 3000) && bod(b[3], 3150, 3000));
  chk('iné podlažie sa nespája', bod(telesaStien([st('s1', [0, 0], [6000, 0]), st('s2', [3000, 0], [3000, 3000], 'p2')]).get('s2').stena[0], 3150, 0));
  chk('pokračovanie v priamke bez úpravy', bod(telesaStien([st('s1', [0, 0], [3000, 0]), st('s2', [3000, 0], [6000, 0])]).get('s1').stena[2], 3000, 150));
}
{ // strecha 10 × 6 m, 45°, bez presahu
  const obd = [[0, 0], [10000, 0], [10000, 6000], [0, 6000]], s = (d, presah = 0) => ({body: obd, hrany: [...d].map(x => x === 's' ? {d: 'sklon', u: 45} : {d: 'stit', u: 45}), presah});
  const valba = plochyStrechy(s('ssss'), 3000), vrch = Math.max(...valba.plochy.flatMap(p => p.body.map(b => b[2])));
  chk('valba: 4 roviny, hrebeň 3 m nad odkvapom', valba.plochy.length === 4 && blizko(vrch, 6000), String(vrch));
  chk('valba: dlhé roviny lichobežník, krátke trojuholník', valba.plochy.filter(p => p.body.length === 4).length === 2 && valba.plochy.filter(p => p.body.length === 3).length === 2);
  const sedlo = plochyStrechy(s('stst'), 3000); chk('sedlo: 2 roviny po celej dĺžke', sedlo.plochy.length === 2 && sedlo.plochy.every(p => p.body.length === 4 && Math.max(...p.body.map(b => b[0])) === 10000));
  const pult = plochyStrechy(s('sttt'), 3000), zp = pult.plochy[0].body.map(b => b[2]); chk('pult: jedna rovina 3 → 9 m', pult.plochy.length === 1 && blizko(Math.min(...zp), 3000) && blizko(Math.max(...zp), 9000), JSON.stringify(zp));
  const pr = plochyStrechy(s('ssss', 500), 3000), zmin = Math.min(...pr.plochy.flatMap(p => p.body.map(b => b[2])));
  chk('presah 500 pri 45°: odkvap o 500 nižšie a obrys väčší', blizko(zmin, 2500) && bod(pr.obrys[0], 10500, -500), JSON.stringify(pr.obrys));
  chk('obrys cez seba = veta', /krížiť/.test(plochyStrechy({body: [[0, 0], [6000, 0], [0, 6000], [6000, 6000]], hrany: Array(4).fill({d: 'sklon', u: 30}), presah: 0}, 0).chyba || ''));
  // tvar L a T: plochy pokryjú pôdorys presne raz (bez dier a prekryvov), hrebeň v polovici šírky krídla
  const plochaP = P => P.reduce((a, p, i) => a + p[0] * P[(i + 1) % P.length][1] - P[(i + 1) % P.length][0] * p[1], 0) / 2, s2 = body => ({body, hrany: body.map(() => ({d: 'sklon', u: 45})), presah: 0});
  for (const [n, B, A0] of [['L', [[0, 0], [10000, 0], [10000, 6000], [6000, 6000], [6000, 12000], [0, 12000]], 96e6], ['T', [[0, 0], [12000, 0], [12000, 6000], [8000, 6000], [8000, 12000], [4000, 12000], [4000, 6000], [0, 6000]], 96e6]]) {
    const R = plochyStrechy(s2(B), 0), A = R.plochy ? R.plochy.reduce((a, f) => a + plochaP(f.body), 0) : 0, zmax = R.plochy ? Math.max(...R.plochy.flatMap(f => f.body.map(p => p[2]))) : 0;
    chk('strecha ' + n + ': plochy presne cez pôdorys, hrebeň 3 m', !R.chyba && Math.abs(A - A0) < 1e4 && blizko(zmax, 3000), (R.chyba || '') + ' ' + A + ' ' + zmax); }
  chk('bez sklonu = veta', /sklon/.test(plochyStrechy(s('tttt'), 0).chyba || ''));
  { // polvalba: rovina len po výšku polvalby, hrebeň po vrch polvalby (nie po štít); zmazanie plochy = štít
    const R = plochyStrechy({body: obd, hrany: [{d: 'sklon', u: 45}, {d: 'polvalba', u: 45, pv: 1000}, {d: 'sklon', u: 45}, {d: 'polvalba', u: 45, pv: 1000}], presah: 0}, 0);
    const zp = Math.max(...R.plochy.filter(f => f.hrana === 1).flatMap(f => f.body.map(p => p[2]))), xh = Math.min(...R.plochy.filter(f => f.hrana === 0).flatMap(f => f.body.filter(p => p[2] > 2999).map(p => p[0])));
    chk('polvalba: plocha do 1 m, hrebeň od 1 m od štítu', blizko(zp, 1000) && blizko(xh, 1000), zp + ' ' + xh);
    const P = [{id: 'r1', typ: 'strecha', body: obd, hrany: [0, 1, 2, 3].map(() => ({d: 'sklon', u: 45}))}]; zmazPlochy(P, ['r1:p1']); chk('zmazanie plochy = hrana štít', P[0].hrany[1].d === 'stit');
    P[0].hrany.forEach((x, i) => { if (i) x.d = 'stit'; }); zmazPlochy(P, ['r1:p0']); chk('posledná šikmá plocha sa nezmaže', P[0].hrany[0].d === 'sklon');
  }
  { // kreslenie stien ku existujúcej: každý líc / os, začiatok a koniec na rohu líca, na konci osi, pod uhlom, T na líci
    const z = () => 0, zle = [];
    const kresli = (P, kliky, ref) => {      // ako nástroj Stena: os z klikaných bodov, začiatok aj koniec reťaze sa napoja na roh
      const os = osZLica(kliky, ref, 300), N = []; for (let i = 0; i < os.length - 1; i++) { const w = {id: 'n' + i, typ: 'stena', pd: 'p1', a: os[i], b: os[i + 1], t: 300, v: 2800, ref, pom: null}; P.push(w); N.push(w); }
      napojNaRoh(P, N[0], 'a', kliky[0]); napojNaRoh(P, N[N.length - 1], 'b', kliky[kliky.length - 1]); return P; };
    const zdielane = P => P.filter(w => w.typ === 'stena').every(w => ['a', 'b'].every(k => P.filter(o => o !== w && ['a', 'b'].some(j => Math.hypot(o[j][0] - w[k][0], o[j][1] - w[k][1]) < 1)).length === 1));
    for (const ref of ['os', 'l', 'p']) for (const y of [150, -150, 0]) {
      const P = kresli([st('s1', [0, 0], [5000, 0])], [[5000, y], [5000, 4000], [0, 4000], [0, y]], ref), K = kolizie(P, z);
      if (!zdielane(P) || K.length) zle.push(ref + ' ' + y + ' ' + JSON.stringify(P.map(w => [w.a, w.b])) + JSON.stringify(K));
    }
    for (const ref of ['os', 'l', 'p']) for (const y of [150, -150]) {      // pod uhlom 60°
      const P = kresli([st('s1', [0, 0], [5000, 0])], [[5000, y], [5000 + 2000, y + 3464]], ref);
      if (Math.hypot(P[0].b[0] - P[1].a[0], P[0].b[1] - P[1].a[1]) > 1 || kolizie(P, z).length) zle.push('60° ' + ref + ' ' + y + ' ' + JSON.stringify(P.map(w => [w.a, w.b])));
    }
    for (const ref of ['os', 'l', 'p']) { const P = kresli([st('s1', [0, 0], [5000, 0])], [[2500, 150], [2500, 3000]], ref); if (kolizie(P, z).length || Math.min(...telesaStien(P).get('n0').stena.map(q => q[1])) < 149) zle.push('T ' + ref); }
    chk('steny: pripojenie k existujúcej (os / ľavý / pravý líc × roh líca / koniec osi, 90° aj 60°, T na líci)', !zle.length, zle.join(' | '));
    const kr = osZLica([[0, 0], [4000, 0], [4000, 0]], 'l', 300); chk('steny: kurzor na poslednom bode – roh neskočí na os', Math.abs(kr[0][1]) === 150 && kr[1][1] === kr[0][1] && kr[1][0] === 4000, JSON.stringify(kr));
  }
  { // prichytenie: rohy a stredy stien, pomúrnice (vo svojej výške), hrany bez upravovaného prvku
    const w = st('s1', [0, 0], [6000, 0]), C = prichytenie([w], {viditelny: () => true, podlazie: () => ({z: 0, h: 2800})}), B = C.body.map(b => b.join());
    chk('prichytenie: roh a stred pomúrnice na vrchu steny, stred líca, koniec osi', B.includes('6000,72.5,2800,koncove') && B.includes('3000,-72.5,2945,stredy') && B.includes('3000,150,0,stredy') && B.includes('0,0,0,koncove'), B.slice(0, 12).join(' | '));
    const D = [st('s1', [0, 0], [6000, 0]), st('s2', [6000, 0], [6000, 4000]), st('s3', [6000, 4000], [0, 4000]), st('s4', [0, 4000], [0, 0])], S = prichytenie(D, {viditelny: () => true, podlazie: () => ({z: 0, h: 2800})}).body.filter(b => b[3] === 'stredy' && Math.abs(b[0] - 3000) < 400);
    chk('prichytenie: stred steny a jej pomúrnice je na jednej čiare (krokva od stredu po stred stojí rovno)', S.length > 8 && S.every(b => Math.abs(b[0] - 3000) < 0.01), S.map(b => b.join()).join(' | '));
    chk('prichytenie: hrany upravovanej steny sa nechytajú', C.hrany.length > 0 && prichytenie([w], {viditelny: () => true, podlazie: () => ({z: 0, h: 2800}), bez: new Set(['s1'])}).hrany.length === 0);
  }
  { // ostrý uhol (pod 45°): bez pokosu – staršia stena končí rovno, novšia na jej líci, bez prieniku; pri 70° pokos ako doteraz
    const sm = (deg, L = 3000) => [Math.round(-Math.cos(deg * Math.PI / 180) * L), Math.round(Math.sin(deg * Math.PI / 180) * L)];
    const W25 = [st('s1', [-3000, 0], [0, 0]), st('s2', [0, 0], sm(25))], T = telesaStien(W25), B1 = T.get('s1').stena, B2 = T.get('s2').stena;
    chk('ostrý uhol 25°: staršia stena končí rovno, novšia na jej líci, bez prieniku', Math.abs(B1[2][0] - B1[3][0]) < 1 && B1[2][0] < 100 && B2.filter(p => Math.abs(p[1] - 150) < 1).length === 2 && kolizie(W25, () => 0).length === 0, JSON.stringify([B1, B2]));
    const B70 = telesaStien([st('s1', [-3000, 0], [0, 0]), st('s2', [0, 0], sm(70))]).get('s1').stena;
    chk('uhol 70°: pokos (šikmý koniec)', Math.abs(B70[2][0] - B70[3][0]) > 50, JSON.stringify(B70));
  }
  { // druhy prichytenia (obrazovka = mm, dosah 10): priesečník, kolmo, dotyčnica, predĺženie, rovnobežne, stred a kvadrant kruhu
    const vsetky = Object.fromEntries(TYPY_PRICHYTENIA.map(([k]) => [k, true])), o = {typy: vsetky, obr: q => q, px: 10};
    const ci = (id, body) => ({id, typ: 'ciara', pd: 'p1', body, zavreta: false}), kr = {id: 'k1', typ: 'kruh', pd: 'p1', s: [500, 500], r: 100};
    const C = prichytenie([ci('c1', [[0, 0], [100, 0]]), ci('c2', [[30, -20], [30, 60]]), kr], {viditelny: () => true, podlazie: () => ({z: 0, h: 0})});
    const ch = (p, x = {}) => chyt(C, Object.assign({}, o, {p, mx: p[0], my: p[1]}, x));
    const r1 = ch([32, 3]), r2 = ch([20, 6], {a: [20, 300]}), r3 = ch([403, 512]), r4 = ch([140, 2], {ziskane: [[100, 0]]}), r5 = ch([300, 203], {a: [200, 200], smery: [[100, 0]]}), r6 = ch([500, 497]), r7 = ch([601, 504]);
    chk('prichytenie druhy: priesečník, kolmo, predĺženie, rovnobežne, stred a kvadrant kruhu', r1.druh === 'priesecnik' && r1.p.join() === '30,0' && r2.druh === 'kolmo' && r2.p.join() === '20,0' && r4.druh === 'predlzenie' && r4.p.join() === '140,0' && r5.druh === 'rovnobezne' && Math.abs(r5.p[1] - 200) < 1e-6 && r6.druh === 'stred' && r7.druh === 'kvadrant' && r7.p.join() === '600,500', JSON.stringify([r1, r2, r3, r4, r5, r6, r7]));
    const t = chyt(C, Object.assign({}, o, {p: [414, 452], mx: 414, my: 452, a: [500, 300]})); chk('prichytenie: dotyčnica ku kruhu z posledného bodu', t && t.druh === 'dotycnica' && Math.abs(Math.hypot(t.p[0] - 500, t.p[1] - 500) - 100) < 1e-6 && Math.abs((t.p[0] - 500) * (t.p[0] - 500) + (t.p[1] - 500) * (t.p[1] - 300)) < 1e-6, JSON.stringify(t));
    chk('prichytenie: vypnutý druh sa nechytá', !ch([32, 3], {typy: {}}));
  }
  { // strecha: bod, ktorý sa po posune ocitne na priamke, odpadne; ručne pridaný bod inde ostane
    const r = {id: 'r1', typ: 'strecha', body: [[0, 0], [3000, 0], [6000, 0], [6000, 4000], [3000, 4000], [3000, 2000], [0, 2000]], hrany: Array.from({length: 7}, () => ({d: 'sklon', u: 35}))};
    const N = navrhStrechy([r], {id: 'r1', k: 'h4', bod: [3000, 3000], pevny: [3000, 3000]}, [0, 3000]).find(x => x.id === 'r1');
    chk('strecha: zbytočné body po posune hrany odpadnú, pridaný bod na dolnej hrane ostane', N.body.length === 5 && N.hrany.length === 5 && N.body.some(b => b[0] === 3000 && b[1] === 0), JSON.stringify(N.body));
  }
  { // zadanie projektu: chybné hodnoty zo súboru preč, súčet skladby
    const z = platneZadanie({stavba: {nazov: 5, trieda: 'CC9', nadmorska: 350}, sneh: {sk: -1, oblast: '3'}, stale: [{id: 'g1', n: 'a', gk: 'x'}, {id: 'bad id'}], skladby: [{id: 's1', vrstvy: [{m: 'b', t: 20, g: 25}, {m: 'c', t: null, g: 5}]}]});
    chk('zadanie: kontrola hodnôt zo súboru, tiaž skladby', z.stavba.nazov === '' && z.stavba.trieda === null && z.stavba.nadmorska === 350 && z.sneh.sk === null && z.sneh.oblast === '3' && z.stale.length === 1 && z.stale[0].gk === null && Math.abs(tiaz(z.skladby[0]) - 0.5) < 1e-9, JSON.stringify(z));
  }
  { // kresba: bod iných čiar v tom istom mieste ide s ťahaným bodom
    const c1 = {id: 'c1', typ: 'ciara', body: [[0, 0], [1000, 0]]}, c2 = {id: 'c2', typ: 'ciara', body: [[1000, 0], [1000, 800]]}, c3 = {id: 'c3', typ: 'ciara', body: [[0, 500], [500, 500]]};
    const N = navrhKresby([c1, c2, c3], {id: 'c1', k: 'v1', bod: [1000, 0], pevny: [0, 0]}, [1200, 100]);
    chk('kresba: spoločný bod dvoch čiar sa ťahá spolu, iné čiary ostanú', JSON.stringify(N[1].body[0]) === '[1200,100]' && JSON.stringify(N[2].body) === '[[0,500],[500,500]]', JSON.stringify(N));
  }
  { // pomúrnice v rohu L: kolmo, staršia predĺžená; voľba rohy prehodí
    const st2 = (id, a, b) => ({id, typ: 'stena', pd: 'p1', a, b, t: 300, v: 2800, pom: {s: 145, v: 45}}), W = [st2('s1', [0, 0], [6000, 0]), st2('s2', [6000, 0], [6000, 4000])];
    const T1 = telesaStien(W), x1 = Math.max(...T1.get('s1').pom.map(p => p[0])); W[1].pom.rohy = {a: 'p'}; const T2 = telesaStien(W), y2 = Math.min(...T2.get('s2').pom.map(p => p[1]));
    chk('pomúrnice v rohu: kolmo, predĺžená / skrátená podľa voľby, bez prieniku', Math.abs(x1 - 6072.5) < 1 && T1.get('s1').pom.filter(p => p[0] > 6000).length === 2 && Math.abs(y2 + 72.5) < 1 && kolizie(W, () => 0).length === 0, JSON.stringify([T1.get('s1').pom, T2.get('s2').pom]));
  }
  { // stavebná kóta: krátke značky (k bodu dlhšia), k bodu slabá čiara; čiary kót nejdú cez seba; reťaz; úrovne
    const k = (id, a, b, y, x = {}) => ({id, typ: 'kota', smer: 'h', pd: 'p1', vp: 100, body: [a, b, [(a[0] + b[0]) / 2, y]], ...x}), L = ([a, b]) => Math.hypot(b[0] - a[0], b[1] - a[1]);
    const C = castiKoty(k('q1', [0, 0], [1000, 0], 500));
    chk('kóta: značka k bodu dlhšia, za kótou kratšia, zvyšok slabo', C.znacky[0][0][1] === 380 && C.znacky[0][1][1] === 550 && C.hlavna[0][0] === -25 && C.pomocne.length === 2 && C.pomocne[0][1][1] === 0, JSON.stringify(C.znacky));
    const M1 = pomocneKot([k('q1', [0, 0], [1000, 0], 500), k('q2', [0, 0], [1000, 0], 750)]);
    chk('kóty nad sebou: vzdialenejšia má slabú čiaru len po bližšiu', M1.get('q1').length === 2 && Math.abs(L(M1.get('q1')[0]) - 380) < 1 && M1.get('q2').every(s => Math.min(s[0][1], s[1][1]) >= 549), JSON.stringify([...M1]));
    const M2 = pomocneKot([k('q1', [0, 0], [1000, 0], 500), k('q2', [300, 0], [3000, 0], 750)]).get('q2').filter(s => s[0][0] === 300);
    chk('kóty: slabá čiara je cez čiaru inej kóty prerušená', M2.length === 2 && !M2.some(s => Math.min(s[0][1], s[1][1]) < 500 && Math.max(s[0][1], s[1][1]) > 500), JSON.stringify(M2));
    const P = [k('q1', [0, 0], [1000, 0], 500)]; vlozBod(P, ['q1'], [2500, 90], 'q2'); vlozBod(P, ['q1', 'q2'], [400, 0], 'q3'); const h = P.map(p => Math.abs(p.body[1][0] - p.body[0][0]));
    chk('reťaz kót: ďalší bod pridá, bod vnútri rozdelí, rovnaká úroveň', JSON.stringify(h) === '[400,1500,600]' && P.every(p => p.body[2][1] === 500) && vlozBod(P, ['q1', 'q2', 'q3'], [400, 50], 'q4') === null, JSON.stringify(P));
    const Z0 = [{...k('q1', [0, 0], [1000, 1000], 0), smer: 'z'}]; Z0[0].body[2] = [0, 1000]; vlozBod(Z0, ['q1'], [2000, 2100], 'q2'); const c = Z0.map(p => osKoty(p).c);
    chk('zarovnaná reťaz drží smer aj úroveň', Math.abs(c[0] - c[1]) < 0.05 && Math.abs(osKoty(Z0[1]).u[0] - Math.SQRT1_2) < 1e-6, JSON.stringify(c));
    upravKotu(P, 'q3', 2, [0, -10], 250); chk('úprava kóty: napísaný odstup posunie celý rad', P.every(p => p.body[2][1] === -250) && rad(P, 'q1').length === 3, JSON.stringify(P));
    upravKotu(P, 'q1', 1, [600, 0]); chk('úprava kóty: spoločný bod ide aj so susednou', JSON.stringify(P.map(p => Math.abs(p.body[1][0] - p.body[0][0]))) === '[600,1500,400]', JSON.stringify(P));
    const zs = k('q9', [0, 0], [1000, 800], 1050); zmenSmer(zs, 'v'); chk('úprava kóty: zmena smeru drží odstup', osKoty(zs).u[1] === 1 && Math.abs(odstup(zs) - 250) < 1, JSON.stringify(zs));
    chk('kóta: poloha chytená presne na hranicu 500 mm od šikmej ostane zarovnaná (25. 12.: preskočila na vodorovnú)', (() => { const a = [-4500, -2500], b = [-3500, -2100], L = Math.hypot(1000, 400), n = [-400 / L, 1000 / L]; return [250, 500].every(d => [-4100, -4000, -3900].every(x => { const t = (x - a[0]) / 1000, q = [x + n[0] * d, a[1] + 400 * t + n[1] * d]; return smerKoty(a, b, q, 500) === 'z'; })); })());
    chk('kóta: smer podľa ťahu – blízko šikmej zarovnaná, nad ňou vodorovná, vedľa zvislá', [[1500, 900], [1500, 3000], [4500, 500], [1000, 2200]].map(c => smerKoty([0, 0], [3000, 1100], c, 500)).join('') === 'zhvh' && smerKoty([0, 0], [3000, 0], [1500, 100], 500) === 'h', '');
    const U = (y, K2 = []) => uroven(K2, k('n', [0, 0], [1000, 0], y), 250, q => Math.abs(q - y), 40);
    chk('úroveň kóty: násobok 250, úroveň inej kóty má prednosť', U(520).c === 500 && U(-240).c === -250 && U(520, [k('q1', [2000, 0], [3000, 0], 540)]).c === 540 && U(780, [k('q1', [0, 0], [1000, 0], 540)]).c === 790 && U(620) === null, '');
  }
  { // pomúrnice v šikmom rohu pokosom; pravouhlé rohy so šípkou len na skrátenej strane
    const st2 = (id, a, b) => ({id, typ: 'stena', pd: 'p1', a, b, t: 300, v: 2800, pom: {s: 145, v: 45}});
    const W = [st2('s1', [0, 0], [6000, 0]), st2('s2', [6000, 0], [7500, 4000])], B = telesaStien(W).get('s1').pom;
    chk('šikmý roh: pomúrnice pokosom (nie kolmo)', Math.abs(B[2][0] - B[3][0]) > 20 && kolizie(W, () => 0).length === 0, JSON.stringify(B));
    const R = rohyPomurnic([st2('s1', [0, 0], [6000, 0]), st2('s2', [6000, 0], [6000, 4000])]);
    chk('šípky pomúrnic: pravouhlý roh – len skrátená (novšia) strana', R.length === 1 && R[0].w.id === 's2' && R[0].k === 'a' && rohyPomurnic(W).length === 0, JSON.stringify(R.map(r => [r.w.id, r.k])));
    { // T po líci: os konca kúsok pred stenou, roh konca sa jej dotýka → koniec dorezaný na líc (bez medzery)
      const V = [st2('s1', [0, 0], [6000, 0]), st2('s9', [4000, -4000], [3000, -185])], S9 = telesaStien(V).get('s9').stena, Y = S9.map(q => q[1]).sort((a, b) => b - a);
      chk('T po líci: šikmá stena dorezaná na líc druhej', Math.abs(Y[0] + 150) < 1 && Math.abs(Y[1] + 150) < 1, JSON.stringify(S9));
    }
    { // excentrická pomúrnica (pom.e): konce stále napojené v rohu, bez prieniku
      const V = [st2('s1', [0, 0], [6000, 0]), st2('s2', [6000, 0], [6000, 4000])]; V[0].pom.e = -60; V[1].pom.e = 40;
      const T = telesaStien(V), y1 = T.get('s1').pom.map(q => q[1]), x2 = T.get('s2').pom.map(q => q[0]);
      chk('excentrická pomúrnica: posunutá od osi a v rohu bez prieniku', Math.abs(Math.min(...y1) + 132.5) < 1 && Math.abs(Math.max(...y1) - 12.5) < 1 && Math.abs(Math.min(...x2) - 5887.5) < 1 && kolizie(V, () => 0).length === 0, JSON.stringify([T.get('s1').pom, T.get('s2').pom]));
    }
    for (const [r1, r2] of [['s', 's'], ['p', 'p']]) {      // rozpor vo voľbe (obe skrátené / obe predĺžené) → práve jedna predĺžená, bez medzery aj prekrytia
      const V = [st2('s1', [0, 0], [6000, 0]), st2('s2', [6000, 0], [6000, 4000])]; V[0].pom.rohy = {b: r1}; V[1].pom.rohy = {a: r2};
      const T = telesaStien(V), x1 = Math.max(...T.get('s1').pom.map(q => q[0])), y2 = Math.min(...T.get('s2').pom.map(q => q[1]));
      chk('roh pomúrnic: rozpor ' + r1 + '/' + r2 + ' → jedna predĺžená', rohyPomurnic(V).length === 1 && kolizie(V, () => 0).length === 0 && (Math.abs(x1 - 6072.5) < 1 ? Math.abs(y2 - 72.5) < 1 : Math.abs(x1 - 5927.5) < 1 && Math.abs(y2 + 72.5) < 1), x1 + ' / ' + y2);
    }
  }
  { // posun: stena aj s kusmi pomúrnice, plocha = celá strecha, kus pomúrnice sám, kresba
    const w = st('s1', [0, 0], [6000, 0]); w.pom = {s: 145, v: 45, kusy: [{a: [0, 0], b: [3000, 0], s: 145, v: 45}]};
    const w2 = st('s2', [0, 1000], [6000, 1000]); w2.pom = {s: 145, v: 45, kusy: [{a: [0, 1000], b: [6000, 1000], s: 145, v: 45}]};
    const r = {id: 'r1', typ: 'strecha', body: [[0, 0], [100, 0], [100, 100]]}, k = {id: 'k1', typ: 'kruh', s: [5, 5], r: 3}, P = [w, w2, r, k];
    premen(P, ['s1', 'r1:p0', 's2:m0', 'k1'], posunT([100, -50]));
    chk('posun: stena s pomúrnicou, strecha z plochy, samostatný kus pomúrnice, kruh', JSON.stringify(w.b) === '[6100,-50]' && JSON.stringify(w.pom.kusy[0].b) === '[3100,-50]' && JSON.stringify(r.body[2]) === '[200,50]' && JSON.stringify(w2.a) === '[0,1000]' && JSON.stringify(w2.pom.kusy[0].a) === '[100,950]' && JSON.stringify(k.s) === '[105,-45]');
  }
  { // kresba: tvar obdĺžnika a kruhu, dĺžka, kontrola súboru
    const ob = tvarKresby('obdlznik', [[0, 0]], [4000, 3000]), kr = tvarKresby('kruh', [[0, 0]], [3000, 4000]);
    chk('kresba: obdĺžnik 4 body uzavretý, kruh r = 5000', ob.zavreta && ob.body.length === 4 && dlzkaKresby(ob) === 14000 && kr.r === 5000 && blizko(dlzkaKresby(kr), 2 * Math.PI * 5000));
    const zly = {typ: 'ciara', body: [[0, 0], [1, 1]], hrubka: 0.3, farba: 'cervena', ciara: 'x', mierka: -1}; chk('kresba: chybný štýl zo súboru sa nahradí predvoleným', platnaKresba(zly) && zly.hrubka === 0.25 && zly.farba === '#E6E9EE' && zly.ciara === 'plna' && zly.mierka === 20);
    chk('kresba: nezmyselný tvar sa zahodí', !platnaKresba({typ: 'kruh', s: [0, 0], r: 0}) && !platnaKresba({typ: 'ciara', body: [[0, 0]]}));
  }
  { // úchopy strechy: posun hrany (oba rohy), roh, zlúčenie s susedným rohom, pridanie bodu
    const R = {id: 'r1', typ: 'strecha', body: [[0, 0], [6000, 0], [6000, 4000], [0, 4000]], hrany: Array(4).fill(0).map(() => ({d: 'sklon', u: 35}))};
    const U = uchopyStrechy(R, 0, plochyStrechy(R, 0).plochy), h0 = U.find(u => u.k === 'h0'); chk('úchopy strechy: 4 rohy + 4 hrany', U.length === 8);
    let N = navrhStrechy([R], h0, [3000, -900], 500); chk('úchop hrany + 500: oba rohy o 500 von', bod(N[0].body[0], 0, -500) && bod(N[0].body[1], 6000, -500) && popisStrechy(h0, N) === 'posun 500 mm', JSON.stringify(N[0].body));
    const [R5] = vlozRoh([R], R.id, 0, [3000, 0]); chk('pridanie rohu na hranu', R5.body.length === 5 && bod(R5.body[1], 3000, 0) && R5.hrany.length === 5);
    N = navrhStrechy([R5], uchopyStrechy(R5, 0, plochyStrechy(R5, 0).plochy).find(u => u.k === 'r1'), [0, 0], null); chk('roh na susednom rohu sa zlúči', N[0].body.length === 4 && N[0].hrany.length === 4, JSON.stringify(N[0].body));
  }
  chk('obrys v smere hodín sa otočí', obrysStrechy([[0, 0], [0, 10], [10, 10], [10, 0]])[1][0] === 10);
}
{ // späť / dopredu, zmena bez rozdielu nie je krok
  const p = novyProjekt({cislo: '26ZK999'}), S = stav(p); let n = 0; S.naZmenu(() => n++);
  S.zmen(m => { m.prvky.push(st(noveId(m.prvky, 's'), [0, 0], [1, 0])); }); S.zmen(m => { m.prvky[0].t = 400; }); S.zmen(() => {});
  chk('2 zmeny = 2 kroky', S.mozno().spat && n === 2);
  S.spat(); chk('späť vráti hrúbku', p.model.prvky[0].t === 300); S.spat(); chk('späť 2× = prázdne', p.model.prvky.length === 0 && !S.mozno().spat);
  S.dopredu(); S.dopredu(); chk('dopredu 2×', p.model.prvky[0].t === 400 && !S.mozno().dopredu);
  chk('nové id za najvyšším', noveId([{id: 's1'}, {id: 's7'}], 's') === 's8');
  chk('projekt má podlažie a hladinu', p.model.podlazia[0].n === '1.NP' && p.model.hladiny.length === 1);
}
{ // úpravy stien: rohy ostávajú spojené
  const obd = () => [st('s1', [0, 0], [6000, 0]), st('s2', [6000, 0], [6000, 4000]), st('s3', [6000, 4000], [0, 4000]), st('s4', [0, 4000], [0, 0])];
  let W = obd(); posunKoniec(W, W[1], 'b', [7000, 5000]);
  chk('úchop: koniec aj napojený roh', bod(W[1].b, 7000, 5000) && bod(W[2].a, 7000, 5000) && bod(W[2].b, 0, 4000));
  W = obd(); posunRovnobezne(W, W[0], -500);      // s1 smeruje +x, doľava = +y; −500 = von (dole)
  chk('posun rovnobežne: stena aj susedné predĺžené', bod(W[0].a, 0, -500) && bod(W[0].b, 6000, -500) && bod(W[1].a, 6000, -500) && bod(W[3].b, 0, -500) && bod(W[1].b, 6000, 4000), JSON.stringify(W.map(w => [w.a, w.b])));
  { const S = [st('s1', [0, 0], [6000, 0]), st('s2', [6000, 0], [7000, 4000]), st('s4', [0, 4000], [0, 0]), st('s5', [3000, -2000], [3000, 0])];      // šikmá susedná + stena v strede (T)
    posunRovnobezne(S, S[0], -1000);
    chk('posun pri šikmej susednej: stena končí na jej čiare, roh ostane spojený', bod(S[0].b, 5750, -1000) && bod(S[1].a, 5750, -1000) && bod(S[0].a, 0, -1000) && bod(S[2].b, 0, -1000), JSON.stringify(S.map(w => [w.a, w.b])));
    chk('posun: stena napojená v strede (T) ide za ňou', bod(S[3].b, 3000, -1000) && bod(S[3].a, 3000, -2000), JSON.stringify(S[3])); }
  W = obd(); W[0].ref = 'p'; zmenHrubku(W, W[0], 400);      // pravý líc (vonku, y = −150) ostáva → os o 50 dnu
  chk('hrúbka s pravým lícom na mieste', W[0].t === 400 && bod(W[0].a, 0, 50) && bod(W[1].a, 6000, 50), JSON.stringify(W[0]));
  W = obd(); W[0].ref = 'os'; zmenHrubku(W, W[0], 400); chk('hrúbka s osou na mieste', bod(W[0].a, 0, 0));
  W = obd(); zmenLic(W, W[0], 'l');      // čiara steny (os y = 0) ostáva, stáva sa ľavým lícom → os o 150 doprava (y = −150), rohy idú s ňou
  chk('líc os → ľavý: stena sa preloží, čiara ostane', W[0].ref === 'l' && bod(W[0].a, 0, -150) && bod(W[1].a, 6000, -150) && bod(W[3].b, 0, -150), JSON.stringify(W.map(w => [w.a, w.b])));
  zmenLic(W, W[0], 'p'); chk('líc ľavý → pravý: čiara y = 0 ostane, os na y = 150', W[0].ref === 'p' && bod(W[0].a, 0, 150) && bod(W[1].a, 6000, 150), JSON.stringify(W[0]));
  zmenLic(W, W[0], 'os'); chk('líc pravý → os: späť na pôvodné miesto', bod(W[0].a, 0, 0) && bod(W[0].b, 6000, 0));
  { // úchopy na čiare steny: všetky steny ľavým lícom (dnu) → rohy vnútorného líca; číslo = dĺžka líca
    const V = obd(); V.forEach(w => { w.ref = 'l'; }); const U = zoznamUchopov(V, new Set(['s1']), () => true, () => 0, BEZ_TELIES), b = U.find(u => u.k === 'b'), s = U.find(u => u.k === 'stred');
    chk('úchopy na líci: roh vnútorného líca a stred líca', bod(b.bod, 5850, 150) && bod(U.find(u => u.k === 'a').bod, 150, 150) && bod(s.bod, 3000, 150), JSON.stringify(U.map(u => u.bod)));
    const N = navrh(V, b, [9000, 150], 5000), w1 = N.find(w => w.id === 's1');
    chk('úchop na líci + 5000: líc má presne 5000 (napojená stena sa otočí), os aj roh idú s ním', bod(w1.b, 5275, 0) && bod(N.find(w => w.id === 's2').a, 5275, 0) && popisNavrhu(V, b, N) === (5000).toLocaleString('sk-SK') + ' mm', JSON.stringify(w1));
    const M = navrh(V, b, b.bod, null); chk('úchop na líci bez pohybu = bez zmeny', bod(M[0].b, 6000, 0), JSON.stringify(M[0]));
  }
  const os = osZLica([[0, 0], [6000, 0], [6000, 4000]], 'l', 300); chk('os z ľavého líca (roh cez priesečník)', bod(os[0], 0, -150) && bod(os[1], 6150, -150) && bod(os[2], 6150, 4000), JSON.stringify(os));
  const oz = osZLica([[0, 0], [6000, 0], [6000, 4000], [0, 4000], [0, 0]], 'p', 300, true); chk('os z pravého líca, uzavretá reťaz', bod(oz[0], 150, 150) && bod(oz[1], 5850, 150) && bod(oz[4], 150, 150), JSON.stringify(oz));
  chk('os = klikané body', JSON.stringify(osZLica([[0, 0], [10, 0]], 'os', 300)) === '[[0,0],[10,0]]');
}
{ // uzol 3 stien: rovná dvojica (odklon 15°) prechádza s pokosom, tretia končí na jej lícach až po vnútorný roh; odklon 30° → pokos medzi všetkými
  const sm = (deg, L = 4000) => [Math.round(Math.cos(deg * Math.PI / 180) * L), Math.round(Math.sin(deg * Math.PI / 180) * L)], obsahuje = (B, x, y) => B.some(p => Math.hypot(p[0] - x, p[1] - y) < 1);
  let S = [st('s1', sm(165), [0, 0]), st('s2', [0, 0], sm(0)), st('s3', [0, 0], sm(265))], T = telesaStien(S);
  chk('uzol B: dvojica spojená pokosom', obsahuje(T.get('s1').stena, 19.74, 150) && obsahuje(T.get('s1').stena, -19.74, -150) && obsahuje(T.get('s2').stena, 19.74, 150) && obsahuje(T.get('s2').stena, -19.74, -150), JSON.stringify([T.get('s1').stena, T.get('s2').stena]));
  const s3 = T.get('s3').stena; chk('uzol B: tretia po líce dvojice až po jej roh (5 bodov)', s3.length === 5 && obsahuje(s3, -19.74, -150) && Math.abs(s3[2][1] + 150) < 1, JSON.stringify(s3));
  const O = obrys(S.map(w => T.get(w.id).stena)); chk('uzol B: bez čiar vnútri uzla', O.every(o => o.hrany.length === 3), JSON.stringify(O.map(o => o.hrany)));
  S = [st('s1', sm(150), [0, 0]), st('s2', [0, 0], sm(0)), st('s3', [0, 0], sm(265))]; T = telesaStien(S);
  chk('uzol A (odklon 30°): každá stena po uhlopriečky k susedným, v strede bod uzla', S.every(w => obsahuje(T.get(w.id).stena, 0, 0)) && obsahuje(T.get('s1').stena, 40.19, 150) && obsahuje(T.get('s2').stena, 40.19, 150), JSON.stringify(S.map(w => T.get(w.id).stena)));
}
{ // krátky kus v rohu so šikmou stenou (22. 12.): bez prieniku, bez medzery, obrys ako celý roh; zrkadlovo, opačné smery, kolmo, zľava aj sprava
  const zle = [];
  for (const L of [20, 60, 157, 340, 400, 1500]) for (const sm of [[4650, 4800], [4650, -4800], [0, 4000], [-4650, 4800]]) for (const otoc of [0, 1, 2, 4, 7]) for (const zn of [1, -1]) {
    const o = (i, a, b) => otoc >> i & 1 ? [b, a] : [a, b], z = p => [p[0] * zn, p[1]];
    const S = [st('s1', ...o(0, z([-5000, 0]), [0, 0])), st('s2', ...o(1, [0, 0], z(sm))), st('s3', ...o(2, [0, 0], z([L, 0])))], T = telesaStien(S), B = S.map(w => T.get(w.id).stena), O = obrys(B);
    const konce = O.flatMap(x => x.hrany).flat(), volne = konce.filter(p => konce.filter(q => Math.hypot(p[0] - q[0], p[1] - q[1]) < 1).length < 2);      // uzavretý spoločný obrys = bez medzery
    if (kolizie(S, () => 0).length || volne.length) zle.push([L, sm, otoc, zn, kolizie(S, () => 0).length, volne.length].join('/'));
  }
  chk('krátky kus v rohu troch stien: bez prieniku a medzery', !zle.length, zle.slice(0, 6).join(' | ') + ' … ' + zle.length);
  const B = telesaStien([st('s1', [-5000, 0], [0, 0]), st('s2', [0, 0], [4650, 4800]), st('s3', [0, 0], [157, 0])]);
  chk('krátky kus: končí rovno, šikmá dosadne aj na jeho čelo', B.get('s3').stena.every(p => p[0] > -1 && p[0] < 158) && B.get('s2').stena.filter(p => Math.abs(p[0] - 157) < 1).length === 2, JSON.stringify([...B.values()].map(x => x.stena)));
}
{ // väzník: tvar zo strechy – drevo nikdy nad rovinou ani pod uložením, prúty sa neprekrývajú; valba, sedlo, pult, napájací, nárožný, rôzne sklony a rozpätia
  const pd = [{id: 'p1', z: 0, h: 2800}], dom = (X, Y, dr, u, dz) => [...[[150, 150], [X - 150, 150], [X - 150, Y - 150], [150, Y - 150]].map((p, i, A) => st('s' + (i + 1), p, A[(i + 1) % 4])), {id: 'r1', typ: 'strecha', pd: 'p1', body: [[0, 0], [X, 0], [X, Y], [0, Y]], hrany: dr.map(d => ({d, u})), presah: 500, dz}];
  const V = (id, a, b, tid = 'V1') => ({id, typ: 'vaznik', pd: 'p1', a, b, tid}), k = 'sklon', q = 'stit', zle = [], vn = (B, p) => B.every((a, i) => { const b = B[(i + 1) % B.length]; return (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 60; });
  let n = 0;
  for (const dr of [[k, k, k, k], [k, q, k, q], [k, q, q, q]]) for (const u of [15, 25, 35, 45]) for (const Y of [5000, 8000, 11000]) for (const dz of [0, 250]) for (const [a, b] of [[[1500, 0], [1500, Y]], [[3000, Y], [3000, 0]], [[0, Y / 2], [2500, Y / 2]], [[0, 0], [2200, 2200]], [[2600, -400], [2600, Y + 400]]]) {
    const P = dom(12000, Y, dr, u, dz).concat([V('v1', a, b)]), [x] = vazniky(P, [], pd), R = plochyStrechy(P[4], 2800 + dz); if (!x.tvar) continue; n++; const meno = [dr.join(''), u, Y, dz, a, b].join('/'), Q = x.tvar.pruty;
    const strop = s => { const p = [a[0] + x.u[0] * s, a[1] + x.u[1] * s]; return Math.max(...R.plochy.filter(f => f.body.every((A, i) => { const B = f.body[(i + 1) % f.body.length]; return (B[0] - A[0]) * (p[1] - A[1]) - (B[1] - A[1]) * (p[0] - A[0]) >= -5e3; })).map(f => f.rov[0] * p[0] + f.rov[1] * p[1] + f.rov[2])); };
    if (Q.some(m => m.B.some(([s, z]) => z > strop(s) + 2 || z < x.tvar.z0 - 1))) zle.push('von ' + meno);
    const orient = B => B.reduce((s, p, i) => s + p[0] * B[(i + 1) % B.length][1] - B[(i + 1) % B.length][0] * p[1], 0) > 0 ? B : [...B].reverse();
    Q.forEach((m, i) => Q.forEach((o, j) => { if (i === j) return; const A = orient(m.B), B = orient(o.B), c = [A.reduce((s, p) => s + p[0], 0) / A.length, A.reduce((s, p) => s + p[1], 0) / A.length]; if (vn(B, c) || A.some(p => vn(B, [p[0] + (c[0] - p[0]) * 0.02, p[1] + (c[1] - p[1]) * 0.02]))) zle.push('prekryv ' + m.d + o.d + ' ' + meno); }));
    if (kolizie(P, () => 0, [x]).length) zle.push('kolízia ' + meno);
  }
  chk('väzník: ' + n + ' tvarov pod rovinou, na pomúrnici, prúty bez prekrytia, bez kolízie', n > 200 && !zle.length, zle.length + ': ' + zle.slice(0, 5).join(' | '));
  const D = dom(12000, 8000, [k, k, k, k], 35, 0), typy = [Object.assign({id: 'V1'}, TYP_VAZNIKA)], R = radVazieb([1500, 0], [1500, 8000], [10400, 500], 1000, true, 45);
  chk('rad: po 1000 a posledný presne na konci', R.length === 10 && R[9][0][0] === 10400 && R[8][0][0] === 9500 && radVazieb([0, 0], [0, 5], [980, 0], 500, false, 45).length === 2, JSON.stringify(R.map(r => r[0][0])));
  const W = R.map(([a, b], i) => V('v' + (i + 1), a, b)), X = vazniky(D.concat(W), typy, pd);
  chk('väzník: rad cez valbu – každý sa prispôsobí streche, rovnaké tvary rovnaká značka', X.every(x => x.tvar) && X[0].znacka === 'V1' && X[0].tvar.H.length === 4 && X[3].znacka === X[4].znacka && X[0].znacka !== X[3].znacka && Math.max(...X[0].tvar.H.map(p => p[1])) < Math.max(...X[3].tvar.H.map(p => p[1])), X.map(x => x.znacka).join());
  { const T1 = {...typy[0], pole: 1e5}, A = vazniky(D.concat(W), [T1], pd)[4].tvar, B = vazniky(D.concat(W), [{...T1, uzly: {n: A.H.length - 1, h: [[0, 0.5]], d: [0.7]}}], pd)[4].tvar, [a, b] = B.uzly.h; chk('väzník: posunuté uzly zo starších projektov platia ďalej', B.uzly.d.length === 1 && Math.abs(B.uzly.d[0].s - a.s - (b.s - a.s) * 0.7) < 1, JSON.stringify([A.uzly, B.uzly])); }
  chk('väzník: bez strechy zrozumiteľná chyba', /strešná rovina/.test(vazniky([V('v1', [0, 0], [0, 5000])], [], pd)[0].chyba));
  const krizom = vazniky(D.concat([V('v1', [5000, 0], [5000, 8000]), V('v2', [3000, 4000], [7000, 4000])]), [], pd); chk('kolízie: väzníky cez seba, rad vedľa seba nie', kolizie(D, () => 0, krizom).some(c => /cez seba/.test(c.preco)) && kolizie(D, () => 0, X).length === 0);
  const napoj = vazniky(D.concat([V('v1', [3000, 0], [3000, 8000]), V('v2', [0, 4000], [2977.5, 4000])]), [], pd); chk('napájací väzník končiaci na líci hlavného – bez kolízie', kolizie(D, () => 0, napoj).length === 0);
  const Z = W.slice(0, 3); novyRozostup(Z, 800); chk('rozostup: prvý ostáva, ďalšie po 800', Z.map(p => p.a[0]).join() === '1500,2300,3100' && rozostup(Z) === 800, Z.map(p => p.a[0]).join());
  premen(Z, ['v1'], posunT([100, 0])); chk('posun väzníka', Z[0].a[0] === 1600 && Z[0].b[0] === 1600 && rozostup(Z) === null);
  chk('typy zo súboru: nezmysly sa nahradia', JSON.stringify(platneTypy([{id: 'V2', t: -5, hp: 145, uzly: {n: 1, h: [[3, 2]], d: []}}, {id: 'zle'}])) === JSON.stringify([{id: 'V2', t: 45, hp: 145, dp: 120, di: 80, pole: 2500}]));
  const N = navrh([V('v1', [0, 0], [0, 5000])], zoznamUchopov([V('v1', [0, 0], [0, 5000])], new Set(['v1']), () => true, () => 0, BEZ_TELIES).find(z => z.k === 'b'), [300, 6000], null); chk('úchop väzníka: koniec ide po jeho čiare', JSON.stringify(N[0].b) === '[0,6000]', JSON.stringify(N[0]));
}
{ // klasický krov: osadenie strechy, zárez na pomúrnici aj väznici, žiadne drevo v dreve ani v stene, nič nad strechou; nič sa nespája samo
  const pd = [{id: 'p1', z: 0, h: 2800}], k = 'sklon', q = 'stit', T = {id: 'K1', ...TYP_KROVU}, P0 = {id: 'P1', ...TYP_VAZNICE}, zle = []; let n = 0;
  const st1 = (id, a, b) => ({...st(id, a, b), pom: {s: 140, v: 140}}), dom = (Y, dr, u) => [...[[150, 150], [11850, 150], [11850, Y - 150], [150, Y - 150]].map((p, i, A) => st1('s' + (i + 1), p, A[(i + 1) % 4])), {id: 'r1', typ: 'strecha', pd: 'p1', body: [[0, 0], [12000, 0], [12000, Y], [0, Y]], hrany: dr.map(d => ({d, u})), presah: 500, dz: 0}];
  const V = (id, x, Y) => ({id, typ: 'krov', pd: 'p1', a: [x, 0], b: [x, Y], tid: 'K1'}), W = (id, y, x0 = 400, x1 = 11600) => ({id, typ: 'vaznica', pd: 'p1', a: [x0, y], b: [x1, y], tid: 'P1', z: 0});
  for (const dr of [[k, q, k, q], [k, q, q, q], [k, k, k, k]]) for (const u of [20, 30, 38, 45]) for (const Y of [6000, 9000, 11000]) for (const ys of [[], [Y * 0.28, Y * 0.72], [Y * 0.3]]) for (const pasiky of [true, false]) for (const tram of [true, false]) {
    if (dr[2] === q && u > 30) continue; const typ = {...T, tram}, tp = {...P0, stlpiky: true, pasiky, pata: tram ? 250 : 0}, P = dom(Y, dr, u); P[4].dz = osadenie(P, typ, pd, P[4]); const okraj = dr[1] === k ? Y / 2 + 200 : 400; if (dr[1] === k && Y > 9000) continue;
    const w = ys.map((y, i) => W('w' + i, y, okraj, 12000 - okraj)); w.forEach(x => { x.z = dosadnutie(P, [typ, tp], pd, x); }); const M = [...P, ...w, V('k1', 6000, Y), V('k2', 5000, Y)], D = drevaModelu(M, [typ, tp], pd), meno = [dr.join(''), u, Y, ys.length, pasiky, tram].join('/'); n++;
    if (D.some(x => x.chyba)) { zle.push(meno + ' ' + D.map(x => x.chyba).filter(Boolean)[0]); continue; }
    const kr = D.filter(x => x.p.typ === 'krov'), K = kolizie(M, () => 0, tram ? D.filter(x => x.p.typ === 'krov' || !ys.length) : D), I = D.flatMap(prienikyVnutri); if (K.length) zle.push(meno + ' kol ' + K[0].a + K[0].b + K[0].preco); if (I.length) zle.push(meno + ' vnútri ' + I[0]);
    for (const x of kr) { if (Math.abs(x.tvar.zarez - 30) > 1) zle.push(meno + ' zárez ' + x.tvar.zarez); const H = x.tvar.H; if (x.dreva.some(d => d.B.some(([s, z]) => { const i = Math.max(1, H.findIndex(h => h[0] >= s - 0.01)), a = H[i - 1], b = H[i]; return z > a[1] + (b[1] - a[1]) * (s - a[0]) / (b[0] - a[0] || 1) + 1; }))) zle.push(meno + ' nad strechou'); }
  }
  chk('krov: ' + n + ' tvarov bez prieniku, so zárezom 30, pod strechou', n > 80 && !zle.length, zle.length + ': ' + zle.slice(0, 5).join(' | '));
  const P = dom(9000, [k, q, k, q], 38), meno = x => x.dreva.map(d => d.meno).sort().join();
  chk('krov: na nízkej streche sa nakreslí a ukáže prienik (nič neupraví samo)', kolizie(P, () => 0, drevaModelu([...P, V('k1', 4000, 9000)], [T], pd)).length > 0 && P[4].dz === 0);
  P[4].dz = osadenie(P, T, pd, P[4]); const w1 = W('w1', 2500); w1.z = dosadnutie(P, [T, P0], pd, w1); const M = [...P, w1, V('k1', 4000, 9000)];
  const D = drevaModelu(M, [T, P0], pd), D2 = drevaModelu(M, [{...T, kl: true, klz: 2600}, {...P0, stlpiky: true, pasiky: true}], pd);
  chk('krov: v type je presne to, čo na väzbe – predvolene len krokvy a väznica; zapnuté klieštiny, stĺpiky, pásiky', meno(D[0]) === 'väznica' && meno(D[1]) === 'krokva,krokva' && meno(D2[1]) === 'klieština,klieština,krokva,krokva' && D2[0].tvar.stlpiky.length === 4 && D2[0].dreva.filter(d => d.meno === 'pásik').length === 6, meno(D2[0]) + ' ' + meno(D2[1]));
  P[4].dz += 200; const D3 = drevaModelu(M, [T, P0], pd); chk('väznica: po zmene strechy ostane, kde bola; dosadnutie je na používateľovi', D3[0].tvar.z1 === D[0].tvar.z1 && dosadnutie(P, [T, P0], pd, w1) === w1.z + 200); P[4].dz -= 200;
  chk('krov: krokva siaha po okraj strechy (presah 500)', D[1].tvar.S[0] === -500 && D[1].tvar.S[1] === 9500, JSON.stringify(D[1].tvar.S));
  chk('väznica: vzdialenosť od hrebeňa', Math.abs(hreben(P, [T, P0], pd, w1)) === 2000, String(hreben(P, [T, P0], pd, w1)));
  chk('typy krovu zo súboru: nezmysly sa nahradia', JSON.stringify(platneTypy([{id: 'K1', ks: -1, kl: 'x', klz: 0}, {id: 'P2', roz: 0, stlpiky: true}])) === JSON.stringify([{id: 'K1', ...TYP_KROVU, klz: 0}, {id: 'P2', ...TYP_VAZNICE, stlpiky: true}]));
  const S = [st('s1', [0, 0], [5000, 0]), st('s2', [5000, 0], [8000, 3000])], U = zoznamUchopov(S, new Set(['s1']), () => true, () => 0, BEZ_TELIES).find(x => x.k === 'b'), A = navrh(S, U, [6000, 0], null, true), B = navrh(S, U, [6000, 0], null);
  chk('stena samostatne (Tab): predĺži sa sama, susedná ostane a napojí sa na jej bok', JSON.stringify(A[0].b) === '[6000,0]' && JSON.stringify(A[1].a) === '[5000,0]' && JSON.stringify(B[1].a) === '[6000,0]' && kolizie(A, () => 0).length === 0, JSON.stringify([A, B].map(x => x.map(w => [w.a, w.b]))));
}
{ // výška odkvapu od vrchu steny: krokva, HP, SP; väzník presahuje podľa uloženia; zadaná výška ostane pri zmene sklonu a presahu
  const pd = [{id: 'p1', z: 0, h: 2800}], T = u => Math.tan(u * Math.PI / 180), zle = [], B = [[0, 0], [12000, 0], [12000, 9000], [0, 9000]];
  const model = (v, wv = 2800) => ({podlazia: pd, typy: [], prvky: [[150, 150], [11850, 150], [11850, 8850], [150, 8850]].map((p, i, A) => ({...st('s' + (i + 1), p, A[(i + 1) % 4]), v: wv, pom: {s: 145, v}}))});
  for (const u of [10, 20, 35, 50]) for (const presah of [0, 300, 900]) for (const uloz of ['sp', 'hp']) for (const vyska of [null, 250]) for (const pult of [false, true]) { if (pult && u > 35) continue;
    const m = model(45), r = {id: 'r1', ...novaStrecha(m, {u, presah, uloz, vyska}, {pd: 'p1', body: B})}, meno = [u, presah, uloz, vyska, pult].join('/'); r.hrany[1].d = r.hrany[3].d = 'stit'; if (pult) r.hrany[2].d = 'stit';
    const M = [...m.prvky, r], [x] = vazniky([...M, {id: 'v1', typ: 'vaznik', pd: 'p1', a: [3000, 0], b: [3000, 9000], tid: 'V1'}], [], pd), v = vyskaOdkvapu({...m, prvky: M}, r), ma = vyska != null ? vyska : uloz === 'sp' ? 120 : Math.round(165 + 120 / Math.cos(u * Math.PI / 180) - presah * T(u));
    if (Math.abs(v - ma) > 1) zle.push(meno + ' výška ' + v + ' ≠ ' + ma); if (x.chyba) { zle.push(meno + x.chyba); continue; }
    if (Math.abs(x.tvar.S[0] + presah) > 1 || Math.abs(x.tvar.S[1] - 9000 - presah) > 1) zle.push(meno + ' okraj ' + x.tvar.S); const d0 = uloz === 'sp' ? -presah : 0, d1 = uloz === 'sp' && !pult ? 9000 + presah : 9000; if (Math.abs(x.tvar.W.S0 - d0) > 1 || Math.abs(x.tvar.W.S1 - d1) > 1) zle.push(meno + ' dolný pás ' + [x.tvar.W.S0, x.tvar.W.S1]);
    if (prienikyVnutri(x).length) zle.push(meno + ' prúty cez seba ' + prienikyVnutri(x)[0]); if (kolizie(M, () => 0, [x]).length) zle.push(meno + ' ' + kolizie(M, () => 0, [x])[0].preco); }
  chk('odkvap: HP a SP – výška, presah správnym pásom, bez prieniku', !zle.length, zle.length + ': ' + zle.slice(0, 5).join(' | '));
  const m = model(45, 2500), r = {id: 'r1', ...novaStrecha(m, {u: 35, presah: 500, uloz: 'sp', vyska: null}, {pd: 'p1', body: B})}; m.prvky.push(r);
  const v0 = vyskaOdkvapu(m, r); upravStrechu(m, r, q => { q.presah = 800; }); const v1 = vyskaOdkvapu(m, r); nastavVysku(m, r, 400); upravStrechu(m, r, q => q.hrany.forEach(x => { x.u = 20; }));
  chk('odkvap: pri SP od vrchu pomúrnice (aj na nižšej stene ako podlažie); automatický drží uloženie, zadaný ostane', v0 === 120 && v1 === 120 && vyskaOdkvapu(m, r) === 400 && !jeAutomaticka(m, r), [v0, v1, vyskaOdkvapu(m, r)].join());
  const k = model(140), rk = {id: 'r1', ...novaStrecha(k, {u: 35, presah: 500, uloz: 'krokva', vyska: null}, {pd: 'p1', body: B})}; k.prvky.push(rk); chk('odkvap: krokva sadne na pomúrnicu so zárezom typu', rk.dz === osadenie(k.prvky, {id: 'K1', ...TYP_KROVU}, pd, rk));
}
{ // tvar väzníka upravený v reze: lomy pásov, presahy, zvýšený dolný pás – všade bez prekrytia, pod strechou, na pomúrnici; poloha výplne sa presahom nepohne
  const pd = [{id: 'p1', z: 0, h: 2800}], m = {podlazia: pd, typy: [], prvky: [[150, 150], [11850, 150], [11850, 8850], [150, 8850]].map((p, i, A) => st('s' + (i + 1), p, A[(i + 1) % 4]))}, zle = []; let n = 0;
  const strop = (R, s) => { const i = Math.max(1, R.findIndex(p => s <= p[0] + 0.01)), a = R[i - 1], b = R[i]; return a[1] + (b[1] - a[1]) * (s - a[0]) / (b[0] - a[0]); };
  for (const uloz of ['sp', 'hp']) for (const u of [25, 35, 45]) { const r = {id: 'r1', ...novaStrecha(m, {u, presah: 500, uloz, vyska: null}, {pd: 'p1', body: [[0, 0], [12000, 0], [12000, 9000], [0, 9000]]})}; r.hrany[1].d = r.hrany[3].d = 'stit'; const P = [...m.prvky, r, {id: 'v1', typ: 'vaznik', pd: 'p1', a: [3000, 0], b: [3000, 9000], tid: 'V1'}], daj = o => vazniky(P, platneTypy([{id: 'V1', ...TYP_VAZNIKA, ...o}]), pd)[0];
    for (const hl of [null, [[0.5, 400]], [[0.35, 0], [0.65, 0], [0.5, 500]], [[0.3, 200]]]) for (const dl of [null, [[0.5, 600]], [[0.3, 400], [0.7, 400]], [[0.5, -300]], [[0.3, 500], [0.5, 100], [0.7, 500]]]) for (const k of [{}, {dpv: 0, dpp: 200}, {hpv: 100, hpp: 0}, {dpv: -300}]) for (const zl of [0, 1]) { const o = {...(hl ? {hl} : {}), ...(dl ? {dl} : {}), ...k}, x0 = daj(o); n++; if (!x0.tvar) { zle.push('bez tvaru ' + JSON.stringify(o)); continue; }
      const x = zl ? daj({...o, od: 'obrys', pruty: [...zoznamPrutov(x0.typ, x0.tvar), {a: [0.5, 'd'], b: [0.5, 'h'], v: 80}]}) : x0, meno = [uloz, u, zl, JSON.stringify(o)].join(' '); const I = prienikyVnutri(x); if (I.length && !(zl && I.every(q => q[0] === 'di' && q[1] === 'di'))) zle.push(meno + ' prekryv ' + I[0]);
      if (x.dreva.some(d => d.B.some(([s, z]) => z > strop(x.tvar.R, s) + 1))) zle.push(meno + ' nad strechou'); if (x.dreva.some(d => d.B.some(q => !q.every(Number.isFinite)))) zle.push(meno + ' NaN'); if ((!dl || dl.every(q => q[1] >= 0)) && kolizie(P, () => 0, [x]).length) zle.push(meno + ' ' + kolizie(P, () => 0, [x])[0].preco); } 
    const A = daj({}), Z = zoznamPrutov(A.typ, A.tvar), s = x => x.tvar.pruty.filter(q => q.os).map(q => Math.round(q.os[1][0])).join(); if (s(daj({pruty: Z, od: 'obrys', dpv: 0})) !== s(A) || s(A) !== s(daj({pruty: Z, od: 'obrys'}))) zle.push('výplň sa presahom pohla ' + uloz); }
  chk('väzník upravený v reze: ' + n + ' tvarov bez prekrytia, pod strechou, bez zásahu do steny', !zle.length, zle.length + ': ' + zle.slice(0, 6).join(' | '));
}
{ // os súmernosti: stredový uzol sa rozdelí, uzly, lomy, konce a prúty idú zrkadlovo; bez náprotivku sa zmení len jedna strana; výška jedného kusu pásu
  const pd = [{id: 'p1', z: 0, h: 2800}], m0 = {podlazia: pd, typy: [{id: 'V1', ...TYP_VAZNIKA}], prvky: [[150, 150], [11850, 150], [11850, 8850], [150, 8850]].map((p, i, A) => st('s' + (i + 1), p, A[(i + 1) % 4]))}, r = {id: 'r1', ...novaStrecha(m0, {u: 35, presah: 500, uloz: 'sp', vyska: null}, {pd: 'p1', body: [[0, 0], [12000, 0], [12000, 9000], [0, 9000]]})}; r.hrany[1].d = r.hrany[3].d = 'stit'; m0.prvky.push(r, {id: 'v1', typ: 'vaznik', pd: 'p1', a: [3000, 0], b: [3000, 9000], tid: 'V1'});
  const znova = m => vazniky(m.prvky, platneTypy(m.typy), pd)[0], kop = m => JSON.parse(JSON.stringify(m)), sum = x => { const P = vyplnX(x); return P.every((p, i) => rovnaky(p, zrkadlo(p)) || naprotivok(P, i) >= 0); }, D = DRUHY.vaznik, x = znova(m0), o = osX(x);
  chk('os: súmerný väzník má os v strede, pod pultom nie', Math.abs(o - 4500) < 1 && (() => { const m = kop(m0); m.prvky.find(p => p.id === 'r1').hrany[2].d = 'stit'; return osX(znova(m)) === null; })());
  const U = D.uchopy(x, {}), v = U.find(q => q.uzol === 'hs' && Math.abs(q.s - o) < 2), m1 = kop(m0); zmenaSumerne(m1, x, v, o + 600, v.z, 0, znova); const x1 = znova(m1), h1 = x1.tvar.uzly.h.map(q => Math.round(q.s));
  chk('os: uzol zo stredu – jeden prút doprava, druhý doľava', h1.includes(5100) && h1.includes(3900) && !h1.includes(4500) && sum(x1) && vyplnX(x1).length === vyplnX(x).length && !prienikyVnutri(x1).length, h1.join());
  const d0 = U.find(q => q.uzol === 'dv'), m2 = kop(m0); zmenaSumerne(m2, x, d0, d0.s - 300, d0.z, 0, znova); chk('os: uzol mimo stredu ide zrkadlovo', sum(znova(m2)) && znova(m2).tvar.uzly.d.some(q => Math.abs(q.s - d0.s + 300) < 1), JSON.stringify(znova(m2).tvar.uzly.d));
  const p0 = D.uchopy(x, {druh: 'di', prut: 0})[0], m3 = kop(m0); zmenaSumerne(m3, x, p0, p0.s - 250, p0.z, 0, znova); chk('os: koniec jedného prúta ide zrkadlovo', !sum(znova(m3)) === false && JSON.stringify(m3.typy) !== JSON.stringify(m0.typy));
  for (const pas of ['hp', 'dp']) { const L = D.uchopy(x, {druh: pas}), s0 = L.find(q => q.stred), m4 = kop(m0), zn = pas === 'hp' ? -1 : 1; zmenaSumerne(m4, x, s0, s0.s - (pas === 'dp' ? 700 : 0), s0.z + zn * 300, 0, znova); const y = znova(m4), l = y.typ[pas[0] + 'l']; chk('os: lom ' + pas + ' súmerne', l && l.every(([f, d]) => l.some(([g, e]) => Math.abs(f + g - 1) < 1e-3 && Math.abs(d - e) <= 1)) && !prienikyVnutri(y).length, JSON.stringify(l)); 
    const q = D.uchopy(y, {druh: pas}).find(q => q.vlastny && Math.abs(q.s - o) > 5); if (q) { zmazLomSumerne(m4, y, q, znova); const l2 = m4.typy[0][pas[0] + 'l'] || []; chk('os: zmazanie lomu ' + pas + ' na oboch stranách', l2.length === l.length - 2, JSON.stringify(l2)); } }
  for (const presah of [0, 500, 900]) for (const [sklon, sirka] of [[22, 12000], [35, 8000]]) { // do každej pomúrnice ide diagonála – uzol nad jej stredom (aj vnútornej); chýba len tam, kde na ňu v päte nie je výška
    const b = presah, S = (id, a, c) => ({id, typ: 'stena', pd: 'p1', a, b: c, t: 300, v: 2800, pom: {s: 145, v: 45}}), y1 = sirka + 2 * b, P = [S('s1', [b, b + 150], [9000, b + 150]), S('s2', [b, y1 - b - 150], [9000, y1 - b - 150]), S('s3', [b, b + 5100], [9000, b + 5100]), {id: 'r1', typ: 'strecha', pd: 'p1', body: [[0, 0], [9500, 0], [9500, y1], [0, y1]], hrany: ['sklon', 'stit', 'sklon', 'stit'].map(d => ({d, u: sklon})), presah: 0, dz: 165, uloz: 'sp'}, {id: 'v1', typ: 'vaznik', pd: 'p1', a: [4000, 0], b: [4000, y1], tid: 'V1'}];
    const y = vazniky(P, [{id: 'V1', ...TYP_VAZNIKA}], pd)[0], W = y.tvar && y.tvar.W, bez = y.tvar ? y.tvar.opory.filter(o => { const c = (o.s0 + o.s1) / 2; return !y.tvar.uzly.d.some(q => Math.abs(q.s - c) < 1) && W.na.hs(c) - W.na.dv(c) > 100; }) : [1]; chk('väzník: diagonála do každej pomúrnice – presah ' + presah + ', sklon ' + sklon, !y.chyba && y.tvar.opory.length === 3 && !bez.length && !prienikyVnutri(y).length, JSON.stringify([y.chyba, y.tvar && y.tvar.opory.map(o => (o.s0 + o.s1) / 2), y.tvar && y.tvar.uzly.d.map(q => Math.round(q.s)), y.dreva && prienikyVnutri(y)])); }
  { // tvar dolného pásu jedným klikom a rozdelenie stredného lomu ťahaním do strany pri osi súmernosti
    const a = kop(m0), T0 = tvarPasu(x, 'dp'); nastavTvarPasu(a, x, 'dp', {tvar: 'spic', zdvih: 600}); const y = znova(a); nastavTvarPasu(a, y, 'dp', {tvar: 'rovina', sirka: 1500}); const z = znova(a), T = tvarPasu(z, 'dp'), h = z.tvar.G.filter(p => p[1] > z.tvar.z0 + 1);
    chk('dolný pás: tvar rovný → do špica → s rovinou', T0.tvar === 'rovny' && tvarPasu(y, 'dp').tvar === 'spic' && T.tvar === 'rovina' && T.zdvih === 600 && Math.abs(T.sirka - 1500) <= 1 && h.length === 2 && Math.abs(h[0][1] - h[1][1]) < 0.01 && !z.chyba, JSON.stringify([T, z.tvar && z.tvar.G]));
    const b = kop(m0); nastavTvarPasu(b, x, 'dp', {tvar: 'spic', zdvih: 600}); const s = znova(b), q = D.uchopy(s, {}).find(k => k.pas === 'dp' && k.lom && Math.abs(k.s - o) < 2); zmenaSumerne(b, s, q, q.s + 700, q.z, 5, znova); const v = tvarPasu(znova(b), 'dp'); chk('os: stredný lom do strany = vodorovná časť v strede', v.tvar === 'rovina' && Math.abs(v.sirka - 1400) <= 2 && v.zdvih === 600, JSON.stringify(v));
    for (const pas of ['dp', 'hp']) for (const kusy of [6, 12]) { const e = kop(m0); nastavTvarPasu(e, x, pas, {tvar: 'obluk', kusy, ...(pas === 'dp' ? {zdvih: 500} : {})}); const y = znova(e), T = y.tvar && tvarPasu(y, pas), C = y.tvar && y.tvar[pas === 'dp' ? 'G' : 'H'], sk = C && C.slice(1).map((p, i) => (p[1] - C[i][1]) / (p[0] - C[i][0]));
      chk('pás: oblúk ' + pas + ' z ' + kusy + ' kusov', !y.chyba && T.tvar === 'obluk' && T.kusy === kusy && (pas === 'dp' ? T.zdvih === 500 : y.tvar.H.every(p => p[1] <= vyskaV(y.tvar.R, p[0]) + 0.6) && sk.every((k, i) => !i || k <= sk[i - 1] + 0.02)) && !prienikyVnutri(y).length, JSON.stringify([y.chyba, T, C, y.dreva && prienikyVnutri(y)])); }
    const c = kop(b); nastavTvarPasu(c, znova(b), 'dp', {tvar: 'rovny'}); chk('dolný pás: späť na rovný', !c.typy[0].dl); }
  for (const tvar of ['spic', 'rovina']) { // do zlomu dolného pásu ide diagonála
    const e = kop(m0); nastavTvarPasu(e, x, 'dp', {tvar, zdvih: 600}); const y = znova(e), Z = y.tvar.vnutro.dv.slice(1, -1).map(p => p[0]).filter(s => !y.tvar.opory.some(o => Math.abs((o.s0 + o.s1) / 2 - s) < 250)); chk('väzník: diagonála do zlomu dolného pásu – ' + tvar, Z.length === (tvar === 'spic' ? 1 : 2) && Z.every(s => y.tvar.uzly.d.some(q => Math.abs(q.s - s) < 1)) && !prienikyVnutri(y).length, JSON.stringify([Z, y.tvar.uzly.d.map(q => q.s), prienikyVnutri(y)])); }
  { // dolný pás: lom vrátený na priamku zmizne (jedno rezivo), nový lom na priamke ostane; osi neprečnievajú z dreva
    const u = (y, f) => D.uchopy(y, {druh: 'dp'}).find(f), a = kop(m0), q = u(x, k => k.pas === 'dp' && k.stred); D.zmena(a, x, q, q.s, q.z + 300, 0); const y = znova(a), n1 = y.tvar.G.length, l = u(y, k => k.pas === 'dp' && k.lom && Math.abs(k.s - q.s) < 2); D.zmena(a, y, l, l.s, x.tvar.z0, 5); const z = znova(a);
    chk('dolný pás: vyrovnané kusy sú zasa jedno rezivo', n1 >= 4 && z.tvar.G.length === 2 && !a.typy[0].dl, JSON.stringify([n1, z.tvar.G, a.typy[0].dl]));
    const b = kop(m0); D.zmena(b, x, q, q.s + 200, q.z, 0); chk('dolný pás: nový lom na priamke ostane (delenie)', znova(b).tvar.G.length === 3, JSON.stringify(b.typy[0].dl));
    const xo = {...x, dreva: x.dreva.map((d, i) => ({...d, os: x.tvar.pruty[i].os}))}, O = osiDreva(xo), max = Math.max(...x.dreva.filter(d => d.i != null).map(d => Math.min(...d.B.map(p => p[1])))); chk('osi: počet ako drevá, diagonála nekončí pod hranou pásu', O.length >= x.dreva.filter(d => d.i != null).length + 2 && O.every(([A, B]) => x.dreva.some(d => [A, B].every(P => P[1] >= Math.min(...d.B.map(p => p[1])) - 0.5 && P[1] <= Math.max(...d.B.map(p => p[1])) + 0.5))), JSON.stringify([O.length, O, x.dreva.map(d => [d.meno, d.i, !!d.os])]));
    const C = cieleDiagonaly(xo); chk('diagonála: prichytáva sa len na pár dôležitých bodov na hranách pásov', C.body.length < 30 && C.body.every(p => ['hs', 'dv'].some(k => Math.abs(x.tvar.W.na[k](p[0]) - p[1]) < 1)) && x.tvar.opory.every(o => C.body.some(p => Math.abs(p[0] - (o.s0 + o.s1) / 2) < 1)), String(C.body.length)); }
  { // 22. 12.: zvislý prút, roh pri zvislici, rovný pás
    const W = x.tvar.W, fz = s => (s - W.N[0]) / (W.N[1] - W.N[0]), s = (W.S0 + W.S1) / 2 - 900, P = [{a: [fz(s), 'dv'], b: [fz(s), 'hs'], v: 80}, {a: [fz(s), 'dv'], b: [fz(s + 1500), 'hs'], v: 80}], T = telesaPrutov(P, {...W, F: W.N}), bok = T[0].B.map(p => p[0]); chk('zvislý prút pri diagonále stojí presne zvislo', Math.abs(T[0].os[0][0] - T[0].os[1][0]) < 0.1 && Math.abs(Math.max(...bok) - Math.min(...bok) - 80) < 0.1, JSON.stringify(T[0].os));
    const zv = {...x, dreva: [...x.dreva, {meno: 'zv', B: [[W.S1 - 80, 0], [W.S1, 0], [W.S1, 900], [W.S1 - 80, 900]]}]}, C = cieleDiagonaly(zv), obr = p => [p[0] / 10, -p[1] / 10], a = [s, W.na.dv(s)], R = bodRezu(C, {p: [s + 40, W.na.hs(s + 40)], a, obr, mx: (s + 40) / 10, my: -W.na.hs(s + 40) / 10, zamok: null});
    chk('diagonála: chytí sa v rohu pri koncovej zvislici, nie na konci pásu', C.body.some(p => Math.abs(p[0] - W.S1 + 80) < 0.1) && !C.body.some(p => p[0] > W.S1 - 79)); chk('diagonála: zastaví sa zvislo nad druhým koncom', R.popis === 'zvislo' && Math.abs(R.p[0] - s) < 0.1, JSON.stringify(R));
    chk('uzol na páse: zastaví sa zvislo nad druhým koncom prúta', uzolNaPase({body: [], zvisle: []}, W.na.hs, s + 60, 100, [a]).p[0] === s); const L = {A: [0, 0], B: [4000, 0], zaklad: () => -500, menoZ: 'na uložení', zvisle: []}, r = lomPasu({zvisle: []}, L, 2000, 70, 100, []); chk('lom pásu: pri rovnej polohe sa chytí na rovný pás', r.p[1] === 0 && r.popis === 'rovný pás' && lomPasu({zvisle: []}, L, 2000, 170, 100, []).p[1] === 170, JSON.stringify(r));
    const k = lomPasu({zvisle: []}, {...L, A: [0, 500], zvisle: [[300, 2755, 'kraj steny']]}, 330, -460, 100, []); chk('lom pásu: nájde spoločný bod – kraj steny a uloženie', k.p.join() === '300,-500' && k.popis === 'kraj steny · na uložení', JSON.stringify(k)); }
  { // horný a dolný koniec sa ťahajú samostatne; späť pri okraji strechy idú zasa spolu
    const h0 = D.uchopy(x, {}).find(q => q.pas === 'hp' && q.kon === 0), a = kop(m0); D.zmena(a, x, h0, h0.s + 300, h0.z, 0); const y = znova(a), g = z => z.tvar.G[0][0], hh = z => z.tvar.H[0][0];
    chk('väzník: ťahaním horného konca sa dolný pás nepohne', Math.abs(hh(y) - hh(x) - 300) < 1 && Math.abs(g(y) - g(x)) < 1, JSON.stringify([hh(x), hh(y), g(x), g(y)])); chk('väzník: dolný pás za horným sa dá spraviť bez prieniku', !y.chyba && y.dreva.every(d => d.B.length >= 3));
    const h1 = D.uchopy(y, {}).find(q => q.pas === 'hp' && q.kon === 0); D.zmena(a, y, h1, h0.s, h0.z, 5); chk('väzník: horný späť pri streche = bez vlastných presahov', a.typy[0].hpv == null && (a.typy[0].dpv == null || x.tvar.uloz !== 'sp'), JSON.stringify(a.typy[0])); }
  const e0 = D.uchopy(x, {druh: 'dp'}).find(q => q.pas === 'dp' && q.kon === 0), m5 = kop(m0); zmenaSumerne(m5, x, e0, 0, e0.z, 0, znova); chk('os: koniec dolného pásu na oboch stranách', m5.typy[0].dpv === 0 && m5.typy[0].dpp === 0, JSON.stringify(m5.typy[0]));
  const m6 = kop(m0); zmenVyskuKusu(m6, x, 'hp', 0, 180); const y6 = znova(m6); chk('pás: výška jedného kusu, druhý ostane, bez prekrytia', y6.tvar.vysky.hp.join() === '180,120' && !prienikyVnutri(y6).length && kolizie(m6.prvky, () => 0, [y6]).length === 0, y6.tvar.vysky.hp.join());
  const m7 = kop(m0); m7.typy[0].dl = [[0.3, 0], [0.7, 0]]; zmenVyskuKusu(m7, znova(m7), 'dp', 1, 200); const y7 = znova(m7); chk('pás: vyšší kus v strede rovného pásu (skok), bez prekrytia', y7.tvar.vysky.dp.join() === '120,200,120' && !prienikyVnutri(y7).length, JSON.stringify([y7.tvar.vysky, prienikyVnutri(y7)]));
}
{ // kópia: celé prvky s vlastným id, pomúrnica ide so stenou, pôvodné ostanú; presah strany ťahaný aj číslom
  const P = [{...st('s1', [0, 0], [3000, 0]), pom: {s: 145, v: 45, kusy: [{a: [0, 0], b: [3000, 0], s: 145, v: 45}]}}, st('s7', [0, 0], [0, 3000]), {id: 'v2', typ: 'vaznik', pd: 'p1', a: [0, 0], b: [0, 3000], tid: 'V1'}], pred = JSON.stringify(P), n = kopirujPrvky(P, ['s1', 'v2', 's7:m0'], posunT([1000, 500]));
  chk('kópia: nové id, posunuté, pôvodné nezmenené, pomúrnica sama sa nekopíruje', n.join() === 's8,v3' && JSON.stringify(P.slice(0, 3)) === pred && P[3].a.join() === '1000,500' && P[3].pom.kusy[0].b.join() === '4000,500' && P[4].tid === 'V1', JSON.stringify(P.slice(3)));
  const m = {podlazia: [{id: 'p1', z: 0, h: 2800}], typy: [], prvky: []}, r = {id: 'r1', ...novaStrecha(m, {u: 35, presah: 500, uloz: 'sp', vyska: null}, {pd: 'p1', body: [[0, 0], [12000, 0], [12000, 9000], [0, 9000]]})}; r.hrany[1].d = r.hrany[3].d = 'stit'; m.prvky.push(r);
  const [S1, S0] = [1, 0].map(i => bodPresahu(r, i, 2800 + r.dz)), a = navrhPresahu(m, {id: 'r1', k: 'p1'}, [12800, 4000], null)[0], b = navrhPresahu(m, {id: 'r1', k: 'p0'}, [6000, -900], 700)[0];
  chk('presah na ploche: okraj štítu je vo výške hrebeňa, ťahaním aj číslom, SP drží', Math.abs(S1[0] - 12500) < 1 && S1[2] > 5000 && Math.abs(S0[1] + 500) < 1 && Math.abs(S0[2] - 2800 - r.dz + 350) < 2 && a.hrany[1].p === 800 && b.hrany[0].p === 700 && vyskaOdkvapu(m, b) === 120, JSON.stringify([S1, S0, a.hrany, b.dz]));
}
{ // styk diagonál na hrane pásu – porovnané so skutočným väzníkom (12 200 mm, 22°, pásy 120, diagonály 70 a 95)
  const k = Math.tan(22 * Math.PI / 180), hs = s => s < 4063.8 ? 120 + (s - 320.3) * k : 1598.8, H = [[320.3, 120], [4063.8, hs(4063.7)], [4063.9, 1598.8], [12200, 1598.8]], G = [[0, 120], [12200, 120]], W = {S0: 0, S1: 12200, F: [0, 12200], N: [0, 12200], z0: 0, na: {hs, dv: () => 120}, orez: B => medzi(B, G, H)};
  const P = (t, b, v, o = {}) => ({a: [t / 12200, 'hs'], b: [b / 12200, 'dv'], v, ...o}), L = [P(1698.5, 1085.15, 95), P(1698.5, 2749, 70), P(3998.6, 2749, 70), P(3998.6, 4806.9, 70), P(6100, 4806.9, 70), P(6100, 7393.1, 70)], T = telesaPrutov(L, W);
  const VZOR = {0: [[1014.5, 120], [1571.2, 625.4], [1698.5, 676.8], [1742, 652.1], [1155.8, 120]], 1: [[1781.3, 710.3], [2771.3, 147.6], [2749, 120], [2678.2, 120], [1698.5, 676.8]], 2: [[2749, 120], [3931.6, 1579.1], [3998.6, 1606.1], [2839.1, 120]]};
  chk('styk: rohy ako na skutočnom väzníku (do 1 mm)', Object.entries(VZOR).every(([i, V]) => V.every(p => T[i].B.some(q => Math.hypot(p[0] - q[0], p[1] - q[1]) < 1))), JSON.stringify(T.slice(0, 3).map(x => x.B)));
  chk('styk: rovnako strmé delí os uhla a uzlom ide os oboch', !T[4].styk.a.plny && !T[5].styk.a.plny && T[4].styk.a.poloha === 's' && Math.abs(T[4].os[0][0] - 6100) < 0.01);
  const Z = telesaPrutov([L[0], L[1], L[2], L[3], {...L[4], pb: 1}, L[5]], W), blizko = (B, p) => B.some(q => Math.hypot(p[0] - q[0], p[1] - q[1]) < 1.5); chk('styk: prednosť konca (šípka v osi) – menej strmý ide celý', Z[4].styk.b.plny && !Z[3].styk.b.plny && [[4806.9, 120], [4898.5, 120]].every(p => blizko(Z[4].B, p)) && [[4767.5, 120], [4831.4, 149]].every(p => blizko(Z[3].B, p)), JSON.stringify([Z[3].B, Z[4].B]));
  const E = telesaPrutov([{...L[0], ob: 'l'}], W)[0]; chk('styk: ľavá hrana na uzle (kolmá šípka)', E.styk.b.poloha === 'l' && Math.abs(Math.min(...E.B.map(p => p[0])) - 1085.15) < 0.5, JSON.stringify(E.B));
  const V3 = telesaPrutov([P(2000, 2749, 70), P(2749, 2749, 70), P(3600, 2749, 70)], W); chk('styk: tri prúty – stredný celý, krajné cez jeho rohy', V3[1].styk.b.plny && Math.abs(V3[0].os[1][0] - 2714) < 0.5 && Math.abs(V3[2].os[1][0] - 2784) < 0.5, JSON.stringify(V3.map(x => x.os[1])));
  const C = koncePrutu([2000, 60], [2600, hs(2600) + 40], W); chk('styk: nakreslený koniec v páse sa skráti na jeho hranu', C.a[1] === 'dv' && C.b[1] === 'hs', JSON.stringify(C)); }
{ // prúty z rezu: vlastná výplň nahradí automatickú v rovnakom tvare; uzly bez prekrytia; voľný koniec; zo súboru
  const pd = [{id: 'p1', z: 0, h: 2800}], m = {podlazia: pd, typy: [], prvky: [[150, 150], [11850, 150], [11850, 8850], [150, 8850]].map((p, i, A) => st('s' + (i + 1), p, A[(i + 1) % 4]))}, r = {id: 'r1', ...novaStrecha(m, {u: 35, presah: 500, uloz: 'sp', vyska: null}, {pd: 'p1', body: [[0, 0], [12000, 0], [12000, 9000], [0, 9000]]})}; r.hrany[1].d = r.hrany[3].d = 'stit';
  const P = [...m.prvky, r, {id: 'v1', typ: 'vaznik', pd: 'p1', a: [3000, 0], b: [3000, 9000], tid: 'V1'}], T0 = {id: 'V1', ...TYP_VAZNIKA}, daj = pruty => vazniky(P, [{...T0, pruty, od: 'obrys'}], pd)[0], A = vazniky(P, [T0], pd)[0], Z = zoznamPrutov(T0, A.tvar), B = daj(Z);
  const pl = x => x.tvar.pruty.map(q => Math.round(Math.abs(q.B.reduce((s, p, i, L) => s + p[0] * L[(i + 1) % L.length][1] - L[(i + 1) % L.length][0] * p[1], 0) / 2000))).join(), v = 80, f = Z[0].b[0], ok = x => !prienikyVnutri(x).length;
  chk('prúty: prvá úprava v reze nezmení tvar výplne', Z.length >= 4 && pl(A) === pl(B), pl(A) + ' / ' + pl(B));
  chk('prúty: zvislica v uzle s diagonálami bez prekrytia', ok(daj([...Z, {a: [f, 'd'], b: [f, 'h'], v}])));
  chk('prúty: vejár z jedného uzla bez prekrytia', ok(daj([0.2, 0.35, 0.5, 0.7].map(q => ({a: [0.5, 'd'], b: [q, 'h'], v})))));
  { const [Q, R] = B.tvar.pruty.filter(q => q.os)[1].os, S = [(Q[0] + R[0]) / 2, (Q[1] + R[1]) / 2]; chk('prúty: koniec na inom prúte sa oreže po jeho líce', ok(daj([...Z, {a: koniecZBodu(S, B.tvar.W), b: [0.02 + f, 'd'], v}]).tvar ? daj([Z[1], {a: koniecZBodu(S, B.tvar.W), b: [0.9, 'z', 700], v}]) : null)); }
  chk('prúty: križujúce sa sa ukážu ako chyba', !ok(daj([{a: [0.3, 'd'], b: [0.6, 'h'], v}, {a: [0.6, 'd'], b: [0.3, 'h'], v}])));
  const V = daj([{a: [0.5, 'd'], b: [0.5, 'z', 1000], v}]).tvar.pruty.find(q => q.os); chk('prúty: voľný koniec presne vo výške', Math.abs(Math.max(...V.B.map(q => q[1])) - A.tvar.z0 - 1000) < 0.1, JSON.stringify(V.B));
  chk('prúty zo súboru: nezmysly sa zahodia', platneTypy([{...T0, pruty: [{a: [0.1, 'h'], b: [0.2, 'd'], v}, {a: [30, 'h'], b: [0.2, 'd'], v}, {a: [0, 'x'], b: [0, 'd'], v}, null]}])[0].pruty.length === 1);
}
{ // roh takmer pravý (do 5°): skrátená pomúrnica kolmá a bez prieniku; opačné smery aj poradie stien (22. 12.: stena pri 89° bola červená)
  const zle = []; for (const d of [60, 100, 320, 800, 1500, -320, -1500]) for (const o of [0, 1]) for (const e of [0, 40]) { const B = [[0, 0], [4420, -3080], [19280, -2960], [19280, d]];
    const W = B.map((p, i) => o ? st('s' + (i + 1), B[(i + 1) % 4], p) : st('s' + (i + 1), p, B[(i + 1) % 4])); if (o) W.reverse(); if (e) W.forEach(w => { w.pom.e = e; }); const K = kolizie(W, () => 0); if (K.length) zle.push([d, o, e, K[0].a, K[0].b].join('/'));
    for (const w of W) { const T = telesaStien(W).get(w.id).pom; if (T.length !== 4) zle.push('body ' + d); } }
  chk('roh 85–95°: pomúrnice bez prieniku', !zle.length, zle.join(' | '));
}
{ // presah každej strany zvlášť (22. 12.): odkvap aj štít, roviny sa nemenia, L, dve strany na jednej priamke (schodík)
  const H = (dr) => dr.map(d => ({d, u: 35})), ob = P => { const R = plochyStrechy(P, 0), X = R.obrys.map(p => p[0]), Y = R.obrys.map(p => p[1]); return {R, box: [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)].map(Math.round), A: R.plochy.reduce((s, f) => s + Math.abs(f.body.reduce((q, p, i) => { const b = f.body[(i + 1) % f.body.length]; return q + p[0] * b[1] - b[0] * p[1]; }, 0) / 2), 0), O: Math.abs(R.obrys.reduce((q, p, i) => { const b = R.obrys[(i + 1) % R.obrys.length]; return q + p[0] * b[1] - b[0] * p[1]; }, 0) / 2)}; };
  const s = {body: [[0, 0], [10000, 0], [10000, 6000], [0, 6000]], hrany: H(['sklon', 'stit', 'sklon', 'stit']), presah: 500, dz: 0}; nastavPresah(s, 800, 0); nastavPresah(s, 250, 1); nastavPresah(s, 0, 3); const r = ob(s);
  chk('presah strán: odkvap 800, štít 250 a 0, ostatné 500', !r.R.chyba && JSON.stringify(r.box) === '[0,-800,10250,6500]' && Math.abs(r.A - r.O) < 100, JSON.stringify(r.box));
  const z = Math.max(...r.R.plochy.flatMap(f => f.body.map(p => p[2]))); chk('presah strán: hrebeň ostane, kde bol', Math.abs(z - 3000 * Math.tan(35 * Math.PI / 180)) < 1, z);
  nastavPresah(s, 600); chk('presah všade: zruší vlastné presahy strán', [0, 1, 2, 3].every(i => presahHrany(s, i) === 600));
  const L = {body: [[0, 0], [10500, 0], [10500, 4500], [15400, 4500], [15400, 9000], [0, 9000]], hrany: H(Array(6).fill('sklon')), presah: 500, dz: 0}; [300, 900, 100, 700, 0, 400].forEach((v, i) => nastavPresah(L, v, i)); const l = ob(L);
  chk('presah strán: strecha L bez dier', !l.R.chyba && JSON.stringify(l.box) === '[-400,-300,16100,9000]' && Math.abs(l.A - l.O) < 200, JSON.stringify([l.box, l.A, l.O]));
  const D = {body: [[0, 0], [5000, 0], [10000, 0], [10000, 6000], [0, 6000]], hrany: H(['sklon', 'sklon', 'sklon', 'sklon', 'sklon']), presah: 500, dz: 0}; nastavPresah(D, 1000, 1); const d = ob(D);
  chk('presah strán: rôzny na jednej priamke = schodík', !d.R.chyba && d.R.obrys.length === 6 && Math.abs(d.A - d.O) < 200, JSON.stringify([d.R.chyba, d.R.obrys, d.A, d.O]));
}
{ // pomúrnica ako samostatný prvok: prevzatie (pokos z rohu ostane), predĺženie, posun, rozdelenie, naviazanie, zmazanie, kontrola súboru
  const S = [st('s1', [0, 0], [6000, 0]), st('s2', [6000, 0], [6000, 4000])], w = S[0]; prevezmi(w, telesaStien(S).get('s1').pom); const k = w.pom.kusy[0];
  chk('pomúrnica: prevzatie – os steny, kolmý koniec v rohu ostane', bod(k.a, 0, 0) && Math.abs(k.b[0] - 6072.5) <= 1 && Math.abs(Math.abs(k.kb[1]) - 1) < 1e-6, JSON.stringify(k));
  koniecKus(k, 'b', 500); posunKus(k, 100); chk('pomúrnica: predĺženie konca a posun kolmo', bod(k.a, 0, 100) && Math.abs(k.b[0] - 6572.5) <= 1 && k.b[1] === 100, JSON.stringify(k));
  rozdel(w, 0); chk('pomúrnica: rozdelenie v strede, rez kolmý', w.pom.kusy.length === 2 && Math.abs(w.pom.kusy[0].b[0] - 3286.5) <= 1 && JSON.stringify(w.pom.kusy[1].a) === JSON.stringify(w.pom.kusy[0].b) && telesaPom(w).length === 2, JSON.stringify(w.pom.kusy));
  zmazPom(S, new Set([idPom(w, 1)])); chk('pomúrnica: zmazanie kusu', w.pom.kusy.length === 1);
  naviaz(w); chk('pomúrnica: naviazanie späť', !w.pom.kusy && w.pom.s === 145);
  const z = {pom: {s: 145, v: 45, kusy: [{a: [0, 0], b: 'x', s: 145, v: 45}]}}; platnaPom(z); chk('pomúrnica: chybné kusy v súbore sa zahodia', !z.pom.kusy);
}
{ // kontrola prenikania: dotyky (roh, T, uzol, pomúrnica na stene) nie sú chyba; križovanie a pomúrnica cez pomúrnicu áno
  const obd = () => [st('s1', [0, 0], [6000, 0]), st('s2', [6000, 0], [6000, 4000]), st('s3', [6000, 4000], [0, 4000]), st('s4', [0, 4000], [0, 0])];
  const z = () => 0, sm = (deg, L = 4000) => [Math.round(Math.cos(deg * Math.PI / 180) * L), Math.round(Math.sin(deg * Math.PI / 180) * L)];
  chk('kolízie: obdĺžnik (rohy, pomúrnica) bez kolízie', kolizie(obd(), z).length === 0, JSON.stringify(kolizie(obd(), z)));
  { const S = [st('s1', [0, 0], [6000, 0]), st('s2', [3000, 3000], [3000, 150])], T = telesaStien(S);      // koniec napojený na líc (nie na os) – aj to je T
    chk('T na líci: stena končí na líci, bez kolízie', T.get('s2').stena.some(p => Math.abs(p[1] - 150) < 1) && Math.min(...T.get('s2').stena.map(p => p[1])) > 149 && kolizie(S, z).length === 0, JSON.stringify(T.get('s2').stena)); }
  { const S = [st('s1', [0, 0], [6000, 0]), st('s2', [3000, 3000], [3000, 50])], T = telesaStien(S);
    chk('T: koniec zapichnutý do steny sa oreže na líc', Math.min(...T.get('s2').stena.map(p => p[1])) > 149 && kolizie(S, z).length === 0, JSON.stringify(T.get('s2').stena)); }
  chk('kolízie: T a uzol bez kolízie', kolizie([st('s1', [0, 0], [6000, 0]), st('s2', [3000, 0], [3000, 3000])], z).length === 0 && kolizie([st('s1', sm(165), [0, 0]), st('s2', [0, 0], sm(0)), st('s3', [0, 0], sm(265))], z).length === 0);
  const X = kolizie([st('s1', [0, 0], [6000, 0]), st('s2', [3000, -2000], [3000, 2000])], z);
  chk('kolízie: križovanie stien bez napojenia (aj ich pomúrnice) – s dôvodom', X.some(k => k.a === 's1' && k.b === 's2' && /nie sú napojené/.test(k.preco)) && X.some(k => /pomúrnice/.test(k.preco)), JSON.stringify(X));
  const W = obd(); prevezmi(W[1], telesaStien(W).get(W[1].id).pom); koniecKus(W[1].pom.kusy[0], 'a', 300);
  chk('kolízie: skrátená pomúrnica predĺžená do rohu zasahuje do susednej', kolizie(W, z).some(k => /pomúrnice/.test(k.preco)), JSON.stringify(kolizie(W, z)));
}
{ // spoločný obrys stien v rohu: bez čiary a plochy v styku
  const T = telesaStien([st('s1', [0, 0], [5000, 0]), st('s2', [5000, 0], [5000, 4000])]), O = obrys([T.get('s1').stena, T.get('s2').stena]);
  const dl = H => H.reduce((s, [a, b]) => s + Math.hypot(b[0] - a[0], b[1] - a[1]), 0);
  chk('roh L: prvá stena bez šikmej hrany pokosu', O[0].hrany.length === 3 && Math.abs(dl(O[0].hrany) - (300 + 4850 + 5150)) < 1, String(dl(O[0].hrany)));
  chk('roh L: druhá stena bez šikmej hrany pokosu', O[1].hrany.length === 3 && Math.abs(dl(O[1].hrany) - (3850 + 300 + 4150)) < 1, JSON.stringify(O[1].hrany));
  chk('roh L: zvislé hrany len v rohoch obrysu, každá raz (6 rohov L)', O[0].rohy.length + O[1].rohy.length === 6, JSON.stringify([O[0].rohy, O[1].rohy]));
  const P = telesaStien([st('s1', [0, 0], [3000, 0]), st('s2', [3000, 0], [6000, 0])]), OP = obrys([P.get('s1').stena, P.get('s2').stena]);
  chk('stena v priamke: styk bez čiary a bez zvislej hrany', OP[0].hrany.length === 3 && OP[0].rohy.length === 2 && OP[1].rohy.length === 2);
}
{ // roh, kde každá stena skončila na líci druhej = roh L (pokos), pomúrnice sa dotýkajú; obyčajné T ostane
  const S = (id, a, b, t = 300) => ({id, typ: 'stena', pd: 'p1', a, b, t, v: 2800, pom: {s: 145, v: 45}}), r = B => B.map(p => p.map(Math.round).join()).join(' ');
  const T = telesaStien([S('s1', [150, 0], [5000, 0]), S('s2', [0, 4000], [0, 150])]); chk('steny: roh s koncami na lícach sa spojí', r(T.get('s1').stena).includes('-150,-150') && r(T.get('s2').stena).includes('-150,-150') && r(T.get('s2').stena).includes('150,150'), r(T.get('s1').stena) + ' | ' + r(T.get('s2').stena));
  const U = telesaStien([S('s1', [-150, 0], [5000, 0]), S('s2', [0, 4000], [0, 150])]); chk('steny: dosadenie na líco pri konci steny ostane T', r(U.get('s1').stena).startsWith('-150,-150 -150,150') && !r(U.get('s2').stena).includes('-150,-150'), r(U.get('s1').stena) + ' | ' + r(U.get('s2').stena));
  const Q = telesaStien([S('s1', [0, -150], [0, 4000]), S('s2', [0, 0], [5000, 0])]); chk('steny: jedna až po vonkajšie líce, druhá z jej osi – roh L bez medzery', r(Q.get('s1').stena).includes('-150,-150') && r(Q.get('s2').stena).includes('-150,-150') && r(Q.get('s2').stena).includes('150,150'), r(Q.get('s1').stena) + ' | ' + r(Q.get('s2').stena)); }
{ // tri steny rôznych hrúbok zarovnané lícom: ich osi sa míňajú o polovicu rozdielu (24. 12. skutočné domy: každý piaty nemal použiteľný obrys, lebo roh ostal prázdny)
  const {vTelese} = await import('../../app/model/obrys.js'), {prekryvajuSa} = await import('../../app/model/prekrytie.js'), {obrysyDomu} = await import('../../app/model/obrysDomu.js'), S = (id, a, b, t) => ({id, typ: 'stena', pd: 'p1', a, b, t, v: 2755}), zleR = []; let n = 0;
  for (const [t1, t2] of [[300, 250], [440, 250], [300, 200], [380, 400], [300, 300]]) for (const e of [Math.abs(t1 - t2) / 2, 25, 40]) for (const ktora of [0, 1, 2]) for (let o = 0; o < 8; o++) for (const [i, j, k] of [[0, 1, 2], [2, 0, 1], [1, 2, 0]]) { if (e < 1) continue; n++;
    const T = ([x, y]) => { if (o & 4) x = -x; for (let q = 0; q < (o & 3); q++) [x, y] = [-y, x]; return [x, y]; }, os2 = e, H = ktora === 0 ? [0, 0] : ktora === 1 ? [e, 0] : [0, 0], W0 = [S('v1', [0, -4000], [0, 0], t1), S('v2', [os2, ktora === 2 ? Math.min(e, 40) : 0], [os2, 4000], t2), S('h', H, [5000, 0], 300)].map(w => ({...w, a: T(w.a), b: T(w.b)})), W = [W0[i], W0[j], W0[k]], B = telesaStien(W), vsetky = W.map(w => B.get(w.id).stena); let zlych = 0;
    // v páse vodorovnej steny je pri zvislých každý bod práve v jednej stene
    for (let x = -t1 / 2 + 3; x < 200; x += 11) for (let y = -147; y < 150; y += 11) { const vPase = y < 0 ? x < t1 / 2 : x > os2 - t2 / 2 && x < os2 + t2 / 2; if (!vPase || Math.abs(y) < 45) continue; const P = T([x, y]); if (!vsetky.some(b => vTelese(b, P, 0.5))) zlych++; }
    if (zlych || W.some((w, a) => W.slice(a + 1).some(q => prekryvajuSa(B.get(w.id).stena, B.get(q.id).stena)))) zleR.push([t1, t2, e, ktora, o, [i, j, k].join(''), zlych]); }
  chk('steny: tri steny s osami vedľa seba – roh je plný a nič sa neprekrýva (' + n + ' prípadov)', n > 500 && !zleR.length, JSON.stringify([zleR.length, zleR.slice(0, 6)]));
  const dom = [S('s1', [0, 0], [8000, 0], 300), S('s2', [8000, 0], [8000, 3000], 300), S('s3', [8025, 3000], [8025, 6000], 250), S('s4', [8025, 6000], [0, 6000], 300), S('s5', [0, 6000], [0, 0], 300), S('s6', [3000, 3000], [8000, 3000], 150)], O = obrysyDomu(dom); chk('dom so zmenou hrúbky steny má jeden obrys bez výklenku v uzle', O.length === 1 && O[0].length <= 6, JSON.stringify(O));
  // krátky zub medzi dvoma rohmi ostane dvoma rohmi
  const Z = [S('s1', [0, 0], [5000, 0], 300), S('s2', [5000, 0], [5000, 140], 300), S('s3', [5000, 140], [9000, 140], 300)], z = telesaStien(Z); chk('krátky zub v stene sa nespojí do jedného uzla', z.size === 3 && [...z.values()].every(q => q.stena.every(p => p.every(Number.isFinite))), JSON.stringify([...z.values()].map(q => q.stena))); }
{ // ── väzníky na valbovej streche podľa výrobných výkresov (22. 12.): valbový väzník, námetok, nárožný, krokvičky, úkosy
  const pom = {s: 145, v: 45}, st = (id, a, b) => ({id, typ: 'stena', pd: 'p1', hl: 'h1', a, b, t: 300, v: 2755, ref: 'os', pom: {...pom}}), L = 18000, B = 11000, t = 150, u = Math.SQRT1_2;
  const m = {podlazia: [{id: 'p1', n: '1', z: 0, h: 2800}], rezivo: platneRezivo(), typy: [predvolenyTyp('vaznik'), predvolenyTyp('vaznik', 'N'), predvolenyTyp('vaznik', 'PN'), predvolenyTyp('krov', 'KR'), predvolenyTyp('krov', 'NK'), predvolenyTyp('panel', 'W'), predvolenyTyp('panel', 'GL')],
    prvky: [st('s1', [t, t], [L - t, t]), st('s2', [L - t, t], [L - t, B - t]), st('s3', [L - t, B - t], [t, B - t]), st('s4', [t, B - t], [t, t]), {id: 'r1', typ: 'strecha', pd: 'p1', hl: 'h1', body: [[0, 0], [L, 0], [L, B], [0, B]], hrany: [0, 1, 2, 3].map(() => ({d: 'sklon', u: 35})), presah: 500, uloz: 'sp', dz: 0}]};
  osadStrechu(m, m.prvky[4]); const o = {pd: 'p1', hl: 'h1'}, V = () => drevaModelu(m.prvky, m.typy, m.podlazia), x = id => V().find(q => q.p.id === id), kres = (druh, pred, a, b, K, roz) => { const N = navrhKrovu(druh, m, K ? [a, b] : [a], K || b, {pred, roz, koniec: false}, o); m.typy = N.typy; m.prvky = N.platne(); return N.ids.filter(i => m.prvky.some(p => p.id === i)); };
  const [v1] = kres('vaznik', 'V', [2300, 0], [2300, B]), [v2] = kres('vaznik', 'V', [3300, 0], [3300, B]), [pn] = kres('vaznik', 'PN', [2300, 2309], [0, 0]);
  const X1 = x(v1), rovny = X1.dreva.filter(d => d.meno === 'hp')[1].B, zR = X1.tvar.R[1][1], vrch = Math.max(...rovny.map(q => q[1])), k35 = Math.tan(35 * Math.PI / 180);
  chk('valbový väzník: vodorovný pás nižšie o krokvičku a pokles na boku', Math.abs(zR - vrch - 120 * Math.hypot(1, k35) - 22.5 * k35) < 0.1, [zR, vrch].join());
  chk('valbový väzník: šikmé pásy idú ponad vodorovný až k nárožiu, s úkosom 45°', X1.dreva.filter(d => d.meno === 'hp' && d.rezy).length === 2 && X1.tvar.vrch > vrch + 140, JSON.stringify(X1.dreva.filter(d => d.rezy).map(d => d.rezy)));
  const P = x(pn); chk('nárožný väzník: a dolu v rohu, koniec skrátený na bok nosného s úkosom, päta nižšia o 11 mm (ako na výkrese 109)', P.p.a.join() === '0,0' && Math.abs(P.p.b[0] - 2277.5) < 0.2 && P.p.rb === 90 && Math.abs(P.tvar.H[0][1] - P.tvar.z0 - 109) < 0.6, JSON.stringify([P.p, P.tvar.H[0][1] - P.tvar.z0]));
  chk('nárožný väzník: spodný pás končí do rohu strechy dvomi úkosmi a pri nosnom jedným; horný pás za nosný', P.dreva.find(d => d.meno === 'dp').rezy.length === 3 && P.tvar.presah.h[1] > 1400 && P.dreva.filter(d => d.meno === 'zv').length === 1);
  const rad = kres('vaznik', 'N', [0, 1000], [3000, 1000], [0, 10000], 1000), R = rad.map(x), pri = y => R.find(q => q.p.a[1] === y);
  chk('rad námetkov: pri rohoch sa skrátia na nárožie s úkosom, v strede na nosný väzník', R.length === 10 && Math.abs(pri(1000).p.b[0] - 968.2) < 0.2 && pri(1000).p.rb === 45 && pri(10000).p.rb === 135 && Math.abs(pri(5000).p.b[0] - 2277.5) < 0.2 && pri(5000).p.rb == null, JSON.stringify(R.map(q => [q.p.b, q.p.rb])));
  chk('námetok: horný pás za nosným o 240, tri zvislice / diagonály ako na výkrese', Math.abs(pri(5000).tvar.S[1] - 2277.5 - 240) < 0.2 && pri(5000).dreva.map(d => d.meno).join() === 'dp,hp,zv,di,di', pri(5000).dreva.map(d => d.meno).join());
  chk('krátky námetok: len zvislice', pri(1000).dreva.filter(d => d.meno === 'di').every(d => { const S = d.B.map(q => q[0]); return Math.max(...S) - Math.min(...S) < 81; }));
  const e = P.tvar.S[1], [nk] = kres('krov', 'NK', [e * u, e * u], [7000, 7000]), [kr] = kres('krov', 'KR', [2100, 5045], [7000, 5045]);
  chk('nárožná krokvička: po hrebeň, tam úkos v smere hrebeňa; dolu kolmo na os za nárožným väzníkom', Math.abs(x(nk).p.b[0] - 5478) < 25 && x(nk).p.rb === 0 && (() => { const [A, C] = x(nk).dreva[0].B.slice().sort((p, q) => p[0] - q[0]); const v = [C[0] - A[0], C[1] - A[1]], o2 = [1, Math.tan(Math.atan(k35 * u))]; return Math.abs(v[0] * o2[0] + v[1] * o2[1]) < 1; })(), JSON.stringify([x(nk).p, x(nk).dreva[0].B]));
  chk('krokvička: horný koniec s úkosom na nárožie', x(kr).p.rb === 45 && x(kr).dreva[0].rezy.length === 1);
  chk('valbový roh: nič nejde cez seba', kolizie(m.prvky, () => 0, V()).length === 0, JSON.stringify(kolizie(m.prvky, () => 0, V())));
  { const S = V().filter(q => q.p.typ === 'vaznik').map(q => [q, miestoZnacky(q, V(), 240)]); chk('značky väzníkov nie sú nad stenou', S.every(([q, s]) => q.tvar.opory.every(o => s + 200 < o.w0 || s - 200 > o.w1)), JSON.stringify(S.map(([q, s]) => [q.p.id, s]))); }
  { const [a1] = kres('vaznik', 'N', [1000, 0], [1000, 3000]), A = x(a1).znacka; const M = new Map(V().map(q => [q.p.id, q.znacka])), n = y => M.get(pri(y).p.id);      // 22. 12.: .1 / .2 = ten istý tvar s opačným úkosom, iný tvar = iné číslo
    chk('značky: námetky v ľavom a pravom rohu .1 a .2, stredné vlastné číslo bez bodky', n(1000) === 'N1.1' && n(10000) === 'N1.2' && A === 'N1.2' && n(5000) === n(6000) && /^N\d+$/.test(n(5000)) && n(5000) !== 'N1' && new Set([n(1000), n(2000), n(5000)].map(q => q.split('.')[0])).size === 3, JSON.stringify([...M])); chk('značky: iný tvar väzníka má ďalšie číslo', M.get(v1) === 'V1' && M.get(v2) === 'V2'); m.prvky = m.prvky.filter(q => q.id !== a1); }
  { // 22. 12.: „nárožné väzníky nevedia pochopiť, že majú byť ukončené skôr“, „námetok som nevedel nakresliť s predĺženým horným pásom“, „nakreslilo to väzník nie s rovným pásom“
    const zal = JSON.parse(JSON.stringify(m)); m.prvky = m.prvky.filter(q => ['stena', 'strecha'].includes(q.typ)); const g = i => m.prvky.find(q => q.id === i), [p1] = kres('vaznik', 'PN', [0, 0], [5500, 5500]), [n1] = kres('vaznik', 'N', [0, 5000], [5000, 5000]), dl0 = g(p1).b[0]; const [vv] = kres('vaznik', 'V', [2300, 0], [2300, B]);
    chk('nosný väzník nakreslený neskôr ukončí nárožný aj námetok rovnako, ako keby bol prvý', dl0 > 5000 && Math.abs(g(p1).b[0] - 2277.5) < 0.2 && g(p1).rb === 90 && Math.abs(g(n1).b[0] - 2277.5) < 0.2 && !kolizie(m.prvky, () => 0, V()).length, JSON.stringify([g(p1), g(n1)]));
    const [n2] = kres('vaznik', 'N', [0, 6000], [3500, 6000]), [n3] = kres('vaznik', 'N', [0, 7000], [2300, 7000]); chk('námetok: klik ďalej za nosným väzníkom = horný pás až tam; klik na väzník = podľa typu', Math.abs(x(n2).tvar.S[1] - 3500) < 1 && Math.abs(x(n3).tvar.S[1] - 2277.5 - 240) < 1 && g(n3).za == null, JSON.stringify([x(n2).tvar.S, x(n3).tvar.S]));
    g(n2).b = [4000, 6000]; const uk = ukonceny(m, g(n2)); chk('námetok, ktorý ide cez nosný, sa dá naň ukončiť; ukončený už nie', uk && Math.abs(uk.b[0] - 2277.5) < 0.2 && uk.nosny == null && !ukonceny(m, g(n3)) && !ukonceny(m, g(p1)), JSON.stringify(uk));
    const T = [{...predvolenyTyp('vaznik'), dp: 140, dl: [[0.5, 300]]}], nt = typNastroja(T, 'vaznik', {pred: 'V'}); chk('nový väzník nezdedí pás zlomený v reze (len rozmery)', nt.id === 'V2' && !nt.dl && nt.dp === 140 && typNastroja(T, 'vaznik', {pred: 'V', tid: 'V1'}).id === 'V1'); Object.assign(m, zal); }
  // panel W medzi väzníkmi
  { const N = navrhPanel(m, [2800, 2600], {pred: 'W'}, o); const w = N.chyba ? null : panely(N.prvky, N.typy, m.podlazia)[0]; chk('zavetrovací väzník: jeden klik vyplní svetlosť 955 medzi väzníkmi', w && Math.abs(w.p.w - 954) < 0.6 && w.dreva.length > 6 && w.tvar.sklon.toFixed(1) === '35.0' && !kolizie(N.prvky, () => 0, drevaModelu(N.prvky, N.typy, m.podlazia)).length, JSON.stringify(N.chyba || N.prvky.slice(-1))); }
  // delenie výškou: čiapka, rezivá pod ňou
  { const [v3] = kres('vaznik', 'V', [8000, 0], [8000, B]), typ = m.typy.find(q => q.id === x(v3).typ.id), T = {...typ, id: 'V9', del: 2700, pod: 45}; m.typy.push(T); m.prvky.find(q => q.id === v3).tid = 'V9'; const D = x(v3), c = D.tvar.ciapka;
    chk('delenie výškou: spodná časť presne 2 700, nad ňou čiapka na rezive 45', Math.abs(Math.max(...D.tvar.H.map(q => q[1])) - D.tvar.z0 - 2700) < 0.1 && Math.abs(c.z0 - c.zc - 45) < 1e-6 && D.dreva.filter(d => d.meno === 'čiapka').length >= 4 && vyskaKusu(D) === 2700, JSON.stringify([D.tvar.H, c.z0]));
    chk('čiapka: nič nejde cez seba', !prienikyVnutri(D).length, JSON.stringify(prienikyVnutri(D))); const n = pridajReziva(m, V(), D); chk('rezivá pod čiapku: 70 × 45, bez kolízie', n >= 3 && m.typy.some(q => q.id[0] === 'P' && q.s === 70 && q.v === 45) && !kolizie(m.prvky, () => 0, V()).length, n + JSON.stringify(kolizie(m.prvky, () => 0, V()))); }
  { const ulozene = platneTypy(JSON.parse(JSON.stringify(m.typy))); chk('typy valbovej strechy prežijú uloženie', JSON.stringify(ulozene.map(q => q.id).sort()) === JSON.stringify(m.typy.map(q => q.id).sort()) && ulozene.find(q => q.id === 'V9').del === 2700 && ulozene.find(q => q.id[0] === 'N').za === 240); }
}
{ // atika na plochej streche: zvislice cez horný pás do výšky 1 155 (ako na výkrese), bez prienikov
  const L = 9200, st = (id, a, b) => ({id, typ: 'stena', pd: 'p1', hl: 'h1', a, b, t: 300, v: 2755, ref: 'os', pom: {s: 145, v: 45}}), m = {podlazia: [{id: 'p1', n: '1', z: 0, h: 2800}], typy: [{...predvolenyTyp('vaznik'), atv: 1155, atp: 1155}], prvky: [st('s1', [150, 0], [150, 6000]), st('s2', [L - 150, 0], [L - 150, 6000]), {id: 'r1', typ: 'strecha', pd: 'p1', hl: 'h1', body: [[0, 0], [L, 0], [L, 6000], [0, 6000]], hrany: [{d: 'stit', u: 1}, {d: 'sklon', u: 1.15}, {d: 'stit', u: 1}, {d: 'stit', u: 1}], presah: 0, uloz: 'sp', dz: 600}, {id: 'v1', typ: 'vaznik', pd: 'p1', hl: 'h1', a: [0, 3000], b: [L, 3000], tid: 'V1'}]};
  const [x] = drevaModelu(m.prvky, m.typy, m.podlazia), Z = x.tvar && x.dreva.filter(d => d.meno === 'zv'); chk('atika: obe koncové zvislice do 1 155 nad spodkom, horný pás medzi nimi', Z && Z.length === 2 && Z.every(d => Math.abs(Math.max(...d.B.map(q => q[1])) - x.tvar.z0 - 1155) < 0.1) && !prienikyVnutri(x).length && (() => { const S = x.dreva.find(d => d.meno === 'hp').B.map(q => q[0]); return Math.min(...S) >= 79.9 && Math.max(...S) <= L - 79.9; })(), JSON.stringify(x.chyba || Z)); }
{ // delenie pásov na kusy: 5 000 − 30, body po 500 od jedného konca (22. 12. používateľ)
  const r = platneRezivo(); chk('deliace body 470, 970 … 4 970', dovolene(1e4, r).reverse().join() === '470,970,1470,1970,2470,2970,3470,3970,4470,4970');
  let zle = 0; for (let L = 5000; L < 14000; L += 137) { const S = kusyPasu(L, [900, 2500, 4900, 6400], r, true), K = [...S, L].map((s, i) => s - (i ? S[i - 1] : 0)); if (K.some(k => k > 4970.5 || k <= 0) || K.filter(k => (Math.round(k) - 470) % 500).length > 1) zle++; } chk('kusy: najviac 4 970, najviac jeden na mieru', zle === 0, zle);
  chk('kratší pás sa nedelí', kusyPasu(4970, [], r).length === 0); const S = kusyPasu(9206, [], r, true, 'stred'); chk('stred celý: 2 118 + 4 970 + 2 118 (ako na výkrese)', S.join() === '2118,7088', S.join()); }
{ // rebrík ide ponad znížený štítový väzník
  const L = 8000, B = 7000, st = (id, a, b) => ({id, typ: 'stena', pd: 'p1', hl: 'h1', a, b, t: 300, v: 2755, ref: 'os', pom: {s: 145, v: 45}}), m = {podlazia: [{id: 'p1', n: '1', z: 0, h: 2800}], typy: [predvolenyTyp('vaznik'), {...predvolenyTyp('vaznik'), id: 'V2', reb: 120}, predvolenyTyp('panel', 'GL')], prvky: [st('s1', [150, 150], [L - 150, 150]), st('s3', [L - 150, B - 150], [150, B - 150]), {id: 'r1', typ: 'strecha', pd: 'p1', hl: 'h1', body: [[0, 0], [L, 0], [L, B], [0, B]], hrany: [{d: 'sklon', u: 25}, {d: 'stit', u: 1}, {d: 'sklon', u: 25}, {d: 'stit', u: 1}], presah: 800, uloz: 'sp', dz: 0}]}; osadStrechu(m, m.prvky[2]);
  for (const [i, X] of [100, 1100, 2100].entries()) m.prvky.push({id: 'v' + (i + 1), typ: 'vaznik', pd: 'p1', hl: 'h1', a: [X, 0], b: [X, B], tid: i ? 'V1' : 'V2'}); const N = navrhPanel(m, [-300, 1500], {pred: 'GL'}, {pd: 'p1', hl: 'h1'}), V = N.chyba ? [] : drevaModelu(N.prvky, N.typy, m.podlazia), g = V.find(x => x.p.typ === 'panel');
  chk('rebrík: od okraja štítu po prvý väzník, celý svah, bez kolízie so zníženým štítovým', g && Math.abs(g.p.w - (1100 - 22.5 + 800 - 1)) < 1 && g.dreva.some(d => d.meno === 'kus') && !kolizie(N.prvky, () => 0, V).length, JSON.stringify([N.chyba, g && g.p, V.length && kolizie(N.prvky, () => 0, V)])); }
{ // strecha: body na priamke odpadnú pri nakreslení aj otvorení (22. 12. používateľ)
  const s = {body: [[0, 0], [3000, 1], [6000, 0], [6000, 4000], [0, 4000]], hrany: [0, 1, 2, 3, 4].map(() => ({d: 'sklon', u: 35}))}; uprat(s); chk('strecha: bod na priamke (s vôľou 2 mm) odpadne', s.body.length === 4 && s.hrany.length === 4); }
{ // teleso so šikmými koncami je uzavreté a má správny objem
  const d = {P: [0, 0], u: [1, 0], n: [0, 1], B: [[0, 0], [1000, 0], [1000, 100], [0, 100]], k0: -25, k1: 25, rezy: [rovinaRezu([900, 0], [1, 1], [0, 0]), rovinaRezu([0, 0], [1, 1], [500, 0]), rovinaRezu([0, 0], [1, -1], [500, 0])]}, G = dosky({dreva: [d], p: {a: [0, 0]}, u: [1, 0], n: [0, 1], sirka: 50}).plochy.attributes.position.array; let obj = 0; for (let i = 0; i < G.length; i += 9) { const [a, b, c] = [0, 3, 6].map(j => [G[i + j], G[i + j + 1], G[i + j + 2]]); obj += (a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0])) / 6; }
  chk('drevo s úkosmi: uzavreté teleso, objem sedí', Math.abs(obj * 1e9 - (900 * 50 - 625) * 100) < 100, obj * 1e9); }
{ // krokva na strmej streche: automatická výška ju nepustí do rohu steny (22. 12. používateľ: „kolízia so stenou je tiež kolízia“)
  const S = (id, y) => ({id, typ: 'stena', pd: 'p1', hl: 'h1', a: [0, y], b: [8000, y], t: 300, v: 2800, ref: 'os', pom: {s: 140, v: 140}}); for (const u of [35, 50, 55]) { const m = {podlazia: [{id: 'p1', n: '1', z: 0, h: 2800}], typy: [{...predvolenyTyp('krov')}], prvky: [S('s1', 150), S('s2', 7850), {id: 'r1', typ: 'strecha', pd: 'p1', hl: 'h1', body: [[0, 0], [8000, 0], [8000, 8000], [0, 8000]], hrany: ['sklon', 'stit', 'sklon', 'stit'].map(d => ({d, u})), presah: 500, uloz: 'krokva', dz: 0}, {id: 'k1', typ: 'krov', pd: 'p1', hl: 'h1', a: [2000, 0], b: [2000, 8000], tid: 'K1'}]}; osadStrechu(m, m.prvky[2]);
    const K = kolizie(m.prvky, () => 0, drevaModelu(m.prvky, m.typy, m.podlazia)); chk('krokva ' + u + '°: neprejde stenou', !K.length, JSON.stringify(K)); }
  const n = {podlazia: [{id: 'p1', n: '1', z: 0, h: 2800}], typy: [predvolenyTyp('krov')], prvky: [{...S('s1', 150), pom: {s: 145, v: 45}}, {id: 'r1', typ: 'strecha', pd: 'p1', hl: 'h1', body: [[0, 0], [8000, 0], [8000, 8000], [0, 8000]], hrany: ['sklon', 'stit', 'sklon', 'stit'].map(d => ({d, u: 45})), presah: 500, uloz: 'krokva', dz: 0}, {id: 'k1', typ: 'krov', pd: 'p1', hl: 'h1', a: [2000, 0], b: [2000, 8000], tid: 'K1'}]}; osadStrechu(n, n.prvky[1]); chk('krokva na nízkej pomúrnici: zásah do steny je kolízia', kolizie(n.prvky, () => 0, drevaModelu(n.prvky, n.typy, n.podlazia)).some(k => /steny/.test(k.preco))); }
console.log(`MODEL: OK ${ok} · ZLE ${zle}`); process.exit(zle ? 1 : 0);
