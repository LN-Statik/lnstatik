// Kreslenie a výber na ploche (2D aj 3D): nástroje Výber · Stena · Strešná rovina · kresba · Posunúť (V, vybraté prvky: bod odkiaľ → bod kam).
//   Stena: klik = bod, steny idú za sebou; klik na prvý bod alebo Esc reťaz ukončí. Strecha: klik = bod obrysu, klik na prvý bod alebo Enter = hotovo.
//   Napísané číslo + Enter = bod v tej vzdialenosti (mm) v smere kurzora; pred prvým bodom = na hrane pod kurzorom od jej bližšieho rohu.
//   Prichytenie na body prvkov, orto (F8), uhol po krokoch.
//   Podržaný Shift alebo Ctrl = rovno v smere kurzora; nad iným bodom Shift vodorovne a Ctrl zvislo po neho (vodiace.js).
//   Stena sa kreslí po osi, ľavom alebo pravom líci (moznosti.stena.ref); os reťaze sa prepočíta pri každom bode (rohy cez priesečníky).
//   Drevená stena (dstena) sa kreslí rovnako, len má typ (skladbu rámu) namiesto hrúbky a pomúrnice; dvojklik na ňu otvorí pohľad na stenu, v 3D jej úpravu po kusoch.
//   Úchopy (uchopy.js): vybratá stena má biele štvorce na koncoch a v strede – klik zoberie, ďalší klik položí (prichytenie, Shift/Ctrl, číslo + Enter);
//   počas ťahania aj kreslenia plocha ukazuje skutočné steny, ako budú (m3.docasne). Prvok pod kurzorom má svetlejší obrys; nitkový kríž sa nemení, pri chytenom bode je značka (štvorec, trojuholník…).
//   Úpravy (app/prvky/premeny.js, poCiare.js) a ďalšie druhy prvkov majú spoločné rozhranie: náhľad aj výsledok dá navrh.
//   Výber: klik = len tento prvok, Shift + klik = pridať / odobrať, klik mimo = zrušiť; klik na pomúrnicu vyberie len ju; v 2D ľavé ťahanie = okno – zľava celé vnútri, sprava aj dotyk. Delete zmaže, Esc zruší.
// Vlastník: tento súbor (nástroj, rozpracované body, výber, možnosti nástrojov); model mení len cez stav.zmen.
// Zvonka kreslenie({…}) → {nastroj(k), aktivny(), moznosti, pomocky, nastav(fn), vybrane(), vyber(ids), spolu(ids) (kusy, ktoré sa zmenia s vybratými – ukáže ich obrysom), volny() (nič nie je rozkreslené), zmaz() (vybraté preč), naPlochu(ev) (klávesa patrí ploche), hlas(text, tlačidlo), prerus(), spat(), naZmenu(f), zrus()}.
import * as THREE from '../vendor/three.module.min.js';
import {noveId, PREDVOLENE} from '../projekt/model.js';
import {plochyStrechy, nastavPresah, idyPloch} from '../model/strecha.js';
import {typSteny, vsetkyTypy} from '../model/typSteny.js';
import {doplnNastroje, zapamatajNastroje} from './pamatStien.js';
import {dosadRohy} from '../model/drevostena.js';
import {jeOtvor, idyOtvorov, najdiOtvor} from '../model/otvory.js';
import {navrhOtvoru, kotyUchopu} from './uchopyOtvorov.js';
import {kotyVybrateho} from '../prvky/otvor.js';
import {druhPrvku} from './zobrazenie.js';
import {odcitaj, jednotkovy, plus, skalar, kolmy as kolmySmer, plocha as plocha2} from '../model/rovina.js';
import {napojNaRoh} from '../model/upravy.js';
import {maSusednu, ciaraSteny, navrh, popisNavrhu} from './uchopy.js';
import {uchopyNaPloche} from './uchopyNaPloche.js';
import {sipkyRohov, prehodRoh} from './sipkyRohov.js';
import {UCHOP, ZNACKY, NAVRH} from './materialy.js';
import {presahy, navrhPresahu} from './presahy.js';
import {idyPom} from '../model/pomurnica.js';
import {jeCast, idyCasti, suvisla} from '../model/liatyBeton.js';
import {vlozRoh, zmazRoh, krizi} from '../model/rohObrysu.js';
import {skratky, posledneLice, zapamatajLice, volbyPomocok, ulozPomocky} from '../spolocne/skratky.js';
import {prichytenie, odRohu, kolmicaOdHrany, TYPY_PRICHYTENIA, K_BETONU, nadDnom} from './prichytenie.js';
import {cieleKrovu, VIDNO} from './prichytenieKrovu.js';
import {kusyNaPloche, hranyPriKurzore} from './hranyPriKurzore.js';
import {miestaDreva} from '../model/miestaDreva.js';
import {DOSAH, stopa, krokUhla, zamokKlaves, bodPriKurzore} from './vodiace.js';
import {STYL, HRUBKY, FARBY, tvarKresby, smerKoty, jePopis, jeUzavreta} from '../model/kresba.js';
import {osKoty} from '../model/kresbaTvary.js';
import {uroven, vlozBod, vyrovnaj, rad, odstup} from '../model/koty.js';
import {objektyKresby} from './kresba3d.js';
import {farbaCiary, lomena} from './ciary.js';
import {navrhKrovu, navrhKlikom, jednymKlikom, bodRadu, rozTu, typTu} from './kreslenieKrovu.js';
import {JE_KROV} from '../model/dreva.js';
import {PO_JEDNOM, predpona} from '../model/druhy.js';
import {susediaNaPloche} from './susedia.js';
import {okolieVybrateho, miery} from './okolieVybrateho.js';
import {mieryKladenia, riadkyMier} from './mieryKladenia.js';
import {mieryNaLici} from './mieryNaLici.js';
import {cislaBodu} from './cislaBodu.js';
import {okoloBodu, vCeste} from '../model/vzdialenosti.js';
import {zaciatokKrovu} from './zaciatokKrovu.js';
import {klavesyPloche} from './klavesyPloche.js';
import {maOkolie} from '../model/vzdialenosti.js';
import {vymen} from '../spolocne/ui.js';
import {upravStrechu} from '../model/odkvap.js';
import {navrhSteny, navrhObdlznika, spatPoRetazi} from './kreslenieStien.js';
import {kreslenieStrechy} from './kreslenieStrechy.js';
import {celyDom} from './celyDom.js';
import {oblastKurzora} from './oblastKurzora.js';
import {zapamatajKrov} from './pamatKrovu.js';
import {celyKus, uzTam, poStreche} from './celyKus.js';
import {pisanieTextu} from './pisanieTextu.js';
import {vyberoveOkno} from './vyberoveOkno.js';
import {rovnakePrvky} from './rovnakePrvky.js';
import {UI, NASTROJE_PRVKOV as NP} from '../prvky/prvky.js';
import {kolieskoVolieb} from './kolieskoVolieb.js';
import {zasah} from './zasah.js';
import {hlasenie as hlasenieNaPloche} from './hlasenie.js';
import {soStrechou, vetaZaniku} from './krovSoStrechou.js';
import {vsetkyNastroje, urovenNastroja, sediNaUrovni} from './nastroje.js';
import {znackyNaPloche, znackaPod, znackyVOkne} from '../spoje/plocha.js';
// nástroje kresby: počet bodov (ciara a šrafa = ľubovoľne, končí Enter / klik na prvý bod); text po bode pýta text; popis má vlastný nástroj (app/prvky/popis.js)
const KROKY = {obdlznik: 2, kruh: 2, obluk: 3, pomocna: 2, kota: 3, kotaU: 4, kotaR: 2, text: 1, vyska: 1};
const JE_KRESBA = n => n === 'ciara' || n === 'srafa' || n in KROKY, ID_KRESBY = {ciara: 'c', kruh: 'k', obluk: 'o', srafa: 'f', pomocna: 'g', kota: 'q', kotaU: 'q', kotaR: 'q', popis: 't', text: 't', vyska: 'y'};

const STOJI = 8, VYSOKO = 1000, ZA_STRECHOU = 1000, STENY = new Set(['stena', 'dstena']), PREMIESTNI = new Set(['posun', 'zrkadlo', 'otoc']), OD_ROHU = new Set([...STENY, 'nosnik', 'ciara', 'pomocna', 'zaklad', 'veniec', 'zdoska', 'strop', 'sdoska', 'strecha']);      // px: po prvom kliku kurzor ešte stojí na mieste; mm: o toľko nad podlahou sa už kreslí hore (strecha, strop); mm: tak ďaleko za strechou je už iná časť domu; nástroje, ktoré kreslia steny; ktoré presunú vybraté; ktorým sa dá začať číslom od rohu (aj všetky väzby krovu)
const M = 0.001, OTOC_PX = 14;
const cisloMm = n => Math.round(n).toLocaleString('sk-SK'), cisloM2 = ({body, diery = []}) => (diery.reduce((a, B) => a - Math.abs(plocha2(B)), Math.abs(plocha2(body))) / 1e6).toLocaleString('sk-SK', {maximumFractionDigits: 2}) + ' m²';

