// Valbové konce naraz – pomôcka testov: k hotovým väzníkom doplní nárožné, námetky, vejár v rohu, krokvy a nárožné krokvy (v appke bola ponukou, 24. 12. zrušená: „toto automatické veci daj preč“).
//   Koniec = strana so sklonom, pred ktorou stojí s ňou rovnobežný väzník (nosný) skôr, než sa valba skončí. Námetky delia miesto od rohu (roh) rovnomerne, najviac po rozostupe; pri kúte L a T idú po prvý kolmý väzník.
//   Kút nosný × nárožný: námetok doň nepríde – posunie sa tesne zaň; na bočnej strane tesne pred nosným námetok nie je, jeho miesto drží nosný.
// Zvonka: doplnValbu(m, o, {pd, hl}) → {prvky, typy, ids, text, kluc} | null (niet čo doplniť); o = {roh, roz, rozy?, vejar, krokvicky, narozna}, VALBA = obvyklé nastavenie.
import {odcitaj, jednotkovy, plus, skalar, vektorovy, dlzka} from '../../app/model/rovina.js';
import {podklady} from '../../app/model/podklad.js';
import {plochaNad} from '../../app/model/nadvaznost.js';
import {polohy} from '../../app/model/rad.js';
import {stranyStrechy, rohyValby, pokialNarozie, UZOL, ZA_KUTOM} from '../../app/model/valba.js';
import {typVaznika} from '../../app/model/vaznik.js';
import {predpona, hrubkaVaznika} from '../../app/model/druhy.js';
import {noveId} from '../../app/projekt/model.js';
import {typNastroja, polovicny, rozTu, PREDPONA} from '../../app/zakazka/kreslenieKrovu.js';
import {lenCiste} from './ciste.mjs';

export const VALBA = {roh: 1200, vejar: true, krokvicky: true, narozna: true};
const NA_HRANE = 30, NAJKRATSIA = 500, NAJMENEJ = 600, OSTRY = 0.25, VEDLA = 100;      // mm: koniec väzníka na strane; kratšia krokva sa nerobí; užšie pole na odkvape vejár nepotrebuje; sin uhla: vejár skoro rovnobežný s nárožím nemá zmysel; kus bližšie na tom mieste už je
const smerPQ = (P, Q) => jednotkovy(odcitaj(Q, P)), rovnobezne = (u, v) => Math.abs(vektorovy(u, v)) < 0.02;
const smer = p => jednotkovy(odcitaj(p.b, p.a)), mm = v => Math.round(v).toLocaleString('sk-SK'), slovo = (n, L) => n + ' ' + L[n === 1 ? 0 : n < 5 ? 1 : 2];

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
function konceStrechy({r, plochy}, V, o) {
  const najviac = Math.max(...[].concat(o.roz)), H = stranyStrechy(r), N = H.length, out = [];
  const roh = rohyValby({r, plochy});
  for (const e of H) {
    const R1 = roh[e.i], R2 = roh[(e.i + 1) % N], f = plochy.filter(q => q.hrana === e.i); if (!e.sklon || !R1 && !R2 || !f.length) continue;
    const na = q => [skalar(odcitaj(q, e.A), e.u), skalar(odcitaj(q, e.A), e.n)], bod = (s, h) => plus(plus(e.A, e.u, s), e.n, h), vrchol = na(f.flatMap(q => q.body).reduce((p, q) => na(q)[1] > na(p)[1] + 1 ? q : p)), hlbka = vrchol[1];
    const X = V.map(v => ({v, a: na(v.a), b: na(v.b), par: rovnobezne(smerPQ(v.a, v.b), e.u)})), par = X.filter(x => x.par).map(x => ({v: x.v, h: x.a[1], od: Math.min(x.a[0], x.b[0]), po: Math.max(x.a[0], x.b[0])})), nosne = par.filter(x => x.h > NAJKRATSIA && x.h < hlbka).sort((p, q) => p.h - q.h), nosny = s => nosne.find(x => x.od < s + 1 && x.po > s - 1);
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
        const kNosnemu = g === e && prvy > medza - 1, d0 = naRozi(dir, Math.min(prvy, medza)), E = plus(plus(R.P, dir, (prvy - p2) / 2), g.n, -g.p), t = o.t.N, uhol = v => Math.abs(vektorovy(v, R.v)), cot = q => Math.sqrt(1 - q * q) / q, sa = uhol(g.n), sb = uhol(smerPQ(E, hore(d0))); if (Math.min(sa, sb) < OSTRY) continue;
        const pred = kNosnemu ? x.v.t / 2 / vn + t / 2 / sb + t : t / 2 / sa + t / 2 / sb + t + t / 2 * (cot(sb) - cot(sa)), T = hore(d0 - pred), v = smerPQ(E, T); daj('N', plus(E, v, g.p / Math.max(0.1, skalar(v, g.n))), plus(T, v, 60)); }
    }
    for (const s of rad) { const x = nosny(s); if (!x) continue; daj('N', bod(s, 0), bod(s, x.h));
      // krokva: vedľa námetku od nosného po nárožie, kde je za nosným ešte valba
      if (o.krokvicky && x.v.kr > 0) { const s2 = s + (s > vrchol[0] + 1 ? -1 : 1) * (o.t.N + o.t.KR) / 2, F = plochaNad(plochy, bod(s2, x.h + x.v.t / 2 + NAJKRATSIA)); if (F && F.hrana === e.i) daj('KR', bod(s2, x.h - x.v.t / 2 - o.zaN), bod(s2, hlbka)); } }
    out.push({hrana: e.i, prvy: Math.min(...rohy.map(q => q.c)), L: [...L.PN, ...L.N, ...L.NK, ...L.KR]});
  }
  return out;
}

