// Druh okna detailu (detail.js): roh a styk drevených stien v pôdoryse. Kusy sa posúvajú po svojej stene (st 1 = cez roh alebo priebežná, 2 = dosadajúca).
// Vlastník: tento súbor (čo znamená ťahanie, číslo a nový kus); kresba.js kreslí, panely.js údaje a nastavenia, model/upravyDetailu.js mení. Zvonka stenovy({druh: 'roh' | 'styk', typy: [id typu steny 1, id typu steny 2]}) → druh detailu (detail.js).
import {vsetkyDetaily, ROH0, STYK0} from '../model/rohySteny.js';
import {typSteny} from '../model/typSteny.js';
import {podorysDetailu} from '../model/podorysDetailu.js';
import {miesta, merane, kdeJe, chyt, posun, tahajKraj, pridaj, zmaz, kopiaDetailu, cislo} from '../model/upravyDetailu.js';
import {kresliDetail, rozsah, uchopy} from './kresba.js';
import {udaje, nastavenia} from './panely.js';

const PRAZDNY = [{i: 1, st: 1, co: 'stlpik', od: {r: 'kraj'}, w: 'b'}, {i: 2, st: 2, co: 'stlpik', od: {r: 'kraj'}, w: 'b'}];      // nový roh = krajný stĺpik oboch stien
const NASTROJE = [['stlpik', 'rezStojka', 'Stĺpik – klikni miesto; číslo + Enter = vzdialenosť, Tab = od čoho', 'Stĺpik'], ['odrezky', 'rezKus', 'Odrezky – klikni do medzery medzi dvoma kusmi', 'Odrezky'], ['rozpery', 'rezPriecnik', 'Rozpery – klikni za kus, od ktorého majú ísť', 'Rozpery']];
const OD = {kraj: 'Od kraja steny', stena: 'Od druhej steny', os: 'Od osi', lic1: 'Od ľavého líca', lic2: 'Od pravého líca'}, klM = N => N.r + (N.h || '');

