// Čo appka pri kreslení krovu ponúkne naraz (23. 12.: na 20 strechách zabrali najviac času presné začiatky, rady a valbové konce): celý rad na krídlo strechy, valbové konce, „aj na rovnakých miestach“.
//   Každý kus ide tou istou cestou ako nakreslený rukou (kreslenieKrovu.js) a je samostatný – ponuka je len bledý návrh, uloží ju až Enter (ponuka.js).
// Vlastník: tento súbor (čo sa ponúkne; bez obrazovky); zvonka kridloTu(Pk, K, pd) → {kluc, k, nad} | null (lacné – pri každom pohybe myši), ponukaRadu(m, druh, miesto, o, {pd, hl}), ponukaValby(m, o, {pd, hl}) (aj kluc = ktoré konce) a ponukaRovnakych(m, ids práve nakreslených) → {prvky, typy, ids, text} | null (nie je čo ponúknuť).
import {odcitaj, jednotkovy, plus, skalar, vektorovy, dlzka} from '../model/rovina.js';
import {podklady} from '../model/podklad.js';
import {kridlo, radKridla} from '../model/kridlo.js';
import {valboveKonce} from '../model/valba.js';
import {rovnakeMiesta} from '../model/rovnake.js';
import {nosnyPriKonci, naNosne, hranyStrechy} from '../model/nadvaznost.js';
import {navrhPanelu} from '../model/panel.js';
import {drevaModelu} from '../model/dreva.js';
import {typVaznika} from '../model/vaznik.js';
import {pisRozostup} from '../model/rad.js';
import {predpona, hrubkaVaznika} from '../model/druhy.js';
import {noveId} from '../projekt/model.js';
import {navrhKrovu, typTu, typNastroja, polovicny, rozTu, PREDPONA} from './kreslenieKrovu.js';

const VEDLA = 100;      // mm: kus toho istého druhu bližšie ako toto na tom mieste už je
const smer = p => jednotkovy(odcitaj(p.b, p.a)), mm = v => Math.round(v).toLocaleString('sk-SK'), slovo = (n, L) => n + ' ' + L[n === 1 ? 0 : n < 5 ? 1 : 2], KUSY = {V: ['väzník', 'väzníky', 'väzníkov'], K: ['väzba', 'väzby', 'väzieb']};
// leží už kus toho istého druhu na čiare a→b?
const uzJe = (prvky, pred, {a, b}, vedla = VEDLA) => { const u = jednotkovy(odcitaj(b, a)), L = dlzka(odcitaj(b, a)); return prvky.some(p => { if (!p.a || !p.tid || predpona(p.tid) !== pred || Math.abs(vektorovy(u, smer(p))) > 0.05) return false; const s = [p.a, p.b].map(q => skalar(odcitaj(q, a), u)).sort((x, y) => x - y); return Math.abs(vektorovy(u, odcitaj([(p.a[0] + p.b[0]) / 2, (p.a[1] + p.b[1]) / 2], a))) < vedla && Math.min(s[1], L) - Math.max(s[0], 0) > 200; }); };

// kusy sa križujú (nie len dotýkajú koncami)
const krizuju = (p, q) => { const e = odcitaj(p.b, p.a), f = odcitaj(q.b, q.a), d = vektorovy(e, f), g = odcitaj(q.a, p.a), L = [vektorovy(g, f) * dlzka(e), vektorovy(g, e) * dlzka(f)].map(v => v / d); return Math.abs(d) > 1e-6 * dlzka(e) * dlzka(f) && L[0] > VEDLA && L[0] < dlzka(e) - VEDLA && L[1] > VEDLA && L[1] < dlzka(f) - VEDLA; };

