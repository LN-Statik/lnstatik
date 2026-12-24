// Valbové konce strechy: kde má byť nárožný väzník, námetky (rad na konci, pri rohu, vejár v rohu), krokvy a nárožné krokvy – len čiary, ako by ich človek nakreslil; skrátenie po nosný robí kreslenie (nadvaznost.js).
//   Koniec = strana so sklonom, pred ktorou stojí s ňou rovnobežný väzník (nosný) skôr, než sa valba skončí. Námetky delia miesto od rohu (roh) rovnomerne, najviac po rozostupe; pri kúte L a T idú po prvý kolmý väzník.
//   Kút nosný × nárožný: námetok doň nepríde (nemal by kde sedieť) – posunie sa tesne zaň; na bočnej strane tesne pred nosným námetok nie je, jeho miesto drží nosný.
//   Vejár: v rohu je na odkvape medzi námetkom a nárožím dvojnásobná medzera – šikmý námetok ju rozpolí (tak to má každá skutočná valba s väčším presahom).
// Vlastník: tento súbor (čistý výpočet); zvonka stranyStrechy(r) → strany obrysu, rohyValby({r, plochy}) → nárožie z každého rohu, pokialNarozie(R, n, par, k) → {D (pokiaľ po nároží R ide drevo s polovicou hrúbky k), presne (stojí tam väzník)}, UZOL a ZA_KUTOM (námetok pri kúte nosný × nárožný), valboveKonce({r, plochy}, V, o) → [{hrana, prvy (skutočný prvý námetok od rohu), L: [{pred: 'PN' | 'N' | 'NK' | 'KR', a, b, presne? (kus končí presne v b – pred väzníkom vo vrchole)}…] (v poradí kreslenia)}…].
//   V = nakreslené väzníky [{a, b, t (hrúbka), kr (miesto na krokvu)}] · o = {roh (prvý námetok od rohu), roz (najväčší rozostup námetkov, alebo zoznam polí od prvého), vejar, krokvicky, nk (nárožné krokvy; inak nárožný väzník až po vrchol), t: {N, PN, KR} (hrúbky), zaN, zaPN (horný pás za nosným)}
import {odcitaj, jednotkovy, kolmy, plus, skalar, vektorovy, dlzka} from './rovina.js';
import {presahHrany} from './strecha.js';
import {hranyStrechy, plochaNad} from './nadvaznost.js';
import {polohy} from './rad.js';

const NA_HRANE = 30, NAJKRATSIA = 500, NAJMENEJ = 600, OSTRY = 0.25;      // mm: koniec väzníka na strane; kratšia krokva sa nerobí; užšie pole na odkvape vejár nepotrebuje; sin uhla: vejár skoro rovnobežný s nárožím nemá zmysel
export const UZOL = 120, ZA_KUTOM = 150;      // mm: os námetku od kúta nosný × nárožný najmenej a keď sa zaň posúva (skutočné strechy 120 – 400)
const smer = (P, Q) => jednotkovy(odcitaj(Q, P)), rovnobezne = (u, v) => Math.abs(vektorovy(u, v)) < 0.02;

