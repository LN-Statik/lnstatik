// Drevené steny v modeli: z polohy stien v pôdoryse (rohy, styky, otvory) spočíta rám každej z nich ako drevený prvok v tvare z dreva.js – kreslenie, výber, kontrola prienikov aj výkaz reziva fungujú samy.
//   stena navyše: tid (typ – typSteny.js), c (číslo značky AW01…, drží sa steny), rohy {a, b: 'p' ide cez roh | 's' dosadá}, von (1 | −1 = vonkajšia strana vľavo / vpravo od smeru a → b; bez voľby sa nájde podľa ostatných stien), rk ('b' = raster od konca), ro (posun rastra, mm),
//     otvory (otvory.js), st a bez = ručné úpravy rámu (upravyRamu.js)
//   Rám leží na osi steny a hrúbka steny = hĺbka stojky, takže rohy, líce, úchopy, strecha nad stenami aj podpery krovu platia rovno pre rám; vrstvy (skladby typu) sú po stranách a nič nenesú.
// Vlastník: tento súbor; zvonka ramy(prvky, typy, podlazia) → [{p, typ, u, n, sirka, znacka, von, dreva (kluc = kľúč kusu, rozmer), tvar, chyby, konce, raster [osi], smer (1 | −1, odkiaľ raster ide)}], znackaSteny(w, typy), ocislujSteny(prvky, typy, znova?), vonkajsia(w, steny) → 1 | −1, dosadRohy(prvky), platneSteny(m),
//   zmenTyp(prvky, typy, w, tid), upravTyp(m, id, fn(typ)) (zmena skladby – platí pre všetky steny typu), novyTyp(m, vzor) → typ, deliaceMiesta(x) → [s], cislaKusov(V) → Map(drevo → číslo), hmotnost(x) → kg, stuzenie(x) → {useky: [[od, do, ráta sa]], dlzka}.
import {odcitaj, jednotkovy, kolmy, plus, skalar, vektorovy, priesecnik} from './rovina.js';
import {telesaStien, koniecSteny, rozsahRamu, rohyDriev} from './steny.js';
import {jeDrevena, typSteny, vsetkyTypy, PREDPONA_STENY} from './typSteny.js';
import {ramSteny, osiRastra} from './ram.js';
import {platneOtvory, useky} from './otvory.js';
import {zmenHrubku} from './upravy.js';
import {vyskyNosnika} from './nosnik.js';
import {pamat} from './pamat.js';

const mm = v => Math.round(v).toLocaleString('sk-SK'), smer = w => jednotkovy(odcitaj(w.b, w.a)), dva = n => String(n).padStart(2, '0');
export const znackaSteny = (w, typy) => typSteny(typy, w.tid).pred + dva(w.c || 0);

// čísla značiek: každá stena má svoje a drží si ho (zmazanie ani presun ich nepomenia); nová alebo skopírovaná dostane ďalšie voľné. znova = všetky odznova v poradí zľava dole okolo domu
export function ocislujSteny(prvky, typy, znova = false) {
  const S = prvky.filter(jeDrevena), rad = w => typSteny(typy, w.tid).pred, stred = w => plus(w.a, odcitaj(w.b, w.a), 0.5);
  if (znova && S.length) { const M = S.map(stred), c = [0, 1].map(i => (Math.min(...M.map(p => p[i])) + Math.max(...M.map(p => p[i]))) / 2), uhol = w => { const p = stred(w); return ((Math.atan2(p[1] - c[1], p[0] - c[0]) * 180 / Math.PI + 135) % 360 + 360) % 360; }; S.forEach(w => { delete w.c; }); S.sort((p, q) => uhol(p) - uhol(q)); }
  for (const pred of new Set(S.map(rad))) { const L = S.filter(w => rad(w) === pred), je = new Set(); for (const w of L) { if (!(Number.isInteger(w.c) && w.c > 0) || je.has(w.c)) delete w.c; else je.add(w.c); }
    let n = Math.max(0, ...je); for (const w of L) if (!w.c) w.c = ++n; }
}