// celý rad na krídlo pod kurzorom; kde už väzníky (väzby) v tom smere sú, neponúka sa nič
export function kridloTu(Pk, K, pd) { const nad = Pk.strechaNad(pd, K, [1, 0], -1, 1), k = nad && kridlo(nad, K); return k ? {kluc: [nad.r.id, k.strany, k.u.map(v => v.toFixed(3)), Math.round(k.od + skalar(K, k.n)), Math.round(k.po + skalar(K, k.n))].join(), k, nad, K} : null; }
export function ponukaRadu(m, druh, {k, nad, K}, o, kam) {
  const typ = typTu(m, druh, o, kam.pd), pred = predpona(typ.id); if (!KUSY[pred]) return null;
  const bok = p => skalar(odcitaj(p.a, K), k.n), v = p => skalar(odcitaj(p.a, K), k.u), [s1, s2] = [0, 1].map(i => skalar(odcitaj(k.naStrane(i, (k.od + k.po) / 2), K), k.u));
  if (m.prvky.some(p => p.typ === druh && p.pd === kam.pd && predpona(p.tid) === pred && Math.abs(vektorovy(smer(p), k.u)) < 0.26 && bok(p) > k.od - 50 && bok(p) < k.po + 50 && Math.max(v(p), v({a: p.b})) > s1 + 200 && Math.min(v(p), v({a: p.b})) < s2 - 200)) return null;
  const x = (k.od + k.po) / 2, [P, Q] = [0, 1].map(i => k.naStrane(i, x)), cez = [0.25, 0.5, 0.75].some(f => { const q = kridlo(nad, plus(P, odcitaj(Q, P), f)); return !q || q.strany.join() !== k.strany.join(); });      // kus by išiel aj cez iné krídlo (roh L)
  const R = cez ? null : radKridla(k, nad.r, o, typ.t ? hrubkaVaznika(typ) : typ.ks); if (!R) return null;
  const N = navrhKrovu(druh, m, [R.a, R.b], R.K, {...o, koniec: R.koniec}, kam), prvky = N.platne(), ids = N.ids.filter(id => prvky.some(p => p.id === id)); if (!ids.length) return null; const nove = prvky.filter(p => ids.includes(p.id)); if (m.prvky.some(q => q.typ === druh && q.pd === kam.pd && predpona(q.tid) === pred && nove.some(p => krizuju(p, q)))) return null;
  const valba = k.konce.some(c => c.druh === 'valba'), roz = rozTu(o, pred); return {prvky, typy: N.typy, ids, text: 'Celý rad: ' + slovo(ids.length, KUSY[pred]) + (roz ? ' po ' + pisRozostup(roz) : '') + (valba ? ' · prvý ' + mm(o.odValby) + ' od steny' : '')};
}

// valbové konce: nárožné, námetky, vejár a krokvičky k hotovým väzníkom; koniec, na ktorom už námetky sú, sa neponúka
export function ponukaValby(m, o, kam) {
  const Pk = podklady(m.prvky, m.podlazia), V = m.prvky.filter(p => p.typ === 'vaznik' && p.pd === kam.pd && predpona(p.tid) === 'V').map(p => { const t = typVaznika(m.typy, p.tid); return {a: p.a, b: p.b, t: hrubkaVaznika(t, p), kr: t.kr || 0}; }); if (!V.length) return null;
  let typy = m.typy; const typ = {}, daj = pred => typ[pred] || (() => { const t = typNastroja(typy, pred === 'N' || pred === 'PN' ? 'vaznik' : 'krov', {pred}); if (!typy.some(x => x.id === t.id)) typy = typy.concat([t]); return typ[pred] = t; })(), prvky = m.prvky.slice(), ids = [], kde = []; let miest = 0, prvy = Infinity;
  const [tN, tPN, tKR] = ['N', 'PN', 'KR'].map(daj), nast = {roh: o.roh, roz: Array.isArray(rozTu(o, 'N')) ? rozTu(o, 'N')[0] : rozTu(o, 'N'), vejar: o.vejar, krokvicky: o.krokvicky, nk: o.narozna, t: {N: hrubkaVaznika(tN), PN: hrubkaVaznika(tPN), KR: tKR.ks}, zaN: tN.za || 0, zaPN: tPN.za || 0}, druhy = new Set();
  for (const r of m.prvky.filter(p => p.typ === 'strecha' && p.pd === kam.pd)) { const nad = Pk.strechaNad(kam.pd, r.body[0], jednotkovy(odcitaj(r.body[1], r.body[0])), 0, 1); if (!nad || nad.r.id !== r.id) continue;
    for (const e of valboveKonce(nad, V, nast)) { if (e.L.some(l => l.pred === 'N' && uzJe(m.prvky, 'N', l, nast.roz / 2))) continue; const L = e.L.filter(l => !uzJe(prvky, l.pred, l)); if (!L.length) continue; miest++; prvy = Math.min(prvy, e.prvy); kde.push(r.id + ':' + e.hrana);
      for (const l of L) { const t = daj(l.pred), krov = l.pred === 'KR' || l.pred === 'NK', id = noveId(prvky, PREDPONA[krov ? 'krov' : 'vaznik']), p = {id, typ: krov ? 'krov' : 'vaznik', pd: kam.pd, hl: kam.hl, ...polovicny({prvky, podlazia: m.podlazia}, typy, t, l.a, l.b, kam.pd, null, Pk), tid: t.id}, za = p.za; delete p.za; if (za > (t.za || 0) || l.presne && za != null) p.za = Math.max(0, za); if (l.presne && krov) { p.b = l.b.map(v => Math.round(v * 10) / 10); delete p.rb; } if (dlzka(odcitaj(p.b, p.a)) < 1 || l.pred === 'N' && dlzka(odcitaj(p.a, l.a)) > 1) continue; prvky.push(p); ids.push(id); druhy.add(t.id); } } }
  const zle = new Set(ids.length ? drevaModelu(prvky, typy, m.podlazia).filter(x => x.chyba && ids.includes(x.p.id)).map(x => x.p.id) : []), dobre = ids.filter(id => !zle.has(id)); if (!dobre.length) return null;
  return {prvky: prvky.filter(p => !zle.has(p.id)), typy: typy.filter(t => druhy.has(t.id) || m.typy.includes(t)), ids: dobre, kluc: 'valba ' + kde, text: (miest > 1 ? 'Valbové konce ' + miest + '×' : 'Valbový koniec') + ': ' + slovo(dobre.length, ['kus', 'kusy', 'kusov']) + ' · prvý námetok ' + mm(prvy) + ' od rohu'};
}

