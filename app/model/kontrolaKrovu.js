// Kontrola klasického krovu: čo na ňom nesedí a prečo (22. 12. používateľ: „chcem vedieť, čo pritom robím“). Len zistenia – model nemení; oprava je tlačidlo len tam, kde je riešenie jednoznačné.
// Rovnaká veta pri viacerých prvkoch je jeden riadok so všetkými ich id (rad krokiev nezaplní zoznam).
// Vlastník: tento súbor (čistý výpočet); zvonka kontrolaKrovu(m, V, T) → [{ids: [id prvkov], text, oprava?: {n: názov tlačidla, fn(model)}}]; m = model, V = drevaModelu(…), T = telesaModelu(…). Zoznam ukazuje okno kolízií.
import {orez, odcitaj, plus, skalar, vektorovy, dlzka, vObryse} from './rovina.js';
import {dosadnutie, poNarozia} from './krov.js';
import {osadStrechu, dzUlozenia} from './odkvap.js';
import {podorysDreva} from './dreva.js';
import {predpona, PO_HRANE} from './druhy.js';
import {plochyStrechy} from './strecha.js';
import {hranyStrechy} from './nadvaznost.js';
import {vyskyNosnika, nastavVrch} from './nosnik.js';
import {nadStlpom, podKrovom, BLIZKO} from './podopretie.js';
import {drevaPri} from './odstup.js';
import {vlozOtvor} from './kominVStrope.js';
import {oknoNaStreche, cezKrokvy} from './stresneOkno.js';

const DOTYK = 2, DALEKO = 500, SPOLU = 500;      // mm: menšia medzera alebo zásah je zaokrúhlenie; najväčší posun nárožnej tlačidlom; dĺžka, na ktorej idú susedné krokvy vedľa seba
const mm = v => Math.round(Math.abs(v)).toLocaleString('sk-SK');
const krokvy = x => x.dreva.filter(d => d.meno === 'krokva'), rozsahS = d => { const S = d.B.map(q => q[0]); return [Math.min(...S), Math.max(...S)]; };
// medzera medzi drevom a podperou o (záporná = zásah); null = drevo nad ňou nejde
function medzera(d, o) { const Q = orez(orez(d.B, 1, 0, -o.s1 + 1), -1, 0, o.s0 + 1); return Q.length < 3 ? null : Math.min(...Q.map(q => q[1])) - o.z; }
const krizuje = (x, y) => { const d = vektorovy(x.u, y.u); if (Math.abs(d) < 0.05) return false; const e = odcitaj(y.p.a, x.p.a), s = vektorovy(e, y.u) / d, t = vektorovy(e, x.u) / d; return s > -1 && s < dlzka(odcitaj(x.p.b, x.p.a)) + 1 && t > -1 && t < dlzka(odcitaj(y.p.b, y.p.a)) + 1; };

const NA_COM = o => o.x ? 'väznici' : o.nosnik ? 'nosníku' : o.pom ? 'pomúrnici' : 'stene';
// strecha nad väzbou sa dá osadiť, len keď to jej výšku naozaj zmení
function osadenie(m, x) { const r = m.prvky.find(p => p.typ === 'strecha' && p.pd === x.p.pd); if (!r || Math.abs(dzUlozenia(m, {...r, uloz: 'krokva'}) - (r.dz || 0)) <= 1) return null;
  return {n: 'Osadiť strechu', fn: M => { osadStrechu(M, M.prvky.find(p => p.id === r.id), 'krokva'); }}; }