// polohy námetkov na strane medzi [od, po] rovnomerne najviac po roz: krajné, ktoré sú pri rohu, sa kladú (z, k). Keď by niektorý prišiel do kúta (uzly), ide tesne za kút a zvyšok sa rozdelí medzi takto posunuté; až keď to nevyjde, je rad o kus hustejší
function rozdel(od, po, roz, z, k, uzly = [], zlava = true) {
  if (Array.isArray(roz)) {      // zadané polia (zľava alebo zdola) platia tak, ako sú napísané; posledný námetok je pri druhom rohu
    const D = po - od, [a, b, x0, zn] = zlava ? [z, k, od, 1] : [k, z, po, -1], P = polohy(D, {roz}, UZOL).filter((x, i) => (a || i) && x < D - UZOL); return (b ? [...P, D] : P).map(x => x0 + zn * x); }
  if (po - od < 1) return z || k ? [od] : []; const rovno = (a, b, navyse = 0) => { const n = Math.max(1, Math.ceil((b - a) / roz - 1e-6)) + navyse; return Array.from({length: n + 1}, (_, i) => a + (b - a) * i / n); }, volno = P => Math.min(UZOL, ...P.flatMap(s => uzly.map(u => Math.abs(s - u)))), P0 = rovno(od, po);
  const zaKut = (a, b, zn) => { const u = uzly.find(u => (u - a) * zn > 0 && (u - (a + b) / 2) * zn < 0); return u != null && P0.some(s => Math.abs(s - u) < UZOL) ? zn * Math.min(zn * u + ZA_KUTOM, zn * a + roz) : null; }, a2 = zaKut(od, po, 1), b2 = zaKut(po, od, -1), posunute = [...(a2 != null ? [od] : []), ...rovno(a2 ?? od, b2 ?? po), ...(b2 != null ? [po] : [])];
  const P = [P0, ...((b2 ?? po) - (a2 ?? od) > 1 ? [posunute] : []), ...[1, 2, 3].map(n => rovno(od, po, n))].reduce((naj, P) => volno(P) > volno(naj) + 1 ? P : naj); return P.slice(z ? 0 : 1, k ? P.length : P.length - 1);
}

