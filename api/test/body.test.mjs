// Body prvkov (úchopy) ležia na prvku, ktorý vidno – pri každom druhu prvku, v 2D aj 3D (23. 12. používateľ: „ten bod na konci väzníka trošku odišlo niekam, kam nechceme“, „tu sú bodky zase nejako divno… na toto si sprav diagnostiku, keď treba aj pravidlo“).
//   Každý prvok sa na skutočnej obrazovke vyberie a zmeria sa, ako ďaleko je každý jeho bod od najbližšej plochy toho istého prvku.
// Spustenie: node test/body.test.mjs
import {skusobna} from './skusobna.mjs';
import {MODELY} from './modely.mjs';
import * as KM from './krov-modely.mjs';
import {valbovyKoniec, tvary} from './valby.mjs';
import {uchopyKrovu, navrhPrvkuKrovu, popisPrvkuKrovu} from '../../app/zakazka/uchopyKrovu.js';
import {miestaDreva} from '../../app/model/miestaDreva.js';

let ok = 0, zle = 0; const chk = (n, p, x = '') => { if (p) { ok++; console.log('✓ ' + n); } else { zle++; console.log('✗ ' + n, JSON.stringify(x).slice(0, 1500)); } };
const NAJVIAC = 5;      // mm: bod smie byť od plochy prvku najviac tak ďaleko
const KROV = (() => { const S = KM.STARE(); return ['plna vazba', 'valba', 'krokvicky', 'pruty'].map(k => S[k]); })();
const DALSIE = [...KROV, ...[['sp', 0], ['hp', 0], ['hp', 300], ['sp', 420]].map(([uloz, dz]) => valbovyKoniec({uloz, dz, v: dz ? [2600, 2600, 2600, 2600] : []})), {prvky: [...MODELY[6]().prvky, {id: 'ko1', typ: 'komin', pd: 'p1', hl: 'h1', a: [3000, 3000], s: [600, 600], u: 0}, {id: 'so1', typ: 'stresneOkno', pd: 'p1', hl: 'h1', a: [7000, 2500], s: [780, 1180], m: 30}, {id: 'sl1', typ: 'stlp', pd: 'p1', hl: 'h1', a: [2500, 5000], s: [140, 140], u: 0}, {id: 'pr1', typ: 'prut', pd: 'p1', hl: 'h1', a: [1000, 1000], b: [4000, 1000], za: 300, zb: 2300, s: [60, 120]}, {id: 'w1', typ: 'panel', pd: 'p1', hl: 'h1', a: [1000, 0], b: [1000, 3800], w: 955, tid: 'W1'}, {id: 'g1', typ: 'panel', pd: 'p1', hl: 'h1', a: [9750, 0], b: [9750, 3800], w: 900, tid: 'GL1'}]}];
const vsetky = MODELY.map(f => f()).filter(m => m.prvky && m.prvky.length).concat(DALSIE), druhy = new Set(), zlych = [];

