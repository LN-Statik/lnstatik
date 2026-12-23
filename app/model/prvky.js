// Ďalšie druhy prvkov stavby (stĺp, nosník, komín…): jeden druh = jeden súbor v app/model/ s rovnakým rozhraním, ostatné časti appky ich neriešia po jednom.
//   {typ, pred (začiatok id prvku: 'sl' → sl1), meno (v kolíziách: 'stĺp'), druhy: [[kľúč, názov, skupina, ikona]…] (ľavý panel a čo sa ukazuje; prvý kľúč = typ),
//    platny(p) → bool (doplní chýbajúce, nezmysel = false; volá sa pri otvorení projektu), body(p) → [[x, y]…] (body prvku priamo z neho – posun, otočenie a zrkadlenie ich menia na mieste),
//    dreva?(prvky, typy, podlazia, V (hotové väzníky, krov, panely a druhy, ktoré sú v zozname skôr)) → drevené prvky v tvare z dreva.js (kreslenie, výber, kolízie aj výkaz reziva fungujú samy; prvok s mat = iný materiál z materialy.js, do reziva sa neráta; drevo s kapsa = tak hlboko smie koncom do steny),
//    telesa?(prvky, zPod) → [{w, id, druh, mat, B, z0, z1, sam, diery?, casti?}] zvislé hranoly (kolizie.js; kreslí ich beton3d.js; mat = materiál v materialy.js), coho? (‚zasahuje do …‘ v kolíziách),
//    typy?(T) → platné typy s vlastnou predponou (spoločné nastavenia viacerých kusov), otoc?(p, uhol °), zrkadli?(p, f(bod) → bod) (čo okrem bodov treba zmeniť),
//    vReze?: true (v reze väzby je vidno jeho prierez – prierez.js), hranica?: true (v pôdoryse ohraničuje šrafu kreslenú klikom dovnútra – zakazka/oblastKurzora.js),
//    kontrola?(m, V, T) → [{ids, text, oprava?: {n, fn(model)}}] čo na prvkoch druhu nesedí – krátka veta s dôvodom (m model, V drevaModelu, T telesaModelu), oprava len pri jednoznačnom riešení}, všetko okrem typ, pred, meno, druhy, platny a body je voliteľné
//   Prvok z dreva môže mať navyše: obrys [[x, y]…] (pôdorys, keď to nie je pás okolo osi), priesvitne (v pôdoryse zakrýva iné prvky – kreslí sa priesvitne a klik prepadne na to pod ním), popis {p, u, t} (nápis v pôdoryse),
//     plocha {B, z} (vyberateľná plocha bez dreva – otvor), chyby [{t}].
// Vlastník: tento súbor (zoznam); zvonka PRVKY (Map typ → popis), VLASTNE (zoznam). Obrazovka (nástroj, panel, úchopy) je v app/prvky/.
import {STLP} from './stlp.js';
import {NOSNIK} from './nosnik.js';
import {KOMIN} from './komin.js';
import {STROP, OTVOR_STROPU} from './strop.js';
import {STRESNE_OKNO} from './stresneOkno.js';
import {PRUT} from './prut.js';
import {SPOJ} from './spoj.js';
import {STUZ} from './stuzenie.js';
import {ZPAS, PATKA, ZDOSKA} from './zaklady.js';
import {SDOSKA} from './stropDoska.js';
import {ZVEN} from './veniec.js';

export const VLASTNE = [STLP, NOSNIK, KOMIN, STROP, SDOSKA, ZVEN, OTVOR_STROPU, STRESNE_OKNO, PRUT, STUZ, ZPAS, PATKA, ZDOSKA, SPOJ];
export const PRVKY = new Map(VLASTNE.map(x => [x.typ, x]));
