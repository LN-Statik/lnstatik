// Posun kusov krovu nabok (úchop stredu, Posunúť, Otočiť, nový rozostup radu): čo končilo tam, kde by ho ukončilo aj kreslenie – na boku nosného väzníka, na nároží, v úžľabí, v hrebeni – skončí tak aj na novom mieste. Vlastný koniec (kratší, voľný) si kus nechá.
//   (23. 12. používateľ: „ak som už niečo pridal a chcel upraviť, tam tiež boli nejaké chyby“ – námetok posunutý popri nároží prečnieval cez nárožný väzník alebo naň nedočiahol)
//   Čo na posunutom väzníku stojí, ide s ním: nárožné, námetky a väzníky sa skrátia alebo predĺžia po jeho bok, krokvy, ktoré pri ňom začínajú, začnú pri ňom aj na novom mieste (23. 12. používateľ: „osadil som valbový väzník.. a potom ho posunul.. nárožné väzníky sa neprispôsobili“).
//   Námetok, ktorému po posune nosný chýba, a krokva, z ktorej by ostal len kúsok, na novom mieste nemajú čo robiť – zmiznú (tak, ako by sa tam ani nenakreslili); koľko ich je, povie popis pri kurzore.
// Vlastník: tento súbor; zvonka posunKusy(m, P, posun) → [id zaniknutých] – mení prvky na mieste (P = posúvané prvky z m.prvky, posun = funkcia, ktorá ich posunie), plochyNad(m) → (p) → plochy strechy nad prvkom | undefined, akoKreslenie(m, p, podklady) → {b, rb?} | null a ukonci(p, k) → či kus na niečom končí (aj pre krovSoStrechou.js).
import {plus, odcitaj, jednotkovy, skalar, vektorovy, dlzka} from '../model/rovina.js';
import {predpona, KRATKE} from '../model/druhy.js';
import {podklady} from '../model/podklad.js';
import {nosnyPriKonci, naNosne, dotiahni, poRovine, NA_BOKU} from '../model/nadvaznost.js';
import {polovicny} from './kreslenieKrovu.js';

const PREDLZ = 3000, PRESNE = 2, PRI_NOSNOM = 2000, PRI_CIARE = 60, NAJKRATSI = 300;      // mm: o toľko ďalej môže byť nosný na novom mieste; koniec je tam, kde by ho ukončilo kreslenie; tak ďaleko od nosného môže krokva začínať (nárožná až za horným pásom nárožného väzníka); tak blízko tej istej čiary leží; kratší kus nemá zmysel
const smer = p => jednotkovy(odcitaj(p.b, p.a)), vzdialene = (A, B) => dlzka(odcitaj(A, B)) > PRESNE;
export const plochyNad = (m, Pk = podklady(m.prvky, m.podlazia)) => p => (Pk.strechaNad(p.pd, p.a, smer(p), 0, dlzka(odcitaj(p.b, p.a))) || {}).plochy;

// námetok, nárožný a krokva na väzníkoch ukončené ako pri kreslení, keby klik siahal o PREDLZ ďalej | null (nemajú na čom)
export function akoKreslenie(m, p, Pk) { const typ = m.typy.find(t => t.id === p.tid), X = plus(p.b, smer(p), PREDLZ), k = polovicny(m, m.typy, typ, p.a, X, p.pd, null, Pk, true); return vzdialene(k.b, X) && !vzdialene(k.a, p.a) ? k : null; }
export const ukonci = (p, k) => { if (!k || dlzka(odcitaj(k.b, p.a)) < NAJKRATSI) return false; p.b = k.b; if (k.rb == null) delete p.rb; else p.rb = k.rb; return true; };
// čo po posune urobiť s koncami kusa | null
function drzKonce(m, p, Pk) {
  const typ = m.typy.find(t => t.id === p.tid), pred = predpona(p.tid); if (!typ) return null;
  if (pred === 'V') return ['a', 'b'].some(k => { const n = nosnyPriKonci(m.prvky, m.typy, p, k); return n && Math.abs(n.d) <= NA_BOKU; }) ? () => { Object.assign(p, naNosne(m.prvky, m.typy, p)); } : null;
  if (pred === 'KR' && typ.zarez > 0) { const F = plochyNad(m, Pk)(p), na = F && dotiahni(F, p.a, p.b).na; return na && na.some(Boolean) ? () => { const G = plochyNad(m, Pk)(p), k = G && poRovine(G, p.a, p.b, na); if (k) { p.a = k.a; p.b = k.b; } } : null; }
  if (pred !== 'N' && pred !== 'KR') return null; const bol = akoKreslenie(m, p, Pk); if (!bol || vzdialene(bol.b, p.b)) return null;
  return () => { ukonci(p, akoKreslenie(m, p, Pk)); };
}

