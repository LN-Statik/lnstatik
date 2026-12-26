// Murovaná stena: z čoho je, hlavový veniec, preklady (preklady.js) a základ (zaklady.js) – všetko sú časti steny, idú s ňou pri posune, kópii aj zmene dĺžky. Dôvody a zdroje čísel: MUROVANY.md.
//   stena.mat  kľúč z MURIVO (tvarnice.js); chýba = neurčené (staršie projekty – bez prekladov a šrafy)
//   stena.fb   pevnosť murovacích prvkov (N/mm²), stena.malta (MALTY) – len do označenia na výkrese, nepovinné
//   stena.ven  veniec (veniec.js) – v hornej časti steny, vrch venca = vrch steny
//   stena.pk   true = preklady nad otvormi podľa materiálu; otvor.pk = vlastný preklad (preklady.js)
// Vlastník: tento súbor (čistý výpočet); zvonka NOSNA (mm), platneMurivo(w) (pri otvorení súboru), jeMurovana(w), druhTelesa(teleso) (s čím sa teleso muriva zapína a skrýva: izolácia s tým, pred čím je, základová stena s pásom), stranaVonku(w, domy) → 1 | −1 | 0 (na ktorej strane osi je vonkajšok; 0 = vnútorná), nosneSteny(steny podlažia, od hrúbky) → [stena…] (obvodové a hrubé vnútorné),
//   telesaMuriva(prvky, zPod) → [{w, id, druh: 'veniec' | 'preklad' | 'izolacia' (pri: 'veniec' | 'preklad' – pred ktorým je zvonka) | 'zaklad' | 'dt', mat (materiály.js), B, z0, z1, o?, pr? (otvor a preklad – preklady.js), stena? (veniec: nad ktorou stenou je), i?, q? (veniec a základ: časť pozdĺž steny a jej údaje; w = stena, strop alebo voľný prvok), sirka? (venca)}] (vnútri steny, stropu a pod nimi; do kolízií nejdú, stena ich obsahuje), odpojVeniec(m, id steny) → [id voľného venca…], stenaPodVencom(prvky, p) → stena | null, naviazVeniec(m, id venca) → id steny | null.
import {odcitaj, jednotkovy, kolmy, plus, dlzka, orez, skalar, vObryse} from './rovina.js';
import {telesaStien} from './steny.js';
import {obrysyDomu, domPod} from './obrysDomu.js';
import {jeDrevena, typSteny} from './typSteny.js';
import {prekladySteny, DRUHY_PREKLADU} from './preklady.js';
import {MURIVO, MALTY} from './tvarnice.js';
import {platnyVeniec, osKusa} from './veniec.js';
import {casti} from './castiPoStene.js';
import {noveCislo} from './druhy.js';
import {telesaZakladov, platnyZaklad, stenaPriCiare} from './zaklady.js';
import {vyskyDosky} from './stropDoska.js';

export const NOSNA = 200;      // NOSNA: od tejto hrúbky sa vnútorná stena ponúka ako nosná (veniec, základ); obvodová vždy
const VEDLA = 60, DRUHY = DRUHY_PREKLADU.map(d => d[0]), MAT_PREKLADU = {kp: 'keram', pl: 'keram', np: 'porob'};      // mm od líca steny: na ktorej jej strane je dom; z čoho preklad vyzerá (iný = betón)
export const jeMurovana = w => !!w && w.typ === 'stena' && !jeDrevena(w);
export function platneMurivo(w) {
  if (!w || w.typ !== 'stena') return; platnyZaklad(w); if (jeDrevena(w)) { for (const k of ['mat', 'ven', 'pk', 'fb', 'malta', 'nos', 'pol', 'poz']) delete w[k]; return; }
  if (!Object.hasOwn(MURIVO, w.mat || '')) delete w.mat; if (w.pk !== true) delete w.pk; if (typeof w.nos !== 'boolean') delete w.nos; if (w.pol !== 'von' && w.pol !== 'dnu') delete w.pol; if (!(typeof w.poz === 'string' && w.poz.trim() && w.poz.length <= 12)) delete w.poz; if (!(Number.isFinite(w.fb) && w.fb > 0 && w.fb <= 100)) delete w.fb; if (!MALTY.includes(w.malta)) delete w.malta; for (const o of w.otvory || []) if (o.pk && !(typeof o.pk === 'object' && (!o.pk.d || DRUHY.includes(o.pk.d)))) delete o.pk;
  if (w.ven) w.ven = platnyVeniec(w.ven); else delete w.ven;
}
export const druhTelesa = k => k.pri || (k.druh === 'dt' ? 'zaklad' : k.druh);
export function stranaVonku(w, domy) { const u = jednotkovy(odcitaj(w.b, w.a)), n = kolmy(u), S = plus(w.a, odcitaj(w.b, w.a), 0.5), [l, p] = [1, -1].map(k => !!domPod(domy, plus(S, n, k * (w.t / 2 + VEDLA)))); return l === p ? 0 : l ? -1 : 1; }

// od = od akej hrúbky je nosná vnútorná murovaná stena; typy = typy projektu (drevená stena to má v type)
export function nosneSteny(steny, od = NOSNA, typy = []) { const D = obrysyDomu(steny); return steny.filter(w => jeDrevena(w) ? typSteny(typy, w.tid).nos !== false : w.nos != null ? w.nos : (w.pol ? w.pol === 'von' : stranaVonku(w, D)) || w.t >= od); }

