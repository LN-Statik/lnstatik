// Obrazovka ďalších druhov prvkov (model: app/model/prvky.js) a nástroje úprav: nástroj kreslenia, pravý panel a úchopy – jeden druh = jeden súbor v tomto priečinku.
//   {typ, nazov (nadpis panelu), panel(c, P (vybraté tohto druhu), zmiesane) → riadky (polia.js),
//    nastroje?: {kľúč z nastroje.js: {moznosti (predvolené voľby), panel(c) → riadky, vyska?(c) → mm (výška, v ktorej sa kreslí; inak podlaha), bezCiary? (náhľad bez spojnice bodov; aj funkcia volieb), vod? (spojnica je len jemná), obdlznik?(voľby) (dva rohy: číslo = šírka, Tab, výška), usek? (kreslí sa od bodu k bodu: voľný začiatok ukáže vzdialenosti k stenám, koniec aj koľko ostáva po stenu v ceste – cislaBodu.js),
//      navrh(c, body, K) → {prvky, typy?, ids (zvýrazniť), popis?, chyba?, koty? [[bod, bod, poloha čiary]…], hotovo (prvok je týmto bodom hotový), dalej? [body, od ktorých sa pokračuje], skoncit? (potom späť na Výber), pisat? (posledný bod je tu, text sa napíše na ploche), vyber? [čo ostane vybraté],
//        ciary? [[[x, y, z?]…]] (navyše v náhľade), nad? (id prvku, ktorý sa má zvýrazniť), bod? (čo sa zapíše namiesto K), caka? (klik tu nič nerobí)} | null (ešte treba ďalší bod),
//      enter?(c, body, K) → to isté (Enter bez čísla; true = vybavil si ho sám), cislo?(c, body, K, v) → to isté (napísané číslo neznamená vzdialenosť kurzora), jednotka? ('°'), cisloHned? (číslo aj pred prvým bodom), tab?(o) (Tab zmení voľbu nástroja),
//      zaklad?(body) → bod, od ktorého sa meria orto a uhol (inak posledný), moze?(c) → null | veta (nástroj pracuje s výberom; veta = prečo sa nedá spustiť), priestor? (kliknuté body aj K sú [x, y, z]: výška chyteného bodu, inak tá, v ktorej sa kreslí; úchop s priestor: true dostane v 3D K tiež s výškou),
//      naStreche? (v 3D je bod na strešnej rovine pod kurzorom; body prvkov sa nechytajú – miesto si nájde navrh; to isté vie úchop s naStreche: true), rad? (tretí bod = koniec radu rovnobežných kusov: číslo je kolmá vzdialenosť od čiary), ukaz? [druh…] (skryté druhy, ktoré sa so zapnutím nástroja ukážu),
//      volny? (body prvkov sa nechytajú, orto ani vodiace čiary neplatia – miesto si nájde navrh; ten smie vrátiť aj nahlad = značka spoja, ktorá by sa položila), klik?(c, body, K) → body (nástroj si klik aj zápis rieši sám – výsledok čaká na výpočet), nadpis?(o, m) → [názov, značka] (inak názov z nastroje.js)}},
//    znacka?(p) (do nadpisu panela; inak id), bezPodlazia? (podlažie sa mu nedá meniť – patrí svojim drevám), uchopy?(p, z, drevo) → [{id, k, bod, vid?, os, pevny, z}], navrhUchopu?(prvky, u, K, dĺžka) → nové prvky, popisUchopu?(u, novy) → text, vyskaUchopu?(p, podlažie, m) → mm (inak vrch stien),
//    ciele?(p, podlažie, prvky) → {body: [[x, y, z, druh]], hrany: [[P, Q, z]]} (prichytenie), dvojklik?(c, p)}
//   c: S, K, Z, spoje (stav spojov) · m = model · pd, hl = aktívne podlažie a hladina · o = voľby nástroja · pohlad '2d' | '3d' · vybrane [id] · prvok() = id prvku pod kurzorom · hrany(p) = [[P, Q, z]…] · pod() = {id, bod: [x, y, z]} pod kurzorom alebo null · luc() = lúč pod kurzorom {o, d} (mm) · chytene = bod K je prichytený · prichyt = zapnuté prichytenie · pevne(smer) = v tom smere platí napísaná vzdialenosť (prvok sa tam sám neposunie) · body = body, ktoré už sú kliknuté · shift = drží sa Shift · teleso() = id prvku pod kurzorom okrem kresby · zasahy() = [{id, druh (telesa), cast? (otvor prekladu), strecha, pod, bod}…] všetko pod kurzorom · naMm(px, bod) = koľko mm je px bodov obrazovky · dreva() = drevá modelu bez rozkresleného prvku (počítajú sa raz po zmene, nie pri každom pohybe)
// Náhľad aj výsledok počíta tá istá funkcia navrh – čo vidno, to sa uloží. Vlastník: tento súbor (zoznam); zvonka UI (Map typ → popis), NASTROJE_PRVKOV {kľúč: nástroj}.
import {STLP_UI} from './stlp.js';
import {NOSNIK_UI} from './nosnik.js';
import {KOMIN_UI} from './komin.js';
import {OTVOR_UI} from './otvor.js';
import {STROP_UI, OTVOR_STROPU_UI} from './strop.js';
import {STRESNE_OKNO_UI} from './stresneOkno.js';
import {PRUT_UI} from './prut.js';
import {SPOJ_UI} from './spoj.js';
import {OPLASTENIE_UI} from './oplastenie.js';
import {MURIVO_UI} from './murivo.js';
import {SDOSKA_UI} from './stropDoska.js';
import {ZPAS_UI, PATKA_UI, ZDOSKA_UI} from './zaklady.js';
import {ZVEN_UI} from './veniec.js';
import {POPIS_UI} from './popis.js';
import {STUZ_UI} from './stuzenie.js';
import {PREMENY} from './premeny.js';
import {PO_CIARE} from './poCiare.js';
import {MERANIE} from './meranie.js';

const L = [STLP_UI, NOSNIK_UI, KOMIN_UI, OTVOR_UI, STROP_UI, SDOSKA_UI, ZVEN_UI, OTVOR_STROPU_UI, STRESNE_OKNO_UI, PRUT_UI, STUZ_UI, ZPAS_UI, PATKA_UI, ZDOSKA_UI, SPOJ_UI];
export const UI = new Map(L.map(x => [x.typ, x]));
export const NASTROJE_PRVKOV = Object.fromEntries([...L, OPLASTENIE_UI, MURIVO_UI, POPIS_UI, PREMENY, PO_CIARE, MERANIE].flatMap(x => Object.entries(x.nastroje || {})));
