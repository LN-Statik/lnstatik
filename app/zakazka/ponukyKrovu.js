// Čo appka pri kreslení krovu ponúkne naraz (23. 12.: na 20 strechách zabrali najviac času presné začiatky, rady a valbové konce): celý rad na krídlo strechy, valbové konce, „aj na rovnakých miestach“.
//   Každý kus ide tou istou cestou ako nakreslený rukou (kreslenieKrovu.js) a je samostatný – ponuka je len bledý návrh, uloží ju až Enter (ponuka.js).
// Vlastník: tento súbor (čo sa ponúkne; bez obrazovky); zvonka nosneKridel(m, druh, pd) → väzníky, na ktorých sa rad smie skončiť, kridloTu(Pk, K, pd, nosne) → {kluc, k, nad} | null (lacné – pri každom pohybe myši), ponukaRadu(m, druh, miesto, o, {pd, hl}), ponukaValby(m, o, {pd, hl}) (aj kluc = ktoré konce) a ponukaRovnakych(m, ids práve nakreslených) → {prvky, typy, ids, text} | null (nie je čo ponúknuť).
import {odcitaj, jednotkovy, plus, skalar, vektorovy, dlzka} from '../model/rovina.js';
import {podklady} from '../model/podklad.js';
import {kridlo, radKridla} from '../model/kridlo.js';
import {valboveKonce} from '../model/valba.js';
import {rovnakeMiesta} from '../model/rovnake.js';
import {nosnyPriKonci, naNosne, hranyStrechy} from '../model/nadvaznost.js';
import {navrhPanelu} from '../model/panel.js';
import {drevaModelu} from '../model/dreva.js';
import {lenCiste} from '../model/ciste.js';
import {typVaznika} from '../model/vaznik.js';
import {medzery, pisRozostup} from '../model/rad.js';
import {predpona, hrubkaVaznika, PO_HRANE} from '../model/druhy.js';
import {noveId} from '../projekt/model.js';
import {navrhKrovu, typTu, typNastroja, polovicny, rozTu, PREDPONA} from './kreslenieKrovu.js';

const VEDLA = 100, VEDLA_KRIDLO = 500;      // mm: kus toho istého druhu bližšie ako toto na tom mieste už je; tak ďaleko od okraja krížovej časti môže stáť väzník susedného krídla
const smer = p => jednotkovy(odcitaj(p.b, p.a)), mm = v => Math.round(v).toLocaleString('sk-SK'), slovo = (n, L) => n + ' ' + L[n === 1 ? 0 : n < 5 ? 1 : 2], KUSY = {V: ['väzník', 'väzníky', 'väzníkov'], K: ['väzba', 'väzby', 'väzieb']};
// leží už kus toho istého druhu na čiare a→b?
const uzJe = (prvky, pred, {a, b}, vedla = VEDLA) => { const u = jednotkovy(odcitaj(b, a)), L = dlzka(odcitaj(b, a)); return prvky.some(p => { if (!p.a || !p.tid || predpona(p.tid) !== pred || Math.abs(vektorovy(u, smer(p))) > 0.05) return false; const s = [p.a, p.b].map(q => skalar(odcitaj(q, a), u)).sort((x, y) => x - y); return Math.abs(vektorovy(u, odcitaj([(p.a[0] + p.b[0]) / 2, (p.a[1] + p.b[1]) / 2], a))) < vedla && Math.min(s[1], L) - Math.max(s[0], 0) > 200; }); };

// kusy sa križujú (nie len dotýkajú koncami)
const krizuju = (p, q) => { const e = odcitaj(p.b, p.a), f = odcitaj(q.b, q.a), d = vektorovy(e, f), g = odcitaj(q.a, p.a), L = [vektorovy(g, f) * dlzka(e), vektorovy(g, e) * dlzka(f)].map(v => v / d); return Math.abs(d) > 1e-6 * dlzka(e) * dlzka(f) && L[0] > VEDLA && L[0] < dlzka(e) - VEDLA && L[1] > VEDLA && L[1] < dlzka(f) - VEDLA; };

