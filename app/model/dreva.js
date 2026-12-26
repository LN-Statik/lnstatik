// Všetky drevené prvky na jednom mieste: väzníky, väzby krovu, väznice, rámy drevených stien (drevostena.js) a drevené prvky z prvky.js (stĺp…). Každý má rovnaký tvar – kreslenie, výber, kontrola prienikov aj rez pracujú s hociktorým.
//   prvok {p, typ?, u, n, sirka, znacka?, tvar {S, z0…} | chyba, dreva: [{P, u, n, B: [[s, z]…], k0, k1, meno?}]}; drevo = doska: obrys B v rovine (u, zvislica) od bodu P, hrubá od k0 po k1 v smere n (mm)
// Vlastník: tento súbor; zvonka JE_KROV(typ), maRez(prvok) (dá sa otvoriť v reze alebo pohľade na stenu a tam upraviť), drevaModelu(prvky, typy, podlazia), podorys(prvok), podorysDreva(d), platneTypy(T), platnyKrov(p), typyDruhu(typy, druh), predvolenyTyp(druh, predpona?), volnyTyp(m, predpona) → číslo pre nový typ, ktoré nemá ani značka na výkrese.
import {vazniky, platneTypyVaznikov, platnyVaznik, TYP_VAZNIKA, NAVYSE} from './vaznik.js';
import {krovy, platneTypyKrovu, TYP_KROVU, TYP_VAZNICE, KROKVICKA} from './krov.js';
import {PODDRUHY, KRATKE, predpona} from './druhy.js';
import {volneId, cislaModelu} from './rovnakeKusy.js';
import {pasPodorysu, podorysDosky} from './podorysDreva.js';
import {panely, platneTypyPanelov, platnyPanel, TYP_W, TYP_GL} from './panel.js';
import {odcitaj, dlzka} from './rovina.js';
import {VLASTNE} from './prvky.js';
import {ramy} from './drevostena.js';
import {platneTypyStien, jeDrevena} from './typSteny.js';
import {platneDetaily} from './vlastneDetaily.js';
import {bezZmazanych, platneZmazane} from './zmazaneKusy.js';

export const JE_KROV = typ => typ === 'vaznik' || typ === 'krov' || typ === 'vaznica' || typ === 'panel';
export const maRez = p => JE_KROV(p.typ) && p.typ !== 'panel' || jeDrevena(p);      // väzník, väzba, väznica a drevená stena
export function drevaModelu(prvky, typy, podlazia) { const V = vazniky(prvky, typy, podlazia).concat(krovy(prvky, typy, podlazia), panely(prvky, typy, podlazia)).map(bezZmazanych).concat(ramy(prvky, typy, podlazia)); return VLASTNE.reduce((A, x) => x.dreva ? A.concat(x.dreva(prvky, typy, podlazia, A)) : A, V); }
export const platneTypy = T => { const Z = Array.isArray(T) ? T.filter(t => t && typeof t.id === 'string') : []; const poradie = new Map(Z.map((t, i) => [t.id, i])), sBez = t => { const L = platneZmazane(Z[poradie.get(t.id)].bez); return L.length ? {...t, bez: L} : t; }; return platneTypyVaznikov(Z).concat(platneTypyKrovu(Z), platneTypyPanelov(Z)).map(sBez).concat(platneTypyStien(Z), platneDetaily(Z), ...VLASTNE.map(x => x.typy ? x.typy(Z) : [])).sort((a, b) => poradie.get(a.id) - poradie.get(b.id)); };      // poradie typov ostáva, ako vznikli
export const platnyKrov = p => platnyVaznik(p) && (p.typ !== 'vaznica' || Number.isFinite(p.z)) && (p.typ !== 'panel' || platnyPanel(p));
// typy druhu (vaznik, krov, vaznica); s predponou len ten poddruh (druhy.js: V, N, PN, K, KR, NK, P)
export const typyDruhu = (typy, druh, pred = null) => { const P = pred ? [pred] : PODDRUHY[druh].map(x => x[0]); return typy.filter(t => P.includes(predpona(t.id))); };
export const volnyTyp = (m, pred) => volneId(m, pred, cislaModelu(drevaModelu(m.prvky, m.typy, m.podlazia)));
export const predvolenyTyp = (druh, pred = PODDRUHY[druh][0][0]) => Object.assign({id: pred + '1'}, {vaznik: TYP_VAZNIKA, krov: TYP_KROVU, vaznica: TYP_VAZNICE, panel: pred === 'GL' ? TYP_GL : TYP_W}[druh], NAVYSE[pred], KRATKE.has(pred) ? KROKVICKA : null);

export const podorys = x => { if (x.obrys) return x.obrys; const [a, b] = x.tvar ? x.tvar.S : [0, dlzka(odcitaj(x.p.b, x.p.a))]; return pasPodorysu(x.p.a, x.u, x.n, a, b, -x.sirka / 2, x.sirka / 2); };
export const podorysDreva = podorysDosky;