// leží už kus toho istého druhu na čiare a→b?
const uzJe = (prvky, pred, {a, b}, vedla = VEDLA) => { const u = jednotkovy(odcitaj(b, a)), L = dlzka(odcitaj(b, a)); return prvky.some(p => { if (!p.a || !p.tid || predpona(p.tid) !== pred || Math.abs(vektorovy(u, smer(p))) > 0.05) return false; const s = [p.a, p.b].map(q => skalar(odcitaj(q, a), u)).sort((x, y) => x - y); return Math.abs(vektorovy(u, odcitaj([(p.a[0] + p.b[0]) / 2, (p.a[1] + p.b[1]) / 2], a))) < vedla && Math.min(s[1], L) - Math.max(s[0], 0) > 200; }); };
// valbové konce: nárožné, námetky, vejár a krokvy k hotovým väzníkom; koniec, na ktorom už námetky sú, sa neponúka
export function doplnValbu(m, o, kam) {
  o = {...VALBA, ...o}; const Pk = podklady(m.prvky, m.podlazia), V = m.prvky.filter(p => p.typ === 'vaznik' && p.pd === kam.pd && predpona(p.tid) === 'V').map(p => { const t = typVaznika(m.typy, p.tid); return {a: p.a, b: p.b, t: hrubkaVaznika(t, p), kr: t.kr || 0}; }); if (!V.length) return null;
  const typ = {}, jeKrov = pred => pred === 'KR' || pred === 'NK'; let typy = m.typy; for (const pred of ['PN', 'N', 'KR', 'NK']) typ[pred] = typNastroja(m.typy, jeKrov(pred) ? 'krov' : 'vaznik', {pred}, false, m.prvky);
  const nast = {roh: o.roh, roz: rozTu(o, 'N'), vejar: o.vejar, krokvicky: o.krokvicky, nk: o.narozna, t: {N: hrubkaVaznika(typ.N), PN: hrubkaVaznika(typ.PN), KR: typ.KR.ks}, zaN: typ.N.za || 0, zaPN: typ.PN.za || 0}, roz = Math.min(...[].concat(nast.roz)), konce = [];
  for (const r of m.prvky.filter(p => p.typ === 'strecha' && p.pd === kam.pd)) { const nad = Pk.strechaNad(kam.pd, r.body[0], jednotkovy(odcitaj(r.body[1], r.body[0])), 0, 1); if (nad && nad.r.id === r.id) konce.push(...konceStrechy(nad, V, nast).filter(e => !e.L.some(l => l.pred === 'N' && uzJe(m.prvky, 'N', l, roz / 2))).map(e => ({...e, r: r.id}))); }
  // kusy konca E k prvkom P0; kratky = nárožný väzník končí na nosnom a krokvy za ním nie sú
  const poloz = (P0, E, kratky) => { const P = P0.slice(), ids = [], druh = {}; for (const l of E.flatMap(e => e.L)) { const krov = jeKrov(l.pred), t = typ[l.pred]; if (kratky && krov || uzJe(P, l.pred, l)) continue; if (!typy.some(x => x.id === t.id)) typy = typy.concat([t]); const {za, ...k} = polovicny({prvky: P, podlazia: m.podlazia}, typy, t, l.a, l.b, kam.pd, null, Pk), p = {id: noveId(P, PREDPONA[krov ? 'krov' : 'vaznik']), typ: krov ? 'krov' : 'vaznik', pd: kam.pd, hl: kam.hl, ...k, tid: t.id};
      if (kratky && l.pred === 'PN') p.za = 0; else if (za > (t.za || 0) || l.presne && za != null) p.za = Math.max(0, za); if (l.presne && krov) { p.b = l.b.map(v => Math.round(v * 10) / 10); delete p.rb; } if (dlzka(odcitaj(p.b, p.a)) < 1 || l.pred === 'N' && dlzka(odcitaj(p.a, l.a)) > 1) continue; P.push(p); ids.push(p.id); (druh[l.pred] = druh[l.pred] || []).push(p.id); }
    const C = lenCiste({...m, prvky: P, typy}, ids, zle => (druh.NK || []).some(id => zle.has(id)) ? druh.KR || [] : []); return {...C, vsetky: C.ids.length === ids.length, narozne: (druh.PN || []).every(id => C.ids.includes(id))}; };      // bez nárožnej krokvy nemajú krokvy kde končiť
  if (!konce.length) return null; let prvky = m.prvky, ids = [], dobre = konce; const naraz = poloz(prvky, konce); if (naraz.vsetky) ({prvky, ids} = naraz); else dobre = konce.filter(e => { const q = [false, true].map(kratky => () => poloz(prvky, [e], kratky)).reduce((q, f) => q && q.narozne ? q : f(), null); if (!q.narozne || !q.ids.length) return false; prvky = q.prvky; ids.push(...q.ids); return true; }); if (!ids.length) return null;      // čo sa nedá čisto, sa neponúkne
  const pouzite = new Set(prvky.map(p => p.tid)); return {prvky, typy: typy.filter(t => pouzite.has(t.id) || m.typy.includes(t)), ids, kluc: 'valba ' + dobre.map(e => e.r + ':' + e.hrana), text: (dobre.length > 1 ? 'Valbové konce ' + dobre.length + '×' : 'Valbový koniec') + ': ' + slovo(ids.length, ['kus', 'kusy', 'kusov']) + ' · prvý námetok ' + mm(Math.min(...dobre.map(e => e.prvy))) + ' od rohu'};
}
