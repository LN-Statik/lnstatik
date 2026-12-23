// Kreslenie a výber na ploche (2D aj 3D): nástroje Výber · Stena · Strešná rovina · kresba · Posunúť (V, vybraté prvky: bod odkiaľ → bod kam).
//   Stena: klik = bod, steny idú za sebou; klik na prvý bod alebo Esc reťaz ukončí. Strecha: klik = bod obrysu, klik na prvý bod alebo Enter = hotovo.
//   Napísané číslo + Enter = bod v tej vzdialenosti (mm) v smere kurzora; pred prvým bodom = na hrane pod kurzorom od jej bližšieho rohu.
//   Krov: kým nie je položený bod, ukazuje sa bledá ponuka (ponuka.js – celý rad, valbové konce, rovnaké miesta), Enter ju prijme. Prichytenie na body prvkov, orto (F8), uhol po krokoch.
//   Podržaný Shift = smer X, Ctrl = smer Y od posledného bodu; dĺžka podľa bodu pod kurzorom (aj záchytného) – ako v starej appke.
//   Stena sa kreslí po osi, ľavom alebo pravom líci (moznosti.stena.ref); os reťaze sa prepočíta pri každom bode (rohy cez priesečníky).
//   Drevená stena (dstena) sa kreslí rovnako, len má typ (skladbu rámu) namiesto hrúbky a pomúrnice; dvojklik na ňu otvorí pohľad na stenu, v 3D jej úpravu po kusoch.
//   Úchopy (uchopy.js): vybratá stena má biele štvorce na koncoch a v strede – klik zoberie, ďalší klik položí (prichytenie, Shift/Ctrl, číslo + Enter);
//   počas ťahania aj kreslenia plocha ukazuje skutočné steny, ako budú (m3.docasne). Prvok pod kurzorom má svetlejší obrys; nitkový kríž sa nemení, pri chytenom bode je značka (štvorec, trojuholník…).
//   Úpravy (app/prvky/premeny.js, poCiare.js) a ďalšie druhy prvkov majú spoločné rozhranie: náhľad aj výsledok dá navrh.
//   Výber: klik = len tento prvok, Shift + klik = pridať / odobrať, klik mimo = zrušiť; klik na pomúrnicu vyberie len ju; v 2D ľavé ťahanie = okno – zľava celé vnútri, sprava aj dotyk. Delete zmaže, Esc zruší.
// Vlastník: tento súbor (nástroj, rozpracované body, výber, možnosti nástrojov); model mení len cez stav.zmen.
// Zvonka kreslenie({…}) → {nastroj(k), aktivny(), moznosti, pomocky, nastav(fn), vybrane(), vyber(ids), volny() (nič nie je rozkreslené), zmaz() (vybraté preč), naPlochu(ev) (klávesa patrí ploche), hlas(text, tlačidlo), prerus(), spat(), naZmenu(f), zrus()}.
import * as THREE from '../vendor/three.module.min.js';
import {noveId, PREDVOLENE} from '../projekt/model.js';
import {plochyStrechy, nastavPresah, idyPloch} from '../model/strecha.js';
import {typSteny} from '../model/typSteny.js';
import {dosadRohy} from '../model/drevostena.js';
import {jeOtvor, idyOtvorov, najdiOtvor} from '../model/otvory.js';
import {navrhOtvoru, kotyUchopu} from './uchopyOtvorov.js';
import {kotyVybrateho} from '../prvky/otvor.js';
import {druhPrvku} from './zobrazenie.js';
import {odcitaj, plus, skalar, priesecnik, plocha as plocha2} from '../model/rovina.js';
import {napojNaRoh, zmenLic} from '../model/upravy.js';
import {maSusednu, ciaraSteny, navrh, popisNavrhu} from './uchopy.js';
import {uchopyNaPloche} from './uchopyNaPloche.js';
import {sipkyRohov, prehodRoh} from './sipkyRohov.js';
import {UCHOP, ZNACKY} from './materialy.js';
import {presahy, navrhPresahu} from './presahy.js';
import {idyPom} from '../model/pomurnica.js';
import {skratky, posledneLice, zapamatajLice, volbyPomocok, ulozPomocky} from '../spolocne/skratky.js';
import {prichytenie, chyt, odRohu, kolmicaOdHrany, TYPY_PRICHYTENIA} from './prichytenie.js';
import {STYL, HRUBKY, FARBY, tvarKresby, smerKoty, jePopis} from '../model/kresba.js';
import {osKoty} from '../model/kresbaTvary.js';
import {uroven, vlozBod, vyrovnaj, rad, odstup} from '../model/koty.js';
import {objektyKresby} from './kresba3d.js';
import {farbaCiary, lomena} from './ciary.js';
import {navrhKrovu, navrhKlikom, jednymKlikom, bodRadu} from './kreslenieKrovu.js';
import {JE_KROV} from '../model/dreva.js';
import {upravStrechu} from '../model/odkvap.js';
import {navrhSteny, navrhObdlznika, spatPoRetazi} from './kreslenieStien.js';
import {kreslenieStrechy} from './kreslenieStrechy.js';
import {celyDom} from './celyDom.js';
import {oblastKurzora} from './oblastKurzora.js';
import {ponukaKrovu} from './ponuka.js';
import {pisanieTextu} from './pisanieTextu.js';
import {vyberoveOkno} from './vyberoveOkno.js';
import {rovnakePrvky} from './rovnakePrvky.js';
import {UI, NASTROJE_PRVKOV as NP} from '../prvky/prvky.js';
import {zasah} from './zasah.js';
import {hlasenie as hlasenieNaPloche} from './hlasenie.js';
import {vsetkyNastroje} from './nastroje.js';
import {znackyNaPloche, znackaPod, znackyVOkne} from '../spoje/plocha.js';
// nástroje kresby: počet bodov (ciara a šrafa = ľubovoľne, končí Enter / klik na prvý bod); text po bode pýta text; popis má vlastný nástroj (app/prvky/popis.js)
const KROKY = {obdlznik: 2, kruh: 2, obluk: 3, pomocna: 2, kota: 3, kotaU: 4, kotaR: 2, text: 1, vyska: 1};
const JE_KRESBA = n => n === 'ciara' || n === 'srafa' || n in KROKY, ID_KRESBY = {ciara: 'c', kruh: 'k', obluk: 'o', srafa: 'f', pomocna: 'g', kota: 'q', kotaU: 'q', kotaR: 'q', popis: 't', text: 't', vyska: 'y'};

const STENY = new Set(['stena', 'dstena']), OD_ROHU = new Set([...STENY, 'nosnik', 'ciara', 'pomocna']);      // nástroje, ktoré kreslia steny; ktorým sa dá začať číslom od rohu (aj všetky väzby krovu)
const M = 0.001, PRICHYT_PX = 10, VODIACE_PX = 8, ZISKANE = 5;      // px na obrazovke; vodiace čiary idú z posledných ZISKANE chytených bodov
const cisloMm = n => Math.round(n).toLocaleString('sk-SK'), cisloM2 = ({body, diery = []}) => (diery.reduce((a, B) => a - Math.abs(plocha2(B)), Math.abs(plocha2(body))) / 1e6).toLocaleString('sk-SK', {maximumFractionDigits: 2}) + ' m²';

