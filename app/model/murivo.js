// Murovaná stena: z čoho je, hlavový veniec, preklady (preklady.js) a základ (zaklady.js) – všetko sú časti steny, idú s ňou pri posune, kópii aj zmene dĺžky. Dôvody a zdroje čísel: MUROVANY.md.
//   stena.mat  kľúč z MURIVO (tvarnice.js); chýba = neurčené (staršie projekty – bez prekladov a šrafy)
//   stena.fb   pevnosť murovacích prvkov (N/mm²), stena.malta (MALTY) – len do označenia na výkrese, nepovinné
//   stena.ven  veniec (veniec.js) – v hornej časti steny, vrch venca = vrch steny
//   stena.pk   true = preklady nad otvormi podľa materiálu; otvor.pk = vlastný preklad (preklady.js)
// Vlastník: tento súbor (čistý výpočet); zvonka NOSNA (mm), platneMurivo(w) (pri otvorení súboru), jeMurovana(w), stranaVonku(w, domy) → 1 | −1 | 0 (na ktorej strane osi je vonkajšok; 0 = vnútorná), nosneSteny(steny podlažia, od hrúbky) → [stena…] (obvodové a hrubé vnútorné),
//   telesaMuriva(prvky, zPod) → [{w, id, druh: 'veniec' | 'preklad' | 'zaklad' | 'dt', mat (materiály.js), B, z0, z1, o?, pr? (otvor a preklad – preklady.js), stena? (veniec: nad ktorou stenou je)}] (vnútri steny, stropu a pod nimi; do kolízií nejdú, stena ich obsahuje).
import {odcitaj, jednotkovy, kolmy, plus, dlzka, orez, skalar, vObryse} from './rovina.js';
import {telesaStien} from './steny.js';
import {obrysyDomu, domPod} from './obrysDomu.js';
import {jeDrevena, typSteny} from './typSteny.js';
import {prekladySteny, DRUHY_PREKLADU} from './preklady.js';
import {MURIVO, MALTY} from './tvarnice.js';
import {platnyVeniec, spodokVenca} from './veniec.js';
import {telesaZakladov, platnyZaklad} from './zaklady.js';
import {vyskyDosky} from './stropDoska.js';

export const NOSNA = 200;      // NOSNA: od tejto hrúbky sa vnútorná stena ponúka ako nosná (veniec, základ); obvodová vždy
const VEDLA = 60, DRUHY = DRUHY_PREKLADU.map(d => d[0]);      // mm od líca steny: na ktorej jej strane je dom
export const jeMurovana = w => !!w && w.typ === 'stena' && !jeDrevena(w);
export function platneMurivo(w) {
  if (!w || w.typ !== 'stena') return; platnyZaklad(w); if (jeDrevena(w)) { for (const k of ['mat', 'ven', 'pk', 'fb', 'malta', 'nos']) delete w[k]; return; }
  if (!Object.hasOwn(MURIVO, w.mat || '')) delete w.mat; if (w.pk !== true) delete w.pk; if (typeof w.nos !== 'boolean') delete w.nos; if (!(Number.isFinite(w.fb) && w.fb > 0 && w.fb <= 100)) delete w.fb; if (!MALTY.includes(w.malta)) delete w.malta; for (const o of w.otvory || []) if (o.pk && !(typeof o.pk === 'object' && (!o.pk.d || DRUHY.includes(o.pk.d)))) delete o.pk;
  if (w.ven) w.ven = platnyVeniec(w.ven); else delete w.ven;
}
export function stranaVonku(w, domy) { const u = jednotkovy(odcitaj(w.b, w.a)), n = kolmy(u), S = plus(w.a, odcitaj(w.b, w.a), 0.5), [l, p] = [1, -1].map(k => !!domPod(domy, plus(S, n, k * (w.t / 2 + VEDLA)))); return l === p ? 0 : l ? -1 : 1; }

// od = od akej hrúbky je nosná vnútorná murovaná stena; typy = typy projektu (drevená stena to má v type)
export function nosneSteny(steny, od = NOSNA, typy = []) { const D = obrysyDomu(steny); return steny.filter(w => jeDrevena(w) ? typSteny(typy, w.tid).nos !== false : w.nos != null ? w.nos : stranaVonku(w, D) || w.t >= od); }

export function telesaMuriva(prvky, zPod) {
  const steny = prvky.filter(p => p.typ === 'stena'), stropy = prvky.filter(p => p.typ === 'sdoska' && p.ven), out = telesaZakladov(steny, zPod), M = steny.filter(w => jeMurovana(w) && (w.ven || w.pk || (w.otvory || []).some(o => o.pk))); if (!M.length && !stropy.length) return out; const T = telesaStien(steny), domy = new Map(), dom = pd => domy.get(pd) || domy.set(pd, obrysyDomu(steny.filter(w => w.pd === pd))).get(pd);
  // veniec v pôdoryse steny, zvonka o izoláciu užší; patrí stene, alebo stropu nad ňou
  const veniec = (w, iz, p, z0, z1) => { const n = kolmy(jednotkovy(odcitaj(w.b, w.a))), von = stranaVonku(w, dom(w.pd)); let B = T.get(w.id).stena; if (von && iz) { const m = [n[0] * von, n[1] * von]; B = orez(B, m[0], m[1], -(skalar(w.a, m) + w.t / 2 - iz)); } if (B.length > 2) out.push({w: p, id: p.id, druh: 'veniec', mat: 'beton', B, z0, z1, stena: w}); };
  for (const p of stropy) { const z = zPod(p.pd), [z0, z1] = vyskyDosky(p, prvky); for (const w of nosneSteny(steny.filter(w => w.pd === p.pd && jeMurovana(w)))) if (Math.abs(w.v - z0) < 1 && vObryse(p.body, plus(w.a, odcitaj(w.b, w.a), 0.5))) veniec(w, p.ven.iz, p, z + z0, z + z1); }
  for (const w of M) {
    const z = zPod(w.pd), u = jednotkovy(odcitaj(w.b, w.a)), n = kolmy(u), von = stranaVonku(w, dom(w.pd)); if (w.ven) veniec(w, w.ven.iz, w, z + spodokVenca(w), z + w.v);
    for (const p of prekladySteny(w, {von, L: dlzka(odcitaj(w.b, w.a))})) if (p.h > 0) for (const [a, b] of p.kusy) out.push({w, id: w.id, druh: 'preklad', mat: p.d === 'kp' || p.d === 'pl' ? 'tehla' : 'beton', o: p.o, pr: p, B: [[p.S[0], a], [p.S[1], a], [p.S[1], b], [p.S[0], b]].map(([s, k]) => plus(plus(w.a, u, s), n, k)), z0: z + p.z, z1: z + p.z1});
  }
  return out;
}