export function telesaMuriva(prvky, zPod) {
  const steny = prvky.filter(p => p.typ === 'stena'), stropy = prvky.filter(p => p.typ === 'sdoska' && p.ven), volne = prvky.filter(p => p.typ === 'zven'), out = telesaZakladov(prvky, zPod), M = steny.filter(w => jeMurovana(w) && (w.ven || w.pk || (w.otvory || []).some(o => o.pk))); if (!M.length && !stropy.length && !volne.length) return out; const T = telesaStien(steny), domy = new Map(), dom = pd => domy.get(pd) || domy.set(pd, obrysyDomu(steny.filter(w => w.pd === pd))).get(pd), hotove = [];
  // veniec v pôdoryse steny, zvonka o izoláciu užší; patrí stene (aj po častiach), alebo stropu nad ňou
  const veniec = (w, q, p, z0, z1, {i = 0, od = 0, po = Infinity} = {}) => { const u = jednotkovy(odcitaj(w.b, w.a)), n = kolmy(u), von = stranaVonku(w, dom(w.pd)), o = skalar(w.a, u); let B = T.get(w.id).stena, I = []; if (od > 0) B = orez(B, -u[0], -u[1], o + od); if (po < Infinity) B = orez(B, u[0], u[1], -(o + po)); if (von && q.iz) { const m = [n[0] * von, n[1] * von], d = skalar(w.a, m) + w.t / 2 - q.iz; I = orez(B, -m[0], -m[1], d); B = orez(B, m[0], m[1], -d); }
    const spolocne = {w: p, id: p.id, i, q, z0, z1, stena: w}; if (I.length > 2) out.push({...spolocne, druh: 'izolacia', pri: 'veniec', mat: 'izolacia', B: I}); if (B.length < 3) return; const os = osKusa(B, u); hotove.push({id: 'x' + hotove.length, typ: 'stena', pd: w.pd, a: os.a, b: os.b, t: os.t, v: 1, pom: null}); out.push({...spolocne, sirka: os.t, druh: 'veniec', mat: 'beton', B}); };
  for (const p of stropy) { const z = zPod(p.pd), [z0, z1] = vyskyDosky(p, prvky); for (const w of nosneSteny(steny.filter(w => w.pd === p.pd && jeMurovana(w)))) if (Math.abs(w.v - z0) < 1 && vObryse(p.body, plus(w.a, odcitaj(w.b, w.a), 0.5))) veniec(w, p.ven, p, z + z0, z + z1); }
  for (const w of M) {
    const z = zPod(w.pd), L = dlzka(odcitaj(w.b, w.a)), u = jednotkovy(odcitaj(w.b, w.a)), n = kolmy(u), von = stranaVonku(w, dom(w.pd)); if (w.ven) { const C = casti(w.ven); for (const c of C) if (c.od < L) veniec(w, c.q, w, z + Math.max(0, w.v - c.q.v), z + w.v, {i: c.i, od: c.od, po: c.do < L ? c.do : Infinity}); }
    for (const p of prekladySteny(w, {von, L})) if (p.h > 0) { const kus = ([a, b], co) => out.push({w, id: w.id, ...co, o: p.o, pr: p, B: [[p.S[0], a], [p.S[1], a], [p.S[1], b], [p.S[0], b]].map(([s, k]) => plus(plus(w.a, u, s), n, k)), z0: z + p.z, z1: z + p.z1}); for (const k of p.kusy) kus(k, {druh: 'preklad', mat: MAT_PREKLADU[p.d] || 'beton'}); if (p.izolacia) kus(p.izolacia, {druh: 'izolacia', pri: 'preklad', mat: 'izolacia'}); }
  }
  // voľné vence sa v rohoch a stykoch spájajú medzi sebou aj s vencami stien
  if (volne.length) { const V = telesaStien([...volne.map(p => ({id: p.id, typ: 'stena', pd: p.pd, a: p.a, b: p.b, t: p.s, v: 1, pom: null})), ...hotove]); for (const p of volne) { const z1 = zPod(p.pd) + p.z; out.push({w: p, id: p.id, i: 0, q: p, sirka: p.s, druh: 'veniec', mat: 'beton', B: V.get(p.id).stena, z0: z1 - p.v, z1}); } }
  return out;
}

// ── veniec steny ↔ voľný veniec (rovnako ako základ – zaklady.js)
export function odpojVeniec(m, id) {
  const w = m.prvky.find(p => p.id === id); if (!w || !w.ven) return []; const u = jednotkovy(odcitaj(w.b, w.a)); const ids = telesaMuriva(m.prvky, () => 0).filter(t => t.druh === 'veniec' && t.w === w).map(t => { const os = osKusa(t.B, u), {dalsie, od, iz, ...q} = t.q, p = {id: noveCislo(m.prvky, 've'), typ: 'zven', pd: w.pd, hl: w.hl, a: os.a.map(Math.round), b: os.b.map(Math.round), s: Math.round(os.t), z: w.v, ...JSON.parse(JSON.stringify(q))}; m.prvky.push(p); return p.id; });
  delete w.ven; return ids;
}
export const stenaPodVencom = (prvky, p) => stenaPriCiare(prvky.filter(w => jeMurovana(w) && !w.ven && Math.abs(w.v - p.z) < 1), p, w => w.t / 2);
export function naviazVeniec(m, id) { const p = m.prvky.find(q => q.id === id), w = p && stenaPodVencom(m.prvky, p); if (!w) return null; const {v, c, n, d, ds, as, s} = p; w.ven = platnyVeniec({v, c, n, d, ds, as, iz: Math.max(0, w.t - s)}); m.prvky = m.prvky.filter(q => q !== p); return w.id; }
