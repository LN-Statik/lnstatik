// Krov ide so strechou: po zmene obrysu, sklonov alebo štítov sa nakreslené kusy prispôsobia samy (24. 12. používateľ: „nakreslíš a potom sa pokúsiš upraviť strechu a čo všetko tam ostane zle“).
//   Väzník ide so stranou, keď k nej patrí: nesie len jej valbu (námetky a nárožné na ňom končia) alebo je krajný pri štíte. S rohom ide, keď roh jeho čiaru obišiel (prvý väzník za vnútorným rohom). Inak stojí – zmení sa len pole pri posunutej strane.
//   Nárožné a námetky, ktoré na nich končia, idú so svojím rohom a nárožný si ľahne na nové nárožie; námetok na nosnom ide s nosným. Konce skončia znova tam, kde predtým: na svojej strane obrysu, na nosnom, na nároží, v hrebeni.
//   Kus, ktorý po zmene nemá kde byť (mimo strechy, valba zmenená na štít, na jeho miesto prišiel posunutý kus), zmizne – počet povie hlásenie a Ctrl + Z ho vráti. Kus, ktorý sa zmenil v tom istom kroku, ostáva, kam ho dal používateľ.
//   Strecha posunutá alebo otočená vcelku berie krov so sebou. Zavetrenie a rebrík idú so svojimi väzníkmi.
// Vlastník: tento súbor (čo sa stalo s obrysom, počíta model/zmenaObrysu.js; kusy na nároží narozneSoStrechou.js); zvonka prisposobKrov(m0 (model pred zmenou), m (po nej – mení sa)) → počet zaniknutých kusov, nadvaznostKrovu(naZanik(počet)) → {odtlacok, uprav} pre stav.js (aj zmenené námetky a krokvy sa orežú k tomu, na čom končia), soStrechou(m, prvky (s upravenou strechou)) → prvky aj s prispôsobeným krovom (náhľad pri ťahaní), vetaZaniku(počet).
import {odcitaj, jednotkovy, plus, skalar, vektorovy, dlzka} from '../model/rovina.js';
import {podklady} from '../model/podklad.js';
import {plochyStrechy} from '../model/strecha.js';
import {predpona, hrubkaVaznika, PO_HRANE, POLOVICNE, KRATKE} from '../model/druhy.js';
import {konceNaVaznikoch, ustupNovym} from '../model/koniecKrokvy.js';
import {nosnyPriKonci, naNosne, orezNaNosnom, plochaNad, dotiahni, poRovine, NA_BOKU} from '../model/nadvaznost.js';
import {zmenaObrysu, tuhyPohyb} from '../model/zmenaObrysu.js';
import {premen} from '../model/premena.js';
import {navrhPanelu} from '../model/panel.js';
import {dosadnutie} from '../model/krov.js';
import {akoKreslenie, ukonci} from './posunKrovu.js';
import {narozneKusy} from './narozneSoStrechou.js';
import {hranyBezRohu, natocenaNaVaznik, odUzlabia, stupa} from './uzlabneSoStrechou.js';

const PRI_STITE = 1000, NAJKRATSI = 500, VOLA = 5, NEPOHOL = 2, KROV = new Set(['vaznik', 'krov', 'vaznica', 'panel']);      // mm: krajný väzník pri štíte; kratší kus nemá zmysel (keď bol taký už predtým, polovica jeho dĺžky); vôľa medzi bokmi susedných kusov; panel a výška väznice sú také, ako by ich navrhlo kreslenie
const J = JSON.stringify, tvar = r => J([r.body, r.hrany.map(h => [h.d, h.u, h.z, h.pv]), r.dz || 0]), smer = p => jednotkovy(odcitaj(p.b, p.a)), stred = p => plus(p.a, odcitaj(p.b, p.a), 0.5), desatina = q => q.map(v => Math.round(v * 10) / 10), rovnobezne = (u, v) => Math.abs(vektorovy(u, v)) < 0.02;
const posun = (x, t) => { if (!t[0] && !t[1]) return; x.t = plus(x.t, t); x.p.a = desatina(plus(x.p.a, t)); x.p.b = desatina(plus(x.p.b, t)); };

