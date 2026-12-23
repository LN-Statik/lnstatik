// Ďalšie druhy prvkov stavby (stĺp, nosník, komín…): jeden druh = jeden súbor v app/model/ s rovnakým rozhraním, ostatné časti appky ich neriešia po jednom.
//   {typ, pred (začiatok id prvku: 'sl' → sl1), meno (v kolíziách: 'stĺp'), druhy: [[kľúč, názov, skupina, ikona]…] (ľavý panel a čo sa ukazuje; prvý kľúč = typ),
//    platny(p) → bool (doplní chýbajúce, nezmysel = false; volá sa pri otvorení projektu), body(p) → [[x, y]…] (body prvku priamo z neho – posun, otočenie a zrkadlenie ich menia na mieste),
//    dreva?(prvky, typy, podlazia) → drevené prvky v tvare z dreva.js (kreslenie, výber, kolízie aj výkaz reziva fungujú samy),
//    telesa?(prvky, zPod) → [{w, id, druh, B, z0, z1, sam}] zvislé hranoly (kolizie.js; druh = materiál v materialy.js),
//    typy?(T) → platné typy s vlastnou predponou (spoločné nastavenia viacerých kusov), otoc?(p, uhol °), zrkadli?(p, f(bod) → bod) (čo okrem bodov treba zmeniť),
//    kontrola? = čo je na prvkoch druhu zle a prečo: kontrola(m, V, T) → [{ids, text, oprava}], m = model, V = drevaModelu, T = telesaModelu, oprava {n: názov tlačidla, fn: zmena modelu} len pri jednoznačnom riešení}.
//   Prvok z dreva môže mať navyše: obrys [[x, y]…] (pôdorys, keď to nie je pás okolo osi), priesvitne (v pôdoryse zakrýva iné prvky – kreslí sa priesvitne a klik prepadne na to pod ním), popis {p, u, t} (nápis v pôdoryse),
//     plocha {B, z} (vyberateľná plocha bez dreva – otvor), chyby [{t}].
// Vlastník: tento súbor (zoznam); zvonka PRVKY (Map typ → popis), VLASTNE (zoznam). Obrazovka (nástroj, panel, úchopy) je v app/prvky/.
import {STLP} from './stlp.js';
import {STROP, OTVOR_STROPU} from './strop.js';

export const VLASTNE = [STLP, STROP, OTVOR_STROPU];
export const PRVKY = new Map(VLASTNE.map(x => [x.typ, x]));
