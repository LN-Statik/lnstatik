// Druh okna detailu (detail.js): orámovanie okna a dverí v pohľade na stenu zvonka. Stĺpik sa posúva po stene (sám aj na druhej strane otvoru), vodorovný kus na výšku; hrany menia, odkiaľ pokiaľ siaha.
// Vlastník: tento súbor (čo znamená ťahanie, číslo a nový kus); kresbaOtvoru.js kreslí, panelyOtvoru.js údaje a nastavenia, model/upravyOtvoru.js mení. Zvonka otvorovy({typy: [id typu steny], otvor: {d, w, h, p, pr?} (na čom sa ukazuje), vyska (steny), ram(m) → spôsob, ktorý tam teraz platí (ramOtvoru.js)}) → druh detailu (detail.js).
import {typSteny} from '../model/typSteny.js';
import {kusyOtvoru, vsetkyVzoryOtvoru} from '../model/ramOtvoru.js';
import {lezi} from '../model/detailOtvoru.js';
import {miestaPoStene, miestaNaVysku, merane, chyt, posun, tahaj, novy, pridaj, zmaz, polohaNaOsi, strana, cislo} from '../model/upravyOtvoru.js';
import {ukazka, rozsahOtvoru, kresliOtvor, uchopyOtvoru} from './kresbaOtvoru.js';
import {udaje, nastavenia} from './panelyOtvoru.js';

const PRAZDNY = [{i: 1, co: 'stlpik', od: {r: 'otvor'}, w: 'b'}];      // nové orámovanie = priebežný stĺpik z každej strany
const NASTROJE = [['stlpik', 'rezStojka', 'Stĺpik – klikni miesto; siaha medzi najbližšie vodorovné kusy; číslo + Enter = vzdialenosť, Tab = od čoho', 'Stĺpik'], ['priecka', 'rezParapet', 'Priečka – klikni nad alebo pod otvorom; siaha po najbližšie stĺpiky; číslo + Enter = výška, Tab = od čoho', 'Priečka'], ['preklad', 'rezPreklad', 'Preklad – klikni nad otvorom; siaha po najbližšie stĺpiky; číslo + Enter = výška, Tab = od čoho', 'Preklad']];
const VYSKA = ['dolu', 'hore'], OD = {otvor: 'Od hrany otvoru', os: 'Od stredu otvoru', hore: 'Od vrchu otvoru', dole: 'Od spodku otvoru', prah: 'Od dolného prahu', vrch: 'Od horného prahu'}, klM = N => N.r + (N.h || '');