// pokiaľ po strane siaha jej plocha v hĺbke h (kúsky B v súradniciach strany), od miesta s v smere zn – ďalej je už strecha iného krídla
function siaha(B, h, s, zn) {
  const U = B.map(q => q.flatMap((p, i) => { const w = q[(i + 1) % q.length]; return (p[1] > h) === (w[1] > h) ? [] : [p[0] + (w[0] - p[0]) * (h - p[1]) / (w[1] - p[1])]; })).filter(x => x.length > 1).map(x => [Math.min(...x), Math.max(...x)]).sort((a, b) => (a[0] - b[0]) * zn); let k = s;
  for (const [a, b] of zn > 0 ? U : U.map(x => [x[1], x[0]])) if ((a - k) * zn < 5 && (b - k) * zn > 0) k = b; return k;
}
// strany obrysu strechy: {i, A, C (koniec), u (smer), n (dnu), L, sklon, p (presah)}
export const stranyStrechy = r => r.body.map((A, i) => { const C = r.body[(i + 1) % r.body.length], u = smer(A, C); return {i, A, C, u, n: kolmy(u), L: dlzka(odcitaj(C, A)), sklon: r.hrany[i].d === 'sklon', p: presahHrany(r, i)}; });
// roh i (medzi stranou i − 1 a i): nárožie z neho {P, v (smer), D (dĺžka po vrchol)} | null
export function rohyValby({r, plochy}) {
  const H = stranyStrechy(r), N = H.length, narozia = hranyStrechy(plochy).filter(h => h.narozie);
  return r.body.map((P, i) => { const a = H[(i - 1 + N) % N], b = H[i]; if (!a.sklon || !b.sklon || vektorovy(a.u, b.u) < 0.1) return null; const h = narozia.find(h => { const v = smer(h.A, h.B); return Math.abs(vektorovy(v, odcitaj(P, h.A))) < 5 && skalar(v, odcitaj(h.B, P)) > NAJKRATSIA && skalar(v, a.n) > 0 && skalar(v, b.n) > 0; }); return h ? {P, v: smer(h.A, h.B), D: skalar(smer(h.A, h.B), odcitaj(h.B, P))} : null; });
}
// nárožný ide po vrchol; keď je vo vrchole väzník, zreže sa pred jeho bokom. n = normála strany dnu, par = väzníky rovnobežné s ňou [{h (vzdialenosť osi od strany), t}]
export function pokialNarozie(R, n, par, k) { const vn = skalar(R.v, n), sn = Math.abs(vektorovy(R.v, n)), x = par.find(q => q.h + q.t / 2 > R.D * vn - 1 && q.h - q.t / 2 < R.D * vn + k / sn); return x ? {D: Math.min((x.h - x.t / 2 - k * sn) / vn, R.D - k * vn / sn - 1), presne: true} : {D: R.D, presne: false}; }
export function valboveKonce({r, plochy}, V, o) {
  const najviac = Math.max(...[].concat(o.roz)), H = stranyStrechy(r), N = H.length, out = [];
  const roh = rohyValby({r, plochy});
  for (const e of H) {
    const R1 = roh[e.i], R2 = roh[(e.i + 1) % N], f = plochy.filter(q => q.hrana === e.i); if (!e.sklon || !R1 && !R2 || !f.length) continue;
    const na = q => [skalar(odcitaj(q, e.A), e.u), skalar(odcitaj(q, e.A), e.n)], bod = (s, h) => plus(plus(e.A, e.u, s), e.n, h), vrchol = na(f.flatMap(q => q.body).reduce((p, q) => na(q)[1] > na(p)[1] + 1 ? q : p)), hlbka = vrchol[1];
    const X = V.map(v => ({v, a: na(v.a), b: na(v.b), par: rovnobezne(smer(v.a, v.b), e.u)})), par = X.filter(x => x.par).map(x => ({v: x.v, h: x.a[1], od: Math.min(x.a[0], x.b[0]), po: Math.max(x.a[0], x.b[0])})), nosne = par.filter(x => x.h > NAJKRATSIA && x.h < hlbka).sort((p, q) => p.h - q.h), nosny = s => nosne.find(x => x.od < s + 1 && x.po > s - 1);
    const kolme = X.filter(x => !x.par).flatMap(x => [x.a, x.b]).filter(q => Math.abs(q[1]) < NA_HRANE).map(q => q[0]);      // kde na stranu dosadajú kolmé väzníky (iné krídlo)
    // rohy strany: x = nosný, uzol = kde na strane leží kút nosný × nárožný, c = prvý námetok na strane, c2 = prvý na bočnej strane (null = jeho miesto drží nosný), hw = nosný na bočnej strane
    const rohy = e.L < o.roh + NAJKRATSIA ? [] : [[R1, 0, 1, H[(e.i - 1 + N) % N]], [R2, e.L, -1, H[(e.i + 1) % N]]].map(([R, s, zn, e2]) => { const x = R && nosny(s + zn * o.roh); if (!x) return null; const u = zn > 0 ? e.u : [-e.u[0], -e.u[1]], w = zn > 0 ? [-e2.u[0], -e2.u[1]] : e2.u, uzol = x.h * skalar(R.v, u) / skalar(R.v, e.n), hw = x.h / skalar(w, e.n); return {R, s, zn, e2, x, u, w, uzol, hw, c: Math.abs(o.roh - uzol) < UZOL / 2 ? uzol + UZOL : o.roh, c2: o.roh < hw - UZOL ? o.roh : null}; }).filter(Boolean); if (!rohy.length) continue;
    // rad pred nosným: od rohu po druhý roh, po prvý kolmý väzník alebo po koniec nosného
    const rad = new Set(), uzly = rohy.map(q => q.s + q.zn * q.uzol);
    for (const q of rohy) { const od = q.s + q.zn * q.c, druhy = rohy.find(w => w !== q), dalsi = kolme.filter(w => (w - od) * q.zn > 1).sort((a, b) => (a - b) * q.zn)[0], kraj = druhy ? null : siaha(f.map(p => p.body.map(na)), q.x.h - q.x.v.t / 2, q.s + q.zn * q.uzol, q.zn), po = druhy ? druhy.s + druhy.zn * druhy.c : q.zn > 0 ? Math.min(e.L, q.x.po, kraj) : Math.max(0, q.x.od, kraj), stop = dalsi != null && (dalsi - po) * q.zn < 0 ? dalsi : po, cely = !!druhy && stop === po; if (cely && q.zn < 0 || (stop - od) * q.zn < 0) continue;
      rozdel(Math.min(od, stop), Math.max(od, stop), o.roz, q.zn > 0 || cely, q.zn < 0 || cely, uzly, e.u[0] > 0.5 || Math.abs(e.u[0]) <= 0.5 && e.u[1] > 0).forEach(s => rad.add(Math.round(s * 10) / 10)); }
    const L = {PN: [], N: [], NK: [], KR: []}, daj = (pred, a, b, i) => L[pred].push({pred, a, b, ...i});
    for (const {R, e2, x, u, w, uzol, hw, c, c2} of rohy) {
      // nárožný za nosný, ďalej nárožná krokva po vrchol
      const vn = skalar(R.v, e.n), hore = q => plus(R.P, R.v, q), {D, presne} = pokialNarozie(R, e.n, par.map(q => ({h: q.h, t: q.v.t})), Math.max(o.t.KR, o.t.PN) / 2), zaNosnym = x.h / vn + x.v.t / 2 + o.zaPN, poPN = o.nk && D - zaNosnym > NAJKRATSIA && par.some(q => q.h > zaNosnym * vn && q.h < D * vn) ? zaNosnym : D;      // nárožná krokva má na čom ležať
      daj('PN', R.P, hore(poPN), presne && poPN === D && {presne}); if (poPN < D) daj('NK', hore(poPN), hore(D), presne && {presne});
      const naRozi = (g, s) => s / skalar(R.v, g), kolmaStrana = Math.abs(skalar(w, e.u)) < 0.3;      // vzdialenosť po nároží, kde ho pretne kolmica v mieste s
      if (c2 != null && kolmaStrana) for (const s of rozdel(c2, hw, najviac, true, false)) { const a = plus(R.P, w, s); daj('N', a, plus(a, e2.n, dlzka(odcitaj(hore(naRozi(w, s)), a)) + 200)); }
      // vejár na oboch stranách rohu: zo stredu odkvapu medzi rohom strechy a prvým námetkom (alebo nosným) dnu k nárožiu, tesne pred kútom pri ňom
      if (o.vejar) for (const [g, dir, p2, prvy, medza] of [[e, u, e2.p, c, uzol], [e2, w, e.p, c2 == null ? hw : c2, hw]]) { if ((prvy + p2) / 2 < NAJMENEJ) continue;
        const kNosnemu = g === e && prvy > medza - 1, d0 = naRozi(dir, Math.min(prvy, medza)), E = plus(plus(R.P, dir, (prvy - p2) / 2), g.n, -g.p), t = o.t.N, uhol = v => Math.abs(vektorovy(v, R.v)), cot = q => Math.sqrt(1 - q * q) / q, sa = uhol(g.n), sb = uhol(smer(E, hore(d0))); if (Math.min(sa, sb) < OSTRY) continue;
        const pred = kNosnemu ? x.v.t / 2 / vn + t / 2 / sb + t : t / 2 / sa + t / 2 / sb + t + t / 2 * (cot(sb) - cot(sa)), T = hore(d0 - pred), v = smer(E, T); daj('N', plus(E, v, g.p / Math.max(0.1, skalar(v, g.n))), plus(T, v, 60)); }
    }
    for (const s of rad) { const x = nosny(s); if (!x) continue; daj('N', bod(s, 0), bod(s, x.h));
      // krokva: vedľa námetku od nosného po nárožie, kde je za nosným ešte valba
      if (o.krokvicky && x.v.kr > 0) { const s2 = s + (s > vrchol[0] + 1 ? -1 : 1) * (o.t.N + o.t.KR) / 2, F = plochaNad(plochy, bod(s2, x.h + x.v.t / 2 + NAJKRATSIA)); if (F && F.hrana === e.i) daj('KR', bod(s2, x.h - x.v.t / 2 - o.zaN), bod(s2, hlbka)); } }
    out.push({hrana: e.i, prvy: Math.min(...rohy.map(q => q.c)), L: [...L.PN, ...L.N, ...L.NK, ...L.KR]});
  }
  return out;
}