// vonkajšia strana: voľba používateľa, inak strana, z ktorej kolmica zo steny nepretne žiadnu inú; keď je voľná každá, vpravo od smeru kreslenia (dom kreslený proti smeru hodín)
export function vonkajsia(w, steny) {
  if (w.von === 1 || w.von === -1) return w.von; const n = kolmy(smer(w)), pocet = zn => Math.min(...[0.3, 0.5, 0.7].map(f => { const M = plus(w.a, odcitaj(w.b, w.a), f), v = [n[0] * zn, n[1] * zn]; return steny.filter(o => { if (o === w || o.pd !== w.pd) return false; const e = odcitaj(o.b, o.a), d = vektorovy(v, e); if (Math.abs(d) < 1e-9) return false; const g = odcitaj(o.a, M), t = vektorovy(g, e) / d, s = vektorovy(g, v) / d; return t > 1 && s >= 0 && s <= 1; }).length; }));
  const l = pocet(1), p = pocet(-1); return l === 0 && p > 0 ? 1 : p === 0 ? -1 : l % 2 === 0 && p % 2 === 1 ? 1 : -1;
}

// rám jednej steny: pri ťahaní sa mení len tá, s ktorou sa hýbe – ostatné si nechajú svoje drevá (aj hotový tvar na ploche)
const ramRaz = pamat(400);
export function ramy(prvky, typy, podlazia) {
  const steny = prvky.filter(p => p.typ === 'stena'); if (!steny.some(jeDrevena)) return [];
  const T = telesaStien(steny), K = new Map(steny.map(w => [w, {a: koniecSteny(w, 'a', steny), b: koniecSteny(w, 'b', steny)}])), D = steny.filter(jeDrevena), nosniky = prvky.filter(p => p.typ === 'nosnik'); return D.map(w => ram(w, {T, K, D, steny, typy, podlazia, nosniky}));
}
// os steny q na stene o: {s (po o), t (šírka záberu)}
const naStene = (q, k, o) => { const uq = smer(q), uo = smer(o), X = priesecnik(q[k], uq, o.a, uo); return X ? {id: q.id, s: skalar(odcitaj(X, o.a), uo), t: q.t / Math.max(0.2, Math.abs(vektorovy(uq, uo)))} : null; };

// nosníky, ktoré do steny vchádzajú (aj cez ňu prechádzajú) v jej výške: [{id, s0, s1 (po stene, pri šikmom širšie), z0, z1 (od spodku steny)}]
function kapsy(w, u, nosniky, podlazia, z) {
  return nosniky.flatMap(q => { const uq = smer(q), sin = Math.abs(vektorovy(uq, u)); if (sin < 0.2) return []; const X = priesecnik(q.a, uq, w.a, u), t = skalar(odcitaj(X, q.a), uq), L = skalar(odcitaj(q.b, q.a), uq), siaha = w.t / 2 / sin; if (Math.min(L, t + siaha) - Math.max(0, t - siaha) < 1) return [];
    const s = skalar(odcitaj(X, w.a), u), pol = (q.s[0] + w.t * Math.abs(skalar(uq, u))) / 2 / sin, [z0, z1] = vyskyNosnika(q, podlazia.find(x => x.id === q.pd) || podlazia[0]).map(v => v - z); return z1 > 0 && z0 < w.v ? [{id: q.id, s0: s - pol, s1: s + pol, z0, z1}] : []; });
}
function ram(w, {T, K, D, steny, typy, podlazia, nosniky}) {
  const typ = typSteny(typy, w.tid), u = smer(w), n = kolmy(u), pd = podlazia.find(x => x.id === w.pd) || podlazia[0], [L0, L1] = rozsahRamu(w, T.get(w.id).stena), E = K.get(w), von = vonkajsia(w, steny);
  const konce = ['a', 'b'].map(k => (E[k].druh === 'roh' || E[k].druh === 'spoj') && E[k].o.some(jeDrevena) ? 'roh' : E[k].druh === 'styk' ? 'styk' : 'volny');
  // vnútorné steny, ktoré na túto dosadajú bokom (aj skrátená stena v rohu)
  const styky = D.filter(q => q !== w && q.pd === w.pd).flatMap(q => ['a', 'b'].map(k => { const e = K.get(q)[k]; return e.o.includes(w) && (e.druh === 'styk' || e.druh === 'roh' && e.kO && !e.dlha) ? naStene(q, k, w) : null; })).filter(Boolean);
  // raster od vonkajšieho rohu domu: stena, ktorá na roh len dosadá, ho začína až za hrúbkou prechádzajúcej (dosky zvonka idú cez jej čelo)
  const odKonca = w.rk === 'b', e = E[odKonca ? 'b' : 'a'], o = e.druh === 'roh' && !e.dlha && e.kO ? e.o[0] : null, zaRohom = o ? o.t / Math.max(0.2, Math.abs(vektorovy(u, smer(o)))) : 0, r0 = odKonca ? L1 + zaRohom - (w.ro || 0) : L0 - zaRohom + (w.ro || 0);
  const vstup = {typ, L0, L1, v: w.v, konce, r0, smer: odKonca ? -1 : 1, T: styky, otvory: w.otvory, st: w.st, bez: w.bez}, kap = nosniky.length ? kapsy(w, u, nosniky, podlazia, pd.z) : []; if (kap.length) vstup.kapsy = kap; const z0 = pd.z, h = typ.h / 2, {dreva, chyby, zp, zv} = ramRaz(JSON.stringify([vstup, w.a, u, z0, von]), () => hotovy(ramSteny(vstup)));
  return {p: w, typ, u, n, sirka: w.t, znacka: znackaSteny(w, typy), von, dreva, chyby, konce: E, raster: osiRastra(typ, L0, L1, r0, vstup.smer).map(q => q[1]), smer: vstup.smer, tvar: {S: [L0, L1], H: [[L0, z0 + w.v], [L1, z0 + w.v]], z0, vrch: z0 + w.v, zp: z0 + zp, zv: z0 + zv, osi: [], opory: []}};
  function hotovy(r) { const dreva = r.kusy.map(x => { const s = x.sirka, k = !s ? [-h, h] : x.strana === 2 ? [-s / 2, s / 2] : (x.strana === 0) === (von > 0) ? [h - s, h] : [-h, s - h], [a, b, L] = x.meno === 'stojka' ? [x.s1 - x.s0, typ.h, x.z1 - x.z0] : [x.z1 - x.z0, s || typ.h, x.s1 - x.s0];
    return {meno: x.meno, kluc: x.k, P: w.a.slice(), u, n, B: x.B.map(([p, z]) => [p, z + z0]), k0: k[0], k1: k[1], rozmer: {a: Math.round(Math.min(a, b)), b: Math.round(Math.max(a, b)), L: Math.round(L)}, ...(x.rucna ? {rucna: x.rucna} : {})}; });
    const chyby = r.chyby.slice(); if (L1 - L0 > typ.pan + 1) chyby.push({t: 'stena ' + mm(L1 - L0) + ' je dlhšia ako panel ' + mm(typ.pan), dlha: true}); return {dreva, chyby, zp: r.zp, zv: r.zv}; }
}