// celý rad na krídlo pod kurzorom; kde už väzníky (väzby) v tom smere sú, neponúka sa nič
export function kridloTu(Pk, K, pd, nosne = []) { const nad = Pk.strechaNad(pd, K, [1, 0], -1, 1), k = nad && kridlo(nad, K, nosne); return k ? {kluc: [nad.r.id, k.strany, k.u.map(v => v.toFixed(3)), Math.round(k.od + skalar(K, k.n)), Math.round(k.po + skalar(K, k.n))].join(), k, nad, K, nosne} : null; }
export const nosneKridel = (m, druh, pd) => druh === 'vaznik' ? m.prvky.filter(p => p.typ === 'vaznik' && p.pd === pd && predpona(p.tid) === 'V') : [];
export function ponukaRadu(m, druh, {k, nad, K, nosne}, o, kam) {
  const typ = typTu(m, druh, o, kam.pd), pred = predpona(typ.id); if (!KUSY[pred]) return null;
  const bok = p => skalar(odcitaj(p.a, K), k.n), v = p => skalar(odcitaj(p.a, K), k.u), [s1, s2] = [0, 1].map(i => skalar(odcitaj(k.naStrane(i, (k.od + k.po) / 2), K), k.u));
  const okraj = k.oprety ? VEDLA_KRIDLO : -50;      // pri krížovej časti stojí krajný väzník susedného krídla tesne za kútom
  if (m.prvky.some(p => p.typ === druh && p.pd === kam.pd && predpona(p.tid) === pred && Math.abs(vektorovy(smer(p), k.u)) < 0.26 && bok(p) > k.od + okraj && bok(p) < k.po - okraj && Math.max(v(p), v({a: p.b})) > s1 + 200 && Math.min(v(p), v({a: p.b})) < s2 - 200)) return null;
  const x = (k.od + k.po) / 2, [P, Q] = [0, 1].map(i => k.naStrane(i, x)), cez = !k.oprety && [0.25, 0.5, 0.75].some(f => { const q = kridlo(nad, plus(P, odcitaj(Q, P), f), nosne); return !q || q.strany.join() !== k.strany.join(); });      // kus by išiel aj cez iné krídlo (roh L)
  if (cez) return null;
  // za kútom už stojí rad susedného krídla: tento pokračuje od neho
  const roz1 = [].concat(rozTu(o, pred))[0], vedla = m.prvky.filter(p => p.typ === druh && p.pd === kam.pd && predpona(p.tid) === pred && Math.abs(vektorovy(smer(p), k.u)) < 0.02 && Math.max(v(p), v({a: p.b})) > s1 + 200 && Math.min(v(p), v({a: p.b})) < s2 - 200).map(bok), susedia = [[k.od, 1], [k.po, -1]].map(([x, zn]) => { const L = vedla.filter(b => (x - b) * zn > -VEDLA_KRIDLO && (x - b) * zn <= roz1).sort((a, b) => (b - a) * zn); return L.length ? L[0] : null; });
  const R = radKridla(k, nad.r, o, typ.t ? hrubkaVaznika(typ) : typ.ks, susedia, roz1); if (!R) return null;
  const N = navrhKrovu(druh, m, [R.a, R.b], R.K, {...o, koniec: R.koniec}, kam), navrh = N.platne(), vsetky = navrh.filter(p => N.ids.includes(p.id)), tu = m.prvky.filter(q => q.typ === druh && q.pd === kam.pd && predpona(q.tid) === pred); if (tu.some(q => vsetky.some(p => krizuju(p, q)))) return null;
  const nove = vsetky.filter(p => !uzJe(tu, pred, p)).map(p => p.id), {prvky, ids} = lenCiste({...m, typy: N.typy, prvky: navrh.filter(p => !vsetky.includes(p) || nove.includes(p.id))}, nove); if (!ids.length || ids.length < vsetky.length / 2) return null;      // väčšina by sa nedala položiť = nie je to miesto na rad
  const valba = k.konce.some(c => c.druh === 'valba'), roz = rozTu(o, pred); return {prvky, typy: N.typy, ids, text: 'Celý rad: ' + slovo(ids.length, KUSY[pred]) + (roz ? ' po ' + (Array.isArray(roz) ? pisRozostup(roz) : mm(roz)) : '') + (valba ? ' · prvý ' + mm(o.odValby) + ' od steny' : '')};
}

