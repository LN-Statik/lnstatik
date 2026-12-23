// Vymyslené domy pre skúšky krovu: steny s pomúrnicou, strecha osadená na krokvy a pomôcky, ktoré kreslia tými istými funkciami ako obrazovka. Žiadne údaje zákaziek.
// Zvonka: dom(W, H, hrany, u, presah) (osi stien; hrany s sklon, t štít, p polvalba), domPodla(líca stien, u, hrany), krov, vaznica, dreva, kol, kontrola, rad (rad väzieb), hrana (nárožná / úžľabná jedným klikom), vsetkyHrany, STARE() → projekty spred rozšírenia krovu, odtlacok(V).
import {drevaModelu, predvolenyTyp} from '../../app/model/dreva.js';
import {kolizie, telesaModelu} from '../../app/model/kolizie.js';
import {osadStrechu} from '../../app/model/odkvap.js';
import {kontrolaKrovu} from '../../app/model/kontrolaKrovu.js';
import {plochyStrechy} from '../../app/model/strecha.js';
import {hranyStrechy} from '../../app/model/nadvaznost.js';
import {navrhKrovu, navrhKlikom} from '../../app/zakazka/kreslenieKrovu.js';

export const kopia = x => JSON.parse(JSON.stringify(x)), KAM = {pd: 'p1', hl: 'h1'};
const PD = [{id: 'p1', n: '1.NP', z: 0, h: 2800}], POM = {s: 140, v: 140}, DRUH = {s: 'sklon', t: 'stit', p: 'polvalba'};
export const stena = (id, a, b, pom = POM) => ({id, typ: 'stena', ...KAM, a, b, t: 300, v: 2800, ref: 'os', pom: pom && {...pom}});
export const krov = (id, a, b, tid = 'K1') => ({id, typ: 'krov', ...KAM, a, b, tid}), vaznica = (id, a, b, z = 0, tid = 'P1') => ({id, typ: 'vaznica', ...KAM, a, b, z, tid});
function hotovy(steny, body, hrany, u, presah) {
  const m = {podlazia: kopia(PD), hladiny: [{id: 'h1', n: 'Hladina 1', vid: true, zam: false}], typy: [predvolenyTyp('krov'), predvolenyTyp('vaznica')], prvky: steny}, r = {id: 'r1', typ: 'strecha', ...KAM, body, hrany: [...hrany].map(d => ({d: DRUH[d], u, ...(d === 'p' ? {pv: 1000} : {})})), presah, dz: 0, uloz: 'krokva'};
  m.prvky.push(r); osadStrechu(m, r, 'krokva'); return m;
}
export const dom = (W, H, hrany = 'stst', u = 35, presah = 500) => hotovy([stena('s1', [0, 0], [W, 0]), stena('s2', [W, 0], [W, H]), stena('s3', [W, H], [0, H]), stena('s4', [0, H], [0, 0])], [[-150, -150], [W + 150, -150], [W + 150, H + 150], [-150, H + 150]], hrany, u, presah);
// body = vonkajší líc stien proti smeru hodín, os je o pol hrúbky dnu
export function domPodla(body, u = 35, hrany = 's'.repeat(body.length), presah = 500) {
  const n = body.length, j = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; };
  const os = body.map((A, i) => { const u1 = j(body[(i - 1 + n) % n], A), u2 = j(A, body[(i + 1) % n]); return [A[0] + 150 * (-u1[1] - u2[1]), A[1] + 150 * (u1[0] + u2[0])]; });
  return hotovy(os.map((a, i) => stena('s' + (i + 1), a, os[(i + 1) % n])), body, hrany, u, presah);
}
export const dreva = m => drevaModelu(m.prvky, m.typy, m.podlazia), kol = m => kolizie(m.prvky, () => 0, dreva(m)), kontrola = m => kontrolaKrovu(m, dreva(m), telesaModelu(m.prvky, () => 0));

const O = {roz: 1000, koniec: true, tid: null};
export function rad(m, o, a, b, K, druh = 'krov') { const N = navrhKrovu(druh, m, [a, b], K, {rad: true, ...O, ...o}, KAM); m.typy = N.typy; m.prvky = N.platne(); return N.ids; }
export function hrana(m, pred, K) { const N = navrhKlikom(m, 'krov', K, {...O, pred}, KAM); if (N.chyba) return N.chyba; m.typy = N.typy; m.prvky = N.prvky; return N.id; }
export function vsetkyHrany(m) { const r = m.prvky.find(p => p.typ === 'strecha'), H = hranyStrechy(plochyStrechy(r, 2800 + r.dz).plochy); H.forEach(h => hrana(m, h.narozie ? 'NK' : 'UK', [(h.A[0] + h.B[0]) / 2, (h.A[1] + h.B[1]) / 2])); return H.length; }