function krokvaNaPodperach(m, x, V) {
  if (V.some(y => y.p.typ === 'vaznik' && y.tvar && y.p.pd === x.p.pd && krizuje(x, y))) return [];      // krokvička leží na väzníkoch
  const O = x.tvar.opory.concat(x.tvar.vaznice), {hs} = x.tvar.W.na;
  return krokvy(x).filter(d => !d.opreta && !d.cast).flatMap(d => { const [a, b] = rozsahS(d), D = O.filter(o => o.s1 > a + 1 && o.s0 < b - 1).map(o => ({o, g: medzera(d, o)})).filter(q => q.g != null);
    if (D.some(q => Math.abs(q.g) <= DOTYK)) return []; if (!D.length) return [{text: 'Krokva nemá podperu – pod ňou nie je pomúrnica, stena ani väznica.'}];
    const {o, g} = D.sort((p, q) => Math.abs(p.g) - Math.abs(q.g))[0], oprava = o.x || o.nosnik ? null : osadenie(m, x);
    const text = g > 0 ? `Krokva neleží na ${NA_COM(o)} – medzera ${mm(g)}.` : `Zárez na ${NA_COM(o)} by mal ${mm(o.z - Math.min(hs(o.s0), hs(o.s1)))} – viac ako polovicu krokvy.`; return [{text, oprava}]; });
}
function vaznicaPodKrokvami(m, x, V) {
  if (V.some(y => y.p.typ === 'vaznik' && y.tvar && y.p.pd === x.p.pd && krizuje(x, y))) return [];      // rezivo na väzníkoch
  const K = V.filter(y => y.p.typ === 'krov' && y.tvar && y.p.pd === x.p.pd); if (!K.length) return [];
  const D = K.flatMap(y => y.tvar.vaznice.filter(o => o.x.p.id === x.p.id).flatMap(o => krokvy(y).map(d => medzera(d, o)).filter(g => g != null)));
  if (!D.length) return [{text: 'Väznica nie je pod žiadnou krokvou.'}]; if (D.some(g => Math.abs(g) <= DOTYK)) return [];
  const g = D.sort((p, q) => Math.abs(p) - Math.abs(q))[0], spoj = f => M => { const p = M.prvky.find(q => q.id === x.p.id), v = p && f(M, p); if (v) Object.assign(p, v); };
  const nova = (M, p) => { const z = dosadnutie(M.prvky, M.typy, M.podlazia, p); return z != null && Math.abs(z - p.z) > 1 ? {z} : null; }, uzsia = (M, p) => poNarozia(M.prvky, M.typy, M.podlazia, p);
  if (g > 0 && uzsia(m, x.p)) return [{text: 'Väznica ide až pod valbu – krokvy na nej neležia.', oprava: {n: 'Skrátiť po nárožia', fn: spoj(uzsia)}}];
  return [{text: g > 0 ? `Krokvy na väznici neležia – medzera ${mm(g)}.` : 'Väznica je vysoko – zárez by bol hlbší ako polovica krokvy.', oprava: nova(m, x.p) && {n: 'Dosadnúť pod krokvy', fn: spoj(nova)}}];
}