const kde = p => J([p.tid, p.a, p.b, p.ra, p.rb]), krovy = m => m.prvky.filter(p => p.typ === 'vaznik' || p.typ === 'krov');
export const nadvaznostKrovu = naZanik => ({odtlacok: m => m.prvky.filter(p => p.typ === 'strecha').map(r => r.id + tvar(r)).concat(krovy(m).map(p => p.id + kde(p))).join(), uprav(m0, m) { const n = prisposobKrov(m0, m); orezZmenene(m0, m); if (n) naZanik(n); }});
// nový, otočený, skopírovaný alebo inak zmenený námetok sa skončí na nosnom, cez ktorý by išiel, a krokva na boku väzníka (24. 12. používateľ: „nemôže rezivo takto trčať do reziva“); krokvy ustúpia aj väzníku, ktorý prišiel až po nich – na poradí kreslenia nezáleží
function orezZmenene(m0, m) {
  const bolo = new Map(m0.prvky.map(p => [p.id, p])), P = krovy(m).filter(p => !bolo.has(p.id) || kde(bolo.get(p.id)) !== kde(p)), N = P.filter(p => p.typ === 'vaznik' && POLOVICNE.has(predpona(p.tid))), K = P.filter(p => p.typ === 'krov' && KRATKE.has(predpona(p.tid))).map(p => p.id); if (!P.length) return;
  const {strechaNad} = podklady(m.prvky, m.podlazia); for (const p of N) { const nad = strechaNad(p.pd, p.a, smer(p), 0, dlzka(odcitaj(p.b, p.a))), o = nad && orezNaNosnom(m.prvky, m.typy, p, nad.plochy); if (o) { p.b = o.b; if (o.rb == null) delete p.rb; else p.rb = o.rb; } }
  if (K.length) m.prvky = konceNaVaznikoch(m, K);
  const nosne = P.filter(p => p.typ === 'vaznik' || PO_HRANE.has(predpona(p.tid))).map(p => p.id); if (nosne.length) m.prvky = ustupNovym(m, nosne);
}
export const soStrechou = (m0, prvky) => { const m = {...m0, prvky}; prisposobKrov(m0, m); return m.prvky; };
export const vetaZaniku = n => n + (n === 1 ? ' kus krovu nemá na streche miesto – zmizol.' : n < 5 ? ' kusy krovu nemajú na streche miesto – zmizli.' : ' kusov krovu nemá na streche miesto – zmizli.');
export function prisposobKrov(m0, m) {
  const strechy = m.prvky.filter(p => p.typ === 'strecha').flatMap(r => { const r0 = m0.prvky.find(q => q.id === r.id); return r0 && tvar(r0) !== tvar(r) ? [[r0, r]] : []; }); if (!strechy.length) return 0;
  const Pk0 = podklady(m0.prvky, m0.podlazia), Pk = podklady(m.prvky, m.podlazia), prec = new Set(), kusy = m.prvky.filter(p => KROV.has(p.typ)).flatMap(p => { const p0 = m0.prvky.find(q => q.id === p.id); if (!p0 || J([p0.a, p0.b, p0.ra, p0.rb]) !== J([p.a, p.b, p.ra, p.rb])) return [];
    const nad = Pk0.strechaNad(p0.pd, p0.a, smer(p0), 0, dlzka(odcitaj(p0.b, p0.a))), typ = m.typy.find(t => t.id === p.tid) || {}; return nad ? [{p, p0, nad, u: smer(p0), t: [0, 0], pred: predpona(p.tid), typ, sirka: p.typ === 'vaznik' ? hrubkaVaznika(typ, p) : typ.ks || 0}] : []; });
  for (const [r0, r] of strechy) { const K = kusy.filter(x => x.nad.r.id === r.id), T = tuhyPohyb(r0, r); if (T) premen(m.prvky, K.map(x => x.p.id), T); else jednaStrecha({m0, m, r0, r, Pk0, Pk, prec, K}); }
  for (const {p, p0} of kusy) if (['a', 'b'].every(k => dlzka(odcitaj(p[k], p0[k])) < 0.5)) { p.a = p0.a.slice(); p.b = p0.b.slice(); }      // zaokrúhlenie nie je zmena
  m.prvky = m.prvky.filter(p => !prec.has(p.id)); return prec.size;
}

