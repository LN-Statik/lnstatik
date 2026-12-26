// Čo plocha ukazuje a čo sa dá vybrať (nie je v súbore projektu – platí pre túto kartu prehliadača):
//   druhy prvkov (stena, pom, strecha…): skryť · zamknúť · len tento druh; len táto hladina; úrovne stavby (model/urovne.js): aktívna, len aktívna, skryté a zamknuté; hladina pre nové prvky; kolízie červenou (22. 12. používateľ: „chcem vedieť aj vypnúť zobrazenie kolízie“ – pamätá si to počítač).
// Viditeľnosť a zámok hladín sú v modeli (hladina.vid / hladina.zam), lebo patria k výkresu.
// Drevená stena má vlastný druh (dstena) – kto sa pýta na stenu, dostane odpoveď pre ten jej. Okná a dvere (otvor) sú časti steny; opláštenie (opl) a laty sú drevo zo skladby steny, stropu a strechy (model/latovanie.js).
// Vlastník: tento súbor; zvonka SKUPINY (poradie skupín v zozname), DRUHY [[kľúč, názov, skupina]…] (dosky a laty majú steny aj strecha – každá skupina svoje), SKRYTE (na začiatku), druhPrvku(p), zobrazenie(stav) → {st, nastav(fn), naZmenu(f) → odhlásenie, viditelny(prvok, druh), vybratelny(prvok, druh), podklad(prvok, druh) (vidno len bledo), naUrovni(id) (aj časť prvku – vidno ho a patrí aktívnej úrovni), urovne(), uroven(), naUroven(id | druh), podlazie() (aktívnej úrovne), ur() (do kresby), hladina()}.
import {jeKresba, druhKresby} from '../model/kresba.js';
import {druhSteny} from '../model/typSteny.js';
import {kolizieZapnute} from '../spolocne/skratky.js';
import {VLASTNE} from '../model/prvky.js';
import {urovne, vychodzia, vUrovni, jePodklad, UR} from '../model/urovne.js';
import {jePom} from '../model/pomurnica.js';
import {jeOtvor} from '../model/otvory.js';
import {jeCast, rozlozCast} from '../model/liatyBeton.js';

const VSETKY_DRUHY = [['stena', 'murované steny', 'Stavba'], ['pom', 'pomúrnica', 'Stavba'], ['dstena', 'drevené steny', 'Stavba'], ['otvor', 'okná a dvere', 'Stavba'], ['opl', 'opláštenie', 'Stavba'], ['laty', 'laty a rošty', 'Stavba'], ['veniec', 'vence', 'Stavba'], ['preklad', 'preklady', 'Stavba'], ['zaklad', 'základové pásy', 'Základy'], ...VLASTNE.flatMap(x => x.druhy), ['strecha', 'strešné roviny', 'Strecha'], ['opl', 'opláštenie', 'Strecha'], ['laty', 'laty a rošty', 'Strecha'], ['vaznik', 'väzníky', 'Krov'], ['krov', 'priečne väzby', 'Krov'], ['vaznica', 'pozdĺžne väzby', 'Krov'], ['panel', 'zavetrenie, rebríky', 'Krov'], ['ciara', 'čiary', 'Kresba'], ['kruh', 'kruhy', 'Kresba'], ['obluk', 'oblúky', 'Kresba'], ['srafa', 'šrafy', 'Kresba'], ['pomocna', 'pomocné čiary', 'Kresba'],
  ['kota', 'kóty', 'Kresba'], ['vyska', 'výškové kóty', 'Kresba'], ['text', 'texty a popisy', 'Kresba']];      // druh kresby = druhKresby(p) (kresba.js)
// zhora nadol ako dom, pod ním pomocné (23. 12. používateľ: „strecha bude hore.. potom krov, stavba a základy.. a pod nimi pomocné prvky.. takto to bude prehľadné“)
export const SKUPINY = ['Strecha', 'Krov', 'Stavba', 'Základy', 'Kresba'], DRUHY = SKUPINY.flatMap(s => VSETKY_DRUHY.filter(d => d[2] === s));
export const SKRYTE = ['opl', 'stuz'];      // v 3D je najprv vidno rám; stuženie je pri otvorení vypnuté (11. 12. používateľ), nástroj ho ukáže sám
const BETON = {zven: 'veniec', zpas: 'zaklad'};      // voľný veniec a pás sa ukazujú a skrývajú spolu s vencami a základmi stien
export const druhPrvku = p => jeKresba(p) ? druhKresby(p) : p.typ === 'stena' ? druhSteny(p) : BETON[p.typ] || p.typ;

