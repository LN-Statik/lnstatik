// Úpravy vybratých prvkov: Posunúť (V) · Kopírovať (C) · Zrkadliť (Z) · Otočiť (O) – body klikom s prichytením alebo napísané číslo + Enter. Výpočet: app/model/premena.js, kopia.js.
//   Posunúť: odkiaľ → kam. Kopírovať: odkiaľ → kam (aj celý rad kópií), ďalší klik = ďalšia. Zrkadliť: dva body osi. Otočiť: stred, bod, ktorý sa má otočiť, a kam (alebo stred a uhol v °, + proti smeru hodín).
import {premen, posunT, otocT, zrkadloT, uholOtocenia} from '../model/premena.js';
import {kopirovatelne, kopirujPrvky} from '../model/kopia.js';
import {jeCast} from '../model/liatyBeton.js';
import {posunKusy} from '../zakazka/posunKrovu.js';
import {pole, seg, prepinac, dole} from '../zakazka/polia.js';

const mm = v => Math.round(v).toLocaleString('sk-SK') + ' mm', st = v => (Math.round(v * 10) / 10).toLocaleString('sk-SK') + '°', dl = (A, B) => Math.hypot(B[0] - A[0], B[1] - A[1]);
// vybrané prvky podľa premeny T: samy, alebo (nechat) ich kópie
//   väzník, krokva: čo na nich stojí alebo na čom samy končia, sa prispôsobí (posunKrovu.js); keď ide s nimi aj strecha alebo steny, ide všetko tak, ako stojí
const PODKLAD = new Set(['strecha', 'stena', 'nosnik']);
function naMieste(m, P, ids, T) { const V = P.filter(p => ids.includes(p.id)), krov = V.filter(p => p.typ === 'vaznik' || p.typ === 'krov'); if (!krov.length || V.some(p => PODKLAD.has(p.typ))) premen(P, ids, T); else posunKusy({...m, prvky: P}, krov, () => premen(P, ids, T)); return ids; }
const sprav = (c, T, nechat, popis) => { const P = JSON.parse(JSON.stringify(c.m.prvky)), ids = nechat ? kopirujPrvky(P, c.vybrane, T, c.m.typy) : naMieste(c.m, P, c.vybrane, T); return {prvky: P, ids, popis, hotovo: true, skoncit: true, vyber: ids}; };
const celePrvky = (co, kl) => c => !c.vybrane.length ? `Najprv vyber prvky, potom ${co} (${kl}).` : kopirovatelne(c.m.prvky, c.vybrane).length ? null : 'Vyber celý prvok – stenu, nie len jej časť.';
const moze = (c, co) => !c.vybrane.length ? 'Najprv vyber prvky, potom ' + co + '.' : c.vybrane.every(jeCast) ? 'Veniec a základ idú so stenou – vyber stenu.' : null;
const posun = (A, K, k = 1) => posunT([(K[0] - A[0]) * k, (K[1] - A[1]) * k]);
// rad kópií: vzdialenosť je medzi kusmi, alebo po posledný kus
const rad = (o, A, K) => Array.from({length: o.n}, (_, i) => posun(A, K, o.rozmer === 'koniec' ? (i + 1) / o.n : i + 1));
const riadokNechat = (c, k) => dole(prepinac('Nechať pôvodné', c.o.nechat, v => c.K.nastav(M => { M[k].nechat = v; })));

export const PREMENY = {nastroje: {
  posun: {vod: true, moze: c => moze(c, 'Posunúť (V)'), navrh: (c, body, K) => body.length ? sprav(c, posun(body[0], K), false, mm(dl(body[0], K))) : null},
  kopia: {vod: true, moze: celePrvky('Kopírovať', 'C'), moznosti: {n: 1, rozmer: 'krok'},
    navrh(c, body, K) { if (!body.length) return null; const L = dl(body[0], K); return {...sprav(c, rad(c.o, body[0], K), true, c.o.n > 1 ? c.o.n + ' ks po ' + mm(c.o.rozmer === 'koniec' ? L / c.o.n : L) : mm(L)), skoncit: false, dalej: [body[0]]}; },
    panel: c => [dole(pole('Počet kópií', c.o.n, '', v => c.K.nastav(M => { M.kopia.n = Math.round(v); }), {max: 200}), 'miera'), c.o.n > 1 ? dole(seg('Vzdialenosť', c.o.rozmer, [['krok', 'Medzi kusmi'], ['koniec', 'Po posledný']], v => c.K.nastav(M => { M.kopia.rozmer = v; }), 'data-rozmer')) : null]},
  zrkadlo: {vod: true, moze: celePrvky('Zrkadliť', 'Z'), moznosti: {nechat: true}, navrh: (c, body, K) => body.length && dl(body[0], K) >= 1 ? sprav(c, zrkadloT(body[0], K), c.o.nechat, 'os zrkadlenia') : null, panel: c => [riadokNechat(c, 'zrkadlo')]},
  otoc: {vod: true, moze: c => c.o.nechat ? celePrvky('Otočiť', 'O')(c) : moze(c, 'Otočiť (O)'), moznosti: {nechat: false}, zaklad: body => body[0], jednotka: '°',
    navrh(c, body, K) { if (body.length < 2) return body.length ? {popis: 'bod, ktorý sa má otočiť, alebo napíš uhol'} : null; if (dl(body[0], K) < 1) return {popis: ''}; const u = uholOtocenia(body[0], body[1], K); return sprav(c, otocT(body[0], u), c.o.nechat, st(u)); },
    cislo: (c, body, K, v) => body.length ? sprav(c, otocT(body[0], v), c.o.nechat, st(v)) : null, panel: c => [riadokNechat(c, 'otoc')]},
}};