// beží v stránke: každý prvok vybrať a zmerať jeho body k jeho plochám
const zmeraj = async NAJ => {
  const {K, m3, SC, S} = window.__P, {UCHOP} = await import('/app/zakazka/materialy.js'), out = [], V = m3.obal().min.clone(), je = new Set([UCHOP.bod, UCHOP.stred, UCHOP.nad]);
  const strecha = id => { const p = S.p.model.prvky.find(q => q.id === String(id).split(':')[0]); return p && p.typ === 'strecha' ? p.id : id; };      // plochy strechy sú časti jedného prvku
  const T = new Map(); for (const o of m3.objekty()) { const id = strecha(o.userData.id); if (!T.has(id)) T.set(id, []); const g = o.geometry, P = g.attributes.position, I = g.index, n = I ? I.count : P.count, q = i => V.clone().fromBufferAttribute(P, I ? I.getX(i) : i).applyMatrix4(o.matrixWorld); for (let i = 0; i + 2 < n; i += 3) T.get(id).push([q(i), q(i + 1), q(i + 2)]); }
  // vzdialenosť bodu od trojuholníka (Ericson, Real-Time Collision Detection 5.1.5)
  const kPloche = (p, [a, b, c]) => { const ab = b.clone().sub(a), ac = c.clone().sub(a), ap = p.clone().sub(a), d1 = ab.dot(ap), d2 = ac.dot(ap); if (d1 <= 0 && d2 <= 0) return ap.length(); const bp = p.clone().sub(b), d3 = ab.dot(bp), d4 = ac.dot(bp); if (d3 >= 0 && d4 <= d3) return bp.length(); const vc = d1 * d4 - d3 * d2; if (vc <= 0 && d1 >= 0 && d3 <= 0) return p.distanceTo(a.clone().addScaledVector(ab, d1 / (d1 - d3))); const cp = p.clone().sub(c), d5 = ab.dot(cp), d6 = ac.dot(cp); if (d6 >= 0 && d5 <= d6) return cp.length(); const vb = d5 * d2 - d1 * d6; if (vb <= 0 && d2 >= 0 && d6 <= 0) return p.distanceTo(a.clone().addScaledVector(ac, d2 / (d2 - d6))); const va = d3 * d6 - d5 * d4; if (va <= 0 && d4 - d3 >= 0 && d5 - d6 >= 0) return p.distanceTo(b.clone().addScaledVector(c.clone().sub(b), (d4 - d3) / (d4 - d3 + d5 - d6))); const s = 1 / (va + vb + vc); return p.distanceTo(a.clone().addScaledVector(ab, vb * s).addScaledVector(ac, vc * s)); };
  // vnútri telesa (zvislý lúč pretne plochu nepárny počet ráz) = na prvku
  const vnutri = (p, L) => { let n = 0; const x = p.x + 1.37e-5, y = p.y + 2.11e-5; for (const [a, b, c] of L) { const d = (b.y - c.y) * (a.x - c.x) + (c.x - b.x) * (a.y - c.y); if (Math.abs(d) < 1e-12) continue; const u = ((b.y - c.y) * (x - c.x) + (c.x - b.x) * (y - c.y)) / d, v = ((c.y - a.y) * (x - c.x) + (a.x - c.x) * (y - c.y)) / d; if (u >= 0 && v >= 0 && u + v <= 1 && u * a.z + v * b.z + (1 - u - v) * c.z > p.z) n++; } return n % 2 === 1; };
  const druh = id => { const p = S.p.model.prvky.find(q => q.id === id.split(':')[0]); return id.includes(':') ? id.split(':')[1][0] === 'm' ? 'pomúrnica' : 'otvor' : p.typ + (p.typ === 'stena' && p.tid ? ' drevená' : p.tid ? ' ' + p.tid.replace(/\d+$/, '') : p.typ === 'stuz' ? ' ' + p.d : ''); };
  for (const [id, L] of T) { if (!id) continue; K.vyber([id]); const B = []; SC.vrstva.traverse(o => { if (o.isPoints && je.has(o.material)) { const P = o.geometry.attributes.position; for (let i = 0; i < P.count; i++) B.push(V.clone().fromBufferAttribute(P, i)); } });
    const D = B.map(b => vnutri(b, L) ? 0 : Math.round(1000 * Math.min(...L.map(t => kPloche(b, t))))); out.push({id, druh: druh(id), n: B.length, naj: Math.max(0, ...D.map(d => Number.isFinite(d) ? d : 1e9)), D: D.some(d => !(d <= NAJ)) ? D : null}); }
  K.vyber([]); return out;
};
const sk = await skusobna({model: vsetky[0], pohlad: '3d'}); let prvkov = 0, bodov = 0;
for (const [i, m] of vsetky.entries()) {
  await sk.p.evaluate(async m => { const {doplnModel} = await import('/app/projekt/model.js'); const P = window.__P; P.K.vyber([]); P.S.zmen(M => { for (const k of ['prvky', 'typy', 'podlazia', 'hladiny']) delete M[k]; Object.assign(M, doplnModel({model: m}).model); }); P.Z.nastav(st => { st.skryte = new Set(); }); }, JSON.parse(JSON.stringify(m))); await sk.pockaj(250);
  for (const r of await sk.p.evaluate(zmeraj, NAJVIAC)) { prvkov++; bodov += r.n; druhy.add(r.druh); if (r.D) zlych.push({model: i, ...r}); }
}
const podla = new Map(); for (const z of zlych) { const q = podla.get(z.druh) || {ks: 0, naj: 0, kde: z.model + ' ' + z.id}; q.ks++; if (z.naj > q.naj) { q.naj = z.naj; q.kde = z.model + ' ' + z.id + ' ' + z.D; } podla.set(z.druh, q); }
chk(`body ležia na prvku: ${prvkov} prvkov, ${bodov} bodov, ${druhy.size} druhov`, !zlych.length, [...podla].map(([d, q]) => `${d}: ${q.ks}×, najviac ${q.naj} mm (${q.kde})`));
chk('vyskúšané sú všetky druhy s bodmi', ['stena', 'stena drevená', 'pomúrnica', 'otvor', 'strecha', 'vaznik V', 'vaznik N', 'vaznik PN', 'krov K', 'krov KR', 'krov NK', 'vaznica P', 'panel W', 'panel GL', 'strop ST', 'sdoska', 'zdoska', 'patka', 'stlp', 'nosnik', 'komin', 'stresneOkno', 'prut', 'otvorStropu', 'stuz dp', 'stuz hp'].every(d => druhy.has(d)), [...druhy]);
chk('bez chýb v konzole', !sk.chyby.length, sk.chyby.slice(0, 3)); await sk.zavri();
if (process.env.PODROBNE) for (const z of zlych) console.log(z.model, z.id, z.druh, z.D.join());
// ťahanie za bod: koniec ide tam, kam ukážem; číslo = dĺžka toho, čo vidno
{ const m = valbovyKoniec({uloz: 'hp', dz: 300}), V = tvary(m), daj = p => uchopyKrovu(p, 0, V.find(x => x.p.id === p.id)), kopia = q => JSON.parse(JSON.stringify(q)), po = (P, id) => P.find(q => q.id === id), drevo = (P, id) => tvary({...m, prvky: P}).find(q => q.p.id === id), vid = (P, id) => miestaDreva(drevo(P, id));
  const n = m.prvky.filter(p => /^N/.test(p.tid || '') && p.rb == null && Math.abs(p.a[0] - p.b[0]) > 100).sort((p, q) => Math.abs(p.a[1] - 4000) - Math.abs(q.a[1] - 4000))[0], [ua, , ub] = daj(n), smer = Math.sign(n.b[0] - n.a[0]), L = Math.hypot(ub.bod[0] - ua.bod[0], ub.bod[1] - ua.bod[1]);
  const P1 = navrhPrvkuKrovu(m.prvky, ub, [ub.bod[0] + 300 * smer, ub.bod[1]], null, m), n1 = po(P1, n.id); chk('námetok: ťahaním za horný koniec siaha horný pás ďalej za nosný väzník, uloženie ostane', Math.hypot(n1.b[0] - n.b[0], n1.b[1] - n.b[1]) < 1 && Math.abs(n1.za - 540) <= 1 && Math.abs(vid(P1, n.id).b[0] - ub.bod[0] - 300 * smer) < 2, [n, n1]);
  const P2 = navrhPrvkuKrovu(m.prvky, ub, [n.b[0] - 700 * smer, n.b[1]], null, m), n2 = po(P2, n.id); chk('námetok: koniec pred nosným väzníkom ho skráti, drevo sa skončí pri kurzore', Math.abs(vid(P2, n.id).b[0] - n.b[0] + 700 * smer) < 2 && n2.za == null, [n2, vid(P2, n.id).b]);
  const P3 = navrhPrvkuKrovu(m.prvky, ub, [ub.bod[0] + 10 * smer, ub.bod[1]], L + 100, m); chk('námetok: napísané číslo je dĺžka, ktorú vidno', Math.abs(Math.abs(vid(P3, n.id).b[0] - ua.bod[0]) - L - 100) < 2 && popisPrvkuKrovu(ub, P3, {x: drevo(P3, n.id)}) === Math.round(L + 100).toLocaleString('sk-SK') + ' mm', popisPrvkuKrovu(ub, P3, {x: drevo(P3, n.id)}));
  // čiara väzníka nakreslená ďalej, ako siaha strecha: bod je na konci dreva, nie na konci čiary (nahlásené 23. 12.)
  const v = m.prvky.find(p => /^V/.test(p.tid || '')), Q = kopia(m.prvky), q = po(Q, v.id); q.b = [v.b[0], v.b[1] + 900]; const x = tvary({...m, prvky: Q}).find(y => y.p.id === v.id), [, , b] = uchopyKrovu(q, 0, x), kraj = Math.max(...x.tvar.S.map(s => q.a[1] + x.u[1] * s)); chk('väzník: bod je na konci dreva, aj keď čiara ide ďalej', Math.abs(b.bod[1] - kraj) < 1 && q.b[1] - kraj > 300, [b.bod, kraj, q.b]); }
console.log(`\nBODY PRVKOV: ${ok} v poriadku, ${zle} chýb`); process.exit(zle ? 1 : 0);