export function kreslenie({scena: SC, stav: S, zobrazenie: Z, m3, tip, plocha, pas, naRez, naUpravu, spoje: SP}) {
  let nastroj = 'vyber', uchop = null, sama = false, retaz = [], zaciatok = null, body = [], kurzor = null, prichytene = false, pisane = '', posledny = null, poslednyPrikaz = null, zamok = null, vodidlo = null;      // zamok 'x' | 'y' (Shift / Ctrl), vodidlo = záchytný bod pri zámku
  const vybrane = new Set(), posluchaci = [], hlasenie = hlasenieNaPloche(plocha);
  const moznosti = {stena: {tvar: 'retaz', t: PREDVOLENE.stena.t, v: null, ref: posledneLice(), pom: true, ps: PREDVOLENE.stena.pom.s, pv: PREDVOLENE.stena.pom.v, mat: null, pk: true}, dstena: {tvar: 'retaz', tid: 'DS1', v: null, ref: posledneLice()}, strecha: {...PREDVOLENE.strecha, vyska: null}, vaznik: {tid: null, ...PREDVOLENE.vaznik}, krov: {tid: null, ...PREDVOLENE.krov}, vaznica: {...PREDVOLENE.vaznica}, panel: {...PREDVOLENE.panel}, kresba: Object.assign({}, STYL), srafa: {tvar: 'plocha', vzor: 'sikma', roz: 100, uhol: 0, hrubka: HRUBKY[0], farba: FARBY[1]}, ...JSON.parse(JSON.stringify(Object.fromEntries(Object.entries(NP).map(([k, x]) => [k, x.moznosti || {}]))))};      // kresba = štýl čiar (aj kót a textov), srafa = ako sa kreslí (plocha = klik dovnútra, obrys = po bodoch), vzor šrafy, jej tenká čiara a farba
  const pomocky = Object.assign({prichytenie: true, orto: false, uhol: false, krok: 30}, volbyPomocok(Object.fromEntries(TYPY_PRICHYTENIA.map(([k, , zap]) => [k, zap]))));      // typy prichytenia a vodiace čiary si pamätá počítač
  const ozvi = () => posluchaci.forEach(f => f()); S = S.plocha;      // zmena výkresov sa plochy netýka

  // náhľad (rozpracovaný prvok, body, prichytenie)
  const nahlad = new THREE.Group(); SC.vrstva.add(nahlad);
  const ciary = farbaCiary({color: 0xE6E8EB}), ciaryHore = farbaCiary({color: 0xE6E8EB, depthTest: false, transparent: true});      // hore = vidno aj cez prvky (prút pod krokvami v pôdoryse)
  const vodM = farbaCiary({color: 0xAFB8C2, vzor: [0.12, 0.12], transparent: true, opacity: 0.45});      // vodiace čiary: jemné, nerušivé
  const bodyM = UCHOP.bod, zdrojM = UCHOP.bod;      // body kreslenia a zdroje vodiacich čiar = bodka ako úchop (21. 12. používateľ: „daj všade bodku“)
  const v3 = ([x, y], z) => new THREE.Vector3(x * M, y * M, z * M), vb = (b, z) => v3(b, b[2] == null ? z : b[2]);      // vb = bod s vlastnou výškou (nástroje v priestore)

  const pd = () => Z.podlazie(), stenaO = () => moznosti[STENY.has(nastroj) ? nastroj : 'stena'], stenaV = () => stenaO().v || pd().h, kresli = () => nastroj !== 'vyber' || !!uchop;      // kreslí sa (aj ťahanie úchopu)
  const pdId = id => S.p.model.podlazia.find(x => x.id === id) || S.p.model.podlazia[0];
  const {prvkyVOkne, telesoPod, prvokPod} = zasah({SC, S, Z, m3, plocha, vybrane}), UP = uchopyNaPloche({SC, S, Z, plocha, vybrane}), SR = sipkyRohov({SC, plocha}), domPod = celyDom({S, Z}), oblastPod = oblastKurzora({S, Z, m3}), spojPod = ev => znackaPod(znackyNaPloche(SP, Z), {SP, SC, ev, plocha, telesa: m3.objekty()});      // značka spoja pod kurzorom (spoje/plocha.js)
  // dom pod kurzorom: v 3D platí aj podlaha, ktorú medzi stenami vidno (bod na korune stien je pred ňou)
  const domKurzora = k => { if (!kurzor || prichytene) return null; const v = posledny && SC.aktualnyPohlad() === '3d' && SC.bodNaRovine(posledny, pd().z * M); return domPod(kurzor, k) || (v ? domPod([v.x / M, v.y / M], k) : null); };
  // nástroje ďalších druhov prvkov a úprav (app/prvky/): náhľad aj výsledok dá navrh(c, body, K)
  const sVyberom = k => !!(NP[k] && NP[k].moze);      // pracuje s vybratými prvkami (výber mu ostane)
  const ctxN = (k = nastroj) => ({S, Z, K: A, m: S.p.model, body, pd: pd(), hl: Z.hladina(), o: moznosti[k], pohlad: SC.aktualnyPohlad(), vybrane: [...vybrane], chytene: prichytene, prichyt: pomocky.prichytenie, spoje: SP, shift: !!(posledny && posledny.shiftKey), naMm, teleso: () => posledny && telesoPod(posledny), dom: () => domKurzora(k), zasahy: () => posledny ? SC.zasahy(posledny, m3.objekty()).map(x => ({...x.object.userData, bod: [x.point.x, x.point.y, x.point.z].map(v => v / M)})) : [], dreva: m3.dreva, luc: () => posledny && SC.luc(posledny), prvok: () => { m3.docasne(null); return posledny && prvokPod(posledny); }, hrany: p => prichytenie([p], {viditelny: () => true, podlazie: pdId}).hrany, pod: () => { const x = posledny && SC.zasahy(posledny, m3.objekty())[0]; return x ? {id: x.object.userData.id, bod: [x.point.x, x.point.y, x.point.z].map(v => v / M)} : null; }});
  const naMm = (px, b = [0, 0, 0]) => { const f = SC.premietac(), o = f(...b), d = [[1000, 0, 0], [0, 1000, 0], [0, 0, 1000]].map(e => { const q = f(b[0] + e[0], b[1] + e[1], b[2] + e[2]); return Math.hypot(q[0] - o[0], q[1] - o[1]); }); return px * 1000 / Math.max(1e-3, ...d); };      // koľko mm je px bodov obrazovky pri bode b
  // nástroj v priestore (prút, meranie): bod nesie aj výšku – chyteného bodu, inak pracovnú (napísaná dĺžka sa nechytá)
  const jeRad = () => body.length === 2 && (JE_KROV(nastroj) || !!(NP[nastroj] && NP[nastroj].rad));      // ťahá sa rad po bod pod kurzorom
  const doPriestoru = p => p && (uchop ? uchop.priestor && SC.aktualnyPohlad() === '3d' : NP[nastroj] && NP[nastroj].priestor) ? [p[0], p[1], p === kurzor && kurzorZ != null ? kurzorZ : pracovnaZ()] : p && naStreche() ? bodNaStreche(p) : p, naStreche = () => !!(uchop ? uchop.naStreche : NP[nastroj] && NP[nastroj].naStreche);
  function ulozPrvok(N) { if (!N) return false; if (N.chyba) { hlasenie(N.chyba); return true; } if (!N.hotovo) return false;
    S.zmen(m => { if (N.typy) m.typy = N.typy; m.prvky = N.prvky; }); body = N.dalej || []; pisane = ''; if (N.skoncit) { A.nastroj('vyber'); if (N.vyber) A.vyber(N.vyber); } else kresliNahlad(posledny); return true; }
  const zadaneCislo = () => { const f = NP[nastroj] && NP[nastroj].cislo; if (!f || !pisane || !kurzor) return false; const v = cisloZ(pisane); pisane = ''; if (!Number.isFinite(v) || !ulozPrvok(f(ctxN(), body, kurzor, v))) kresliNahlad(posledny); return true; };      // nástroj, ktorému číslo znamená niečo iné ako vzdialenosť kurzora (uhol, odsadenie)
  // kóty náhľadu a vybratého otvoru: [[bod, bod, poloha čiary]…] v štýle kresby
  const kresliKoty = (L, z) => L.forEach(B => objektyKresby({...moznosti.kresba, typ: 'kota', body: B, smer: 'z', ciara: 'plna'}, z, null, {vrch: true}).forEach(o => nahlad.add(o)));
  const pracovnaZ = () => uchop ? uchop.z : NP[nastroj] ? (NP[nastroj].vyska ? NP[nastroj].vyska(ctxN()) : pd().z) :      // úchop sa ťahá vo svojej výške (v 3D na korune steny)
    nastroj === 'strecha' ? pd().z + pd().h : JE_KROV(nastroj) ? pd().z + pd().h : pd().z;

  // body a hrany na prichytenie (prichytenie.js) podľa zapnutých druhov; rozpracované body reťaze v pracovnej výške; hrany bez práve upravovaného prvku
  let pamatCielov = null;      // počíta sa raz po zmene modelu / zobrazenia, nie pri každom pohybe myši
  S.naZmenu(() => { pamatCielov = null; }); Z.naZmenu(() => { pamatCielov = null; });
  function ciele() {
    const bez = [uchop && uchop.id, retaz[retaz.length - 1]], hore = SC.aktualnyPohlad() === '3d', kluc = bez.join() + hore;
    if (!pamatCielov || pamatCielov.kluc !== kluc) pamatCielov = {kluc, C: prichytenie(S.p.model.prvky, {viditelny: (p, d) => Z.viditelny(p, d), podlazie: pdId, bez: new Set(bez), hore})};
    const C = pamatCielov.C;
    return {body: C.body.concat(body.map(b => [b[0], b[1], b[2] == null ? pracovnaZ() : b[2], 'koncove'])), hrany: C.hrany, kruhy: C.kruhy};
  }
  let kurzorZ = null, ziskane = [], smery = [], vodiace = [], druh = null;      // chytené body (zdroje vodiacich čiar a predĺžení), smery chytených hrán, ukázané vodiace čiary [zdroj, bod], druh = značka pri kurzore
  const BODOVE = new Set(['koncove', 'stredy', 'stred', 'kvadrant', 'priesecnik']);
  function bodKurzora(ev) {
    const z = pracovnaZ(), v = SC.bodNaRovine(ev, z * M); if (volba('volny')) { kurzorZ = null; prichytene = false; vodiace = []; druh = null; return v ? [Math.round(v.x / M), Math.round(v.y / M)] : [0, 0]; } if (!v) return null;      // volny = nástroj si miesto nájde sám (spoj), body prvkov sa nechytajú
    let p = [v.x / M, v.y / M]; kurzorZ = null; prichytene = false; vodiace = []; druh = null; vodidlo = null;
    const r = plocha.getBoundingClientRect(), mx = ev.clientX - r.left, my = ev.clientY - r.top, obr = (q, zz = z) => SC.naObrazovku(v3(q, zz));
    const kp = polohaKoty(p); if (kp && pomocky.prichytenie) { const {n, c} = osKoty(kp), X = q => plus(p, n, q - c), blizko = q => { const [x, y] = obr(X(q)); return Math.hypot(x - mx, y - my); };
      const U = uroven(kotyTu(kp.id), kp, pomocky.kotaRoz, blizko, PRICHYT_PX); if (U) { p = X(U.c); prichytene = true; if (U.zdroj) { vodiace = [[U.zdroj, p]]; druh = 'vodiace'; } return p; } }
    const a = jeRad() ? null : body.length && NP[nastroj] && NP[nastroj].zaklad ? NP[nastroj].zaklad(body) : body[body.length - 1], krok = jeKota() ? 0 : pomocky.orto ? 90 : pomocky.uhol ? pomocky.krok : 0, kolmy = a && !krok && !uchop && JE_KROV(nastroj) && pomocky.prichytenie && pomocky.typy.kolmo && !naStreche() ? kolmicaOdHrany(ciele().hrany, a, p, q => { const [x, y] = obr(q); return Math.hypot(x - mx, y - my); }, PRICHYT_PX) : null, vSmere = !!a && (krok > 0 || !!kolmy), smer = q => { if (kolmy) return kolmy; const u = Math.round(Math.atan2(p[1] - q[1], p[0] - q[0]) / (krok * Math.PI / 180)) * krok * Math.PI / 180; return [Math.cos(u), Math.sin(u)]; };
    const ch = pomocky.prichytenie && !naStreche() ? chyt(ciele(), {p, a, typy: pomocky.typy, obr, mx, my, px: PRICHYT_PX, smer: vSmere ? smer(a) : null, ziskane, smery, kolmoPrv: !uchop && (JE_KROV(nastroj) || nastroj === 'nosnik'), lenVSmere: !!kolmy}) : null;
    if (ch) { p = ch.p; kurzorZ = ch.z == null ? null : ch.z; prichytene = true; druh = ch.druh; vodiace = ch.vod;
      if (BODOVE.has(druh) && !ziskane.some(q => q[0] === p[0] && q[1] === p[1])) ziskane = ziskane.concat([p.slice()]).slice(-ZISKANE);      // chytený bod = zdroj vodiacich čiar a predĺženia
      if (ch.hrana && !smery.some(e => Math.abs(e[0] * ch.hrana[1] - e[1] * ch.hrana[0]) < 1e-6 * Math.hypot(...e) * Math.hypot(...ch.hrana))) smery = smery.concat([ch.hrana]).slice(-3); }      // chytená hrana = smer pre rovnobežnosť
    const zm = zamok || (ev.shiftKey ? 'x' : ev.ctrlKey ? 'y' : null);
    if (a && zm) { if (prichytene) vodidlo = p.slice(); p = zm === 'x' ? [p[0], a[1]] : [a[0], p[1]]; prichytene = false; kurzorZ = null; vodiace = []; druh = vodidlo ? 'vodiace' : null; return [Math.round(p[0]), Math.round(p[1])]; }
    if (!prichytene && vSmere) { const L = Math.hypot(p[0] - a[0], p[1] - a[1]), u = smer(a); p = [a[0] + u[0] * L, a[1] + u[1] * L]; if (kolmy) druh = 'kolmo'; }
    if (!prichytene && pomocky.vodiace) { p = podlaVodiacich(p, vSmere ? [a, smer(a)] : null, obr, mx, my); if (vodiace.length) druh = druh || 'vodiace'; }
    return [Math.round(p[0]), Math.round(p[1])];      // na celé mm
  }
  // kótovanie (22. 12. používateľ): 2 body → poloha → každý ďalší bod predĺži reťaz na tej istej úrovni; Esc reťaz ukončí. Výpočty v model/koty.js
  let retazKot = [], smerRucne = null;      // id kót práve kreslenej reťaze; smer určený klávesou Tab (inak podľa kurzora)
  const naVrchu = t => SC.aktualnyPohlad() === '2d' && jePopis(t);
  const jeKota = () => nastroj === 'kota';
  const kotyTu = id => S.p.model.prvky.filter(p => p.typ === 'kota' && !(uchop && rad(S.p.model.prvky, id).includes(p.id)) && pdId(p.pd) === (uchop ? pdId(S.p.model.prvky.find(x => x.id === uchop.id).pd) : pd()) && Z.viditelny(p, 'kota'));
  // kóta, ktorej poloha sa práve určuje (nová po dvoch bodoch, alebo ťahaná za bod polohy), s polohou K; inak null
  function polohaKoty(K) {
    if (uchop) { const p = uchop.kresba && uchop.k === 'v2' && S.p.model.prvky.find(x => x.id === uchop.id); return p && p.typ === 'kota' ? {...p, body: [p.body[0], p.body[1], K]} : null; }
    if (!jeKota() || retazKot.length || body.length !== 2) return null;
    const p = tvarKresby(nastroj, body, K); p.smer = smerRucne || smerKoty(body[0], body[1], K, 2 * pomocky.kotaRoz); return p;
  }
  // model s novou kótou (náhľad aj výsledok) alebo null
  function navrhKoty(K) {
    const P = JSON.parse(JSON.stringify(S.p.model.prvky)), id = noveId(P, ID_KRESBY.kota), nova = polohaKoty(K);
    if (nova) P.push(vyrovnaj(Object.assign({id, pd: pd().id, hl: Z.hladina().id}, doplnKresbu(nova)))); else if (!vlozBod(P, retazKot, K, id)) return null;
    return {prvky: P, id};
  }
  // vodiace čiary (21. 12. používateľ: „pomocné nerušivé vodiace čiary… pomôcka s kolmicami“): vodorovne a zvislo z chytených bodov a bodov reťaze;
  // kurzor blízko čiary (VODIACE_PX) sa na ňu prichytí, pri dvoch čiarach na ich priesečník; pri orto / uhle na priesečník so smerom kreslenia
  function podlaVodiacich(p, smerKreslenia, obr, mx, my) {
    const zdroje = ziskane.concat(body.slice(0, -1)).filter(q => !(smerKreslenia && q === body[body.length - 1])), naj = {x: null, y: null}, a = body[body.length - 1];
    if (a && !smerKreslenia && pomocky.typy.kolmo) {      // kolmo na vodiacu čiaru (21. 12. používateľ): päta kolmice z posledného bodu
      let K = null; for (const q of zdroje) for (const X of [[a[0], q[1]], [q[0], a[1]]]) { if (Math.hypot(X[0] - a[0], X[1] - a[1]) < 1) continue; const [sx, sy] = obr(X), d = Math.hypot(sx - mx, sy - my); if (d < PRICHYT_PX && (!K || d < K.d)) K = {q, X, d}; }
      if (K) { vodiace = [[K.q, K.X]]; druh = 'kolmo'; return K.X; }
    }
    for (const q of zdroje) for (const os of ['x', 'y']) {      // os 'x' = zvislá čiara x = q.x, 'y' = vodorovná y = q.y
      const X = smerKreslenia ? priesecnik(smerKreslenia[0], smerKreslenia[1], q, os === 'x' ? [0, 1] : [1, 0]) : os === 'x' ? [q[0], p[1]] : [p[0], q[1]];
      if (!X) continue; const [sx, sy] = obr(X), d = Math.hypot(sx - mx, sy - my);
      if (d < VODIACE_PX && (!naj[os] || d < naj[os].d)) naj[os] = {q, d, X};
    }
    if (naj.x && naj.y && !smerKreslenia) { const X = [naj.x.q[0], naj.y.q[1]]; vodiace = [[naj.x.q, X], [naj.y.q, X]]; return X; }
    const b = [naj.x, naj.y].filter(Boolean).sort((m, n) => m.d - n.d)[0]; if (!b) return p;
    vodiace = [[b.q, b.X]]; return b.X;
  }
  // bod podľa napísanej dĺžky (v smere kurzora od posledného bodu)
  // obdĺžnik: prvé číslo = šírka, Tab, druhé = výška (21. 12. používateľ: „zadám jednu, Tab, druhý smer, Enter“); smer podľa kurzora; nenapísaná výška podľa kurzora
  let rozmer1 = null; const volba = k => { const v = NP[nastroj] && NP[nastroj][k]; return typeof v === 'function' ? v(moznosti[nastroj]) : !!v; }, jeObdlznik = () => nastroj === 'obdlznik' || volba('obdlznik') || (STENY.has(nastroj) && moznosti[nastroj].tvar === 'obdlznik');      // volba = vlastnosť nástroja prvku (aj podľa jeho nastavenia)
  const cisloZ = t => parseFloat(String(t).replace(',', '.'));
  // prvý bod presne na hrane pod kurzorom (23. 12.: pri 20 strechách išla pätina času na pomocné čiary k presnému začiatku)
  const naHrane = (v = null) => { if (body.length || uchop || !posledny || !(OD_ROHU.has(nastroj) || JE_KROV(nastroj) && !klikom())) return null; const r = plocha.getBoundingClientRect(), z = pracovnaZ(); return odRohu(ciele().hrany, {obr: (q, zz = z) => SC.naObrazovku(v3(q, zz)), mx: posledny.clientX - r.left, my: posledny.clientY - r.top, px: PRICHYT_PX, vnutri: !JE_KROV(nastroj)}, v); };
  function bodZoCisla() {
    const a = body[body.length - 1]; if (!a) { const v = cisloZ(pisane), N = v > 0 && naHrane(v); return N ? N.X.map(Math.round) : null; } if (!kurzor) return null;
    if (jeRad()) { const L = cisloZ(pisane); return L > 0 ? bodRadu(body, kurzor, L) : null; }      // dĺžka radu
    if (jeObdlznik()) { const dx = kurzor[0] - a[0], dy = kurzor[1] - a[1], w = rozmer1 != null ? rozmer1 : cisloZ(pisane), v = rozmer1 != null && pisane ? cisloZ(pisane) : Math.abs(dy);
      return w > 0 && v > 0 ? [Math.round(a[0] + (dx < 0 ? -w : w)), Math.round(a[1] + (dy < 0 ? -v : v))] : null; }
    const L = cisloZ(pisane); if (!(L > 0)) return null; const dx = kurzor[0] - a[0], dy = kurzor[1] - a[1], l = Math.hypot(dx, dy) || 1; return [Math.round(a[0] + dx / l * L), Math.round(a[1] + dy / l * L)]; }

  function ukazTip(ev) { const r = plocha.getBoundingClientRect(); tip.style.left = (ev.clientX - r.left + 16) + 'px'; tip.style.top = (ev.clientY - r.top + 14) + 'px'; tip.hidden = false; }
  function kresliNahlad(ev) {
    nahlad.children.forEach(o => o.geometry && o.geometry.dispose()); nahlad.clear(); tip.hidden = true; PR.obnov();
    if (!kresli()) { PO.zabudni(); m3.docasne(null); kresliUchopy(); SC.kresli(); return; }
    if (NS.otvorene()) { const s = NS.prvok(); m3.docasne([...S.p.model.prvky, s], [s.id]); NS.obnov(); SC.kresli(); return; }
    const z = pracovnaZ(), K = doPriestoru(kurzor), P = body.concat(K ? [K] : []), plna = srafaPodKurzorom();      // plna = šrafa celej plochy pod kurzorom; pri písaní čísla ostane náhľad pri kurzore – zmení sa až po Enter (21. 12. používateľ)
    if (P.length && !uchop) nahlad.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints(body.map(b => vb(b, z))), bodyM));      // (aj bod, odkiaľ sa posúva)
    // kreslená čiara: pri stene bordová (ako čiara líca vybratej steny) dole aj na vrchu steny – vidno ju v 2D aj 3D
    if (P.length > 1 && !uchop && STENY.has(nastroj)) for (const zz of [z, z + stenaV()]) nahlad.add(lomena((jeObdlznik() && K ? [body[0], [K[0], body[0][1]], K, [body[0][0], K[1]]] : P).map(b => v3(b, zz)), UCHOP.lic, 999, jeObdlznik()));
    else if (!uchop && jeKota() && (retazKot.length || body.length === 2)) { /* celá kóta je v náhľade modelu (nižšie) */ }
    else if (!uchop && JE_KRESBA(nastroj)) { const t = plna || (PT.otvorene() ? tvarKresby(nastroj, body.slice(0, -1), body[body.length - 1], PT.text() || 'Text') : tvarKresby(nastroj, body, K)); if (t) objektyKresby(doplnKresbu(t), z, null, {vrch: naVrchu(t)}).forEach(o => nahlad.add(o)); }      // náhľad v skutočnom štýle
    else if (P.length > 1 && !uchop && !JE_KROV(nastroj) && !volba('bezCiary')) nahlad.add(lomena(P.map(b => vb(b, z)), NP[nastroj] && NP[nastroj].vod ? vodM : NP[nastroj] && NP[nastroj].priestor ? ciaryHore : ciary, NP[nastroj] && NP[nastroj].priestor ? 999 : 0, nastroj === 'strecha' && P.length > 2));
    let popis = plna ? cisloM2(plna) : null; const PP = ponuka(K);
    if (uchop && K) { const N = napoj(navrhUchopu(K, null), kurzor); m3.docasne(N, [uchop.id]); if (uchop.otvor) kresliKoty(kotyUchopu(S.p.model, uchop, N, kurzor), uchop.z); kresliLice(N, new Set([...vybrane, uchop.id])); popis = popisNavrhu(S.p.model.prvky, uchop, N); if (maSusednu(S.p.model.prvky, uchop)) popis += sama ? ' · samostatne (Tab)' : ' · so susednou (Tab)'; const zla = uchop.strecha && N.filter(x => x.id === uchop.id).map(x => plochyStrechy(x, 0).chyba).find(Boolean); if (zla) popis += ' · ' + zla; }
    else if (jeKota() && K && (retazKot.length || body.length === 2)) { const N = navrhKoty(K); m3.docasne(N && N.prvky);
      if (N) { const p = N.prvky.find(x => x.id === N.id), {u} = osKoty(p), [a, b] = p.body; popis = cisloMm(retazKot.length ? Math.abs(skalar(odcitaj(b, a), u)) : odstup(p)) + ' mm'; } }      // pri polohe odstup čiary od bodu, v reťazi hodnota kóty
    else if (STENY.has(nastroj) && body.length && K) { const N = nahladStien(K); m3.docasne(N && N.prvky, N && N.ids, N && N.typy); }
    else if (NP[nastroj] && K) { const N = NP[nastroj].navrh(ctxN(), body, K); m3.docasne(N && !N.chyba && N.prvky || null, N && N.ids || [], N && N.typy); m3.nad(N && N.nad || null, N && N.nahlad || null); popis = N && (N.chyba || N.popis); if (N && N.koty) kresliKoty(N.koty, z); if (N && N.ciary) for (const L of N.ciary) nahlad.add(lomena(L.map(b => vb(b, z)), UCHOP.lic, 999)); }
    else if (K && klikom()) { const N = navrhKlikom(S.p.model, nastroj, bodNaStreche(K), moznosti[nastroj], {pd: pd().id, hl: Z.hladina().id}); if (N.chyba && PP) m3.docasne(PP.prvky, PP.ids, PP.typy, true); else m3.docasne(N.chyba ? null : N.prvky, N.chyba ? [] : [N.id], N.typy); popis = N.chyba || N.popis; }
    else if (JE_KROV(nastroj) && body.length && K) { const N = novyKrov(K); m3.docasne(N.prvky, N.ids, N.typy); popis = N.popis(m3.krov()); }
    else if (PP) m3.docasne(PP.prvky, PP.ids, PP.typy, true);
    else { m3.docasne(null); const dom = obrysPodKurzorom(); if (dom) { nahlad.add(lomena(dom.map(b => v3(b, z)), UCHOP.lic, 999, true)); popis = 'celý dom'; } }
    const H = K && !popis && naHrane(pisane ? cisloZ(pisane) : null); if (H) { popis = cisloMm(H.d) + ' mm od rohu'; if (pisane) nahlad.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints([v3(H.X, z)]), bodyM), lomena([v3(H.E, z), v3(H.X, z)], UCHOP.lic, 999)); }
    if (K && druh && !pisane && !plna) nahlad.add(Object.assign(new THREE.Points(new THREE.BufferGeometry().setFromPoints([vb(K, z)]), ZNACKY[druh]), {renderOrder: 1002}));      // značka prichytenia
    const vod = (Q, X) => { nahlad.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints([v3(Q, z)]), zdrojM)); nahlad.add(lomena([v3(Q, z), v3(X, z)], vodM)); };
    if (K && vodidlo && !pisane) vod(vodidlo, K);
    if (K && !pisane) for (const [Q, X] of vodiace) vod(Q, X);
    if (ev && K && (body.length || pisane || popis)) { const a = body[body.length - 1]; tip.textContent = (pisane || rozmer1 != null) ? (rozmer1 != null ? cisloMm(rozmer1) + ' × ' + (pisane || '…') : pisane) + (NP[nastroj] && NP[nastroj].jednotka || ' mm') : popis || (jeObdlznik() ? cisloMm(Math.abs(K[0] - a[0])) + ' × ' + cisloMm(Math.abs(K[1] - a[1])) : cisloMm(Math.hypot(K[0] - a[0], K[1] - a[1]))) + ' mm'; ukazTip(ev); }
    SC.kresli();
  }
  function ukonci() { zavriVstup(); NS.zavri(); kroky = []; body = []; retaz = []; zaciatok = null; vodiace = []; rozmer1 = null; uchop = null; sama = false; retazKot = []; smerRucne = null; pisane = ''; kresliNahlad(posledny); }

  // koniec steny pustený na roh líca (alebo koniec osi) voľného konca inej steny = roh L aj pri ťahaní úchopu (21. 12. používateľ: „pri opätovnom spájaní sa to nespojilo“)
  function napoj(N, bod) {
    if (bod && uchop && !uchop.pom && !uchop.strecha && !uchop.kresba && !uchop.krov && (uchop.k === 'a' || uchop.k === 'b')) { const w = N.find(x => x.id === uchop.id && x.typ === 'stena'); if (w) napojNaRoh(N, w, uchop.k, bod); }
    if (uchop) dosadRohy(N);      // nový roh drevených stien: kto ide cez roh, ostane tak aj pri ďalšej zmene dĺžky
    return N;
  }
  const navrhUchopu = (K, L) => uchop.otvor ? navrhOtvoru(S.p.model, uchop, K, L, moznosti[najdiOtvor(S.p.model.prvky, uchop.id).o.d].krok) : uchop.strecha && uchop.k[0] === 'p' ? navrhPresahu(S.p.model, uchop, K, L) : navrh(S.p.model.prvky, uchop, K, L, sama);
  // krok späť počas príkazu (Ctrl + Z): vráti posledný bod; bol ním uložený prvok (stena reťaze, kóta), vráti aj ten a kreslí sa ďalej z predošlého bodu
  let kroky = [], zmien = 0; S.naZmenu(() => { zmien++; });
  function pridajBod(p) { const pred = {body: body.slice(), retaz: retaz.slice(), retazKot: retazKot.slice(), zaciatok}, n = zmien; polozBod(p); if (!body.length) kroky = []; else if (zmien > n || body.length !== pred.body.length) kroky.push({...pred, ulozene: zmien - n}); }
  function krokSpat() { const k = nastroj !== 'vyber' && !uchop && !PT.otvorene() && !NS.otvorene() && kroky.pop(); if (!k) return false; for (let i = 0; i < k.ulozene; i++) S.spat(); ({body, retaz, retazKot, zaciatok} = k); pisane = ''; rozmer1 = null; kresliNahlad(posledny); return true; }
  function polozBod(p) {
    if (uchop) {      // napísané číslo: dĺžka steny / veľkosť posunu
      const L = pisane ? parseFloat(pisane.replace(',', '.')) || null : null, N = napoj(navrhUchopu(doPriestoru(L ? kurzor : p), L), L ? null : p);
      const zla = uchop.strecha && N.filter(x => x.id === uchop.id).map(x => plochyStrechy(x, 0).chyba).find(Boolean);      // neplatná strecha (obrys cez seba) sa neuloží
      if (zla) { hlasenie(zla); return ukonci(); }
      S.zmen(m => { m.prvky = N; }); return ukonci(); }
    if (STENY.has(nastroj) && jeObdlznik() && body.length) { const N = navrhObdlznika(ctxStien(), p); if (!N) return; ulozSteny(N); return ukonci(); }
    if (STENY.has(nastroj)) {
      if (body.length && Math.hypot(p[0] - body[body.length - 1][0], p[1] - body[body.length - 1][1]) < 1) return;
      const zavri = body.length > 2 && p[0] === body[0][0] && p[1] === body[0][1]; if (!zavri && spatPoRetazi(body, p)) return;
      if (body.length) { const N = navrhSteny(ctxStien(), p, {zavri}); ulozSteny(N); retaz.push(N.novy); zaciatok = N.zac; }
      if (zavri) return ukonci();      // uzavretá reťaz
      body.push(p);
    } else if (NP[nastroj] && NP[nastroj].klik) { body = NP[nastroj].klik(ctxN(), body, p);
    } else if (NP[nastroj]) { const q = doPriestoru(p), n = body.length; if (n && [0, 1, 2].every(i => body[n - 1][i] === q[i])) return;      // druhý klik na ten istý bod nič nerobí
      const N = NP[nastroj].navrh(ctxN(), body, q); if (ulozPrvok(N) || N && N.caka) return; body.push(N && N.bod || q); if (N && N.pisat) return PT.otvor('');
    } else if (klikom()) { const N = navrhKlikom(S.p.model, nastroj, bodNaStreche(p), moznosti[nastroj], {pd: pd().id, hl: Z.hladina().id}); if (N.chyba) hlasenie(N.chyba); else { S.zmen(m => { m.typy = N.typy; m.prvky = N.prvky; }); PO.nakreslene([N.id]); }
    } else if (JE_KROV(nastroj)) {      // čiara väzby (2 body), potom rad po bod p
      if (body.length === 2) return ulozKrov(p);
      if (body.length && Math.hypot(p[0] - body[0][0], p[1] - body[0][1]) < 1) return;
      if (body.length) { const N = novyKrov(p), zla = N.chyba(); if (zla) { hlasenie(zla); body = []; pisane = ''; return kresliNahlad(posledny); } p = N.b; }
      body.push(p);
    } else if (JE_KRESBA(nastroj)) {
      const srafa = srafaPodKurzorom(); if (srafa) { ulozKresbu(srafa); return ukonci(); }
      if (body.length && Math.hypot(p[0] - body[body.length - 1][0], p[1] - body[body.length - 1][1]) < 1) return;
      if (jeKota() && (retazKot.length || body.length === 2)) { const N = navrhKoty(p), dalej = retazKot.length ? p : body[1];
        if (N) { S.zmen(m => { m.prvky = N.prvky; }); retazKot.push(N.id); smerRucne = null; body = [dalej]; } else if (!S.p.model.prvky.some(x => retazKot.includes(x.id))) { retazKot = []; body = [p]; }      // reťaz zmizla (krok späť) → začína sa nová
        pisane = ''; return kresliNahlad(posledny); }
      if (KROKY[nastroj] === body.length + 1) { if (nastroj !== 'text') return dokonciKresbu(p); body.push(p); return PT.otvor(''); }      // posledný bod = hotovo (text: ešte text)
      if (body.length > (nastroj === 'srafa' ? 2 : 1) && p[0] === body[0][0] && p[1] === body[0][1]) return dokonciKresbu(null, true);      // čiara, šrafa: klik na prvý bod = uzavretá
      body.push(p);
    } else if (nastroj === 'strecha') {
      const dom = obrysPodKurzorom(); if (dom) { body = dom.map(q => q.slice()); return dokonciStrechu(); }
      if (body.length >= 3 && p[0] === body[0][0] && p[1] === body[0][1]) return dokonciStrechu();
      if (!body.some(b => b[0] === p[0] && b[1] === p[1])) body.push(p);
    }
    pisane = ''; kresliNahlad(posledny);
  }
  // steny (murované aj drevené): návrh počíta kreslenieStien.js
  const ctxStien = () => ({m: S.p.model, o: stenaO(), typ: nastroj === 'dstena' ? typSteny(S.p.model.typy, stenaO().tid) : null, v: stenaV(), pd: pd().id, hl: Z.hladina().id, body, retaz, zaciatok}), ulozSteny = N => S.zmen(m => { if (N.typy) m.typy = N.typy; m.prvky = N.prvky; });
  const nahladStien = K => jeObdlznik() ? navrhObdlznika(ctxStien(), K) : navrhSteny(ctxStien(), K, {nahlad: true});
  // panel, nárožná a úžľabná krokva: stačí ukázať miesto; v 3D je to bod na strešnej rovine pod kurzorom, nie na pracovnej rovine pod ňou
  const klikom = () => JE_KROV(nastroj) && jednymKlikom(S.p.model, nastroj, moznosti[nastroj], pd().id);
  const bodNaStreche = K => { const x = SC.aktualnyPohlad() === '3d' && nastroj !== 'panel' && posledny && SC.zasahy(posledny, m3.objekty()).find(q => q.object.userData.strecha); return x ? [x.point.x / M, x.point.y / M] : K; };
  const novyKrov = K => navrhKrovu(nastroj, S.p.model, body, K, moznosti[nastroj], {pd: pd().id, hl: Z.hladina().id});
  function ulozKrov(K) { const N = novyKrov(K); S.zmen(m => { m.typy = N.typy; m.prvky = N.platne(); }); PO.nakreslene(N.ids); ukonci(); }
  // bledá ponuka, kým nie je položený prvý bod: kurzor nad strechou (nie na jej okraji ani na stene – tam sa začína rukou) = celý rad
  const PO = ponukaKrovu({pas, S, moznosti, kam: () => ({pd: pd().id, hl: Z.hladina().id}), nastav: fn => A.nastav(fn), potom: () => { pisane = ''; kresliNahlad(posledny); }}), ponuka = K => PO.teraz(!body.length && !uchop && JE_KROV(nastroj) ? nastroj : null, K && !naHrane() ? bodNaStreche(K).slice(0, 2) : null, pisane && !naHrane() ? cisloZ(pisane) : null);
  const prijmi = () => { if (body.length || uchop || !PO.potvrd()) return false; pisane = ''; kresliNahlad(posledny); return true; };
  // čiara (aspoň 2 body; zavreta = klik na prvý bod), šrafa (aspoň 3 body), ostatné z bodov a posledného bodu K – štýl z nastavení kresby
  const doplnKresbu = t => { Object.assign(t, moznosti.kresba, t.typ === 'srafa' ? moznosti.srafa : {}, t.typ === 'vyska' ? {v: pd().z} : {}, SC.aktualnyPohlad() === '3d' ? {v3d: true} : {}); delete t.tvar; return t; };      // výšková kóta = úroveň podlažia
  // šrafa klikom dovnútra uzavretej plochy (platí skutočná poloha kurzora, nie chytený bod); mimo uzavretých plôch sa kreslí obrys
  const srafaPodKurzorom = () => { if (nastroj !== 'srafa' || uchop || body.length || !kurzor || !posledny || moznosti.srafa.tvar !== 'plocha') return null; const v = SC.bodNaRovine(posledny, pd().z * M), O = v && oblastPod([v.x / M, v.y / M]); return O && {typ: 'srafa', body: O.body, ...(O.diery.length ? {diery: O.diery} : {})}; };
  const ulozKresbu = t => S.zmen(m => { m.prvky.push(Object.assign({id: noveId(m.prvky, ID_KRESBY[t.typ] || 'c'), pd: pd().id, hl: Z.hladina().id}, doplnKresbu(t))); });
  function dokonciKresbu(K, zavreta = false, text) {
    const t = nastroj === 'ciara' ? (body.length >= 2 ? {typ: 'ciara', body: body.slice(), zavreta} : null) : nastroj === 'srafa' ? (body.length >= 3 ? {typ: 'srafa', body: body.slice()} : null) : tvarKresby(nastroj, body, K, text);
    if (t && (t.typ !== 'kruh' || t.r >= 1)) ulozKresbu(t);
    ukonci();
  }
  // text a popis sa píše priamo na ploche (pisanieTextu.js): nový po bodoch, hotový dvojklikom; prázdny sa neuloží
  let upravovany = null;      // id textu, ktorý sa mení (inak vzniká nový)
  const pisanyPrvok = t => upravovany ? {...S.p.model.prvky.find(x => x.id === upravovany), t} : doplnKresbu(tvarKresby(nastroj, body.slice(0, -1), body[body.length - 1], t));
  const PT = pisanieTextu({SC, plocha, prvok: pisanyPrvok, vyska: p => pdId(p.pd || pd().id).z, hotovo: ulozText, zahod: ukonci,
    naZmenu: t => { if (!upravovany) return kresliNahlad(null); const p = pisanyPrvok(t || ' '); m3.docasne(S.p.model.prvky.map(x => x.id === upravovany ? p : x), [upravovany]); }});
  function ulozText(t) { const id = upravovany, K = body[body.length - 1]; if (!t) return ukonci(); zavriVstup(); if (!id) { body.pop(); return dokonciKresbu(K, false, t); }
    m3.docasne(null); S.zmen(m => { const x = m.prvky.find(q => q.id === id); if (x.t !== t) { x.t = t; delete x.e; } }); ukonci(); }      // prepísaný popis prvku je odteraz vlastný text
  function zavriVstup() { PT.zavri(); upravovany = null; }
  // presahy vybratej strechy: čísla na ploche (presahy.js)
  const PR = presahy(plocha, {strecha: () => { const id = vybrane.size === 1 && nastroj === 'vyber' && !uchop ? [...vybrane][0] : null, r = id && S.p.model.prvky.find(p => p.id === id && p.typ === 'strecha'); return r && Z.vybratelny(r, 'strecha') ? r : null; },
    z0: r => pdId(r.pd).z + pdId(r.pd).h + (r.dz || 0), naObrazovku: q => SC.naObrazovku(v3(q, q[2])), zmen: (co, i, v) => { const [id] = vybrane; S.zmen(m => upravStrechu(m, m.prvky.find(p => p.id === id), q => { if (co === 'uhol') q.hrany[i].u = v; else nastavPresah(q, v, i); })); }});
  const bezUmiestnenia = SC.naKreslenie(() => { PT.umiestni(); PR.umiestni(); });
  // uzavretý obrys strechy → pás pri kurzore a náhľad (kreslenieStrechy.js); celý dom jedným klikom: kurzor voľne vnútri stien (nie na rohu ani na čiare)
  const NS = kreslenieStrechy({S, Z, plocha, moznosti: () => moznosti.strecha, nastav: (k, v) => A.nastav(M => { M.strecha[k] = v; }), hotovo: ukonci, zahod: ukonci, hlas: hlasenie});
  const obrysPodKurzorom = () => nastroj === 'strecha' && !body.length ? domKurzora('strecha') : null, dokonciStrechu = () => { if (NS.otvor(body, posledny)) kresliNahlad(null); };
  // čiara steny (os / líc) vybratých a upravovaných stien – dole aj hore (v 2D splynie); rovnaká pri výbere aj pri ťahaní
  function kresliLice(prvky, ids) {
    for (const w of prvky.filter(p => p.typ === 'stena' && ids.has(p.id) && Z.vybratelny(p, 'stena'))) {
      const [A, B] = ciaraSteny(prvky, w), z0 = pdId(w.pd).z; for (const z of [z0, z0 + w.v]) nahlad.add(lomena([v3(A, z), v3(B, z)], UCHOP.lic, 999)); }
  }
  // vybraté prvky: šípky v rohoch stien, kóty vybratého otvoru, čiara steny a úchopy
  function kresliUchopy() {
    const O = SR.kresli(S.p.model.prvky.filter(p => p.typ === 'stena' && Z.viditelny(p, 'stena')), vybrane, id => pdId(id).z); if (O.length) nahlad.add(...O);
    const otv = vybrane.size === 1 && [...vybrane].find(jeOtvor), Ot = otv && najdiOtvor(S.p.model.prvky, otv); if (Ot && Z.viditelny(Ot.w, 'otvor')) kresliKoty(kotyVybrateho(S.p.model, otv), pdId(Ot.w.pd).z + Ot.o.p + Ot.o.h / 2);
    const U = UP.kresli(); if (U.length) { kresliLice(S.p.model.prvky, vybrane); nahlad.add(...U); }
  }
  // kurzor nad plochou vo Výbere: nad úchopom ho zvýrazní, nad prvkom zvýraznený obrys
  function nadPlochou(ev) {
    const u = UP.pod(ev), zmena = UP.nad(u);
    const q = u ? null : spojPod(ev); m3.nad(u ? null : q ? [q.kl, ...SP.dreva(q)] : prvokPod(ev)); if (zmena) kresliNahlad(null); tip.hidden = !q; if (q) { tip.textContent = SP.popis(q.kl); ukazTip(ev); }      // nitkový kríž ostáva aj nad úchopom (21. 12. používateľ)
  }

  // Shift + koliesko: os → ľavý líc → pravý líc – pri kreslení steny (aj rozkreslenej reťaze) aj pri vybratých stenách (všetkých naraz)
  const LICE = ['os', 'l', 'p'], dalsi = (r, z) => LICE[(LICE.indexOf(r || 'os') + z + 3) % 3];
  SC.naShiftKoliesko(z => {
    if (STENY.has(nastroj)) { if (z) A.nastav(M => { M[nastroj].ref = dalsi(M[nastroj].ref, z); }); return true; }
    const W = nastroj === 'vyber' && !uchop ? S.p.model.prvky.filter(p => p.typ === 'stena' && vybrane.has(p.id)) : [];
    if (!W.length) return false;
    if (z) { const r = W.every(w => (w.ref || 'os') === (W[0].ref || 'os')) ? dalsi(W[0].ref, z) : 'os'; S.zmen(M => M.prvky.filter(p => p.typ === 'stena' && vybrane.has(p.id)).forEach(p => zmenLic(M.prvky, p, r))); }
    return true;
  });
  const pise = () => PT.otvorene() || NS.otvorene();      // otvorené políčko textu alebo pás strechy
  SC.naPohyb(ev => { posledny = ev; if (pise()) return; if (!kresli()) return nadPlochou(ev); kurzor = bodKurzora(ev); kresliNahlad(ev); });
  // rýchle kreslenie (23. 12. používateľ: „diagnostika na rýchle kreslenie prvkov“): v pôdoryse platí bod už stlačením (rozpísané pole vpravo sa najprv uloží); úchop sa dá aj potiahnuť so stlačeným tlačidlom
  SC.naStlacenie(ev => { if (pise()) return null; if (kresli() && SC.aktualnyPohlad() === '2d') { if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur(); return 'hned'; }
    return nastroj === 'vyber' && !uchop && !ev.shiftKey && !ev.ctrlKey && !ev.metaKey && UP.pod(ev) ? 'tahaj' : null; });
  SC.naTahanie((st, ev) => { if (st === 'zaciatok') { const u = UP.pod(ev); if (u) vezmiUchop(u, ev); } else if (uchop) { if (st === 'zrus') return ukonci(); const p = bodKurzora(ev); if (p) { kurzor = p; pridajBod(p); } } });
  function vezmiUchop(u, ev) { uchop = u; sama = false; UP.nad(null); m3.nad(null); body = [u.pevny.slice()]; kurzor = u.bod.slice(); kresliNahlad(ev); }
  SC.naKlik(ev => {
    posledny = ev; const pred = kliky; kliky = [null, null];      // dvojklik platí, len keď oba kliky patrili výberu (nie značke spoja, šípke ani práve skončenému nástroju)
    if (PT.otvorene()) return PT.potvrd(); if (NS.otvorene()) return NS.uloz();
    // Shift + klik = len výber (odobrať), úchop sa nechytá
    if (nastroj === 'vyber' && !uchop && !ev.shiftKey) { const u = UP.pod(ev); if (u) { kliky = pred; return vezmiUchop(u, ev); } const r = SR.pod(ev); if (r) return S.zmen(M => prehodRoh(M.prvky, r)); }      // úchop má prednosť pred šípkou
    if (nastroj === 'vyber' && !uchop) { const q = spojPod(ev); if (q && SP.prepni(q.kl)) return; if (q && !q.kod) { A.vyber([]); return SP.nastav({miesto: q.miesto}); } if (SP.st.miesto) SP.nastav({miesto: null}); const id = q ? q.id : prvokPod(ev); kliky = [pred[1], id];      // bledá značka = vynechať, krúžok = miesto bez spoja
      // klik = len tento prvok, Shift + klik = pridať / odobrať (21. 12. používateľ)
      if (id) { if (ev.shiftKey && vybrane.has(id)) vybrane.delete(id); else { if (!ev.shiftKey) vybrane.clear(); vybrane.add(id); } } else if (!ev.shiftKey) vybrane.clear(); m3.vyber([...vybrane]); ozvi(); kresliNahlad(null); return; }
    const p = bodKurzora(ev); if (p) { kurzor = p; pridajBod(p); }
  });
  // dvojklik na prvok = všetky rovnaké prvky (rovnakePrvky.js)
  // (dvojklik podľa systému; platí prvok z prvého kliku – druhý klik mohol vybrať pomúrnicu alebo chytiť úchop)
  let kliky = [null, null];
  const dvojklik = ev => { if (ev.button !== 0 || ev.shiftKey || nastroj !== 'vyber') return; const id = uchop ? kliky[1] : kliky[0]; if (!id) return;
    if (uchop) ukonci(); const T = S.p.model.prvky.find(p => p.id === id); if (T && (T.typ === 'text' || T.typ === 'popis')) { kliky = [null, null]; upravovany = id; return PT.otvor(T.t); }
    if (T && (JE_KROV(T.typ) && T.typ !== 'panel' || druhPrvku(T) === 'dstena')) { kliky = [null, null]; return druhPrvku(T) === 'dstena' && SC.aktualnyPohlad() === '3d' ? naUpravu(id) : naRez(id); }      // väzník, väzba, väznica aj drevená stena: dvojklik = rez, drevená stena v 3D = úprava po kusoch; text a popis: dvojklik = písať
    if (T && UI.has(T.typ) && UI.get(T.typ).dvojklik) { kliky = [null, null]; return UI.get(T.typ).dvojklik({...ctxN(), K: A, naRez}, T); }
    vybrane.clear(); rovnakePrvky(S.p.model.prvky, id, Z.vybratelny).forEach(x => vybrane.add(x)); kliky = [null, null]; m3.vyber([...vybrane]); ozvi(); kresliNahlad(null); };
  plocha.addEventListener('dblclick', dvojklik);
  const priblizenie = () => { if (!kresli()) tip.hidden = true; }; plocha.addEventListener('wheel', priblizenie, {passive: true});      // popis značky pod kurzorom: obraz sa pohol, kurzor nie
  // Enter so Skratkou „pravé = Enter“ (aj klávesa): napísané číslo = bod; inak strecha hotová (aspoň 3 body) a príkaz skončí – aj počas ťahania steny (rozkreslený úsek sa zahodí)
  // koniec reťaze stien na rohu líca inej steny = roh L
  function koniecSteny() {
    if (!STENY.has(nastroj) || !retaz.length) return;
    const P = JSON.parse(JSON.stringify(S.p.model.prvky)), w = P.find(x => x.id === retaz[retaz.length - 1]);
    if (w && napojNaRoh(P, w, 'b', body[body.length - 1])) { dosadRohy(P, [w.id]); S.zmen(m => { m.prvky = P; }); }
  }
  const enterPrvku = () => !!NP[nastroj].enter && kurzor && (N => N === true || ulozPrvok(N))(NP[nastroj].enter(ctxN(), body, doPriestoru(kurzor)));      // Enter bez čísla pri ďalších druhoch prvkov
  function enterUkonci(klavesa = false) { if (NS.otvorene()) return NS.uloz(); if (zadaneCislo()) return; const p = pisane && bodZoCisla(); if (p) { pridajBod(p); return; } if (klavesa && prijmi()) return; if (uchop) return ukonci(); if (nastroj === 'strecha' && body.length >= 3) return dokonciStrechu(); if (JE_KROV(nastroj) && body.length) return body.length === 2 ? ulozKrov(body[0]) : ukonci(); if (NP[nastroj] && NP[nastroj].klik && enterPrvku()) return; if (NP[nastroj] && body.length) return enterPrvku() || ukonci(); if ((nastroj === 'ciara' && body.length >= 2) || (nastroj === 'srafa' && body.length >= 3)) dokonciKresbu(); A.nastroj('vyber'); }
  // okno ako klik: bez Shiftu nový výber, so Shiftom pridá k výberu (21. 12. používateľ); v režime Spoje berie značky
  const okno = vyberoveOkno({SC, plocha, moze: () => nastroj === 'vyber' && !uchop, vyber(R, dotyk, ev) {
    if (!ev.shiftKey) vybrane.clear(); for (const id of SP.st.zapnute ? znackyVOkne(znackyNaPloche(SP, Z), SC, R).map(q => q.id).filter(Boolean) : prvkyVOkne(R, dotyk)) vybrane.add(id);
    m3.vyber([...vybrane]); ozvi(); kresliNahlad(null); }});
  // pravé tlačidlo podľa Skratiek: počas príkazu = Enter a koniec príkazu, bez príkazu = posledný príkaz (ako v AutoCADe)
  SC.naPravyKlik(ev => { const V = skratky(); posledny = ev; if (V.pravyEnter && SP.potvrd(true)) return;
    if ((nastroj !== 'vyber' || uchop) && V.pravyEnter) enterUkonci();      // aj počas úpravy úchopom (2D aj 3D)
    else if (nastroj === 'vyber' && !uchop && V.pravyOpakuj && poslednyPrikaz) A.nastroj(poslednyPrikaz); });
  // klávesa patrí ploche: nepíše sa do poľa a plochu nezakrýva okno, rez ani výkres
  const naPlochu = ev => !(ev.target.closest && ev.target.closest('input, select, textarea')) && !document.querySelector('.ok, .zpn, .rz, .vk, .us');
  const klavesy = ev => {
    if (!naPlochu(ev)) return;
    if (NS.otvorene()) { if (ev.key === 'Enter') { ev.preventDefault(); NS.uloz(); } else if (ev.key === 'Escape') ukonci(); return; }
    if ((ev.key === 'Shift' || ev.key === 'Control') && kresli() && body.length) { zamok = ev.key === 'Shift' ? 'x' : 'y'; if (posledny) { kurzor = bodKurzora(posledny); kresliNahlad(posledny); } return; }
    if (nastroj === 'vyber' && !uchop && !ev.ctrlKey && !ev.metaKey && !ev.altKey) { const n = vsetkyNastroje().find(x => x.hotovy && x.skratka === ev.key.toUpperCase()); if (n) { ev.preventDefault(); return A.nastroj(n.k); } }      // V = Posunúť, C = Kopírovať… (nastroje.js)
    if (ev.key === 'F8') { ev.preventDefault(); A.nastav((_, P) => { P.orto = !P.orto; }); return; }      // F8 = orto zap / vyp (ako v AutoCADe)
    if (ev.key === 'Escape' && !body.length && !uchop && JE_KROV(nastroj) && (pisane || PO.zahod())) { pisane = ''; kresliNahlad(posledny); return; }
    if (ev.key === 'Escape') { if ((nastroj === 'ciara' && body.length >= 2) || (nastroj === 'srafa' && body.length >= 3)) dokonciKresbu(); else if (body.length) { koniecSteny(); ukonci(); } else if (nastroj !== 'vyber') A.nastroj('vyber'); else if (vybrane.size) A.vyber([]); return; }
    if (nastroj === 'vyber' && !uchop) { if ((ev.key === 'Delete' || ev.key === 'Backspace') && vybrane.size) { ev.preventDefault(); A.zmaz(); } return; }
    if (ev.key === 'Tab' && uchop) { ev.preventDefault(); if (maSusednu(S.p.model.prvky, uchop)) { sama = !sama; kresliNahlad(posledny); } return; }      // koniec steny: so susednou / samostatne
    if (ev.key === 'Tab' && polohaKoty(kurzor || [0, 0]) && !uchop) { ev.preventDefault(); const S3 = ['h', 'v', 'z']; smerRucne = S3[(S3.indexOf(polohaKoty(kurzor || [0, 0]).smer) + 1) % 3]; if (posledny) kurzor = bodKurzora(posledny); kresliNahlad(posledny); return; }      // kóta: Tab = ďalší smer
    if (ev.key === 'Tab' && jeObdlznik() && body.length) { ev.preventDefault(); if (pisane && cisloZ(pisane) > 0) { rozmer1 = cisloZ(pisane); pisane = ''; } kresliNahlad(posledny); return; }      // obdĺžnik: šírka → Tab → výška
    if (ev.key === 'Tab' && !uchop && NP[nastroj] && NP[nastroj].tab) { ev.preventDefault(); return A.nastav(M => NP[nastroj].tab(M[nastroj])); }
    if (/^[0-9]$/.test(ev.key) || ((ev.key === ',' || ev.key === '.') && !/[.,]/.test(pisane))) { if (!volba('volny') && body.length || NP[nastroj] && NP[nastroj].cisloHned || naHrane() || PO.cislo()) { pisane += ev.key; kresliNahlad(posledny); ev.preventDefault(); } return; }
    if (ev.key === '-' && !pisane && body.length && NP[nastroj] && NP[nastroj].jednotka === '°') { pisane = '-'; kresliNahlad(posledny); return ev.preventDefault(); }      // uhol môže byť aj záporný
    if (ev.key === 'Backspace' && pisane) { pisane = pisane.slice(0, -1); kresliNahlad(posledny); ev.preventDefault(); return; }
    if (ev.key === 'Enter') { ev.preventDefault(); if (skratky().pravyEnter) return enterUkonci(true); if (zadaneCislo()) return; const p = pisane && bodZoCisla(); if (p) pridajBod(p); else if (prijmi()) return; else if (nastroj === 'strecha' && body.length >= 3) dokonciStrechu(); else if (JE_KROV(nastroj) && body.length === 2) ulozKrov(body[0]); else if (NP[nastroj]) enterPrvku(); else if ((nastroj === 'ciara' && body.length >= 2) || (nastroj === 'srafa' && body.length >= 3)) dokonciKresbu(); }
  };
  document.addEventListener('keydown', klavesy); SP.naZmenu(() => { if (volba('volny')) kresliNahlad(posledny); });      // výpočet spojov odpovedal
  const pustene = ev => { if ((ev.key === 'Shift' || ev.key === 'Control') && zamok) { zamok = null; if (posledny && kresli()) { kurzor = bodKurzora(posledny); kresliNahlad(posledny); } } };
  document.addEventListener('keyup', pustene);
  // po zmene modelu (aj späť) vo výbere ostanú len existujúce prvky
  S.naZmenu(() => { const ids = new Set(S.p.model.prvky.flatMap(p => [p.id, ...(p.typ === 'stena' ? [...idyPom(p), ...idyOtvorov(p)] : p.typ === 'strecha' ? idyPloch(p) : [])])); let zmena = false; for (const id of [...vybrane]) if (!ids.has(id)) { vybrane.delete(id); zmena = true; } if (zmena) { m3.vyber([...vybrane]); ozvi(); } if (!kresli()) kresliNahlad(null); });      // úchopy idú so stenou

  const A = {
    nastroj(k) { if (k === nastroj) return; zavriVstup(); NS.zavri(); const veta = sVyberom(k) && NP[k].moze(ctxN(k)); if (veta) { hlasenie(veta); return; }
      koniecSteny(); nastroj = k; ziskane = []; smery = []; vodiace = []; uchop = null; kroky = []; retaz = []; retazKot = []; smerRucne = null; zaciatok = null; UP.nad(null); m3.nad(null); if (k !== 'vyber' && k !== 'strecha' && !sVyberom(k)) poslednyPrikaz = k; else if (k === 'strecha') poslednyPrikaz = null; body = []; pisane = ''; kurzor = null; if (k !== 'vyber' && !sVyberom(k)) { vybrane.clear(); m3.vyber([]); } SC.kurzor(''); const U = NP[k] && NP[k].ukaz; if (U && U.some(d => Z.st.skryte.has(d))) Z.nastav(st => U.forEach(d => st.skryte.delete(d))); kresliNahlad(null); ozvi(); },
    aktivny: () => nastroj, moznosti, pomocky,
    nastav(fn) { fn(moznosti, pomocky); zapamatajLice(stenaO().ref); ulozPomocky(pomocky);  kresliNahlad(posledny); ozvi(); },      // čiara steny: ďalšie kreslenie začne naposledy použitou
    // ďalšie body do hotovej kóty / reťaze (tlačidlo v pravom paneli)
    pokracujKotu(id) { const p = S.p.model.prvky.find(x => x.id === id); if (!p) return; A.nastroj('kota'); retazKot = rad(S.p.model.prvky, id); body = [p.body[1].slice()]; kresliNahlad(null); },
    vybrane: () => [...vybrane],
    volny: () => !body.length && !uchop && !pise(), naPlochu, hlas: hlasenie, prerus: ukonci, spat: krokSpat,      // prerus = zahodí rozkreslené (nástroj ostane); spat = vráti posledný bod rozkresleného, false = nič sa nekreslí
    zmaz() { const ids = [...vybrane]; if (ids.length) { A.vyber([]); SP.zmaz(ids); } },      // vybraté preč; pri spojoch ponúkne aj rovnaké
    vyber(ids) { vybrane.clear(); ids.forEach(id => vybrane.add(id)); m3.vyber(ids); ozvi(); kresliNahlad(null); },
    naZmenu(f) { posluchaci.push(f); },
    zrus() { zavriVstup(); NS.zavri(); PO.zrus(); bezUmiestnenia(); PR.zrus(); plocha.removeEventListener('dblclick', dvojklik); plocha.removeEventListener('wheel', priblizenie); okno.zrus(); document.removeEventListener('keydown', klavesy); document.removeEventListener('keyup', pustene); hlasenie(null); nahlad.children.forEach(o => o.geometry && o.geometry.dispose()); nahlad.removeFromParent(); },
  };
  return A;
}
