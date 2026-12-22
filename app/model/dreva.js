// Všetky drevené prvky krovu na jednom mieste: väzníky, väzby krovu, väznice. Každý má rovnaký tvar – kreslenie, výber, kontrola prienikov aj rez pracujú s hociktorým.
//   prvok {p, typ?, u, n, sirka, znacka?, tvar {S, z0…} | chyba, dreva: [{P, u, n, B: [[s, z]…], k0, k1, meno?}]}; drevo = doska: obrys B v rovine (u, zvislica) od bodu P, hrubá od k0 po k1 v smere n (mm)
// Vlastník: tento súbor; zvonka PISMENO, JE_KROV(typ), drevaModelu(prvky, typy, podlazia), podorys(prvok), podorysDreva(d), platneTypy(T), platnyKrov(p), typyDruhu(typy, druh), predvolenyTyp(druh).
import {vazniky, platneTypyVaznikov, platnyVaznik, TYP_VAZNIKA} from './vaznik.js';
import {krovy, platneTypyKrovu, TYP_KROVU, TYP_VAZNICE} from './krov.js';
import {odcitaj, dlzka, plus} from './rovina.js';

export const PISMENO = {vaznik: 'V', krov: 'K', vaznica: 'P'};      // typy väzníkov V1…, priečnych väzieb K1…, pozdĺžnych (väzníc) P1…
export const JE_KROV = typ => typ === 'vaznik' || typ === 'krov' || typ === 'vaznica';
export const drevaModelu = (prvky, typy, podlazia) => vazniky(prvky, typy, podlazia).concat(krovy(prvky, typy, podlazia));
export const platneTypy = T => { const Z = Array.isArray(T) ? T.filter(t => t && typeof t.id === 'string') : []; return platneTypyVaznikov(Z).concat(platneTypyKrovu(Z)); };
export const platnyKrov = p => platnyVaznik(p) && (p.typ !== 'vaznica' || Number.isFinite(p.z));
export const typyDruhu = (typy, druh) => typy.filter(t => t.id[0] === PISMENO[druh]);
export const predvolenyTyp = druh => Object.assign({id: PISMENO[druh] + '1'}, {vaznik: TYP_VAZNIKA, krov: TYP_KROVU, vaznica: TYP_VAZNICE}[druh]);

const pas = (P, u, n, a, b, k0, k1) => { const B = s => plus(P, u, s); return [plus(B(a), n, k0), plus(B(b), n, k0), plus(B(b), n, k1), plus(B(a), n, k1)]; };
export const podorys = x => { const [a, b] = x.tvar ? x.tvar.S : [0, dlzka(odcitaj(x.p.b, x.p.a))]; return pas(x.p.a, x.u, x.n, a, b, -x.sirka / 2, x.sirka / 2); };
export const podorysDreva = d => { const S = d.B.map(q => q[0]); return pas(d.P, d.u, d.n, Math.min(...S), Math.max(...S), d.k0, d.k1); };