// kde čiara prvku p pretne os prvku v: vzdialenosť od bodu O v smere u | null (nepretne, alebo až ďaleko za jeho koncom)
function pretne(O, u, v) { const w = smer(v), sin = vektorovy(u, w), e = odcitaj(v.a, O); if (Math.abs(sin) < 0.2) return null; const q = vektorovy(e, u) / sin; return q < -PRI_NOSNOM || q > dlzka(odcitaj(v.b, v.a)) + PRI_NOSNOM ? null : vektorovy(e, w) / sin; }
// nový začiatok krokvy X na jej čiare → id, keď by z nej ostal len kúsok
const zacni = (p, X) => { if (skalar(smer(p), odcitaj(p.b, X)) < NAJKRATSI) return p.id; if (dlzka(odcitaj(X, p.a)) > 0.05) p.a = X.map(v => Math.round(v * 10) / 10); };
// kusy, ktoré na posúvaných prvkoch P stoja: čo s nimi urobiť po posune → id kusa, ktorý zanikne | nič (najprv nárožné, potom námetky – tie môžu končiť na nárožnom)
function zavisle(m, P, Pk) {
  const nosne = new Map(P.filter(p => p.typ === 'vaznik' && ['V', 'PN'].includes(predpona(p.tid))).map(p => [p.id, p])), out = {PN: [], N: [], ine: []}, naNich = new Set(nosne.keys()); if (!nosne.size) return [];
  const ine = m.prvky.filter(p => !P.includes(p) && P.some(q => q.pd === p.pd) && (p.typ === 'vaznik' || p.typ === 'krov') && m.typy.some(t => t.id === p.tid)), podla = pred => ine.filter(p => predpona(p.tid) === pred), na = (p, k) => { const n = nosnyPriKonci(m.prvky, m.typy, p, k); return n && Math.abs(n.d) <= NA_BOKU ? n.id : null; };
  for (const pred of ['PN', 'N']) for (const p of podla(pred)) if (naNich.has(na(p, 'b'))) { if (pred === 'PN') naNich.add(p.id); out[pred].push(() => { const dobre = ukonci(p, akoKreslenie(m, p, Pk)); if (pred === 'PN') return; if (!dobre || !nosnyPriKonci(m.prvky, m.typy, p, 'b')) return p.id; Object.assign(p, naNosne(m.prvky, m.typy, p)); }); }      // v kúte pri nárožnom siahne námetok až po nosný
  // nárožná krokva pokračuje za horným pásom nárožného väzníka
  const zaNaroznym = p => podla('PN').find(q => naNich.has(q.id) && Math.abs(vektorovy(smer(q), odcitaj(p.a, q.a))) < PRI_CIARE && Math.abs(vektorovy(smer(q), smer(p))) < 0.02 && skalar(smer(q), odcitaj(p.a, q.b)) > 0 && skalar(smer(q), odcitaj(p.a, q.b)) < PRI_NOSNOM);
  for (const p of podla('V')) for (const [k, z] of [['a', 'b'], ['b', 'a']]) { const v = nosne.get(na(p, k)); if (v) out.ine.push(() => { const u = jednotkovy(odcitaj(p[k], p[z])), s = pretne(p[z], u, v); if (s > NAJKRATSI) Object.assign(p, naNosne(m.prvky, m.typy, {...p, [k]: plus(p[z], u, s)}, [v])); }); }
  // krokva na väzníkoch začína pri tom, ktorý je jej začiatku najbližšie
  for (const p of ine.filter(p => p.typ === 'krov' && KRATKE.has(predpona(p.tid)) && !(m.typy.find(t => t.id === p.tid).zarez > 0))) { const u = smer(p), q = zaNaroznym(p), c = q && skalar(u, odcitaj(p.a, q.b)); if (q) { out.ine.push(() => zacni(p, plus(q.b, u, c))); continue; }
    const L = m.prvky.filter(v => v.typ === 'vaznik' && v.pd === p.pd && predpona(v.tid) === 'V').map(v => ({v, s: pretne(p.a, u, v)})).filter(x => x.s != null && Math.abs(x.s) < PRI_NOSNOM).sort((x, y) => Math.abs(x.s) - Math.abs(y.s))[0]; if (!L || !nosne.has(L.v.id)) continue;
    out.ine.push(() => { const s = pretne(p.a, u, L.v); if (s != null) return zacni(p, plus(p.a, u, s - L.s)); }); }
  return [...out.PN, ...out.N, ...out.ine];
}
export function posunKusy(m, P, posun) { const Pk = podklady(m.prvky, m.podlazia), D = P.map(p => drzKonce(m, p, Pk)), Z = zavisle(m, P, Pk); posun(); for (const f of D) if (f) f(); const prec = Z.map(f => f()).filter(Boolean); for (const id of prec) m.prvky.splice(m.prvky.findIndex(p => p.id === id), 1); return prec; }