// to isté na ostatných rovnakých rohoch strechy (otočené aj zrkadlené): námetok a nárožný si tam nájdu svoj nosný, zavetrenie a rebrík svoje pole medzi väzníkmi
// na akom druhu nosného kus končí
const naCom = (m, p) => { const n = p.typ === 'vaznik' && nosnyPriKonci(m.prvky, m.typy, p, 'b'), v = n && m.prvky.find(x => x.id === n.id); return v ? predpona(v.tid) : ''; };
const PREDLZ = 600, INAK = 700;      // mm: nosný môže byť o toľko ďalej; o toľko sa smie obraz líšiť dĺžkou
export function ponukaRovnakych(m, ids) {
  const P = m.prvky.filter(p => ids.includes(p.id)); if (!P.length || !PREDPONA[P[0].typ]) return null; const Pk = podklady(m.prvky, m.podlazia), nad = Pk.strechaNad(P[0].pd, P[0].a, smer(P[0]), 0, dlzka(odcitaj(P[0].b, P[0].a))); if (!nad) return null;
  const naHrane = q => hranyStrechy(nad.plochy).some(h => { const e = odcitaj(h.B, h.A), t = Math.max(0, Math.min(1, skalar(odcitaj(q, h.A), e) / skalar(e, e))); return dlzka(odcitaj(q, plus(h.A, e, t))) < VEDLA; }); if (P.some(p => ['N', 'PN'].includes(predpona(p.tid)) && !naCom(m, p) && !naHrane(p.b))) return null;      // koniec vo vzduchu = kus ešte nie je hotový
  const prvky = m.prvky.slice(), nove = [], miesta = rovnakeMiesta(nad.r, P); let miest = 0;
  for (const M of miesta) { const pred = nove.length; M.forEach((l, i) => { if (!l) return; const p = P[i], pr = predpona(p.tid), id = noveId(prvky, PREDPONA[p.typ]), t = m.typy.find(x => x.id === p.tid); if (!t) return; let q = {...JSON.parse(JSON.stringify(p)), id};
      if (p.typ === 'panel') { const N = navrhPanelu({prvky: m.prvky, podlazia: m.podlazia, V: drevaModelu(m.prvky, m.typy, m.podlazia)}, [(l.a[0] + l.b[0]) / 2, (l.a[1] + l.b[1]) / 2], p.pd, pr); if (N.chyba || Math.abs(N.w - p.w) > PREDLZ) return; Object.assign(q, N); }
      else { delete q.ra; delete q.rb; const n = nosnyPriKonci(m.prvky, m.typy, p, 'b'), dalej = n && (pr === 'N' || pr === 'PN') ? PREDLZ : 0, k = polovicny({prvky, podlazia: m.podlazia}, m.typy, t, l.a, plus(l.b, jednotkovy(odcitaj(l.b, l.a)), dalej), p.pd, null, Pk); if (dalej && k.za == null) return; Object.assign(q, {a: k.a, b: k.b}, k.rb != null ? {rb: k.rb} : {}); if (pr === 'V') Object.assign(q, naNosne(m.prvky, m.typy, q)); }
      if (naCom(m, P[i]) !== naCom({prvky, typy: m.typy}, q) || Math.abs(dlzka(odcitaj(q.b, q.a)) - dlzka(odcitaj(p.b, p.a))) > INAK || uzJe(prvky, pr, q, p.typ === 'panel' ? p.w / 2 : VEDLA)) return; prvky.push(q); nove.push(id); }); if (nove.length > pred) miest++; }
  const zle = new Set(nove.length ? drevaModelu(prvky, m.typy, m.podlazia).filter(x => x.chyba && nove.includes(x.p.id)).map(x => x.p.id) : []), dobre = nove.filter(id => !zle.has(id)); if (!dobre.length) return null;
  return {prvky: prvky.filter(p => !zle.has(p.id)), typy: m.typy, ids: dobre, text: 'Aj na ' + miest + (miest === 1 ? ' rovnakom mieste' : ' rovnakých miestach') + (P.length > 1 ? ' (' + dobre.length + ' ks)' : '')};
}