// valbové konce: nárožné, námetky, vejár a krokvičky k hotovým väzníkom; koniec, na ktorom už námetky sú, sa neponúka
export function ponukaValby(m, o, kam) {
  const Pk = podklady(m.prvky, m.podlazia), V = m.prvky.filter(p => p.typ === 'vaznik' && p.pd === kam.pd && predpona(p.tid) === 'V').map(p => { const t = typVaznika(m.typy, p.tid); return {a: p.a, b: p.b, t: hrubkaVaznika(t, p), kr: t.kr || 0}; }); if (!V.length) return null;
  const typ = {}, jeKrov = pred => pred === 'KR' || pred === 'NK'; let typy = m.typy; for (const pred of ['PN', 'N', 'KR', 'NK']) typ[pred] = typNastroja(m.typy, jeKrov(pred) ? 'krov' : 'vaznik', {pred}, false, m.prvky);
  const nast = {roh: o.roh, roz: rozTu(o, 'N'), vejar: o.vejar, krokvicky: o.krokvicky, nk: o.narozna, t: {N: hrubkaVaznika(typ.N), PN: hrubkaVaznika(typ.PN), KR: typ.KR.ks}, zaN: typ.N.za || 0, zaPN: typ.PN.za || 0}, roz = Math.min(...[].concat(nast.roz)), konce = [];
  for (const r of m.prvky.filter(p => p.typ === 'strecha' && p.pd === kam.pd)) { const nad = Pk.strechaNad(kam.pd, r.body[0], jednotkovy(odcitaj(r.body[1], r.body[0])), 0, 1); if (nad && nad.r.id === r.id) konce.push(...valboveKonce(nad, V, nast).filter(e => !e.L.some(l => l.pred === 'N' && uzJe(m.prvky, 'N', l, roz / 2))).map(e => ({...e, r: r.id}))); }
  // kusy konca E k prvkom P0; kratky = nárožný väzník končí na nosnom a krokvy za ním nie sú
  const poloz = (P0, E, kratky) => { const P = P0.slice(), ids = [], druh = {}; for (const l of E.flatMap(e => e.L)) { const krov = jeKrov(l.pred), t = typ[l.pred]; if (kratky && krov || uzJe(P, l.pred, l)) continue; if (!typy.some(x => x.id === t.id)) typy = typy.concat([t]); const {za, ...k} = polovicny({prvky: P, podlazia: m.podlazia}, typy, t, l.a, l.b, kam.pd, null, Pk), p = {id: noveId(P, PREDPONA[krov ? 'krov' : 'vaznik']), typ: krov ? 'krov' : 'vaznik', pd: kam.pd, hl: kam.hl, ...k, tid: t.id};
      if (kratky && l.pred === 'PN') p.za = 0; else if (za > (t.za || 0) || l.presne && za != null) p.za = Math.max(0, za); if (l.presne && krov) { p.b = l.b.map(v => Math.round(v * 10) / 10); delete p.rb; } if (dlzka(odcitaj(p.b, p.a)) < 1 || l.pred === 'N' && dlzka(odcitaj(p.a, l.a)) > 1) continue; P.push(p); ids.push(p.id); (druh[l.pred] = druh[l.pred] || []).push(p.id); }
    const C = lenCiste({...m, prvky: P, typy}, ids, zle => (druh.NK || []).some(id => zle.has(id)) ? druh.KR || [] : []); return {...C, vsetky: C.ids.length === ids.length, narozne: (druh.PN || []).every(id => C.ids.includes(id))}; };      // bez nárožnej krokvy nemajú krokvičky kde končiť
  if (!konce.length) return null; let prvky = m.prvky, ids = [], dobre = konce; const naraz = poloz(prvky, konce); if (naraz.vsetky) ({prvky, ids} = naraz); else dobre = konce.filter(e => { const q = [false, true].map(kratky => () => poloz(prvky, [e], kratky)).reduce((q, f) => q && q.narozne ? q : f(), null); if (!q.narozne || !q.ids.length) return false; prvky = q.prvky; ids.push(...q.ids); return true; }); if (!ids.length) return null;      // čo sa nedá čisto, sa neponúkne
  const pouzite = new Set(prvky.map(p => p.tid)); return {prvky, typy: typy.filter(t => pouzite.has(t.id) || m.typy.includes(t)), ids, kluc: 'valba ' + dobre.map(e => e.r + ':' + e.hrana), text: (dobre.length > 1 ? 'Valbové konce ' + dobre.length + '×' : 'Valbový koniec') + ': ' + slovo(ids.length, ['kus', 'kusy', 'kusov']) + ' · prvý námetok ' + mm(Math.min(...dobre.map(e => e.prvy))) + ' od rohu'};
}