// výslovná voľba do rohov, ktoré ju nemajú (pri kreslení a ťahaní) – kto ide cez roh, sa potom neprehodí len preto, že sa zmenila dĺžka
export function dosadRohy(prvky, len = null) { for (const {w, k, o, kO} of rohyDriev(prvky.filter(p => p.typ === 'stena'))) { if (len && !len.includes(w.id) && !len.includes(o.id)) continue; if ((w.rohy && w.rohy[k]) || (o.rohy && o.rohy[kO])) continue; prehod(o, kO, w, k); } }
// stena w ide koncom k cez roh, stena o na ňu koncom kO dosadá
export function prehod(w, k, o, kO) { w.rohy = {...w.rohy, [k]: 'p'}; o.rohy = {...o.rohy, [kO]: 's'}; }

// iný typ: hrúbka podľa neho (na mieste ostáva čiara, po ktorej sa kreslila), ručné úpravy rámu ostávajú; tid null = murovaná stena
export function zmenTyp(prvky, typy, w, tid, t = null) { if (tid) { w.tid = tid; w.pom = null; } else for (const k of ['tid', 'c', 'rohy', 'rk', 'ro', 'st', 'bez', 'von', 'op']) delete w[k]; zmenHrubku(prvky, w, t || typSteny(typy, tid).h); ocislujSteny(prvky, typy); }

export function upravTyp(m, id, fn) { let t = m.typy.find(x => x.id === id); if (!t) m.typy.push(t = JSON.parse(JSON.stringify(typSteny(m.typy, id)))); const h = t.h; fn(t); if (t.h !== h) for (const w of m.prvky.filter(p => p.tid === id && p.typ === 'stena')) zmenHrubku(m.prvky, w, t.h); ocislujSteny(m.prvky, m.typy); }
export function novyTyp(m, vzor) { const n = Math.max(...vsetkyTypy(m.typy).map(t => +t.id.slice(2))) + 1, t = {...JSON.parse(JSON.stringify(vzor)), id: PREDPONA_STENY + n, n: (vzor.n.replace(/ \d+$/, '') + ' ' + n).slice(0, 40)}; m.typy.push(t); return t; }