export function stenovy({druh, typy}) {
  const T = typy.slice(); let D = {druh, T: []}; const P = K => podorysDetailu(druh, K, D.T), st = (K, i) => K.find(k => k.i === i).st;
  // vzdialenosti kusa: od pevných miest steny, od najbližšieho kusa vľavo a vpravo a od toho, od čoho sa meria → [{N (miesto), co (hrana kusa), X, d (so znamienkom), vlastna}…]
  function miery(K, {i}) { const q = kdeJe(K, D, i); if (!q) return []; const vl = merane(K, D, i), L = miesta(K, D, st(K, i), i), k1 = q.od + q.w, vedla = [L.filter(N => N.h === 'p' && N.s <= q.od + 0.5).sort((a, b) => b.s - a.s)[0], L.filter(N => N.h === 'l' && N.s >= k1 - 0.5).sort((a, b) => a.s - b.s)[0]]; return L.filter(N => typeof N.r === 'string' || vedla.includes(N) || vl.some(v => klM(v.M) === klM(N))).map(N => { const v = vl.find(x => klM(x.M) === klM(N)), co = v ? v.co : N.s <= q.od + 0.5 ? 'od' : N.s >= k1 - 0.5 ? 'po' : N.zn > 0 ? 'po' : 'od', X = co === 'od' ? q.od : co === 'po' ? k1 : q.od + q.w / 2; return {kl: klM(N), popis: typeof N.r === 'number' ? 'Od kusa ' + cislo(K, N.r) : OD[N.r], N, co, X, st: st(K, i), d: (X - N.s) * N.zn, vlastna: !!v}; }); }
  // napísané číslo: kus je od zvoleného miesta presne tak ďaleko, na tej strane, kde práve je; ťahanému kraju sa zmení len šírka
  function cislom(K, {i}, A, x, tah) { const o = (A.d < -0.5 ? -1 : 1) * x, q = kdeJe(K, D, i), s = A.N.s + A.N.zn * o; if (tah && tah.co !== 'stred') return tahajKraj(K, D, i, tah.co, s); return posun(K, D, i, A.co === 'od' ? s : A.co === 'po' ? s - q.w : s - q.w / 2, {co: A.co, m: {r: A.N.r, ...(A.N.h ? {h: A.N.h} : {}), ...(o ? {o: Math.round(o * 10) / 10} : {})}}); }
  function navrh(K, nastroj, [x, y], volby, dosah) {
    const p = P(K), w = y > D.T[0].h ? 2 : 1, [c, v] = p.zPlanu[w](x, y), t = D.T[w - 1], L = p.kusy.filter(q => q.st === w && q.co !== 'rozpery').sort((a, b) => a.od - b.od), vlavo = L.filter(q => q.od + q.w <= c + 0.5).at(-1), vpravo = L.find(q => q.od >= c - 0.5), daj = (N, ine) => ({K: N.K, v: {i: N.i}, ...ine});
    if (nastroj === 'odrezky') return vlavo && vpravo ? daj(pridaj(K, D, {st: w, co: 'odrezky', od: {r: vlavo.i, h: 'p'}, po: {r: vpravo.i, h: 'l'}, w: undefined}, 0)) : {chyba: 'Ukáž do medzery medzi dvoma kusmi.'};
    if (nastroj === 'rozpery') return vlavo ? daj(pridaj(K, D, {st: w, co: 'rozpery', od: {r: vlavo.i, h: 'p'}, v: 'b', l: v > t.h / 2 ? 'dnu' : 'von'}, 0)) : {chyba: 'Ukáž za kus, od ktorého majú rozpery ísť.'};
    const sirka = volby.lezi ? t.h : t.b, s0 = c - sirka / 2, C = chyt(K, D, w, s0, sirka, dosah); return daj(pridaj(K, D, {st: w, co: 'stlpik', ...(volby.lezi ? {w: 'h', v: 'b', l: v > t.h / 2 ? 'dnu' : 'von'} : {w: 'b'})}, Math.round(s0), C), {miery: true, nazov: C && C.nazov});
  }
  const typ = (i, id) => { T[i] = id; };
  return {
    nastroje: NASTROJE, prazdny: druh === 'roh' ? PRAZDNY : PRAZDNY.slice(1), volby: {lezi: false}, okraj: {l: 370, p: 320, h: 90, d: 170},
    nacitaj(model, k) { D = {druh, T: T.map(id => typSteny(model.typy, id))}; const L = vsetkyDetaily(druh, model.typy), q = L.find(x => x[0] === k) || L.find(x => x[0] === (druh === 'roh' ? ROH0 : STYK0)); return {kluc: q[0], nazov: q[1], K: kopiaDetailu(druh, q[0], model.typy, D.T)}; },
    rozsah: () => rozsah(druh, D.T), kresli: ({K, V, v, tah, miera}) => kresliDetail({druh, K, T: D.T, V, vyber: v && v.i, tah, miera}), uchopy: (K, v) => uchopy(P(K), K, v && v.i), vyberZ: q => ({i: q.i}),
    zacni(K, v, u, bod) { const q = kdeJe(K, D, v.i), w = st(K, v.i); return {v, co: u ? u.co : 'stred', st: w, q, od: bod ? P(K).zPlanu[w](...bod)[0] - q.od : 0}; },
    tahaj({v: {i}, co, st: w, q, od, K0}, bod, dosah) { const c = P(K0).zPlanu[w](...bod)[0]; if (co === 'stred') { const s0 = c - od, C = chyt(K0, D, w, s0, q.w, dosah, i); return {K: posun(K0, D, i, C ? C.s0 : Math.round(s0), C), nazov: C && C.nazov}; } const C = chyt(K0, D, w, c, 0, dosah, i, ['od']); return {K: tahajKraj(K0, D, i, co, C ? C.s0 : Math.round(c), C), nazov: C && C.nazov}; },
    miery, cislom, navrh, zmaz: (K, {i}) => zmaz(K, D, i), tipNad: (K, {i}) => st(K, i) === 1,      // pri stene cez roh je tabuľka nad kurzorom (kóty sú dole), pri druhej vpravo od neho
    udaje: c => udaje({...c, D, typy: T}), nastavenia: c => nastavenia({...c, D, typy: T, typ(i, id) { typ(i, id); c.obnov(); }}),
  };
}