export function kreslenie({scena: SC, stav: S, zobrazenie: Z, m3, tip, plocha, naRez, spoje: SP}) {
  let nastroj = 'vyber', uchop = null, sama = false, retaz = [], zaciatok = null, body = [], kurzor = null, prichytene = false, pisane = '', posledny = null, poslednyPrikaz = null, zamok = null;      // zamok 'x' | 'y' = podržaný Shift | Ctrl (vodiace.js)
  const vybrane = new Set(), posluchaci = [], hlasenie = hlasenieNaPloche(plocha);
  const moznosti = {stena: {tvar: 'retaz', t: PREDVOLENE.stena.t, v: null, ref: posledneLice(), pom: true, ps: PREDVOLENE.stena.pom.s, pv: PREDVOLENE.stena.pom.v, mat: null, pk: true}, dstena: {tvar: 'retaz', tid: 'DS1', v: null, ref: posledneLice()}, strecha: {...PREDVOLENE.strecha, vyska: null}, vaznik: {tid: null, ...PREDVOLENE.vaznik}, krov: {tid: null, ...PREDVOLENE.krov}, vaznica: {...PREDVOLENE.vaznica}, panel: {...PREDVOLENE.panel}, kresba: Object.assign({}, STYL), srafa: {tvar: 'plocha', vzor: 'sikma', roz: 100, uhol: 0, hrubka: HRUBKY[0], farba: FARBY[1]}, ...JSON.parse(JSON.stringify(Object.fromEntries(Object.entries(NP).map(([k, x]) => [k, x.moznosti || {}]))))};      // kresba = štýl čiar (aj kót a textov), srafa = ako sa kreslí (plocha = klik dovnútra, obrys = po bodoch), vzor šrafy, jej tenká čiara a farba
  const pomocky = Object.assign({prichytenie: true, orto: false, uhol: false, krok: 30}, volbyPomocok(Object.fromEntries(TYPY_PRICHYTENIA.map(([k, , zap]) => [k, zap]))));      // typy prichytenia a vodiace čiary si pamätá počítač
  doplnNastroje(moznosti, vsetkyTypy(S.p.model.typy)); const ozvi = () => posluchaci.forEach(f => f()); S = S.plocha;      // zmena výkresov sa plochy netýka

  // náhľad (rozpracovaný prvok, body, prichytenie)
  const nahlad = new THREE.Group(); SC.vrstva.add(nahlad);
  const ciary = NAVRH.ciara, ciaryHore = NAVRH.hore, celyM = NAVRH.cely;
  const vodM = farbaCiary({color: 0x7FA6F5, vzor: [0.12, 0.12], transparent: true, opacity: 0.6, depthTest: false, depthWrite: false, toneMapped: false});      // vodiace čiary: jemné, ale vidno ich aj na svetlej podlahe (24. 12. používateľ: „vyskakujú nejaké čierne body, neviem načo“ – z čiar videl len bodky na ich konci)
  const bodyM = UCHOP.bod;      // body kreslenia = bodka ako úchop (21. 12. používateľ: „daj všade bodku“)
  const v3 = ([x, y], z) => new THREE.Vector3(x * M, y * M, z * M), vb = (b, z) => v3(b, b[2] == null ? z : b[2]);      // vb = bod s vlastnou výškou (nástroje v priestore)

  const celok = id => jeCast(id) ? suvisla(m3.murivo(), id) : [id];      // veniec a základ sú jeden liaty kus (liatyBeton.js)
  const pd = () => Z.podlazie(), stenaO = () => moznosti[STENY.has(nastroj) ? nastroj : 'stena'], stenaV = () => stenaO().v || pd().h, kresli = () => nastroj !== 'vyber' || !!uchop;      // kreslí sa (aj ťahanie úchopu)
  const pdId = id => S.p.model.podlazia.find(x => x.id === id) || S.p.model.podlazia[0];
  const {prvkyVOkne, telesoPod, prvokPod} = zasah({SC, S, Z, m3, plocha, vybrane}), UP = uchopyNaPloche({SC, S, Z, m3, plocha, vybrane}), SR = sipkyRohov({SC, plocha}), domPod = celyDom({S, Z}), oblastPod = oblastKurzora({S, Z, m3}), spojPod = ev => znackaPod(znackyNaPloche(SP, Z), {SP, SC, ev, plocha, telesa: m3.objekty()});      // značka spoja pod kurzorom (spoje/plocha.js)
  // dom pod kurzorom: v 3D platí aj podlaha, ktorú medzi stenami vidno (bod na korune stien je pred ňou)
  const domKurzora = k => { if (!kurzor || prichytene) return null; const v = posledny && SC.aktualnyPohlad() === '3d' && SC.bodNaRovine(posledny, pd().z * M); return domPod(kurzor, k) || (v ? domPod([v.x / M, v.y / M], k) : null); };
  // nástroje ďalších druhov prvkov a úprav (app/prvky/): náhľad aj výsledok dá navrh(c, body, K)
  const sVyberom = k => !!(NP[k] && NP[k].moze);      // pracuje s vybratými prvkami (výber mu ostane)
  const ctxN = (k = nastroj) => ({S, Z, K: A, m: S.p.model, body, cislo: pisane ? cisloZ(pisane) : null, pd: pd(), hl: Z.hladina(), o: moznosti[k], pohlad: SC.aktualnyPohlad(), vybrane: [...vybrane], chytene: prichytene, prichyt: pomocky.prichytenie, pevne: v => MK.pevne(v, pisane), spoje: SP, shift: !!(posledny && posledny.shiftKey), naMm, teleso: () => posledny && telesoPod(posledny), dom: () => domKurzora(k), zasahy: () => posledny ? SC.zasahy(posledny, m3.objekty()).map(x => ({...x.object.userData, bod: [x.point.x, x.point.y, x.point.z].map(v => v / M)})) : [], dreva: m3.dreva, betony: m3.murivo, luc: () => posledny && SC.luc(posledny), prvok: () => { m3.docasne(null); return posledny && prvokPod(posledny); }, hrany: p => prichytenie([p], {viditelny: () => true, podlazie: pdId}).hrany, pod: () => { const x = posledny && SC.zasahy(posledny, m3.objekty())[0]; return x ? {id: x.object.userData.id, bod: [x.point.x, x.point.y, x.point.z].map(v => v / M)} : null; }});
  const naMm = (px, b = [0, 0, 0]) => { const f = SC.premietac(), o = f(...b), d = [[1000, 0, 0], [0, 1000, 0], [0, 0, 1000]].map(e => { const q = f(b[0] + e[0], b[1] + e[1], b[2] + e[2]); return Math.hypot(q[0] - o[0], q[1] - o[1]); }); return px * 1000 / Math.max(1e-3, ...d); };      // koľko mm je px bodov obrazovky pri bode b
  // nástroj v priestore (prút, meranie): bod nesie aj výšku – chyteného bodu, inak pracovnú (napísaná dĺžka sa nechytá)
  const jeRad = () => body.length === 2 && (JE_KROV(nastroj) || !!(NP[nastroj] && NP[nastroj].rad));      // ťahá sa rad po bod pod kurzorom
  const doPriestoru = p => p && (uchop ? uchop.priestor && SC.aktualnyPohlad() === '3d' : NP[nastroj] && NP[nastroj].priestor) ? [p[0], p[1], p === kurzor && kurzorZ != null ? kurzorZ : pracovnaZ()] : p && naStreche() ? bodNaStreche(p) : p, naStreche = () => !!(uchop ? uchop.naStreche : NP[nastroj] && NP[nastroj].naStreche);
  // prvok kladený jedným klikom: číslo určí jeho vzdialenosti k okoliu (mieryKladenia.js), miesto sa podľa nich posunie
  const MK = mieryKladenia(p => miery(S.p.model, p, Z)), mierny = () => !uchop && volba('miery'), kladeny = N => mierny() && N && !N.chyba ? N.prvky.find(p => p.id === N.ids[0]) : null;
  function navrhNP(K) {      // stred = kam podľa čísel patrí, aj keď sa tam (ešte pri rozpísanom čísle) nezmestí
    const daj = X => NP[nastroj].navrh(ctxN(), body, X), N = daj(K); if (!mierny() || !MK.pise()) return N; const p = kladeny(N), {k, a} = p ? {k: K, a: p.a} : MK.zaciatok(), stred = MK.miesto(a, pisane), d = odcitaj(stred, a), N1 = p && Math.hypot(...d) <= 0.5 ? N : daj(plus(k, d)); return N1 && N1.chyba ? {...N1, stred} : N1; }
  const zacniMiery = () => { if (!mierny() || !kurzor) return false; if (MK.pise()) return true; const K = doPriestoru(kurzor), p = kladeny(navrhNP(K)); return !!p && MK.zacni(p, K); };
  function ulozPrvok(N) { if (!N) return false; if (N.chyba) { hlasenie(N.chyba); return true; } if (!N.hotovo) return false;
    S.zmen(m => { if (N.typy) m.typy = N.typy; m.prvky = N.prvky; }); body = N.dalej || []; pisane = ''; MK.zabudni(); if (N.skoncit) { A.nastroj('vyber'); if (N.vyber) A.vyber(N.vyber); } else kresliNahlad(posledny); return true; }
  // prvý bod krovu na hrane: miery k rohu a susedom, číslo určí miesto (zaciatokKrovu.js)
  const ZK = zaciatokKrovu(() => nastroj, () => m3.dreva());
  // celý kus z miesta K (celyKus.js); po prvom kliku cely = {a, b, x, y (px kliku)}: kým kurzor stojí, druhý klik alebo Enter ho položí celý
  let cely = null; const typKrovu = () => typTu(S.p.model, nastroj, moznosti[nastroj], pd().id), celyTu = K => K && !uchop && JE_KROV(nastroj) && !klikom() ? celyKus(S.p.model, typKrovu(), K, pd().id) : null;
  const celyStoji = () => !!cely && body.length === 1 && !!posledny && Math.hypot(posledny.clientX - cely.x, posledny.clientY - cely.y) < STOJI;
  // hrana, na ktorej kus začne, a miesto na nej: miery k susedom a rohu platia, nech je kurzor hocikde nad strechou
  function naZaciatku(K = kurzor) {
    if (uchop || body.length || !JE_KROV(nastroj) || samSmer() || klikom() || !posledny) return null; const c = celyTu(K); if (!c || !c.hrana) return naHrane(); const [P, Q] = c.hrana, d = q => Math.hypot(q[0] - c.a[0], q[1] - c.a[1]), [E, F] = d(P) <= d(Q) ? [P, Q] : [Q, P]; return {E, F, X: c.a, d: d(E), z: c.z};
  }
  const delenie = H => H && H.X && pomocky.rovno.on ? ZK.delenie(H, pomocky.rovno.po) : null;
  const zadaneCislo = () => { if (mierny() && MK.pise()) { if (!ulozPrvok(navrhNP(doPriestoru(kurzor)))) kresliNahlad(posledny); return true; } const f = NP[nastroj] && NP[nastroj].cislo; if (!f || !pisane || !kurzor) return false; const v = cisloZ(pisane); pisane = ''; if (!Number.isFinite(v) || !ulozPrvok(f(ctxN(), body, kurzor, v))) kresliNahlad(posledny); return true; };      // nástroj, ktorému číslo znamená niečo iné ako vzdialenosť kurzora (uhol, odsadenie)
  // kóty náhľadu a vybratého otvoru: [[bod, bod, poloha čiary]…] v štýle kresby
  const kresliKoty = (L, z) => L.forEach(B => objektyKresby({...moznosti.kresba, typ: 'kota', body: B, smer: 'z', ciara: 'plna'}, z, null, {vrch: true, k3d: SC.aktualnyPohlad() === '3d'}).forEach(o => nahlad.add(o)));
  const pracovnaZ = () => uchop ? uchop.z : NP[nastroj] ? (NP[nastroj].vyska ? NP[nastroj].vyska(ctxN()) : pd().z) :      // úchop sa ťahá vo svojej výške (v 3D na korune steny)
    nastroj === 'strecha' ? pd().z + pd().h : JE_KROV(nastroj) ? pd().z + pd().h : pd().z;

  // body a hrany na prichytenie (prichytenie.js) podľa zapnutých druhov; rozpracované body reťaze v pracovnej výške; hrany bez práve upravovaného prvku
  const pamatCielov = new Map(); let konce = null, kusy = null;      // počíta sa raz po zmene modelu / zobrazenia, nie pri každom pohybe myši; konce = viditeľné konce a šírka krovu, kusy = všetko, čo má na ploche hrany
  S.naZmenu(() => { pamatCielov.clear(); konce = kusy = null; }); let pohladPred = Z.st.pohlad, urovenPred = Z.uroven().id; Z.naZmenu(() => { pamatCielov.clear(); kusy = null; if (Z.uroven().id !== urovenPred) { urovenPred = Z.uroven().id; if (body.length || uchop) ukonci(); if (!sediNaUrovni(nastroj, Z.uroven().druh)) A.nastroj('vyber'); const ostane = [...vybrane].filter(Z.naUrovni); if (ostane.length !== vybrane.size) { vybrane.clear(); ostane.forEach(id => vybrane.add(id)); m3.vyber(ostane); ozvi(); } } if (Z.st.pohlad !== pohladPred) { pohladPred = Z.st.pohlad; kresliNahlad(kresli() ? posledny : null); } });      // 2D ↔ 3D: kóty a úchopy sa v každom kreslia inak
  const naKrove = () => uchop ? !!uchop.krov : JE_KROV(nastroj), drevoKrovu = id => { if (!konce) konce = new Map(m3.dreva().map(x => { const M = JE_KROV(x.p.typ) && miestaDreva(x); return [x.p.id, M && {konce: [M.a, M.b], sirka: x.sirka}]; })); return konce.get(id) || {konce: null, sirka: null}; };
  function ciele() {
    const krov = naKrove(), zaciatok = !uchop && !body.length, podl = uchop ? (S.p.model.prvky.find(x => x.id === uchop.id.split(':')[0]) || pd()).pd || pd().id : pd().id, ide = body.length && PREMIESTNI.has(nastroj) && !(moznosti[nastroj] || {}).nechat ? [...vybrane] : [], bez = [uchop && uchop.id, retaz[retaz.length - 1], ...ide], hore = SC.aktualnyPohlad() === '3d', stranou = uchop && uchop.krov && uchop.k === 'stred' ? kolmySmer(uchop.smer) : null, tid = krov && (uchop ? (S.p.model.prvky.find(x => x.id === uchop.id) || {}).tid : [nastroj, moznosti[nastroj].pred, moznosti[nastroj].tid].join()), naCo = K_BETONU[uchop ? (S.p.model.prvky.find(x => x.id === uchop.id) || {}).typ : nastroj] || [], z0 = pdId(podl).z, zk = pracovnaZ(), dno = hore && !krov && zk - z0 > VYSOKO ? (z0 + zk) / 2 : null, kluc = [...bez, hore, krov && podl + zaciatok, stranou, tid, naCo, dno].join(), o = {viditelny: (p, d) => Z.viditelny(p, d), podlazie: pdId, bez: new Set(bez), konce: id => drevoKrovu(id).konce};
    if (!pamatCielov.has(kluc)) pamatCielov.set(kluc, krov ? cieleKrovu(S.p.model.prvky, {...o, pd: pdId(podl).id, zaciatok, stranou, typy: S.p.model.typy, sirka: id => drevoKrovu(id).sirka, krokva: uchop ? null : typTu(S.p.model, nastroj, moznosti[nastroj], pdId(podl).id), tahany: stranou && drevoKrovu(uchop.id).sirka ? {sirka: drevoKrovu(uchop.id).sirka, dlzka: uchop.dlzka, z: uchop.z} : null}) : nadDnom(prichytenie(S.p.model.prvky, {...o, hore, betony: naCo.length ? m3.murivo().filter(t => naCo.includes(t.druh) && t.w.a && Z.viditelny(t.w, t.druh === 'dt' ? 'zaklad' : t.druh)) : []}), dno)); const C = pamatCielov.get(kluc), pri = stranou ? null : priKurzore(new Set(bez.filter(Boolean).map(id => id.split(':')[0])), krov, C.ciary);
    return {body: C.body.concat(body.map(b => [b[0], b[1], b[2] == null ? pracovnaZ() : b[2], 'koncove'])), hrany: C.hrany, kruhy: C.kruhy, pri: pri && dno != null ? (mx, my) => nadDnom(pri(mx, my), dno) : pri};
  }
  // hrany, rohy a kríženia toho, čo je pri kurzore vidno; čo sa práve ťahá alebo presúva, sa samo seba nechytá
  //   pri krove len drevo a to, čo ho nesie – od čoho sa krov kladie (dom, strecha), má v prichytenieKrovu.js
  function priKurzore(bez, krov, ciary) {
    const v2d = SC.aktualnyPohlad() === '2d'; if (!kusy) kusy = kusyNaPloche({dreva: m3.dreva(), telesa: m3.telesa(), murivo: m3.murivo(), prvky: S.p.model.prvky}, {viditelny: Z.viditelny, zPod: id => pdId(id).z, v2d});
    const f = SC.premietac(), K = kusy.filter(k => !bez.has(k.p.id) && (!krov || k.D && !k.stena)), oko = v2d ? null : SC.oko(); return (mx, my) => hranyPriKurzore(K, {f, oko, px: DOSAH, por: krov ? VIDNO : 0, ciary}, mx, my);
  }
  const samSmer = () => !uchop && JE_KROV(nastroj) && PO_JEDNOM.has(moznosti[nastroj].pred), radKrovu = () => !!moznosti[nastroj].rad && !samSmer();      // nárožie a úžľabie: smer dáva strecha, nie orto ani kolmica; radKrovu = po druhom bode sa ťahá rad
  // koniec kusa krovu ide po jeho čiare; keď je kurzor ďalej od nej, kus sa otočí – s orto drží smer a pri kurzore je to napísané
  let drziOrto = false; const otaca = (p, obr, mx, my) => { drziOrto = false; if (!uchop.toci) return false; const t = skalar(odcitaj(p, uchop.pevny), uchop.smer), [x, y] = obr(plus(uchop.pevny, uchop.smer, t)); if (Math.hypot(x - mx, y - my) <= OTOC_PX) return false; drziOrto = pomocky.orto; return !pomocky.orto; };
  const luc3 = ev => SC.aktualnyPohlad() === '3d' ? SC.luc(ev) : null; let kurzorZ = null, vodiace = [], druh = null; const ST = stopa();      // ukázané vodiace čiary [zdroj, bod], druh = značka pri kurzore, ST = chytené body a smery (vodiace.js)
  // prvý bod krovu v 3D: ukazuje sa na strechu – voľný bod je na nej a čo je cez ňu vidno až ďaleko za ňou (druhý odkvap, zadná stena), sa nechytá
  function prvyNaStreche(p) {
    if (uchop || !JE_KROV(nastroj) || SC.aktualnyPohlad() !== '3d') return p; const q = bodNaStreche(p), S0 = zasahStrechy.d; if (S0 == null) return p; const oko = SC.oko(), za = prichytene && Math.hypot(p[0] - oko[0], p[1] - oko[1], (kurzorZ == null ? pracovnaZ() : kurzorZ) - oko[2]) - S0; if (prichytene && za < ZA_STRECHOU) return p;
    prichytene = false; druh = null; vodiace = []; kurzorZ = null; return q;
  }
  // rovnomerné miesto (voľba v paneli krovu) na dosah začiatku kusa: kurzor sa naň posunie
  function naRovnomerne(p) { const H = pomocky.rovno.on && naZaciatku(p), R = delenie(H); if (!R) return p; const px = X => SC.naObrazovku(v3(X, H.z || 0)), [x, y] = px(H.X); let naj = null; for (const M of R.miesta) { const [u, v] = px(M), d = Math.hypot(u - x, v - y); if (d < DOSAH && (!naj || d < naj.d)) naj = {d, M}; } if (!naj) return p; prichytene = true; return plus(p, odcitaj(naj.M, H.X)); }
  function bodKurzora(ev) {
    const z = pracovnaZ(), v = SC.bodNaRovine(ev, z * M); if (volba('volny') || uchop && uchop.otvor) { kurzorZ = null; prichytene = false; vodiace = []; druh = null; return v ? [Math.round(v.x / M), Math.round(v.y / M)] : [0, 0]; } if (!v) return null;      // volny = nástroj si miesto nájde sám (spoj, okno, dvere), body prvkov sa nechytajú
    let p = [v.x / M, v.y / M]; kurzorZ = null; prichytene = false; vodiace = []; druh = null;
    const r = plocha.getBoundingClientRect(), mx = ev.clientX - r.left, my = ev.clientY - r.top, obr = (q, zz = z) => SC.naObrazovku(v3(q, zz));
    const kp = polohaKoty(p); if (kp && pomocky.prichytenie) { const {n, c} = osKoty(kp), X = q => plus(p, n, q - c), blizko = q => { const [x, y] = obr(X(q)); return Math.hypot(x - mx, y - my); };
      const U = uroven(kotyTu(kp.id), kp, pomocky.kotaRoz, blizko, DOSAH); if (U) { p = X(U.c); prichytene = true; if (U.zdroj) { vodiace = [[U.zdroj, p]]; druh = 'vodiace'; } return p; } }
    const a = jeRad() ? null : body.length && NP[nastroj] && NP[nastroj].zaklad ? NP[nastroj].zaklad(body) : body[body.length - 1] || null, chytat = pomocky.prichytenie && !naStreche(), krok = jeKota() || samSmer() ? 0 : krokUhla(pomocky), kolmy = a && !krok && !uchop && JE_KROV(nastroj) && !samSmer() && chytat && pomocky.typy.kolmo ? kolmicaOdHrany(ciele().hrany, a, p, q => { const [x, y] = obr(q); return Math.hypot(x - mx, y - my); }, DOSAH) : null;
    const N = bodPriKurzore(ciele(), {p, a, pomocky, stopa: ST, zdroje: jeRad() ? body.slice(0, -1) : body, krok, kolmy, os: uchop && !otaca(p, obr, mx, my) && uchop.smer, zamok: zamok || zamokKlaves(ev), chytat, kolmoPrv: !uchop && (JE_KROV(nastroj) || nastroj === 'nosnik'), luc: luc3(ev), obr, mx, my}); p = N.p; druh = N.druh; vodiace = N.vod; prichytene = N.chytene; if (N.z != null) kurzorZ = N.z; if (!body.length) p = naRovnomerne(prvyNaStreche(p));
    return p.slice(0, 2).map((v, i) => prichytene ? Math.round(v * 10) / 10 : a && Math.abs(v - a[i]) < 1e-6 ? a[i] : Math.round(v));      // voľne na celé mm; chytený roh a hrana ostanú presné (bok dreva býva na pol milimetra) a rovný kus od nich ide naozaj rovno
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
  // bod podľa napísanej dĺžky (v smere kurzora od posledného bodu)
  // obdĺžnik: prvé číslo = šírka, Tab, druhé = výška (21. 12. používateľ: „zadám jednu, Tab, druhý smer, Enter“); smer podľa kurzora; nenapísaná výška podľa kurzora
  let rozmer1 = null; const volba = k => { const v = NP[nastroj] && NP[nastroj][k]; return typeof v === 'function' ? v(moznosti[nastroj]) : !!v; }, jeObdlznik = () => nastroj === 'obdlznik' || volba('obdlznik') || nastroj === 'strecha' && moznosti.strecha.sposob === 'obdl' || (STENY.has(nastroj) && moznosti[nastroj].tvar === 'obdlznik');      // volba = vlastnosť nástroja prvku (aj podľa jeho nastavenia)
  const rohy = (a, b) => [a.slice(), [b[0], a[1]], b.slice(), [a[0], b[1]]], cisloZ = t => parseFloat(String(t).replace(',', '.'));
  // prvý bod presne na hrane pod kurzorom (23. 12.: pri 20 strechách išla pätina času na pomocné čiary k presnému začiatku)
  const naHrane = () => { if (body.length || uchop || !posledny || !(OD_ROHU.has(nastroj) || JE_KROV(nastroj) && !klikom())) return null; const r = plocha.getBoundingClientRect(), z = pracovnaZ(); return odRohu(ciele().hrany, {obr: (q, zz = z) => SC.naObrazovku(v3(q, zz)), mx: posledny.clientX - r.left, my: posledny.clientY - r.top, px: DOSAH, luc: luc3(posledny), vnutri: !JE_KROV(nastroj)}); };
  // prvý bod na líci: vzdialenosti na obe strany (mieryNaLici.js); druhaStrana = Tab: číslo platí pre vzdialenejšiu
  let druhaStrana = false; const naLici = (cislo = null) => { const H = naHrane(); return H && mieryNaLici(S.p.model.prvky.filter(p => p.typ === 'stena' && pdId(p.pd) === pd()), H, {cislo, druha: druhaStrana, dosah: druh === 'hrany' ? naMm(DOSAH, [...H.X, pracovnaZ()]) : 0}); };      // stred len keď sa kurzor chytil tejto hrany – roh má prednosť a mimo nej (obrys domu) sa bod nehýbe
  // prvý bod voľne v miestnosti a koniec steny, nosníka, voľného základu či venca: vzdialenosti a číslo (cislaBodu.js)
  const CB = (([o, c]) => cislaBodu(K => o(S.p.model, pd().id, K, vidno, medziCim()), (K, v) => c(S.p.model, pd().id, K, v, vidno, medziCim())))([okoloBodu, vCeste]), vidno = (q, d) => Z.viditelny(q, d), medziCim = () => nastroj === 'zaklad' ? 'patka' : 'stlp';
  const odBodu = () => !uchop && !!kurzor && (STENY.has(nastroj) || volba('usek') && !volba('volny')), volnyBod = () => odBodu() && !body.length && (CB.prvy.pise() || (!prichytene || druh === 'vodiace') && !naHrane()), koniec = () => odBodu() && !volba('priestor') && body.length && !jeObdlznik() && !jeRad() ? body[body.length - 1] : null;
  const napisanyBod = () => (pisane || CB.prvy.pise()) && bodZoCisla(), desatiny = q => q && q.map(v => Math.round(v * 10) / 10);
  function bodZoCisla() {
    if (CB.prvy.pise()) return kurzor && desatiny(CB.prvy.miesto(kurzor.slice(0, 2), pisane)); if (koniec()) return desatiny(CB.dalsi.miesto(koniec(), kurzor, cisloZ(pisane)));
    const a = body[body.length - 1]; if (!a) { const v = cisloZ(pisane); if (ZK.pise()) { const X = ZK.miesto(v); return X && X.map(Math.round); } const N = v >= 0 && naLici(v); return N ? N.X.map(Math.round) : null; } if (!kurzor) return null;
    if (jeRad()) { const L = cisloZ(pisane); return L > 0 ? bodRadu(body, kurzor, L) : null; }      // dĺžka radu
    if (jeObdlznik()) { const dx = kurzor[0] - a[0], dy = kurzor[1] - a[1], w = rozmer1 != null ? rozmer1 : cisloZ(pisane), v = rozmer1 != null && pisane ? cisloZ(pisane) : Math.abs(dy);
      return w > 0 && v > 0 ? [Math.round(a[0] + (dx < 0 ? -w : w)), Math.round(a[1] + (dy < 0 ? -v : v))] : null; }
    const L = cisloZ(pisane); if (!(L > 0)) return null; const dx = kurzor[0] - a[0], dy = kurzor[1] - a[1], l = Math.hypot(dx, dy) || 1; return [Math.round(a[0] + dx / l * L), Math.round(a[1] + dy / l * L)]; }

  // tabuľka ide na opačnú stranu, než sú kóty (Dole, Vpravo), aby ich nezakryla
  function tipMimo(ev, koty) { const r = plocha.getBoundingClientRect(); if (koty === 'Dole') tip.style.top = Math.max(8, ev.clientY - r.top - tip.offsetHeight - 14) + 'px'; else if (koty === 'Vpravo') tip.style.left = Math.max(8, ev.clientX - r.left - tip.offsetWidth - 16) + 'px'; }
  function ukazTip(ev) { const r = plocha.getBoundingClientRect(); tip.style.left = (ev.clientX - r.left + 16) + 'px'; tip.style.top = (ev.clientY - r.top + 14) + 'px'; tip.hidden = false; }
  function kresliNahlad(ev) {
    nahlad.children.forEach(o => o.geometry && o.geometry.dispose()); nahlad.clear(); tip.hidden = true; PR.obnov(); SU.obnov();
    if (!kresli()) { m3.docasne(null); SU.nahlad(); kresliUchopy(); SC.kresli(); return; }
    if (NS.otvorene()) { const s = NS.prvok(); m3.docasne([...S.p.model.prvky, s], [s.id]); NS.obnov(); SC.kresli(); return; }
    const z = pracovnaZ(), K = doPriestoru(kurzor), P = body.concat(K ? [K] : []), plna = srafaPodKurzorom();      // plna = šrafa celej plochy pod kurzorom; pri písaní čísla ostane náhľad pri kurzore – zmení sa až po Enter (21. 12. používateľ)
    if (P.length && !uchop) nahlad.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints(body.map(b => vb(b, z))), bodyM));      // (aj bod, odkiaľ sa posúva)
    // kreslená čiara: pri stene bordová (ako čiara líca vybratej steny) dole aj na vrchu steny – vidno ju v 2D aj 3D
    if (P.length > 1 && !uchop && STENY.has(nastroj)) for (const zz of [z, z + stenaV()]) nahlad.add(lomena((jeObdlznik() && K ? rohy(body[0], K) : P).map(b => v3(b, zz)), UCHOP.lic, 999, jeObdlznik()));
    else if (!uchop && jeKota() && (retazKot.length || body.length === 2)) { /* celá kóta je v náhľade modelu (nižšie) */ }
    else if (!uchop && JE_KRESBA(nastroj)) { const t = plna || (PT.otvorene() ? tvarKresby(nastroj, body.slice(0, -1), body[body.length - 1], PT.text() || 'Text') : tvarKresby(nastroj, body, K)); if (t) objektyKresby(doplnKresbu(t), z, null, {vrch: naVrchu(t), k3d: SC.aktualnyPohlad() === '3d'}).forEach(o => nahlad.add(o)); }      // náhľad v skutočnom štýle
    else if (P.length > 1 && !uchop && nastroj === 'strecha' && jeObdlznik()) nahlad.add(lomena(rohy(P[0], P[1]).map(b => v3(b, z)), ciary, 0, true));
    else if (P.length > 1 && !uchop && !JE_KROV(nastroj) && !volba('bezCiary')) nahlad.add(lomena(P.map(b => vb(b, z)), NP[nastroj] && NP[nastroj].vod ? vodM : NP[nastroj] && NP[nastroj].priestor ? ciaryHore : ciary, NP[nastroj] && NP[nastroj].priestor ? 999 : 0));
    if ((nastroj === 'strecha' || volba('obrys')) && P.length > 2) nahlad.add(lomena([P[P.length - 1], P[0]].map(b => vb(b, z)), vodM));      // strana, ktorá obrys uzavrie
    let popis = plna ? cisloM2(plna) : null, otvor = null;      // otvor = vkladané okno alebo dvere, prvý bod na líci steny: vzdialenosti na obe strany
    if (uchop && K) { const N = napoj(navrhUchopu(K, null), kurzor); m3.docasne(N, [uchop.id]); if (uchop.otvor) kresliKoty(kotyUchopu(S.p.model, uchop, N, kurzor), uchop.z); const q = (uchop.bok || uchop.k === 'bod' || uchop.k === 'stred') && N.find(x => x.id === uchop.id); if (q && maOkolie(q.typ)) kresliKoty(miery({...S.p.model, prvky: N}, q, Z).map(x => [x.A, x.B, x.A]), uchop.z); kresliLice(N, new Set([...vybrane, uchop.id])); popis = popisNavrhu(S.p.model.prvky, uchop, N, uchop.krov ? (V => ({x: V.find(q => q.p.id === uchop.id), K: kurzor, m: S.p.model, V}))(m3.krov()) : undefined); if (drziOrto) popis += ' · orto drží smer (F8)'; if (maSusednu(S.p.model.prvky, uchop)) popis += sama ? ' · samostatne (Tab)' : ' · so susednou (Tab)'; const zla = uchop.strecha && N.filter(x => x.id === uchop.id).map(x => plochyStrechy(x, 0).chyba).find(Boolean); if (zla) popis += ' · ' + zla; else if (zanikne(N)) popis += ' · krov: ' + zanikne(N) + ' ks zmizne'; }
    else if (jeKota() && K && (retazKot.length || body.length === 2)) { const N = navrhKoty(K); m3.docasne(N && N.prvky);
      if (N) { const p = N.prvky.find(x => x.id === N.id), {u} = osKoty(p), [a, b] = p.body; popis = cisloMm(retazKot.length ? Math.abs(skalar(odcitaj(b, a), u)) : odstup(p)) + ' mm'; } }      // pri polohe odstup čiary od bodu, v reťazi hodnota kóty
    else if (STENY.has(nastroj) && body.length && K) { const N = nahladStien(K); m3.docasne(N && N.prvky, N && N.ids, N && N.typy); }
    else if (NP[nastroj] && K) { const N = navrhNP(K), p = kladeny(N); if (p) for (const q of miery(S.p.model, p, Z)) if (q.A) kresliKoty([[q.A, q.B, q.A]], q.z == null ? z : q.z); m3.docasne(N && !N.chyba && N.prvky || null, N && N.ids || [], N && N.typy); m3.nad(N && N.nad || null, N && N.nahlad || null); popis = N && (N.chyba || N.popis); if (N && N.koty) kresliKoty(N.koty, z); if (N && N.useky) kresliUseky(N.useky, N.miery[0].v, z); if (N && N.miery) otvor = N; if (N && N.ciary) for (const L of N.ciary) nahlad.add(lomena(L.map(b => vb(b, z)), UCHOP.lic, 999)); }
    else if (K && klikom()) { const N = navrhKlikom(S.p.model, nastroj, bodNaStreche(K), moznosti[nastroj], {pd: pd().id, hl: Z.hladina().id}); m3.docasne(N.chyba ? null : N.prvky, N.chyba ? [] : [N.id], N.typy); popis = N.chyba || N.popis; }
    else if (JE_KROV(nastroj) && body.length && K) { const N = celyStoji() ? novyKrov(cely.b, [cely.a], true) : novyKrov(K); m3.docasne(N.prvky, N.ids, N.typy); popis = N.popis(m3.krov()); }
    else { m3.docasne(null); const dom = obrysPodKurzorom(); if (dom) { nahlad.add(lomena(dom.map(b => v3(b, z)), UCHOP.lic, 999, true)); popis = 'celý dom'; } }
    if (K && !popis) kresliCely(K, z);
    const Hz = K && !popis && naZaciatku() || ZK.pise() && {}, X = Hz && pisane && ZK.miesto(cisloZ(pisane)), Rz = !pisane && delenie(Hz); if (Rz) kresliMiesta(Rz.miesta, Hz); if (Hz) { kresliKoty(X || Hz.X ? ZK.miery(Hz).filter(q => q.id).map(q => [q.O, X || Hz.X, plus(X || Hz.X, q.von, naMm(26))]) : [], z); if (X) nahlad.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints([v3(X, z)]), bodyM)); }
    const H = !Hz && K && !popis && naLici(pisane ? cisloZ(pisane) : null); if (H) { otvor = H; popis = 'od rohu'; const zh = H.z == null ? z : H.z; kresliKoty(H.miery.filter(q => q.d > 1).map(q => [q.A, q.B, plus(q.B, H.von, naMm(26, [...q.B, zh]))]), zh); if (pisane) nahlad.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints([v3(H.X, zh)]), bodyM)); }      // kóty sú pri hrane, na ktorú kurzor ukazuje (v 3D aj hore na stene)
    // voľný prvý bod: vzdialenosti k stenám; koniec steny a nosníka: dĺžka a koľko ostáva po stenu v ceste
    const voBode = !Hz && !H && K && !popis && volnyBod(), zadany = voBode && CB.prvy.pise(), od = K && koniec(), Rk = zadany ? CB.prvy.riadky(K, pisane) : od ? CB.dalsi.riadky(od, K, pisane) : null, X1 = zadany ? bodZoCisla() : K; if (voBode) for (const q of okoloBodu(S.p.model, pd().id, X1, vidno, medziCim())) kresliKoty([[q.A, q.B, q.A]], z); if (zadany) { popis = 'od stien'; nahlad.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints([v3(X1, z)]), bodyM)); }
    const N1 = od && Rk && !pisane && (CB.dalsi.miery(od, K) || {}).N; if (N1 && N1.d > 1) kresliKoty([[N1.A, N1.B, N1.A]], z);
    if (K && druh && !pisane && !plna) nahlad.add(Object.assign(new THREE.Points(new THREE.BufferGeometry().setFromPoints([vb(K, kurzorZ == null ? z : kurzorZ)]), ZNACKY[druh]), {renderOrder: 1002}));      // značka prichytenia na mieste, ktorého sa kurzor chytil (v 3D aj v jeho výške)
    if (K && !pisane) for (const [Q, X] of vodiace) nahlad.add(lomena([v3(Q, z), v3(X, z)], vodM, 998));
    if (ev && K && (body.length || pisane || popis)) { const a = body[body.length - 1]; tip.textContent = (pisane || rozmer1 != null) ? (rozmer1 != null ? cisloMm(rozmer1) + ' × ' + (pisane || '…') : pisane) + (NP[nastroj] && NP[nastroj].jednotka || ' mm') : popis || (jeObdlznik() ? cisloMm(Math.abs(K[0] - a[0])) + ' × ' + cisloMm(Math.abs(K[1] - a[1])) : cisloMm(Math.hypot(K[0] - a[0], K[1] - a[1]))) + ' mm'; ukazTip(ev); }
    const Np = MK.pise() && K && navrhNP(K), stred = Np && (Np.stred || (kladeny(Np) || {}).a); tip.classList.toggle('rz-presne', !!(stred || Hz || otvor || Rk)); if (stred) vymen(tip, MK.riadky(stred, pisane, Np.chyba)); else if (Rk) vymen(tip, Rk); else if (otvor) { vymen(tip, riadkyMier(otvor.miery.map(q => ({...q, ...naObrazovke(q.B, q.v, z)})), pisane, otvor.pri)); if (ev) tipMimo(ev, naObrazovke(otvor.miery[0].B, otvor.von, z).meno); } else if (Hz && ev) { vymen(tip, ZK.riadky(Hz, pisane, X, Rz)); ukazTip(ev); }
    SC.kresli();
  }
  // tenká čiara celého kusa pred prvým klikom; kde už taký kus je, nič
  function kresliCely(K, z) { const c = !pisane && !body.length && celyTu(K); if (!c || uzTam(S.p.model, typKrovu(), {...c, pd: pd().id})) return; const N = novyKrov(c.b, [c.a], true), p = N.prvky.find(q => q.id === N.ids[0]); if (!p) return; const B = poStreche(S.p.model, p.a, plus(p.b, jednotkovy(odcitaj(p.b, p.a)), p.za || 0), pd().id, z); if (B.length > 1) nahlad.add(lomena(B.map(q => v3(q, q[2])), celyM, 998)); }
  // rovnomerné miesta v medzere: krížik na hrane, rovnaký ako v reze; úseky steny: krížik v strede úseku, čiarka na delení
  const krizik = (X, ramena, z) => { for (const [v, px] of ramena) { const o = naMm(px, [...X, z]); nahlad.add(lomena([v3(plus(X, v, -o), z), v3(plus(X, v, o), z)], UCHOP.miesto, 1001)); } };
  function kresliMiesta(M, {E, F, z}) { const w = jednotkovy(odcitaj(F, E)); for (const X of M) krizik(X, [[kolmySmer(w), 8], [w, 5]], z || 0); }
  function kresliUseky(U, u, z) { for (const {X, co} of U) krizik(X, co === 'delenie' ? [[kolmySmer(u), 12]] : [[kolmySmer(u), 6], [u, 6]], z); }
  // ktorým smerom na obrazovke ide smer v z bodu B (na stenu sa v 3D dá pozerať z oboch strán) → {meno, poradie (zľava, zhora)}
  const naObrazovke = (B, v, z) => { const [p, q] = [B, plus(B, v, 1000)].map(b => SC.naObrazovku(v3(b, z))), x = q[0] - p[0], y = q[1] - p[1], v1 = Math.abs(x) >= Math.abs(y); return {meno: v1 ? x < 0 ? 'Vľavo' : 'Vpravo' : y < 0 ? 'Hore' : 'Dole', poradie: v1 ? x : y}; };
  function ukonci() { MK.zabudni(); CB.prvy.zabudni(); CB.dalsi.zabudni(); ZK.zabudni(); zavriVstup(); NS.zavri(); kroky = []; body = []; retaz = []; zaciatok = null; vodiace = []; rozmer1 = null; uchop = null; sama = false; retazKot = []; smerRucne = null; pisane = ''; cely = null; if (JE_KROV(nastroj) && kurzor && posledny) kurzor = bodKurzora(posledny); kresliNahlad(posledny); }      // ďalší kus krovu začína odznova: prvý bod sa chytá inak ako druhý

  // koniec steny pustený na roh líca (alebo koniec osi) voľného konca inej steny = roh L aj pri ťahaní úchopu (21. 12. používateľ: „pri opätovnom spájaní sa to nespojilo“)
  function napoj(N, bod) {
    if (bod && uchop && !uchop.pom && !uchop.strecha && !uchop.kresba && !uchop.krov && (uchop.k === 'a' || uchop.k === 'b')) { const w = N.find(x => x.id === uchop.id && x.typ === 'stena'); if (w) napojNaRoh(N, w, uchop.k, bod); }
    if (uchop) dosadRohy(N);      // nový roh drevených stien: kto ide cez roh, ostane tak aj pri ďalšej zmene dĺžky
    return N;
  }
  const stratilTvar = N => { m3.docasne(N, [uchop.id]); const [x, y] = [m3.krov(), m3.dreva()].map(V => V.find(q => q.p.id === uchop.id)); return x && x.chyba && !(y && y.chyba) && x.chyba; };      // prvok krovu mal tvar a po úprave by ho nemal → prečo
  const prvkyUchopu = () => uchop.novy != null ? vlozRoh(S.p.model.prvky, uchop.id, uchop.novy, uchop.bod) : S.p.model.prvky;      // nový roh na hrane: do modelu príde, až keď sa položí
  const navrhUchopu = (K, L) => uchop.otvor ? navrhOtvoru(S.p.model, uchop, K, L, {krok: moznosti[najdiOtvor(S.p.model.prvky, uchop.id).o.d].krok, stred: naMm(DOSAH, [...uchop.bod, uchop.z])}) : uchop.strecha && uchop.k[0] === 'p' ? navrhPresahu(S.p.model, uchop, K, L) : (N => uchop.strecha ? soStrechou(S.p.model, N) : N)(navrh(prvkyUchopu(), uchop, K, L, sama, S.p.model)), zanikne = N => uchop.strecha ? S.p.model.prvky.length - N.length : 0;      // krov ide so strechou už v náhľade
  // krok späť počas príkazu (Ctrl + Z): vráti posledný bod; bol ním uložený prvok (stena reťaze, kóta), vráti aj ten a kreslí sa ďalej z predošlého bodu
  let kroky = [], zmien = 0; S.naZmenu(() => { zmien++; });
  function pridajBod(p) { CB.prvy.zabudni(); CB.dalsi.zabudni(); const pred = {body: body.slice(), retaz: retaz.slice(), retazKot: retazKot.slice(), zaciatok}, n = zmien; polozBod(p); if (!body.length) kroky = []; else if (zmien > n || body.length !== pred.body.length) kroky.push({...pred, ulozene: zmien - n}); }
  function krokSpat() { const k = nastroj !== 'vyber' && !uchop && !PT.otvorene() && !NS.otvorene() && kroky.pop(); if (!k) return false; for (let i = 0; i < k.ulozene; i++) S.spat(); ({body, retaz, retazKot, zaciatok} = k); cely = null; pisane = ''; rozmer1 = null; kresliNahlad(posledny); return true; }
  function polozBod(p) {
    if (uchop) {      // napísané číslo: dĺžka steny / veľkosť posunu
      const L = pisane ? parseFloat(pisane.replace(',', '.')) || null : null, N = napoj(navrhUchopu(doPriestoru(L ? kurzor : p), L), L ? null : p);
      const zla = uchop.strecha ? N.filter(x => x.id === uchop.id).map(x => plochyStrechy(x, 0).chyba).find(Boolean) : uchop.krov ? stratilTvar(N) : N.some(x => x.id === uchop.id && UI.has(x.typ) && Array.isArray(x.body) && krizi(x.body)) && 'Obrys by sa krížil sám so sebou.';      // neplatná strecha ani doska (obrys cez seba) ani väzník, ktorý by už nemal tvar, sa neuloží
      if (zla) { hlasenie(zla); return ukonci(); }
      const n = zanikne(N); if (JSON.stringify(N) !== JSON.stringify(S.p.model.prvky)) S.zmen(m => { m.prvky = N; }, true); ukonci(); if (n) A.zaniklo(n); return; }      // koniec, ktorý sa nepohol, nie je krok späť
    if (STENY.has(nastroj) && jeObdlznik() && body.length) { const N = navrhObdlznika(ctxStien(), p); if (!N) return; ulozSteny(N); return ukonci(); }
    if (STENY.has(nastroj)) {
      if (body.length && Math.hypot(p[0] - body[body.length - 1][0], p[1] - body[body.length - 1][1]) < 1) return;
      const zavri = body.length > 2 && p[0] === body[0][0] && p[1] === body[0][1]; if (!zavri && spatPoRetazi(body, p)) return;
      if (body.length) { const N = navrhSteny(ctxStien(), p, {zavri}); ulozSteny(N); retaz.push(N.novy); zaciatok = N.zac; }
      if (zavri) return ukonci();      // uzavretá reťaz
      body.push(p);
    } else if (NP[nastroj] && NP[nastroj].klik) { body = NP[nastroj].klik(ctxN(), body, p);
    } else if (NP[nastroj]) { const q = doPriestoru(p), n = body.length; if (n && [0, 1, 2].every(i => body[n - 1][i] === q[i])) return;      // druhý klik na ten istý bod nič nerobí
      const N = navrhNP(q); if (ulozPrvok(N) || N && N.caka) return; body.push(N && N.bod || q); if (N && N.pisat) return PT.otvor('');
    } else if (klikom()) { const N = navrhKlikom(S.p.model, nastroj, bodNaStreche(p), moznosti[nastroj], {pd: pd().id, hl: Z.hladina().id}); if (N.chyba) hlasenie(N.chyba); else { S.zmen(m => { m.typy = N.typy; m.prvky = N.prvky; }); }
    } else if (JE_KROV(nastroj)) {      // čiara väzby (2 body) = jeden kus; so zapnutou voľbou Rad potom ešte rad po bod p (23. 12. používateľ na rad po dvoch klikoch: „toto je tiež neintuitívne… pri nárožnom väzníku je to aj zbytočne“)
      if (celyStoji()) return ulozCely(); if (body.length === 2) return ulozKrov(p); const c = !body.length && celyTu(p); cely = c && posledny && !uzTam(S.p.model, typKrovu(), {...c, pd: pd().id}) ? {a: c.a, b: c.b, x: posledny.clientX, y: posledny.clientY} : null;
      if (body.length && Math.hypot(p[0] - body[0][0], p[1] - body[0][1]) < 1) return;
      if (body.length) { const N = novyKrov(p), zla = N.chyba(); if (zla) { hlasenie(zla); body = []; pisane = ''; return kresliNahlad(posledny); } if (!radKrovu()) return ulozKrov(p); p = N.b; }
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
      if (jeObdlznik() && body.length) { if ([0, 1].some(i => Math.abs(p[i] - body[0][i]) < 1)) return; body = rohy(body[0], p); return dokonciStrechu(); }
      if (body.length >= 3 && p[0] === body[0][0] && p[1] === body[0][1]) return dokonciStrechu();
      if (!body.some(b => b[0] === p[0] && b[1] === p[1])) body.push(p);
    }
    pisane = ''; ZK.zabudni(); kresliNahlad(posledny);
  }
  // steny (murované aj drevené): návrh počíta kreslenieStien.js
  const ctxStien = () => ({m: S.p.model, o: stenaO(), typ: nastroj === 'dstena' ? typSteny(S.p.model.typy, stenaO().tid) : null, v: stenaV(), pd: pd().id, hl: Z.hladina().id, body, retaz, zaciatok}), ulozSteny = N => S.zmen(m => { if (N.typy) m.typy = N.typy; m.prvky = N.prvky; });
  const nahladStien = K => jeObdlznik() ? navrhObdlznika(ctxStien(), K) : navrhSteny(ctxStien(), K, {nahlad: true});
  // panel, nárožná a úžľabná krokva: stačí ukázať miesto; v 3D je to bod na strešnej rovine pod kurzorom, nie na pracovnej rovine pod ňou
  const klikom = () => JE_KROV(nastroj) && jednymKlikom(S.p.model, nastroj, moznosti[nastroj], pd().id);
  let zasahStrechy = {ev: null, q: null, d: null}; const bodNaStreche = K => { if (SC.aktualnyPohlad() !== '3d' || nastroj === 'panel' || !posledny) return K; if (zasahStrechy.ev !== posledny) { const x = SC.zasahy(posledny, m3.objekty()).find(q => q.object.userData.strecha); zasahStrechy = {ev: posledny, q: x ? [x.point.x / M, x.point.y / M] : null, d: x ? x.distance / M : null}; } return zasahStrechy.q || K; };      // lúč raz na pohyb kurzora
  const novyKrov = (K, B = body, naraz = false) => navrhKrovu(nastroj, S.p.model, B, K, naraz ? {...moznosti[nastroj], cely: true} : moznosti[nastroj], {pd: pd().id, hl: Z.hladina().id});
  function ulozCely() { const N = novyKrov(cely.b, [cely.a], true); if (radKrovu()) { body = [cely.a, N.b]; cely = null; return kresliNahlad(posledny); } const zla = N.chyba(); if (zla) hlasenie(zla); else S.zmen(m => { m.typy = N.typy; m.prvky = N.platne(); }); ukonci(); }
  function ulozKrov(K) { const N = novyKrov(K); S.zmen(m => { m.typy = N.typy; m.prvky = N.platne(); }); ukonci(); }
  S.naZmenu(() => zapamatajKrov(S.p.model, moznosti));
  // čiara (aspoň 2 body; zavreta = klik na prvý bod), šrafa (aspoň 3 body), ostatné z bodov a posledného bodu K – štýl z nastavení kresby
  const doplnKresbu = t => { Object.assign(t, moznosti.kresba, t.typ === 'srafa' ? moznosti.srafa : {}, t.typ === 'vyska' ? {v: pd().z} : {}, SC.aktualnyPohlad() === '3d' ? {v3d: true} : {ur: Z.ur()}); delete t.tvar; if (t.vypln && !jeUzavreta(t)) delete t.vypln; return t; };      // výšková kóta = úroveň podlažia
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
  // vzdialenosti vybratého prvku k okoliu a nové kusy vedľa neho (susedia.js, okolieVybrateho.js); ponúknutá vzdialenosť = taká, akú má na druhej strane, inak rozostup radu
  const SU = susediaNaPloche(plocha, {S, m3, O: okolieVybrateho({S, Z, m3, stredny: UP.stredny}), vybrany: () => { const id = vybrane.size === 1 && nastroj === 'vyber' && !uchop ? [...vybrane][0] : null, p = id && S.p.model.prvky.find(q => q.id === id); return p && (JE_KROV(p.typ) || maOkolie(p.typ)) && Z.vybratelny(p, druhPrvku(p)) ? id : null; }, naObrazovku: q => SC.naObrazovku(v3(q, q[2])), vyber: ids => A.vyber(ids),
    predvolena: (id, druha, q) => { const p = S.p.model.prvky.find(x => x.id === id); if (druha && druha.id && S.p.model.prvky.some(x => x.id === druha.id && x.typ === p.typ)) return druha.d; if (!JE_KROV(p.typ)) return q.d / 2; const roz = moznosti[p.typ] && rozTu(moznosti[p.typ], predpona(p.tid)); return [].concat(roz)[0] || PREDVOLENE.vaznik.roz; }});
  const bezUmiestnenia = SC.naKreslenie(() => { PT.umiestni(); PR.umiestni(); SU.umiestni(); });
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
    for (const [P, Q] of SU.ciary()) nahlad.add(Object.assign(lomena([v3(P, P[2]), v3(Q, Q[2])], vodM), {renderOrder: 998}));
    const U = UP.kresli(); if (U.length) { kresliLice(S.p.model.prvky, vybrane); nahlad.add(...U); }
  }
  // kurzor nad plochou vo Výbere: nad úchopom ho zvýrazní, nad prvkom zvýraznený obrys
  function nadPlochou(ev) {
    const u = UP.pod(ev), zmena = UP.nad(u);
    const q = u ? null : spojPod(ev), id = u || q ? null : prvokPod(ev); m3.nad(u ? null : q ? [q.kl, ...SP.dreva(q)] : id && celok(id)); if (zmena) kresliNahlad(null); tip.hidden = !q; if (q) { tip.textContent = SP.popis(q.kl); ukazTip(ev); }      // nitkový kríž ostáva aj nad úchopom (21. 12. používateľ)
  }

  const pise = () => PT.otvorene() || NS.otvorene();      // otvorené políčko textu alebo pás strechy
  SC.naPohyb(ev => { posledny = ev; KL.pohyb(ev); if (pise()) return; if (!kresli()) return nadPlochou(ev); kurzor = bodKurzora(ev); kresliNahlad(ev); });
  // rýchle kreslenie (23. 12. používateľ: „diagnostika na rýchle kreslenie prvkov“): v pôdoryse platí bod už stlačením (rozpísané pole vpravo sa najprv uloží); úchop sa dá aj potiahnuť so stlačeným tlačidlom
  SC.naStlacenie(ev => { if (pise()) return null; if (kresli() && SC.aktualnyPohlad() === '2d') { if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur(); return 'hned'; }
    return nastroj === 'vyber' && !uchop && !ev.shiftKey && !ev.ctrlKey && !ev.metaKey && UP.pod(ev) ? 'tahaj' : null; });
  SC.naTahanie((st, ev) => { if (st === 'zaciatok') { const u = UP.pod(ev); if (u) vezmiUchop(u, ev); } else if (uchop) { if (st === 'zrus') return ukonci(); const p = bodKurzora(ev); if (p) { kurzor = p; pridajBod(p); } } });
  function zmazBod(u) { const P = JSON.parse(JSON.stringify(S.p.model.prvky)); if (!zmazRoh(P, u)) return false; S.zmen(m => { m.prvky = P; }); return true; }
  function vezmiUchop(u, ev) { uchop = u; sama = false; UP.nad(null); m3.nad(null); body = [u.pevny.slice()]; kurzor = u.bod.slice(); kresliNahlad(ev); }
  const klikPlochy = ev => {
    posledny = ev; const pred = kliky; kliky = [null, null];      // dvojklik platí, len keď oba kliky patrili výberu (nie značke spoja, šípke ani práve skončenému nástroju)
    if (PT.otvorene()) return PT.potvrd(); if (NS.otvorene()) return NS.uloz();
    // Shift + klik = len výber (odobrať), úchop sa nechytá
    if (nastroj === 'vyber' && !uchop && !ev.shiftKey) { const u = UP.pod(ev); if (u) { kliky = pred; return vezmiUchop(u, ev); } const r = SR.pod(ev); if (r) return S.zmen(M => prehodRoh(M.prvky, r)); }      // úchop má prednosť pred šípkou
    if (nastroj === 'vyber' && !uchop) { const q = spojPod(ev); if (q && SP.prepni(q.kl)) return; if (q && !q.kod) { A.vyber([]); return SP.nastav({miesto: q.miesto}); } if (SP.st.miesto) SP.nastav({miesto: null}); const id = q ? q.id : prvokPod(ev); kliky = [pred[1], id];      // bledá značka = vynechať, krúžok = miesto bez spoja
      // klik = len tento prvok, Shift + klik = pridať / odobrať (21. 12. používateľ); na celom vybratom venci = len jeho časť
      if (id) { const C = celok(id), L = !ev.shiftKey && C.length > 1 && vybrane.size === C.length && C.every(x => vybrane.has(x)) ? [id] : C; if (ev.shiftKey && vybrane.has(id)) L.forEach(x => vybrane.delete(x)); else { if (!ev.shiftKey) vybrane.clear(); L.forEach(x => vybrane.add(x)); } } else if (!ev.shiftKey) vybrane.clear(); m3.vyber([...vybrane]); ozvi(); kresliNahlad(null); return; }
    const p = bodKurzora(ev); if (p) { kurzor = p; const N = !ZK.pise() && naLici(pisane ? cisloZ(pisane) : null); pridajBod((ZK.pise() || CB.prvy.pise() || pisane && koniec()) && bodZoCisla() || N && (pisane || N.pri) && N.X.map(Math.round) || p); }
  };
  SC.naKlik(klikPlochy);
  // dvojklik na prvok = všetky rovnaké prvky (rovnakePrvky.js)
  // (dvojklik podľa systému; platí prvok z prvého kliku – druhý klik mohol vybrať pomúrnicu alebo chytiť úchop)
  let kliky = [null, null];
  const dvojklik = ev => { if (ev.button !== 0 || ev.shiftKey || nastroj !== 'vyber') return; const id = uchop ? kliky[1] : kliky[0]; if (!id) return;
    if (uchop) ukonci(); const T = S.p.model.prvky.find(p => p.id === id); if (T && (T.typ === 'text' || T.typ === 'popis')) { kliky = [null, null]; upravovany = id; return PT.otvor(T.t); }
    if (T && (JE_KROV(T.typ) && T.typ !== 'panel' || druhPrvku(T) === 'dstena')) { kliky = [null, null]; return naRez(id); }      // väzník, väzba, väznica aj drevená stena: dvojklik = rez (pohľad na stenu); text a popis: dvojklik = písať
    if (T && UI.has(T.typ) && UI.get(T.typ).dvojklik) { kliky = [null, null]; return UI.get(T.typ).dvojklik({...ctxN(), K: A, naRez}, T); }
    vybrane.clear(); rovnakePrvky(S.p.model.prvky, id, Z.vybratelny).forEach(x => vybrane.add(x)); kliky = [null, null]; m3.vyber([...vybrane]); ozvi(); kresliNahlad(null); };
  plocha.addEventListener('dblclick', dvojklik);
  SC.naDvojtuk(ev => { if (kresli()) { klikPlochy(ev); return true; } const id = kliky[1]; if (id) { kliky = [id, id]; dvojklik({button: 0, shiftKey: false}); } return !!id; });      // tablet: dvojité ťuknutie na prvok = dvojklik, pri kreslení dva body
  const priblizenie = () => { if (!kresli()) tip.hidden = true; }; plocha.addEventListener('wheel', priblizenie, {passive: true});      // popis značky pod kurzorom: obraz sa pohol, kurzor nie
  // Enter so Skratkou „pravé = Enter“ (aj klávesa): napísané číslo = bod; inak strecha hotová (aspoň 3 body) a príkaz skončí – aj počas ťahania steny (rozkreslený úsek sa zahodí)
  // koniec reťaze stien na rohu líca inej steny = roh L
  function koniecSteny() {
    if (!STENY.has(nastroj) || !retaz.length) return;
    const P = JSON.parse(JSON.stringify(S.p.model.prvky)), w = P.find(x => x.id === retaz[retaz.length - 1]);
    if (w && napojNaRoh(P, w, 'b', body[body.length - 1])) { dosadRohy(P, [w.id]); S.zmen(m => { m.prvky = P; }); }
  }
  const enterPrvku = () => !!NP[nastroj].enter && kurzor && (N => N === true || ulozPrvok(N))(NP[nastroj].enter(ctxN(), body, doPriestoru(kurzor)));      // Enter bez čísla pri ďalších druhoch prvkov
  function enterUkonci() { if (NS.otvorene()) return NS.uloz(); if (zadaneCislo()) return; const p = napisanyBod(); if (p) { pridajBod(p); return; } if (uchop) return ukonci(); if (nastroj === 'strecha' && body.length >= 3) return dokonciStrechu(); if (celyStoji()) return ulozCely(); if (JE_KROV(nastroj) && body.length) return body.length === 2 ? ulozKrov(body[0]) : ukonci(); if (NP[nastroj] && NP[nastroj].klik && enterPrvku()) return; if (NP[nastroj] && body.length) return enterPrvku() || ukonci(); if ((nastroj === 'ciara' && body.length >= 2) || (nastroj === 'srafa' && body.length >= 3)) dokonciKresbu(); A.nastroj('vyber'); }
  // okno ako klik: bez Shiftu nový výber, so Shiftom pridá k výberu (21. 12. používateľ); v režime Spoje berie značky
  const okno = vyberoveOkno({SC, plocha, moze: () => nastroj === 'vyber' && !uchop, vyber(R, dotyk, ev) {
    if (!ev.shiftKey) vybrane.clear(); for (const id of SP.st.zapnute ? znackyVOkne(znackyNaPloche(SP, Z), SC, R).map(q => q.id).filter(Boolean) : prvkyVOkne(R, dotyk)) vybrane.add(id);
    m3.vyber([...vybrane]); ozvi(); kresliNahlad(null); }});
  // pravé tlačidlo podľa Skratiek: počas príkazu = Enter a koniec príkazu, bez príkazu = posledný príkaz (ako v AutoCADe)
  SC.naPravyKlik(ev => { const V = skratky(); posledny = ev; if (V.pravyEnter && SP.potvrd(true)) return;
    if ((nastroj !== 'vyber' || uchop) && V.pravyEnter) enterUkonci();      // aj počas úpravy úchopom (2D aj 3D)
    else if (nastroj === 'vyber' && !uchop && V.pravyOpakuj && poslednyPrikaz) A.nastroj(poslednyPrikaz); });
  // klávesa patrí ploche: nepíše sa do poľa a plochu nezakrýva okno, rez ani výkres; pole, v ktorom je už dopísané, ju pustí, keď sa myš vráti na plochu (klavesyPloche.js)
  const KL = klavesyPloche();
  const naPlochu = ev => !(ev.target.closest && ev.target.closest('input, select, textarea')) && !document.querySelector('.ok, .zpn, .rz, .vk, .us');
  const bodPlochy = ev => { const v = SC.bodNaRovine(ev, pracovnaZ() * M); return v && [v.x / M, v.y / M]; };
  const klavesy = ev => {
    if (!naPlochu(ev)) return;
    if (NS.otvorene()) { if (ev.key === 'Enter') { ev.preventDefault(); NS.uloz(); } else if (ev.key === 'Escape') ukonci(); return; }
    if ((ev.key === 'Shift' || ev.key === 'Control') && kresli() && body.length) { zamok = ev.key === 'Shift' ? 'x' : 'y'; if (posledny) { kurzor = bodKurzora(posledny); kresliNahlad(posledny); } return; }
    if (nastroj === 'vyber' && !uchop && !ev.ctrlKey && !ev.metaKey && !ev.altKey) { const n = vsetkyNastroje().find(x => x.skratka === ev.key.toUpperCase()); if (n) { ev.preventDefault(); return A.nastroj(n.k); } }      // V = Posunúť, C = Kopírovať… (nastroje.js)
    if (ev.key === 'F8') { ev.preventDefault(); A.nastav((_, P) => { P.orto = !P.orto; }); return; }      // F8 = orto zap / vyp (ako v AutoCADe)
    if (ev.key === 'Escape' && (MK.pise() || CB.prvy.pise())) { MK.zabudni(); CB.prvy.zabudni(); pisane = ''; kresliNahlad(posledny); return; }
    if (ev.key === 'Tab' && (MK.pise() || !(NP[nastroj] && NP[nastroj].tab) && zacniMiery())) { ev.preventDefault(); MK.dalej(pisane); pisane = ''; kresliNahlad(posledny); return; }      // druhá vzdialenosť
    if (ev.key === 'Tab' && (ZK.pise() || naZaciatku())) { ev.preventDefault(); ZK.dalsia(naZaciatku()); kresliNahlad(posledny); return; }      // od čoho sa meria
    if (ev.key === 'Tab' && volnyBod() && CB.prvy.zacni(kurzor.slice(0, 2))) { ev.preventDefault(); CB.prvy.dalej(pisane); pisane = ''; kresliNahlad(posledny); return; }      // voľný prvý bod: druhá vzdialenosť
    if (ev.key === 'Tab' && koniec() && CB.dalsi.prepni(koniec(), kurzor)) { ev.preventDefault(); kresliNahlad(posledny); return; }      // dĺžka alebo koľko ostáva po stenu
    if (ev.key === 'Tab' && naHrane()) { ev.preventDefault(); druhaStrana = !druhaStrana; kresliNahlad(posledny); return; }      // číslo pre druhú stranu líca
    if (ev.key === 'Escape' && !body.length && !uchop && JE_KROV(nastroj) && pisane) { pisane = ''; ZK.zabudni(); kresliNahlad(posledny); return; }
    if (ev.key === 'Escape') { if ((nastroj === 'ciara' && body.length >= 2) || (nastroj === 'srafa' && body.length >= 3)) dokonciKresbu(); else if (body.length) { koniecSteny(); ukonci(); } else if (nastroj !== 'vyber') A.nastroj('vyber'); else if (vybrane.size) A.vyber([]); return; }
    if (nastroj === 'vyber' && !uchop && /^[0-9+]$/.test(ev.key) && posledny && SU.pis(ev.key, bodPlochy(posledny))) return ev.preventDefault();      // vybratý prvok a číslo = iná vzdialenosť na strane kurzora, + = nový kus tam
    if (nastroj === 'vyber' && !uchop) { if ((ev.key === 'Delete' || ev.key === 'Backspace') && vybrane.size) { ev.preventDefault(); const u = posledny && UP.pod(posledny); if (!u || u.novy != null || !zmazBod(u)) A.zmaz(); } return; }      // kurzor na rohu tvaru maže len ten roh
    if (uchop && ev.key === 'Delete') { ev.preventDefault(); const u = uchop; ukonci(); if (u.novy == null && !zmazBod(u)) A.zmaz(); return; }      // bod v ruke: roh tvaru zmizne, inak celý vybratý prvok
    if (ev.key === 'Tab' && uchop) { ev.preventDefault(); if (maSusednu(S.p.model.prvky, uchop)) { sama = !sama; kresliNahlad(posledny); } return; }      // koniec steny: so susednou / samostatne
    if (ev.key === 'Tab' && polohaKoty(kurzor || [0, 0]) && !uchop) { ev.preventDefault(); const S3 = ['h', 'v', 'z']; smerRucne = S3[(S3.indexOf(polohaKoty(kurzor || [0, 0]).smer) + 1) % 3]; if (posledny) kurzor = bodKurzora(posledny); kresliNahlad(posledny); return; }      // kóta: Tab = ďalší smer
    if (ev.key === 'Tab' && jeObdlznik() && body.length) { ev.preventDefault(); if (pisane && cisloZ(pisane) > 0) { rozmer1 = cisloZ(pisane); pisane = ''; } kresliNahlad(posledny); return; }      // obdĺžnik: šírka → Tab → výška
    if (ev.key === 'Tab' && !uchop && NP[nastroj] && NP[nastroj].tab) { ev.preventDefault(); return A.nastav(M => NP[nastroj].tab(M[nastroj])); }
    if (/^[0-9]$/.test(ev.key) || ((ev.key === ',' || ev.key === '.') && !/[.,]/.test(pisane))) { if (zacniMiery() || volnyBod() && CB.prvy.zacni(kurzor.slice(0, 2)) || !volba('volny') && body.length || NP[nastroj] && NP[nastroj].cisloHned || naHrane() || naZaciatku() || ZK.pise()) { if (!ZK.pise() && naZaciatku()) ZK.zacni(naZaciatku()); pisane += ev.key; kresliNahlad(posledny); ev.preventDefault(); } return; }
    if (ev.key === '-' && !pisane && body.length && NP[nastroj] && NP[nastroj].jednotka === '°') { pisane = '-'; kresliNahlad(posledny); return ev.preventDefault(); }      // uhol môže byť aj záporný
    if (ev.key === 'Backspace' && pisane) { pisane = pisane.slice(0, -1); if (!pisane) ZK.zabudni(); kresliNahlad(posledny); ev.preventDefault(); return; }
    if (ev.key === 'Enter') { ev.preventDefault(); if (skratky().pravyEnter) return enterUkonci(); if (zadaneCislo()) return; const p = napisanyBod(); if (p) pridajBod(p); else if (nastroj === 'strecha' && body.length >= 3) dokonciStrechu(); else if (celyStoji()) ulozCely(); else if (JE_KROV(nastroj) && body.length === 2) ulozKrov(body[0]); else if (NP[nastroj]) enterPrvku(); else if ((nastroj === 'ciara' && body.length >= 2) || (nastroj === 'srafa' && body.length >= 3)) dokonciKresbu(); }
  };
  document.addEventListener('keydown', klavesy); SP.naZmenu(() => { if (volba('volny')) kresliNahlad(posledny); });      // výpočet spojov odpovedal
  const pustene = ev => { if ((ev.key === 'Shift' || ev.key === 'Control') && zamok) { zamok = null; if (posledny && kresli()) { kurzor = bodKurzora(posledny); kresliNahlad(posledny); } } };
  document.addEventListener('keyup', pustene);
  // po zmene modelu (aj späť) vo výbere ostanú len existujúce prvky
  S.naZmenu(() => { const ids = new Set(S.p.model.prvky.flatMap(p => [p.id, ...(p.typ === 'stena' ? [...idyPom(p), ...idyOtvorov(p)] : p.typ === 'strecha' ? idyPloch(p) : []), ...idyCasti(p)])); let zmena = false; for (const id of [...vybrane]) if (!ids.has(id)) { vybrane.delete(id); zmena = true; } if (zmena) { m3.vyber([...vybrane]); ozvi(); } if (!kresli()) kresliNahlad(null); });      // úchopy idú so stenou

  const A = {
    nastroj(k) { if (k === nastroj) return; zavriVstup(); NS.zavri(); const veta = sVyberom(k) && NP[k].moze(ctxN(k)); if (veta) { hlasenie(veta); return; }
      koniecSteny(); nastroj = k; ST.zabudni(); MK.zabudni(); CB.prvy.zabudni(); CB.dalsi.zabudni(); ZK.zrus(); vodiace = []; uchop = null; kroky = []; retaz = []; retazKot = []; smerRucne = null; zaciatok = null; UP.nad(null); m3.nad(null); if (k !== 'vyber' && k !== 'strecha' && !sVyberom(k)) poslednyPrikaz = k; else if (k === 'strecha') poslednyPrikaz = null; body = []; pisane = ''; kurzor = null; if (k !== 'vyber' && !sVyberom(k)) { vybrane.clear(); m3.vyber([]); } SC.kurzor(''); const U = NP[k] && NP[k].ukaz; if (U && U.some(d => Z.st.skryte.has(d))) Z.nastav(st => U.forEach(d => st.skryte.delete(d))); const ur = urovenNastroja(k); if (ur) Z.naUroven(ur); kresliNahlad(null); ozvi(); },
    aktivny: () => nastroj, moznosti, pomocky,
    nastav(fn) { fn(moznosti, pomocky); zapamatajLice(stenaO().ref); zapamatajNastroje(moznosti); ulozPomocky(pomocky);  kresliNahlad(posledny); ozvi(); },      // čiara steny: ďalšie kreslenie začne naposledy použitou
    // ďalšie body do hotovej kóty / reťaze (tlačidlo v pravom paneli)
    pokracujKotu(id) { const p = S.p.model.prvky.find(x => x.id === id); if (!p) return; A.nastroj('kota'); retazKot = rad(S.p.model.prvky, id); body = [p.body[1].slice()]; kresliNahlad(null); },
    vybrane: () => [...vybrane],
    volny: () => !body.length && !uchop && !pise(), naPlochu, hlas: hlasenie, prerus: ukonci, spat: krokSpat,      // prerus = zahodí rozkreslené (nástroj ostane); spat = vráti posledný bod rozkresleného, false = nič sa nekreslí
    // čo sa práve stalo, s tlačidlom; po ďalšej zmene zmizne – tlačidlo by už robilo niečo iné
    hlasZmenu(text, tlacidlo) { const zavri = hlasenie(text, tlacidlo, 'drzi'); setTimeout(() => { const odhlas = S.naZmenu(() => { odhlas(); zavri(); }); }); }, zaniklo: n => A.hlasZmenu(vetaZaniku(n), {n: 'Vrátiť', fn: () => S.spat()}),
    zmaz() { const ids = [...vybrane]; kliky = [null, null]; if (ids.length) { A.vyber([]); SP.zmaz(ids); } },      // vybraté preč; pri spojoch ponúkne aj rovnaké
    vyber(ids) { vybrane.clear(); ids.forEach(id => vybrane.add(id)); m3.vyber(ids); ozvi(); kresliNahlad(null); }, spolu: m3.spolu,
    naZmenu(f) { posluchaci.push(f); return () => { const i = posluchaci.indexOf(f); if (i >= 0) posluchaci.splice(i, 1); }; },      // vráti odhlásenie
    zrus() { zavriVstup(); NS.zavri(); bezUmiestnenia(); PR.zrus(); SU.zrus(); KL.zrus(); plocha.removeEventListener('dblclick', dvojklik); plocha.removeEventListener('wheel', priblizenie); okno.zrus(); document.removeEventListener('keydown', klavesy); document.removeEventListener('keyup', pustene); hlasenie(null); nahlad.children.forEach(o => o.geometry && o.geometry.dispose()); nahlad.removeFromParent(); },
  };
  // krátke oznámenie pri kurzore (nový rozmer z kolieska); pohyb myši ho nahradí
  let zmizne = 0; const oznam = t => { if (!posledny) return; tip.textContent = t; ukazTip(posledny); clearTimeout(zmizne); zmizne = setTimeout(() => { if (kresli()) kresliNahlad(posledny); else tip.hidden = true; }, 1400); };
  kolieskoVolieb({SC, S, K: A, oznam, volne: () => !uchop});
  return A;
}