export function zobrazenie(S) {
  const st = {skryte: new Set(SKRYTE), zamknute: new Set(), lenDruh: null, lenHladina: null, lenPodlazie: false, skryteU: new Set(), zamknuteU: new Set(), kolizie: kolizieZapnute(), pohlad: '2d', uroven: null, hladina: null}, posluchaci = [];      // uroven = id aktívnej úrovne; skryteU, zamknuteU = id úrovní
  const m = () => S.p.model, najdi = (zoznam, id) => zoznam.find(x => x.id === id) || zoznam[0];
  const hl = p => m().hladiny.find(x => x.id === p.hl) || m().hladiny[0], druhStenyK = (p, k) => k === 'stena' ? druhSteny(p) : BETON[k] || k;
  let U = null, akt = null; const zabudni = () => { U = akt = null; }; S.naZmenu(zabudni);      // zoznam úrovní a aktívna sa rátajú raz po zmene
  const vsetky = () => U || (U = urovne(m(), st.uroven)), aktivna = () => akt || (akt = vsetky().find(u => u.id === (st.uroven || (st.uroven = vychodzia(m())))) || (st.uroven = null, vsetky().find(u => u.id === vychodzia(m())))), jeV = (p, druh, S0) => S0.size > 0 && (L => L.length > 0 && L.every(u => S0.has(u.id)))(vsetky().filter(u => vUrovni(u, m(), p, druh)));      // vo všetkých svojich úrovniach
  const Z = {
    st,
    nastav(fn) { fn(st); zabudni(); posluchaci.slice().forEach(f => f()); },
    naZmenu(f) { posluchaci.push(f); return () => { const i = posluchaci.indexOf(f); if (i >= 0) posluchaci.splice(i, 1); }; },      // vráti odhlásenie
    urovne: vsetky, uroven: aktivna,
    // prejde na úroveň: id, alebo druh ('zaklady' | 'podlazie' | 'strecha' | 'nadzemna' = nie základy) – tá, ktorá patrí k práve otvorenému podlažiu; tá istá = nič
    naUroven(kam) { const u = aktivna(), ciel = vsetky().some(x => x.id === kam) ? kam : kam === 'zaklady' ? 'Z' : kam === 'strecha' ? 'S:' + (u.druh === 'zaklady' ? vsetky()[0].pd : u.pd) : u.pd; if (kam === u.druh || kam === 'nadzemna' && u.druh !== 'zaklady' || ciel === u.id) return; Z.nastav(q => { q.uroven = ciel; q.skryteU.delete(ciel); }); },
    podlazie: () => najdi(m().podlazia, aktivna().pd),      // podlažie aktívnej úrovne – do neho idú nové prvky
    ur: () => UR[aktivna().druh],      // úroveň do novej kresby
    hladina: () => najdi(m().hladiny, st.hladina),
    // kresba z pôdorysu (čiary, kóty, texty) sa v 3D neukazuje (22. 12. používateľ); čo sa nakreslí priamo v 3D (v3d), vidno v oboch. V pôdoryse je len aktívna úroveň a bledo jej podklad, v 3D celá stavba (alebo len táto úroveň)
    viditelny(p, k) { const druh = druhStenyK(p, k); return !(st.pohlad === '3d' && jeKresba(p) && !p.v3d) && hl(p).vid !== false && (!st.lenHladina || hl(p).id === st.lenHladina) && !st.skryte.has(druh) && (!st.lenDruh || st.lenDruh === druh) && !jeV(p, druh, st.skryteU) && (st.pohlad !== '2d' && !st.lenPodlazie || vUrovni(aktivna(), m(), p, druh) || st.pohlad === '2d' && !st.lenPodlazie && jePodklad(aktivna(), m(), p, druh)); },
    podklad(p, k) { const druh = druhStenyK(p, k); return st.pohlad === '2d' && !vUrovni(aktivna(), m(), p, druh); },      // vidno ho len bledo pod aktívnou úrovňou
    naUrovni(id) { const p = m().prvky.find(x => x.id === id.split(':')[0]), druh = p && (jePom(id) ? 'pom' : jeCast(id) ? {ven: 'veniec', zak: 'zaklad'}[rozlozCast(id).k] : jeOtvor(id) ? 'otvor' : druhPrvku(p)); return !!p && Z.viditelny(p, druh) && !Z.podklad(p, druh); },
    vybratelny: (p, k) => { const druh = druhStenyK(p, k); return Z.viditelny(p, druh) && !st.zamknute.has(druh) && !hl(p).zam && !jeV(p, druh, st.zamknuteU); },
  };
  return Z;
}