// časti väzby, ktoré sa podľa čísel typu nedali postaviť (castiVazby.js), a stĺpiky bez väznice
const MIMO = {'hambálok': 'Hambálok je mimo krokiev – zmeň jeho výšku.', 'klieština': 'Klieštiny sú mimo krokiev – zmeň ich výšku.', 'stĺpik': 'Stĺpik nemá miesto – väznica je pri jeho päte.', 'vzpera': 'Vzpera nemá miesto – zmeň jej výšku.'};
const castiMimo = x => [...new Set(x.tvar.mimo || [])].map(n => ({text: MIMO[n]})).concat(x.typ.stl && x.tvar.vaznice && !x.tvar.vaznice.length ? [{text: 'Stĺpiky nie sú – pod krokvami nie je väznica.'}] : []);
// nárožná (úžľabná) krokva musí ležať na nároží (v úžľabí) strechy
function naHrane(m, x, H) {
  const pred = predpona(x.p.tid); if (!PO_HRANE.has(pred)) return []; const S = [0, 1].map(i => (x.p.a[i] + x.p.b[i]) / 2), k = H().filter(h => h.narozie === (pred === 'NK')).map(h => ({h, sin: Math.abs(vektorovy(x.u, h.u)), d: Math.abs(vektorovy(h.u, odcitaj(S, h.A))), t: skalar(odcitaj(S, h.A), h.u), L: dlzka(odcitaj(h.B, h.A))})).filter(q => q.t > -BLIZKO && q.t < q.L + BLIZKO).sort((a, b) => a.d + a.sin * 1e4 - b.d - b.sin * 1e4)[0]; if (k && k.d < DOTYK && k.sin < 0.005) return [];
  const {h, d, sin} = k || {}, na = q => plus(h.A.slice(0, 2), h.u, skalar(odcitaj(q, h.A), h.u)).map(v => Math.round(v * 10) / 10); return [{text: pred === 'NK' ? 'Nárožná krokva neleží na nároží.' : 'Úžľabná krokva neleží v úžľabí.', oprava: k && d < DALEKO && sin < 0.1 ? {n: pred === 'NK' ? 'Položiť na nárožie' : 'Položiť do úžľabia', fn: M => { const p = M.prvky.find(q => q.id === x.p.id); [p.a, p.b] = [na(p.a), na(p.b)]; }} : null}];
}
// najväčší rozostup krokiev (typ.rmax): vzdialenosť osí susedných krokiev, ktoré idú vedľa seba
function rozostupy(K) {
  const out = [], R = K.some(x => x.typ.rmax > 0) ? K.filter(x => !PO_HRANE.has(predpona(x.p.tid))) : []; for (const x of R) { if (!(x.typ.rmax > 0)) continue; const w = y => skalar(odcitaj(y.p.a, x.p.a), x.n), pas = y => { const t0 = skalar(odcitaj(y.p.a, x.p.a), x.u), sm = Math.sign(skalar(y.u, x.u)); return y.tvar.S.map(s => t0 + sm * s).sort((a, b) => a - b); }, X = pas(x);
    const y = R.filter(q => q !== x && q.p.pd === x.p.pd && Math.abs(vektorovy(q.u, x.u)) < 0.01 && w(q) > 1).filter(q => { const Y = pas(q); return Math.min(X[1], Y[1]) - Math.max(X[0], Y[0]) > SPOLU; }).sort((a, b) => w(a) - w(b))[0]; if (y && w(y) > x.typ.rmax + 1) out.push({x, y, text: `Rozostup krokiev je ${mm(w(y))} – viac ako ${mm(x.typ.rmax)}.`}); }
  return out;
}
// stĺpik (väznice aj väzby) stojí na úrovni vrchu stien (strop), na tráme, nosníku, stene alebo inom dreve; inak visí
function stlpikyNaZemi(m, x, V, T) {
  const pd = m.podlazia.find(q => q.id === x.p.pd) || m.podlazia[0], zS = pd.z + pd.h, D = x.dreva.filter(d => d.meno === 'stĺpik' && !d.i); const zle = D.map(d => { const z = Math.min(...d.B.map(q => q[1])), S = d.B.filter(q => q[1] < z + 1).map(q => q[0]), P = plus(d.P, d.u, (Math.min(...S) + Math.max(...S)) / 2); if (Math.abs(z - zS) <= DOTYK) return null;
    const pod = V.some(y => y.tvar && y.dreva.some(q => q !== d && !q.ram && vObryse(podorysDreva(q), P) && Math.abs(vrchV(q, P) - z) <= DOTYK)) || T.some(k => Math.abs(k.z1 - z) <= DOTYK && vObryse(k.B, P)); return pod ? null : z - zS; }).filter(v => v != null);
  return zle.length ? [{text: `Stĺpik nemá podperu – päta je ${mm(zle[0])} ${zle[0] > 0 ? 'nad' : 'pod'} vrchom stien a nič pod ňou nie je.`}] : [];
}
const vrchV = (d, P) => { const s = skalar(odcitaj(P, d.P), d.u), Z = orez(orez(d.B, 1, 0, -s - 1), -1, 0, s - 1).map(q => q[1]); return Z.length ? Math.max(...Z) : Infinity; };
// nosník tesne pod krovom má krov niesť; stĺp tesne pod nosníkom alebo väznicou má siahať po ich spodok
function nosnikPodKrovom(m, x, V) { const z = podKrovom(m, V, x.p), pd = m.podlazia.find(q => q.id === x.p.pd) || m.podlazia[0], v = z == null ? 0 : z - vyskyNosnika(x.p, pd)[1]; if (v <= DOTYK || v > BLIZKO || x.tvar.H[0][1] < pd.z + pd.h - 1) return []; return [{text: `Krov na nosníku neleží – medzera ${mm(v)}.`, oprava: {n: 'Dosadnúť pod krov', fn: M => nastavVrch(M.prvky.find(p => p.id === x.p.id), pd, z)}}]; }
function stlpPodNosnikom(m, x, V) { const n = nadStlpom(V, x.p, x.tvar.z0), v = n ? n.z - x.tvar.H[0][1] : 0, na = n && n.x.p.typ === 'nosnik' ? 'nosník' : n && n.x.p.typ === 'vaznica' ? 'väznicu' : 'drevo'; if (Math.abs(v) <= DOTYK || Math.abs(v) > BLIZKO) return []; return [{text: v > 0 ? `Stĺp nesiaha po ${na} – medzera ${mm(v)}.` : `Stĺp zasahuje do dreva nad ním o ${mm(v)}.`, oprava: {n: 'Dosadnúť pod ' + na, fn: M => { M.prvky.find(p => p.id === x.p.id).v = Math.round(n.z - x.tvar.z0); }}}]; }
// komín a strešné okno: krokva v ceste (výmena), drevo bližšie ako odstup, výmena bez krokvy, okno mimo strechy
const VLOZ = p => ({n: 'Vložiť výmenu', fn: M => { const q = M.prvky.find(y => y.id === p.id); if (!q.vym) q.vym = {}; }}), V_STROPE = (p, strop) => ({n: 'Vložiť otvor', fn: M => vlozOtvor(M, ...[p.id, strop.id].map(id => M.prvky.find(y => y.id === id)))});
function priKomine(m, x, V) {
  const D = drevaPri(x.p, V), out = [], ids = L => [x.p.id, ...new Set(L.map(q => q.x.p.id).filter(id => id !== x.p.id))], cez = D.filter(q => q.krokva && !x.p.vym), nar = D.filter(q => !q.krokva && q.d.meno === 'krokva'), strop = D.filter(q => q.x.p.typ === 'strop'), ine = D.filter(q => (!q.krokva && q.d.meno !== 'krokva' || q.krokva && x.p.vym) && !strop.includes(q));
  if (cez.length) out.push({ids: ids(cez), text: cez.some(q => q.v < 1) ? 'Krokva ide cez komín.' : `Krokva je ku komínu bližšie ako ${mm(x.p.odstup)}.`, oprava: VLOZ(x.p)}); if (nar.length) out.push({ids: ids(nar), text: 'Nárožná krokva je pri komíne – výmenou sa neprerušuje, posuň komín.'});
  for (const y of new Set(strop.map(q => q.x))) { const L = strop.filter(q => q.x === y); out.push({ids: ids(L), text: L.some(q => q.v < 1) ? 'Stropnica ide cez komín.' : `Stropnica je ku komínu bližšie ako ${mm(x.p.odstup)}.`, oprava: V_STROPE(x.p, y.p)}); }
  if (ine.length) out.push({ids: ids(ine), text: `Drevo je ku komínu bližšie ako ${mm(x.p.odstup)}.`}); return out;
}
function priOkne(m, x, V) {
  const L = cezKrokvy(oknoNaStreche(m.prvky, m.typy, m.podlazia, x.p), V), K = L.filter(y => y.p.typ === 'krov'), ine = L.filter(y => y.p.typ !== 'krov' || PO_HRANE.has(predpona(y.p.tid))), R = K.filter(y => !ine.includes(y)), ids = Q => [x.p.id, ...Q.map(y => y.p.id)];
  return [...(R.length && !x.p.vym ? [{ids: ids(R), text: 'Krokva ide cez strešné okno.', oprava: VLOZ(x.p)}] : []), ...(ine.length ? [{ids: ids(ine), text: (ine[0].p.typ === 'vaznik' ? 'Väzník' : 'Nárožná krokva') + ' ide cez strešné okno – posuň okno.'}] : [])];
}