// to isté na ostatných rovnakých rohoch strechy (otočené aj zrkadlené): námetok a nárožný si tam nájdu svoj nosný, zavetrenie a rebrík svoje pole medzi väzníkmi
// na akom druhu nosného kus končí
const naCom = (m, p) => { const n = p.typ === 'vaznik' && nosnyPriKonci(m.prvky, m.typy, p, 'b'), v = n && m.prvky.find(x => x.id === n.id); return v ? predpona(v.tid) : ''; };
const PREDLZ = 600, INAK = 700;      // mm: nosný môže byť o toľko ďalej; o toľko sa smie obraz líšiť dĺžkou
export function ponukaRovnakych(m, ids) {
  const P = m.prvky.filter(p => ids.includes(p.id)); if (!P.length || !PREDPONA[P[0].typ]) return null; const Pk = podklady(m.prvky, m.podlazia), nad = Pk.strechaNad(P[0].pd, P[0].a, smer(P[0]), 0, dlzka(odcitaj(P[0].b, P[0].a))); if (!nad) return null;
  const H = hranyStrechy(nad.plochy), naHrane = q => H.some(h => { const e = odcitaj(h.B, h.A), t = Math.max(0, Math.min(1, skalar(odcitaj(q, h.A), e) / skalar(e, e))); return dlzka(odcitaj(q, plus(h.A, e, t))) < VEDLA; }); if (P.some(p => ['N', 'PN'].includes(predpona(p.tid)) && !naCom(m, p) && !naHrane(p.b))) return null;      // koniec vo vzduchu = kus ešte nie je hotový
  // medzi hotové kusy sa nič nevkladá (ani námetky medzi väzníky a krokvičky medzi väzby) a krokva, ktorá končila na nároží, nesmie končiť vo vzduchu; miesto, kam sa z radu nezmestí ani polovica, nie je rovnaké. Nárožná a úžľabná krokva ide celou hranou, ako po kliku.
  const vedla = P.length > 1 && P[0].typ !== 'panel' ? Math.max(VEDLA, 0.6 * Math.max(...medzery(P))) : VEDLA, stoji = (L, pr, q, w) => [pr, {KR: 'K', N: 'V'}[pr]].some(x => x && uzJe(L, x, q, w)), visi = (p, q) => p.typ === 'krov' && naHrane(p.b) && !naHrane(q.b);
  const prvky = m.prvky.slice(), nove = [], kde = new Map();
  for (const M of rovnakeMiesta(nad.r, P)) { const pred = nove.length; M.forEach((l, i) => { if (!l) return; const p = P[i], pr = predpona(p.tid), id = noveId(prvky, PREDPONA[p.typ]), t = m.typy.find(x => x.id === p.tid); if (!t) return; let q = {...JSON.parse(JSON.stringify(p)), id};
      if (p.typ === 'panel') { const N = navrhPanelu({prvky: m.prvky, podlazia: m.podlazia, V: drevaModelu(m.prvky, m.typy, m.podlazia)}, [(l.a[0] + l.b[0]) / 2, (l.a[1] + l.b[1]) / 2], p.pd, pr); if (N.chyba || Math.abs(N.w - p.w) > PREDLZ) return; Object.assign(q, N); }
      else { delete q.ra; delete q.rb; const n = nosnyPriKonci(m.prvky, m.typy, p, 'b'), dalej = n && (pr === 'N' || pr === 'PN') ? PREDLZ : 0, k = PO_HRANE.has(pr) && t.zarez > 0 ? l : polovicny({prvky, podlazia: m.podlazia}, m.typy, t, l.a, plus(l.b, jednotkovy(odcitaj(l.b, l.a)), dalej), p.pd, null, Pk); if (dalej && k.za == null) return; Object.assign(q, {a: k.a, b: k.b}, k.rb != null ? {rb: k.rb} : {}); if (pr === 'V') Object.assign(q, naNosne(m.prvky, m.typy, q)); }
      if (naCom(m, P[i]) !== naCom({prvky, typy: m.typy}, q) || Math.abs(dlzka(odcitaj(q.b, q.a)) - dlzka(odcitaj(p.b, p.a))) > INAK || visi(p, q) || stoji(prvky, pr, q, p.typ === 'panel' ? p.w / 2 : vedla)) return; prvky.push(q); nove.push(id); kde.set(id, M); }); const n = nove.length - pred; if (n < P.length / 2) { prvky.length -= n; nove.length = pred; } }
  if (!nove.length) return null; const {prvky: P2, ids: dobre} = lenCiste({...m, prvky}, nove); if (!dobre.length) return null; const miest = new Set(dobre.map(id => kde.get(id))).size;
  return {prvky: P2, typy: m.typy, ids: dobre, text: 'Aj na ' + miest + (miest === 1 ? ' rovnakom mieste' : ' rovnakých miestach') + (P.length > 1 ? ' (' + dobre.length + ' ks)' : '')};
}
