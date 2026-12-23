// Veniec a základový pás ako časti, ktoré sa dajú vybrať samostatne (23. 12. používateľ: „neviem ako chytiť ten veniec“): údaje má stena (stena.ven, stena.zak) alebo strop (sdoska.ven), v appke majú vlastné id „s1:ven“, „s1:zak“; ďalšie časti pozdĺž steny „s1:ven1“… (castiPoStene.js).
//   Liaty betón je jeden kus (23. 12. používateľ: „je to monoliticky liata vec“): klik vyberie celý súvislý veniec alebo základ, ďalší klik na to isté len časť pri ukázanej stene (ako strecha a jej plocha).
// Vlastník: tento súbor; zvonka CASTI {ven, zak: názov}, idCasti(prvok, k, časť?), idTelesa(teleso z murivo.js) → id (preklad patrí svojmu oknu alebo dverám, izolácia tomu, pred čím je, voľný pás a voľný veniec je prvok sám), jeCast(id), rozlozCast(id) → {prvok, k, i}, idyCasti(prvok) → [id…], najdiCast(prvky, id) → {p, k, i, h (údaje časti)} | null, suvisla(telesá z murivo.js, id) → [id…], zmazCasti(prvky, ids), rozdelCast(prvky, id, bod | dĺžka) → {id, L1, L2} | {chyba}.
import {vTelese} from './obrys.js';
import {idOtvoru} from './otvory.js';
import {casti, bezCasti, rozdelV} from './castiPoStene.js';
import {odcitaj, dlzka, jednotkovy, skalar} from './rovina.js';

export const CASTI = {ven: 'Veniec', zak: 'Základový pás'};
const K = Object.keys(CASTI), TVAR = new RegExp('^([^:]+):(' + K.join('|') + ')(\\d*)$'), VYSKA = 1;      // mm: časti, ktoré sú nad sebou, sa dotýkajú
export const idCasti = (p, k, i = 0) => p.id + ':' + k + (i || ''), jeCast = id => typeof id === 'string' && TVAR.test(id), rozlozCast = id => { const [, prvok, k, i] = TVAR.exec(id); return {prvok, k, i: +i || 0}; };
export const idyCasti = p => K.filter(k => p[k]).flatMap(k => casti(p[k]).map(c => idCasti(p, k, c.i)));
export const idTelesa = t => (t.pri || t.druh) === 'preklad' ? idOtvoru(t.w, {id: t.o}) : t.w.typ === 'zpas' || t.w.typ === 'zven' ? t.w.id : idCasti(t.w, (t.pri || t.druh) === 'veniec' ? 'ven' : 'zak', t.i);
export const najdiCast = (prvky, id) => { const {prvok, k, i} = rozlozCast(id), p = prvky.find(q => q.id === prvok), c = p && p[k] && casti(p[k])[i]; return c ? {p, k, i, h: c.q} : null; };
const dotyk = (a, b) => a.z0 < b.z1 + VYSKA && b.z0 < a.z1 + VYSKA && (a.B.some(q => vTelese(b.B, q, VYSKA)) || b.B.some(q => vTelese(a.B, q, VYSKA)));
export function suvisla(telesa, id) {
  const veniec = rozlozCast(id).k === 'ven', L = telesa.filter(t => t.druh !== 'preklad' && t.druh !== 'izolacia' && (t.druh === 'veniec') === veniec && jeCast(idTelesa(t))), spolu = L.filter(t => idTelesa(t) === id), ostatne = new Set(L.filter(t => !spolu.includes(t)));
  for (const t of spolu) for (const q of ostatne) if (idTelesa(q) === idTelesa(t) || dotyk(t, q)) { ostatne.delete(q); spolu.push(q); }      // spolu počas prechodu rastie
  return [...new Set([id, ...spolu.map(idTelesa)])];
}
export function zmazCasti(prvky, ids) { for (const id of [...ids].filter(jeCast).sort((a, b) => rozlozCast(b).i - rozlozCast(a).i)) { const x = najdiCast(prvky, id), h = x && bezCasti(x.p[x.k], x.i); if (h) x.p[x.k] = h; else if (x) delete x.p[x.k]; } }
// rozdelí veniec alebo základ v mieste K (bod v pôdoryse) alebo v dĺžke od začiatku steny (číslo) → {id novej časti, L1, L2} | {chyba}
export function rozdelCast(prvky, id, K) {
  const x = najdiCast(prvky, id); if (!x || !x.p.a) return {chyba: 'Veniec v strope sa rozdeliť nedá.'}; const L = dlzka(odcitaj(x.p.b, x.p.a)), s = typeof K === 'number' ? K : skalar(odcitaj(K, x.p.a), jednotkovy(odcitaj(x.p.b, x.p.a))), N = rozdelV(x.p[x.k], s, L);
  if (!N) return {chyba: 'Tu sa rozdeliť nedá – je to na konci časti.'}; x.p[x.k] = N.h; return {id: idCasti(x.p, x.k, N.i), L1: s, L2: L - s};
}
