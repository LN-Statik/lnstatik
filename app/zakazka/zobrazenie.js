// Čo plocha ukazuje a čo sa dá vybrať (nie je v súbore projektu – platí pre túto kartu prehliadača):
//   druhy prvkov (stena, pom, strecha…): skryť · zamknúť · len tento druh; len táto hladina; len aktívne podlažie; aktívne podlažie a hladina pre nové prvky; kolízie červenou (22. 12. používateľ: „chcem vedieť aj vypnúť zobrazenie kolízie“ – pamätá si to počítač).
// Viditeľnosť a zámok hladín sú v modeli (hladina.vid / hladina.zam), lebo patria k výkresu.
// Drevená stena má vlastný druh (dstena) – kto sa pýta na stenu, dostane odpoveď pre ten jej. Okná a dvere (otvor) sú časti steny; opláštenie (opl) a laty sú drevo zo skladby steny, stropu a strechy (model/latovanie.js).
// Vlastník: tento súbor; zvonka DRUHY, SKRYTE (na začiatku), druhPrvku(p), zobrazenie(stav) → {st, nastav(fn), naZmenu(f), viditelny(prvok, druh), vybratelny(prvok, druh), podlazie(), hladina()}.
import {jeKresba, druhKresby} from '../model/kresba.js';
import {druhSteny} from '../model/typSteny.js';
import {kolizieZapnute} from '../spolocne/skratky.js';
import {VLASTNE} from '../model/prvky.js';

export const DRUHY = [['stena', 'murované steny', 'Stavba'], ['pom', 'pomúrnica', 'Stavba'], ['dstena', 'drevené steny', 'Stavba'], ['otvor', 'okná a dvere', 'Stavba'], ['opl', 'opláštenie', 'Stavba'], ['veniec', 'vence', 'Stavba'], ['preklad', 'preklady', 'Stavba'], ['zaklad', 'základové pásy', 'Základy'], ...VLASTNE.flatMap(x => x.druhy), ['strecha', 'strešné roviny', 'Strecha'], ['laty', 'laty a rošty', 'Strecha'], ['vaznik', 'väzníky', 'Krov'], ['krov', 'priečne väzby', 'Krov'], ['vaznica', 'pozdĺžne väzby', 'Krov'], ['panel', 'zavetrenie, rebríky', 'Krov'], ['ciara', 'čiary', 'Kresba'], ['kruh', 'kruhy', 'Kresba'], ['obluk', 'oblúky', 'Kresba'], ['srafa', 'šrafy', 'Kresba'], ['pomocna', 'pomocné čiary', 'Kresba'],
  ['kota', 'kóty', 'Popisy'], ['vyska', 'výškové kóty', 'Popisy'], ['text', 'texty a popisy', 'Popisy']];      // druh kresby = druhKresby(p) (kresba.js)
export const SKRYTE = ['opl', 'stuz'];      // v 3D je najprv vidno rám; stuženie je pri otvorení vypnuté (11. 12. používateľ), nástroj ho ukáže sám
export const druhPrvku = p => jeKresba(p) ? druhKresby(p) : p.typ === 'stena' ? druhSteny(p) : p.typ;

export function zobrazenie(S) {
  const st = {skryte: new Set(SKRYTE), zamknute: new Set(), lenDruh: null, lenHladina: null, lenPodlazie: false, kolizie: kolizieZapnute(), pohlad: '2d', podlazie: null, hladina: null}, posluchaci = [];
  const m = () => S.p.model, najdi = (zoznam, id) => zoznam.find(x => x.id === id) || zoznam[0];
  const hl = p => m().hladiny.find(x => x.id === p.hl) || m().hladiny[0];
  const Z = {
    st,
    nastav(fn) { fn(st); posluchaci.forEach(f => f()); },
    naZmenu(f) { posluchaci.push(f); },
    podlazie: () => najdi(m().podlazia, st.podlazie),      // aktívne (ak bolo zmazané, prvé)
    hladina: () => najdi(m().hladiny, st.hladina),
    // kresba z pôdorysu (čiary, kóty, texty) sa v 3D neukazuje (22. 12. používateľ); čo sa nakreslí priamo v 3D (v3d), vidno v oboch
    viditelny(p, k) { const druh = k === 'stena' ? druhSteny(p) : k; return !(st.pohlad === '3d' && jeKresba(p) && !p.v3d) && hl(p).vid !== false && (!st.lenHladina || hl(p).id === st.lenHladina) && !st.skryte.has(druh) && (!st.lenDruh || st.lenDruh === druh) && (!st.lenPodlazie || p.pd === Z.podlazie().id); },
    vybratelny: (p, druh) => Z.viditelny(p, druh) && !st.zamknute.has(druh === 'stena' ? druhSteny(p) : druh) && !hl(p).zam,
  };
  return Z;
}