// kusy, ktoré končia presne tam, kde by ich ukončilo kreslenie: na nosnom, na nároží, v hrebeni, krokva na väzníkoch aj pri dreve, ktoré jej tam stojí v ceste
function akoNakreslene(m0, K, Pk0) {
  const je = (x, p) => dlzka(odcitaj(p.b, x.p0.b)) <= NA_BOKU, S = K.map(x => ({x, k: akoKreslenie(m0, x.p0, Pk0)})).filter(q => q.k), ine = new Map(S.filter(({x, k}) => KRATKE.has(x.pred) && !(x.typ.zarez > 0) && !je(x, k)).map(({x, k}) => [x.p.id, {...x.p0, b: k.b, rb: k.rb ?? undefined}]));
  const P = ine.size ? new Map(konceNaVaznikoch({...m0, prvky: m0.prvky.map(p => ine.get(p.id) || p)}, [...ine.keys()]).map(p => [p.id, p])) : ine; return new Set(S.filter(({x, k}) => je(x, k) || P.has(x.p.id) && je(x, P.get(x.p.id))).map(q => q.x));
}
function jednaStrecha({m0, m, r0, r, Pk0, Pk, prec, K: vsetky}) {
  const plochy = plochyStrechy(r, 0).plochy, K = vsetky.filter(x => x.p.typ !== 'panel'), panely = vsetky.filter(x => x.p.typ === 'panel'); if (!vsetky.length || !plochy) return; const plochy0 = vsetky[0].nad.plochy, Z = zmenaObrysu(r0, r);
  const zije = x => !prec.has(x.p.id), zrus = x => { prec.add(x.p.id); }, ostali = () => m.prvky.filter(p => !prec.has(p.id)), naBok = x => { Object.assign(x.p, naNosne(ostali(), m.typy, x.p)); }, kratky = (x, u = x.u) => skalar(u, odcitaj(x.p.b, x.p.a)) < Math.min(NAJKRATSI, dlzka(odcitaj(x.p0.b, x.p0.a)) / 2);
  // koniec tam, kde by ho ukončilo kreslenie (keď tak končil aj predtým), a na boku nosného; kus, ktorému nosný chýba, zanikne
  const skonci = x => { if (x.akoKreslene && !ukonci(x.p, akoKreslenie({...m, prvky: ostali()}, x.p, Pk)) || x.pred !== 'KR' && x.nosne.b && !nosnyPriKonci(ostali(), m.typy, x.p, 'b')) zrus(x); else if (x.pred !== 'KR' && x.nosne.b) naBok(x); };
  const nosnyPredtym = (x, k) => { const n = nosnyPriKonci(m0.prvky, m0.typy, x.p0, k); return n && Math.abs(n.d) <= NA_BOKU ? K.find(y => y.p.id === n.id) || null : null; }, podStranou = x => { const f = plochaNad(plochy0, stred(x.p0)); return f ? f.hrana : null; }, strana0 = x => { const e = Z.naHrane(x.p0.a); return e ? e.i : podStranou(x); };

  // ── kto ku komu patrí (podľa stavu pred zmenou)
  const V = K.filter(x => x.pred === 'V' || x.pred === 'K'), naHranach = K.filter(x => !V.includes(x) && (x.pred === 'PN' || PO_HRANE.has(x.pred))), H = hranyBezRohu({r0, r, plochy0, plochy, Z, hrany: naHranach}), hrany = naHranach.filter(x => !H.kusy.has(x)), vaznice = K.filter(x => x.p.typ === 'vaznica'), ine = K.filter(x => !V.includes(x) && !naHranach.includes(x) && !vaznice.includes(x));
  const kresba = akoNakreslene(m0, K.filter(x => !V.includes(x)), Pk0); for (const x of K) { x.nosne = {a: V.includes(x) ? nosnyPredtym(x, 'a') : null, b: nosnyPredtym(x, 'b')}; x.akoKreslene = kresba.has(x); }
  const N = narozneKusy({r0, r, plochy0, plochy, Z, V, hrany, ine, zije, zrus, kratky, skonci, strana0, posun});

  // ── väzníky: so stranou, ktorej valbu nesú alebo pri ktorej štíte stoja; konce späť na svoje strany, a keď ich roh obišiel, s ním
  const nesie = (x, i) => { const na = K.filter(y => !V.includes(y) && y.nosne.b === x); return na.length > 0 && na.every(y => y.c >= 0 ? [i, (i + 1) % Z.S0.length].includes(y.c) : strana0(y) === i); };
  const jehoStrana = x => { const i = podStranou(x); if (i != null && Z.S0[i].sklon && rovnobezne(Z.S0[i].u, x.u)) return nesie(x, i) ? i : null;
    const od = (y, e) => skalar(odcitaj(stred(y.p0), e.A), e.n), stity = Z.S0.filter(e => !e.sklon && rovnobezne(e.u, x.u) && od(x, e) < PRI_STITE && !V.some(y => y !== x && od(y, e) < od(x, e) - 1 && od(y, e) > -PRI_STITE)); return stity.length ? stity.sort((a, b) => od(x, a) - od(x, b))[0].i : null; };
  const naObrys = (x, konce) => { for (let i = 0; i < 2; i++) { let obisiel = null; for (const k of konce) { const e = Z.naHrane(x.p0[k], x.u); if (!e) continue; const X = Z.naStranu(e, x.p0[k], stred(x.p), smer(x.p)); if (!X) return false; if (X.posun) obisiel = X.posun; else x.p[k] = desatina(X.bod); } if (!obisiel) return !kratky(x); x.obisiel = true; posun(x, obisiel); } return false; };
  for (const x of V) { const i = jehoStrana(x); if (i != null) posun(x, Z.posunStrany(i)); if (!naObrys(x, ['a', 'b'])) zrus(x); }
  // kus, ktorého miesto zabral alebo prešiel posunutý rovnobežný, je navyše
  const navyse = (posunute, ostatne) => { for (const x of posunute.filter(zije)) for (const y of ostatne.filter(zije)) { if (x === y || !rovnobezne(x.u, y.u)) continue; const na = q => skalar(x.u, odcitaj(q, x.p.a)), [s, z] = [na(y.p.a), na(y.p.b)].sort((a, b) => a - b); if (Math.min(z, na(x.p.b)) - Math.max(s, 0) < NAJKRATSI / 2) continue;
    const [d0, d] = ['p0', 'p'].map(k => vektorovy(x.u, odcitaj(stred(y[k]), stred(x[k])))), dotyk = (x.sirka + y.sirka) / 2 + VOLA; if (Math.abs(d0) >= dotyk && (d0 * d < 0 || Math.abs(d) < dotyk)) zrus(x.obisiel ? x : y); } };
  const pohol = x => x.t[0] || x.t[1]; navyse(V.filter(pohol), V.filter(x => !pohol(x)));
  // koniec na boku iného väzníka ide s ním
  const naVaznikoch = V.filter(x => x.pred === 'V' && (x.nosne.a || x.nosne.b)); for (const x of naVaznikoch.filter(zije)) { for (const k of ['a', 'b']) { const n = x.nosne[k]; if (!n || !zije(n) || !pohol(n)) continue; const w = [-n.u[1], n.u[0]], d = skalar(x.u, w); if (Math.abs(d) > 0.2) x.p[k] = desatina(plus(x.p[k], x.u, (skalar(n.t, w) - skalar(x.t, w)) / d)); } naBok(x); }

  N.nanarozia(); H.poloz({m0, m, ostali, zrus}); for (const x of naHranach.filter(x => x.pred === 'NK' && x.akoKreslene && !(x.typ.zarez > 0) && zije(x))) ukonci(x.p, akoKreslenie({...m, prvky: ostali()}, x.p, Pk));      // vrchol nárožia sa mohol zmeniť – aj úkos
  for (const x of hrany) if (x.pred === 'NK' && zije(x)) natocenaNaVaznik({m0, m, r, plochy, prvky: ostali()}, x);
  // ── námetky a krokvy: s rohom, s nosným, inak so stranou, pod ktorou ležia
  for (const x of ine) { const i = strana0(x), n = x.nosne.b; if (i != null && Z.jeStit(i)) { zrus(x); continue; } posun(x, x.kRohu >= 0 ? Z.posunRohu(x.kRohu) : n ? n.t : i == null ? [0, 0] : Z.posunStrany(podStranou(x) ?? i)); if (n && !zije(n) || !naObrys(x, ['a'])) { zrus(x); continue; } }
  navyse(ine.filter(x => x.kRohu >= 0 && pohol(x)), ine.filter(x => !(x.kRohu >= 0)));
  for (const x of ine.filter(zije).sort((a, b) => (a.pred === 'KR') - (b.pred === 'KR'))) { const {p, p0} = x; if (x.kRohu >= 0) N.natocVejar(x); else if (x.pred === 'N' && x.nosne.b) N.zaKut(x); if (!zije(x)) continue;
    if (x.typ.zarez > 0) { const {na} = dotiahni(plochy0, p0.a, p0.b); if (na.some(Boolean)) { const k = poRovine(plochy, p.a, p.b, na); p.a = k.a; p.b = k.b; } } else { if (x.pred === 'KR') odUzlabia(plochy0, plochy, p0, p); skonci(x); if (x.pred === 'KR' && stupa(plochy0, p0) && !stupa(plochy, p)) zrus(x); } }

  // ── väznica stojí medzi dvoma rovnobežnými stranami: posunie sa podielom podľa toho, ku ktorej je bližšie (hrebeňová o polovicu); keď ležala tesne pod krokvami, leží tam aj po zmene, vlastná výška ostane
  for (const x of vaznice) { const S = stred(x.p0), L = Z.S0.filter(e => rovnobezne(e.u, x.u)).map(e => ({e, d: skalar(odcitaj(S, e.A), e.n)})).filter(q => q.d >= 0).sort((a, b) => a.d - b.d), a = L[0], b = a && L.find(q => skalar(q.e.n, a.e.n) < 0), f = b ? a.d / (a.d + b.d || 1) : 0;
    if (a) posun(x, plus(plus([0, 0], Z.posunStrany(a.e.i), 1 - f), b ? Z.posunStrany(b.e.i) : [0, 0], f)); if (!naObrys(x, ['a', 'b'])) { zrus(x); continue; }
    const [bolo, je] = [[m0, x.p0], [{...m, prvky: ostali()}, x.p]].map(([M, p]) => dosadnutie(M.prvky, M.typy, M.podlazia, p)); if (bolo != null && je != null && Math.abs(bolo - x.p0.z) <= NEPOHOL) x.p.z = je; }
  naVaznikoch.filter(zije).forEach(naBok);

  // ── krokvy na väzníkoch, ktoré dostali nový koniec, sa skrátia pri dreve, ktoré im tam stojí v ceste
  const kratke = K.filter(x => KRATKE.has(x.pred) && x.akoKreslene && !(x.typ.zarez > 0) && zije(x)); if (kratke.length) { const P = new Map(konceNaVaznikoch({...m, prvky: ostali()}, kratke.map(x => x.p.id)).map(p => [p.id, p])); for (const {p} of kratke) { const {a, b, ra, rb} = P.get(p.id); Object.assign(p, {a, b}); for (const [k, r] of [['ra', ra], ['rb', rb]]) if (r == null) delete p[k]; else p[k] = r; } }

  // ── zavetrenie a rebrík: medzi tými istými väzníkmi, od steny po hrebeň znova ako pri kreslení; panel s vlastnými koncami sa len posunie
  const miesto = (M, x, S) => navrhPanelu({prvky: M.prvky, podlazia: M.podlazia, V: V.filter(y => y.pred === 'V' && M.prvky.includes(M === m0 ? y.p0 : y.p)).map(y => { const p = M === m0 ? y.p0 : y.p; return {tvar: true, p, u: smer(p), sirka: y.sirka}; })}, S, x.p.pd, x.pred);
  for (const x of panely) { const w = [-x.u[1], x.u[0]], S = stred(x.p0), vedla = zn => V.filter(y => rovnobezne(y.u, x.u) && zije(y)).map(y => ({y, d: zn * skalar(w, odcitaj(stred(y.p0), S))})).filter(q => q.d > 0).sort((a, b) => a.d - b.d)[0], susedia = [vedla(1), vedla(-1)].filter(Boolean); if (!susedia.length) continue;
    const t = susedia.reduce((s, q) => s + skalar(w, q.y.t), 0) / susedia.length, bolo = miesto(m0, x, S), je = miesto({...m, prvky: ostali()}, x, plus(S, w, t)), ako = !bolo.chyba && ['a', 'b'].every(k => dlzka(odcitaj(bolo[k], x.p0[k])) < NEPOHOL); if (!ako) posun(x, [w[0] * t, w[1] * t]); else if (je.chyba) zrus(x); else Object.assign(x.p, je); }
}
