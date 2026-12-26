// Úpravy po čiare prvku, bez výberu vopred: Predĺžiť / skrátiť po hranicu · Odsadiť · Rozdeliť. Prvok pod kurzorom ukáže výsledok ešte pred klikom. Výpočet: app/model/ciaraPrvku.js.
//   Predĺžiť: klik na hranicu, potom na konce, ktoré majú siahať po ňu (hranica ostáva, kým ju nezruší Esc). Odsadiť: klik na prvok, potom strana a vzdialenosť (číslo + Enter). Rozdeliť: klik v mieste, alebo číslo + Enter od bližšieho konca; na venci a základe vznikne ďalšia časť (stupeň).
import {maCiaru, predlzPo, vzdialenost, odsad, rozdel} from '../model/ciaraPrvku.js';
import {odcitaj, dlzka, jednotkovy, plus, skalar} from '../model/rovina.js';
import {jeCast, najdiCast, rozdelCast} from '../model/liatyBeton.js';
import {castV} from '../model/castiPoStene.js';
import {seg, dole} from '../zakazka/polia.js';

const mm = v => Math.round(v).toLocaleString('sk-SK') + ' mm', kopia = P => JSON.parse(JSON.stringify(P)), najdi = (c, id) => c.m.prvky.find(p => p.id === String(id || '').split(':')[0]);
const podKurzorom = c => { const p = najdi(c, c.prvok()); return p && maCiaru(p) ? p : null; };
const s = (K, udaje) => Object.assign(K.slice(), udaje);      // bod nástroja, ktorý si pamätá aj prvok
// rovná hrana prvku najbližšie ku kurzoru; stena voči stene = jej os (vznikne styk T)
function hranica(c, K) {
  const p = najdi(c, c.prvok()); if (!p || p.typ === 'kruh' || p.typ === 'obluk') return null; const L = p.typ === 'stena' ? [[p.a, p.b]] : c.hrany(p); let naj = null;
  for (const [P, Q] of L) { const e = odcitaj(Q, P), l = dlzka(e); if (l < 1) continue; const u = jednotkovy(e), t = Math.max(0, Math.min(l, skalar(odcitaj(K, P), u))), d = dlzka(odcitaj(K, plus(P, u, t))); if (!naj || d < naj.d) naj = {d, H: [P, Q], id: p.id}; }
  return naj;
}
const posunSteny = (c, p, d) => c.o.mera === 'svetlost' && p.typ === 'stena' ? Math.sign(d || 1) * Math.max(0, Math.abs(d) - p.t / 2) : d;      // čo ukazuje číslo: medzera medzi stenami, alebo vzdialenosť osí
const naOs = (c, p, v) => c.o.mera === 'svetlost' && p.typ === 'stena' ? Math.sign(v || 1) * (Math.abs(v) + p.t) : v;
function odsadeny(c, p, v) { const P = kopia(c.m.prvky), R = odsad(P, p.id, naOs(c, p, v), c.m.typy); return R.chyba ? {chyba: R.chyba} : {prvky: P, ids: [R.id], popis: (c.o.mera === 'svetlost' && p.typ === 'stena' ? 'medzera ' : '') + mm(Math.abs(v)), hotovo: true, dalej: []}; }
function rozdeleny(c, p, kde) { const P = kopia(c.m.prvky), R = rozdel(P, p.id, kde, c.m.typy); return R.chyba ? {chyba: R.chyba} : {prvky: P, ids: R.ids.slice(-1), popis: R.L2 ? Math.round(R.L1).toLocaleString('sk-SK') + ' | ' + mm(R.L2) : 'obrys sa tu otvorí', hotovo: true, dalej: []}; }

// veniec alebo základ pod kurzorom sa rozdelí na časti, stena ostane celá (23. 12. používateľ: „základy môžu byť aj stupňovité“); číslo = od bližšieho konca časti pod kurzorom
const castPod = c => { const id = c.prvok(); return jeCast(id) && (najdiCast(c.m.prvky, id) || {p: {}}).p.a ? id : null; };
function rozdelenaCast(c, id, kde) { const P = kopia(c.m.prvky), R = rozdelCast(P, id, kde); return R.chyba ? {chyba: R.chyba} : {prvky: P, ids: [R.id], popis: Math.round(R.L1).toLocaleString('sk-SK') + ' | ' + mm(R.L2), hotovo: true, dalej: []}; }
function castCislom(c, id, K, v) { const {p, k} = najdiCast(c.m.prvky, id), L = dlzka(odcitaj(p.b, p.a)), s = skalar(odcitaj(K, p.a), jednotkovy(odcitaj(p.b, p.a))), q = castV(p[k], s), po = Math.min(q.do, L); return rozdelenaCast(c, id, s - q.od <= po - s ? q.od + v : po - v); }

export const PO_CIARE = {nastroje: {
  predlz: {bezCiary: true, navrh(c, body, K) {
    if (!body.length) { const H = hranica(c, K); return H ? {bod: s(K, {hranica: H.H, id: H.id}), ciary: [H.H], popis: 'hranica'} : {popis: 'ukáž na hranicu', caka: true}; }
    const h = body[0], p = podKurzorom(c); if (!p || p.id === h.id) return {ciary: [h.hranica], popis: 'ukáž na koniec prvku', caka: true};
    const P = kopia(c.m.prvky), R = predlzPo(P, p.id, K, h.hranica); return R.chyba ? {ciary: [h.hranica], chyba: R.chyba} : {prvky: P, ids: [p.id], ciary: [h.hranica], popis: mm(R.L), hotovo: true, dalej: [h]}; }},
  odsad: {bezCiary: true, moznosti: {mera: 'svetlost'}, panel: c => [dole(seg('Číslo pri stene', c.o.mera, [['svetlost', 'Medzera'], ['os', 'Medzi osami']], v => c.K.nastav(M => { M.odsad.mera = v; }), 'data-mera'))],
    navrh(c, body, K) { if (!body.length) { const p = podKurzorom(c); return p ? {bod: s(K, {id: p.id}), nad: p.id, popis: 'odsadiť'} : {popis: 'ukáž na prvok', caka: true}; }
      const p = najdi(c, body[0].id); return p ? odsadeny(c, p, posunSteny(c, p, vzdialenost(p, K))) : null; },
    cislo(c, body, K, v) { const p = body.length && najdi(c, body[0].id); return p ? odsadeny(c, p, (Math.sign(vzdialenost(p, K)) || 1) * v) : null; }},
  rozdel: {bezCiary: true, cisloHned: true, navrh(c, body, K) { const cast = castPod(c); if (cast) return rozdelenaCast(c, cast, K); const p = podKurzorom(c); return p ? rozdeleny(c, p, K) : {popis: 'ukáž na prvok', caka: true}; },
    cislo(c, body, K, v) { const cast = castPod(c); if (cast) return castCislom(c, cast, K, v); const p = podKurzorom(c); if (!p) return null; const N = rozdel(kopia(c.m.prvky), p.id, K), L = N.L1 + N.L2; return rozdeleny(c, p, N.chyba || !N.L2 || N.L1 <= N.L2 ? v : L - v); }},
}};
