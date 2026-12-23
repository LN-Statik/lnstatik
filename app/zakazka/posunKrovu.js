// Posun kusov krovu nabok (úchop stredu, nový rozostup radu): čo končilo tam, kde by ho ukončilo aj kreslenie – na boku nosného väzníka, na nároží, v úžľabí, v hrebeni – skončí tak aj na novom mieste. Vlastný koniec (kratší, voľný) si kus nechá.
//   (23. 12. používateľ: „ak som už niečo pridal a chcel upraviť, tam tiež boli nejaké chyby“ – námetok posunutý popri nároží prečnieval cez nárožný väzník alebo naň nedočiahol)
// Vlastník: tento súbor; zvonka posunKusy(m, P, posun) → mení prvky na mieste (P = posúvané prvky z m.prvky, posun = funkcia, ktorá ich posunie), plochyNad(m) → (p) → plochy strechy nad prvkom | undefined.
import {plus, odcitaj, jednotkovy, dlzka} from '../model/rovina.js';
import {predpona} from '../model/druhy.js';
import {podklady} from '../model/podklad.js';
import {nosnyPriKonci, naNosne, dotiahni, poRovine, NA_BOKU} from '../model/nadvaznost.js';
import {polovicny} from './kreslenieKrovu.js';

const PREDLZ = 3000, PRESNE = 2;      // mm: o toľko ďalej môže byť nosný na novom mieste; koniec je tam, kde by ho ukončilo kreslenie
const smer = p => jednotkovy(odcitaj(p.b, p.a)), vzdialene = (A, B) => dlzka(odcitaj(A, B)) > PRESNE;
export const plochyNad = m => { const Pk = podklady(m.prvky, m.podlazia); return p => (Pk.strechaNad(p.pd, p.a, smer(p), 0, dlzka(odcitaj(p.b, p.a))) || {}).plochy; };

// námetok a krokvička ukončené ako pri kreslení, keby klik siahal o PREDLZ ďalej | null (nemajú na čom)
function akoKreslenie(m, p, typ) { const X = plus(p.b, smer(p), PREDLZ), k = polovicny(m, m.typy, typ, p.a, X, p.pd); return vzdialene(k.b, X) && !vzdialene(k.a, p.a) ? k : null; }
// čo po posune urobiť s koncami kusa | null
function drzKonce(m, p) {
  const typ = m.typy.find(t => t.id === p.tid), pred = predpona(p.tid); if (!typ) return null;
  if (pred === 'V') return ['a', 'b'].some(k => { const n = nosnyPriKonci(m.prvky, m.typy, p, k); return n && Math.abs(n.d) <= NA_BOKU; }) ? () => { Object.assign(p, naNosne(m.prvky, m.typy, p)); } : null;
  if (pred === 'KR' && typ.zarez > 0) { const F = plochyNad(m)(p), na = F && dotiahni(F, p.a, p.b).na; return na && na.some(Boolean) ? () => { const G = plochyNad(m)(p), k = G && poRovine(G, p.a, p.b, na); if (k) { p.a = k.a; p.b = k.b; } } : null; }
  if (pred !== 'N' && pred !== 'KR') return null; const bol = akoKreslenie(m, p, typ); if (!bol || vzdialene(bol.b, p.b)) return null;
  return () => { const k = akoKreslenie(m, p, typ); if (!k) return; p.b = k.b; if (k.rb == null) delete p.rb; else p.rb = k.rb; };
}
export function posunKusy(m, P, posun) { const D = P.map(p => drzKonce(m, p)); posun(); D.forEach(f => f && f()); }