// kde rozdeliť stenu dlhšiu ako panel: rovnaké časti posunuté na os pripojenej steny (do 1,5 m), inak na raster mimo otvorov
export function deliaceMiesta(x) {
  const {typ, p: w} = x, [L0, L1] = x.tvar.S, k = Math.ceil((L1 - L0) / typ.pan); if (k < 2) return []; const k0 = typ.trn * typ.b + typ.roh, volne = s => !(w.otvory || []).some(o => s > o.s - k0 && s < o.s + o.w + k0);
  const osi = [...new Set(x.dreva.filter(d => /^t/.test(d.kluc)).map(d => d.kluc.split(':')[0]))].map(t => { const B = x.dreva.filter(d => d.kluc.startsWith(t + ':')).flatMap(d => d.B.map(q => q[0])); return (Math.min(...B) + Math.max(...B)) / 2; }), raster = x.dreva.filter(d => /^r\d+$/.test(d.kluc)).map(d => (d.B[0][0] + d.B[1][0]) / 2);
  return Array.from({length: k - 1}, (_, i) => { const s = L0 + (L1 - L0) * (i + 1) / k, naj = (L, d) => L.filter(q => Math.abs(q - s) <= d && volne(q)).sort((p, q) => Math.abs(p - s) - Math.abs(q - s))[0]; return Math.round(naj(osi, 1500) ?? naj(raster, 3000) ?? s); });
}

// rovnaké kusy (prierez, dĺžka, výrezy) majú v celom projekte jedno číslo – ako na výrobnom zozname
const klucKusu = d => { const {a, b, L} = d.rozmer, x0 = Math.min(...d.B.map(q => q[0])), z0 = Math.min(...d.B.map(q => q[1])); return [a, b, L, d.B.length > 4 ? d.B.map(q => Math.round(q[0] - x0) + ',' + Math.round(q[1] - z0)).join(' ') : ''].join('|'); };
export function cislaKusov(V) {
  const D = V.filter(x => x.p.typ === 'stena').flatMap(x => x.dreva), M = new Map(D.map(d => [klucKusu(d), d.rozmer])), poradie = [...M].sort(([k, p], [l, q]) => p.a * p.b - q.a * q.b || p.a - q.a || p.L - q.L || (k < l ? -1 : 1)).map(([k]) => k), C = new Map(poradie.map((k, i) => [k, i + 1]));
  return new Map(D.map(d => [d, C.get(klucKusu(d))]));
}
export const hmotnost = x => x.dreva.reduce((s, d) => s + d.rozmer.a * d.rozmer.b * d.rozmer.L, 0) / 1e9 * x.typ.hm;
// úseky steny medzi otvormi: do stuženia sa ráta len ten, ktorý má aspoň štvrtinu výšky steny (STN EN 1995-1-1, 9.2.4.2)
export function stuzenie(x) { const [L0, L1] = x.tvar.S, U = useky(x.p, L0, L1).map(([a, b]) => [a, b, b - a >= x.p.v / 4 - 0.5]); return {useky: U, dlzka: U.reduce((s, q) => s + (q[2] ? q[1] - q[0] : 0), 0)}; }

// kontrola pri otvorení projektu (typy už musia byť skontrolované)
export function platneSteny(m) {
  for (const w of m.prvky) { if (!w || w.typ !== 'stena') continue; platneOtvory(w); if (w.tid != null && !m.typy.some(t => t.id === w.tid && /^DS/.test(t.id))) { if (/^DS\d+$/.test(w.tid)) m.typy.push(JSON.parse(JSON.stringify({...typSteny(m.typy, w.tid), id: w.tid}))); else delete w.tid; } if (!jeDrevena(w)) continue;
    w.t = typSteny(m.typy, w.tid).h; w.pom = null; if (w.von !== 1 && w.von !== -1) delete w.von; if (w.rk !== 'b') delete w.rk; if (!Number.isFinite(w.ro) || !w.ro) delete w.ro;
    if (w.rohy) { w.rohy = Object.fromEntries(['a', 'b'].filter(k => w.rohy[k] === 'p' || w.rohy[k] === 's').map(k => [k, w.rohy[k]])); if (!Object.keys(w.rohy).length) delete w.rohy; }
    if (w.st) { w.st = Array.isArray(w.st) ? w.st.filter(x => x && /^x\d+$/.test(x.id) && Number.isFinite(x.s) && x.b >= 20 && x.b <= 600).map(x => ({id: x.id, s: x.s, b: x.b, ...(x.p === 'd' || x.p === 'h' ? {p: x.p} : {}), ...(typeof x.z === 'string' ? {z: x.z.slice(0, 40)} : {})})) : []; if (!w.st.length) delete w.st; } if (w.bez) { w.bez = Array.isArray(w.bez) ? w.bez.filter(k => typeof k === 'string').slice(0, 500) : []; if (!w.bez.length) delete w.bez; } }
  ocislujSteny(m.prvky, m.typy);
}