// projekty nakreslené pred rozšírením krovu (typy bez nových vlastností): ich drevo sa nesmie zmeniť ani o desatinu milimetra
export function STARE() {
  const K = {id: 'K1', ks: 100, kv: 160, zarez: 30, kl: false, kls: 60, klv: 180, klz: 2000, klm: 0, tram: false, ts: 200, tv: 250}, P = {id: 'P1', s: 155, v: 185, stlpiky: false, ss: 160, sv: 160, prvy: 500, roz: 3500, pata: 0, pasiky: false, ps: 100, pv: 130, pr: 700}, KV = {...K, ks: 45, kv: 120, zarez: 0}, r1 = m => m.prvky.find(p => p.typ === 'strecha');
  const s = (m, typy, prvky, uprav = () => {}) => { m.typy = kopia(typy); m.prvky.push(...kopia(prvky)); uprav(m); return m; }, vazby = (H, ...X) => X.map((x, i) => krov('k' + (i + 1), [x, -150], [x, H + 150])), pod = dz => m => { r1(m).dz += dz; };
  return {sedlo: s(dom(10000, 7000), [K, P], vazby(7000, 1000, 2000)), 'plna vazba': s(dom(10000, 8000, 'stst', 40), [{...K, kl: true, klz: 1300, klm: 160, tram: true}, {...P, stlpiky: true, pasiky: true}], [...vazby(8000, 1000, 5000), vaznica('w1', [500, 2300], [9500, 2300], 2050), vaznica('w2', [500, 5700], [9500, 5700], 2050)]),
    valba: s(dom(11000, 7000, 'ssss', 30), [{...K, kl: true, klz: 900}, P], vazby(7000, 1500, 4000, 6500)), polvalba: s(dom(10000, 7000, 'spsp', 45), [K, P], [...vazby(7000, 600, 3000), krov('k9', [-150, 3500], [10150, 3500])]),
    'strecha nizko': s(dom(10000, 7000), [K, P], vazby(7000, 1000), pod(-120)), 'strecha vysoko': s(dom(10000, 7000), [K, P], [...vazby(7000, 1000), vaznica('w1', [0, 3500], [9000, 3500], 1200)], pod(200)), sikma: s(dom(10000, 7000), [K, P], [krov('k1', [1000, -150], [3000, 7150]), vaznica('w1', [500, 2000], [9500, 2600], 900)]),
    krokvicky: s(dom(9000, 9000, 'ssss', 30), [K, P, {...KV, id: 'KR1'}, {...KV, id: 'NK1', ks: 60}], [krov('k1', [1000, -150], [1000, 700], 'KR1'), krov('k2', [4500, -150], [4500, 4400], 'KR1'), krov('k3', [-150, -150], [4000, 4000], 'NK1')], m => { m.prvky.find(p => p.id === 'k1').rb = 45; }),
    pruty: s(dom(10000, 8000), [{...K, pruty: [{a: [0.2, 'h'], b: [0.8, 'h'], v: 140, s: 60, d: 'kl'}, {a: [0.5, 'h'], b: [0.5, 'z', 200], v: 120}, {a: [0.1, 'z', 100], b: [0.35, 'hs'], v: 100, s: 80}]}, P], vazby(8000, 2000)), 'bez pomurnic': s(dom(10000, 7000), [K, P], vazby(7000, 1000), m => m.prvky.forEach(p => { if (p.typ === 'stena') p.pom = null; }))};
}
// krátky odtlačok všetkých driev (tvar na 0,1 mm, hrúbka, miesto, úkosy)
export function odtlacok(V) { const t = JSON.stringify(V.map(x => [x.p.id, x.chyba || '', x.znacka, x.sirka, (x.dreva || []).map(d => [d.meno, d.B, d.k0, d.k1, d.P, d.u, d.rezy || 0])]), (k, v) => typeof v === 'number' ? Math.round(v * 10) / 10 + 0 : v); let h = 2166136261; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 16777619) >>> 0; return V.length + ':' + h.toString(36); }