export function otvorovy({typy: [tid0], otvor, vyska, ram}) {
  let tid = tid0, o = {...otvor}, v = vyska, U = null; const M = K => ukazka(K, U).M, kus = (K, i) => K.find(k => k.i === i);
  const kde = (K, S, [x, z]) => { const m = M(K); return {u: S === 'l' ? m.x0 - x : x - m.x1, z}; }, naOsi = (k, co) => co && co !== 'stred' ? VYSKA.includes(co) ? 'vyska' : 'po' : lezi(k) ? 'vyska' : 'po';
  // vzdialenosti kusa na osi, po ktorej sa posúva (alebo ťahá): od najbližšieho pevného miesta a najbližšieho kusa z oboch strán a od toho, od čoho sa meria
  function miery(K, {i, S: S0}, tah) {
    const k = kus(K, i), S = strana(k, S0 || 'l'), m = M(K), co0 = tah && tah.co !== 'stred' ? tah.co : null, os = naOsi(k, co0), L = os === 'vyska' ? miestaNaVysku(K, m, i) : miestaPoStene(K, m, i, S), q = polohaNaOsi(K, m, i, S, co0), vl = merane(K, m, i, S).filter(x => (VYSKA.includes(x.co) ? 'vyska' : 'po') === os && (!co0 || x.co === co0)); if (!q) return [];
    const naj = (P, zn) => P.filter(N => zn < 0 ? N.s <= q[0] + 0.5 : N.s >= q[1] - 0.5).sort((a, b) => zn < 0 ? b.s - a.s : a.s - b.s)[0], pevne = L.filter(N => typeof N.r === 'string' && N.r !== 'os'), kusy = L.filter(N => typeof N.r === 'number'), vyber = [naj(pevne, -1), naj(pevne, 1), naj(kusy, -1), naj(kusy, 1)];
    return L.filter(N => vyber.includes(N) || vl.some(x => klM(x.M) === klM(N))).map(N => { const x = vl.find(y => klM(y.M) === klM(N)), [A, B] = co0 ? [co0, co0] : os === 'vyska' ? VYSKA : ['od', 'po'], co = x ? x.co : N.s <= q[0] + 0.5 ? A : N.s >= q[1] - 0.5 ? B : N.zn > 0 ? B : A, X = co === A ? q[0] : q[1]; return {kl: klM(N), popis: typeof N.r === 'number' ? 'Od kusa ' + cislo(K, N.r) : OD[N.r], N, co, X, os, S, d: (X - N.s) * N.zn, vlastna: !!x}; });
  }
  // napísané číslo: hrana je od zvoleného miesta presne tak ďaleko, na tej strane, kde práve je; ťahanej hrane sa zmení len jej miesto
  function cislom(K, {i, S: S0}, A, x, tah) { const k = kus(K, i), S = strana(k, S0 || 'l'), m = M(K), c = (A.d < -0.5 ? -1 : 1) * x, s = A.N.s + A.N.zn * c, C = {co: A.co, m: {r: A.N.r, ...(A.N.h ? {h: A.N.h} : {}), ...(c ? {o: Math.round(c * 10) / 10} : {})}}; return tah && tah.co !== 'stred' ? tahaj(K, m, i, tah.co, S, s, naOsi(k, tah.co) === naOsi(k) ? null : C) : posun(K, m, i, S, s, C); }
  function navrh(K, nastroj, bod, volby, dosah) {
    const m = M(K), S = bod[0] < (m.x0 + m.x1) / 2 ? 'l' : 'p', {u, z} = kde(K, S, bod), pol = (m.x1 - m.x0) / 2, vStrede = nastroj === 'stlpik' && Math.abs(u + pol) < Math.max(dosah, m.b / 2); if (nastroj === 'stlpik' && u < 0 && z > m.dole && z < m.hore) return {chyba: 'V otvore stĺpik byť nemôže.'}; if (nastroj !== 'stlpik' && z > m.dole && z < m.hore) return {chyba: 'Ukáž nad otvor alebo pod neho.'}; if (nastroj === 'preklad' && z < m.hore) return {chyba: 'Preklad patrí nad otvor.'};
    const k = novy(K, m, {co: nastroj, ...(nastroj === 'stlpik' && (volby.jedna || vStrede) ? {s: S} : {})}, S, u, z), w = lezi(k) ? k.co === 'preklad' ? m.pr : m.pa : m.b, s0 = lezi(k) ? z - w / 2 : u - w / 2, C = vStrede ? {s0: -pol - w / 2, co: 'od', m: {r: 'os', o: -w / 2}, nazov: 'stred otvoru'} : chyt(K, m, {kus: k, S}, s0, w, dosah), N = pridaj(K, m, k, S, Math.round(s0), C); return {K: N.K, v: {i: N.i, S}, nazov: C && C.nazov, miery: true};
  }
  return {
    nastroje: NASTROJE, prazdny: PRAZDNY, volby: {jedna: false}, okraj: {l: 400, p: 320, h: 50, d: 150},
    nacitaj(model) { U = {t: typSteny(model.typy, tid), o, v}; const r = ram(model); return {kluc: r.v, nazov: vsetkyVzoryOtvoru(model.typy).find(q => q[0] === r.v)[1], K: JSON.parse(JSON.stringify(kusyOtvoru(r)))}; },
    rozsah: () => rozsahOtvoru(U), kresli: ({K, V, v: vyb, tah, miera}) => kresliOtvor({K, U, V, v: vyb, tah, miera}), uchopy: (K, vyb) => uchopyOtvoru(K, U, vyb), vyberZ: q => ({i: q.i, S: q.S || q.strana || 'l'}),
    zacni(K, vyb, u, bod) { const k = kus(K, vyb.i), S = strana(k, vyb.S || 'l'), P = polohaNaOsi(K, M(K), vyb.i, S, null), b = bod && kde(K, S, bod); return {v: {...vyb, S: u && u.co === 'kon' ? u.S : S}, co: u ? u.co : 'stred', od: b ? (lezi(k) ? b.z : b.u) - P[0] : 0, w: P[1] - P[0]}; },
    tahaj({v: {i, S}, co, od, w, K0}, bod, dosah) { const k = kus(K0, i), m = M(K0), b = kde(K0, S, bod); if (co === 'stred') { const s0 = (lezi(k) ? b.z : b.u) - od, C = chyt(K0, m, {i, S}, s0, w, dosah); return {K: posun(K0, m, i, S, C ? C.s0 : Math.round(s0), C), nazov: C && C.nazov}; } const s0 = VYSKA.includes(co) ? b.z : b.u, C = chyt(K0, m, {i, co, S}, s0, 0, dosah); return {K: tahaj(K0, m, i, co, S, C ? C.s0 : Math.round(s0), C), nazov: C && C.nazov}; },
    miery, cislom, navrh, zmaz: (K, {i}) => zmaz(K, M(K), i), tipNad: () => false,
    udaje: c => udaje({...c, U}), nastavenia: c => nastavenia({...c, U, tid, skus(zmeny) { if (zmeny.tid) tid = zmeny.tid; if (zmeny.v) v = zmeny.v; o = {...o, ...zmeny.o}; c.obnov(); }}),
  };
}