export function kontrolaKrovu(m, V, T) {
  const out = new Map(), pridaj = (x, L) => L.forEach(({text, oprava, ids = [x.p.id]}) => { const k = x.p.typ + text, je = out.get(k) || out.set(k, {ids: [], text, O: []}).get(k); for (const id of ids) if (!je.ids.includes(id)) je.ids.push(id); if (oprava) je.O.push(oprava); });
  let H = null; const hrany = () => H || (H = m.prvky.filter(p => p.typ === 'strecha').flatMap(r => hranyStrechy(plochyStrechy(r, 0).plochy || [])));      // počítajú sa, len keď je v krove nárožná alebo úžľabná
  for (const x of V) { const t = x.p.typ; if (!x.tvar) { if (t === 'stresneOkno' || t === 'komin') pridaj(x, [{text: x.chyba}]); continue; } if (x.vymena) { if (x.volna) pridaj(x, [{text: 'Výmena nemá na čom ležať – vedľa otvoru chýba krokva.'}]); continue; }
    if (t === 'krov') pridaj(x, [...krokvaNaPodperach(m, x, V), ...castiMimo(x), ...naHrane(m, x, hrany), ...stlpikyNaZemi(m, x, V, T)]); else if (t === 'vaznica') pridaj(x, [...vaznicaPodKrokvami(m, x, V), ...stlpikyNaZemi(m, x, V, T)]); else if (t === 'nosnik') pridaj(x, nosnikPodKrovom(m, x, V)); else if (t === 'stlp') pridaj(x, stlpPodNosnikom(m, x, V)); else if (t === 'komin') pridaj(x, priKomine(m, x, V)); else if (t === 'stresneOkno') pridaj(x, priOkne(m, x, V)); }
  for (const {x, y, text} of rozostupy(V.filter(q => q.p.typ === 'krov' && q.tvar))) pridaj(x, [{text, ids: [x.p.id, y.p.id]}]);
  return [...out.values()].map(({ids, text, O}) => ({ids, text, ...(O.length ? {oprava: {n: O[0].n, fn: M => { O.forEach(o => o.fn(M)); }}} : {})}));
}
