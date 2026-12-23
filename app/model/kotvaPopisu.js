// Popis viazaný na prvok (popis.e): šípka drží svoje miesto na prvku – keď sa prvok posunie, otočí alebo skráti, popis ide s ním; pri kópii prvku aj s popisom patrí nový popis novému prvku. Keď šípku posunie používateľ, zapamätá sa nové miesto.
//   popis.e má navyše m: [po dĺžke, naprieč] (miesto šípky v súradniciach prvku) a p: [x, y] (kde bola šípka naposledy) – podľa nej sa pozná, či ju posunul používateľ.
// Vlastník: tento súbor (čistý výpočet); zvonka obnovPopisy(m) (po každej zmene modelu – text, miesto; na ploche popis zmizne so svojím prvkom), premenujPopis(popis, Map(staré id → nové id)).
import {odcitaj, jednotkovy, kolmy, plus, skalar, dlzka} from './rovina.js';
import {jeOtvor, najdiOtvor, rozlozOtvor} from './otvory.js';
import {oznacovac} from './oznacenie.js';

const RAD = Math.PI / 180, POSUN = 0.5, r = q => q.map(Math.round);
function osi(m, id) {      // miestna sústava prvku: počiatok, smer, dĺžka
  const N = jeOtvor(id) ? najdiOtvor(m.prvky, id) : null, p = N ? N.w : m.prvky.find(q => q.id === id); if (!p) return null; if (p.a && p.b) { const u = jednotkovy(odcitaj(p.b, p.a)); return {O: N ? plus(p.a, u, N.o.s + N.o.w / 2) : p.a, u, L: N ? null : dlzka(odcitaj(p.b, p.a))}; }
  if (p.a) return {O: p.a, u: [Math.cos((p.u || 0) * RAD), Math.sin((p.u || 0) * RAD)], L: null}; return p.body ? {O: p.body.reduce((s, q) => plus(s, q, 1 / p.body.length), [0, 0]), u: [1, 0], L: null} : null;
}
const doPrvku = (o, q) => { const e = odcitaj(q, o.O); return [skalar(e, o.u), skalar(e, kolmy(o.u))].map(Math.round); }, zPrvku = (o, [s, k]) => plus(plus(o.O, o.u, o.L == null ? s : Math.max(0, Math.min(o.L, s))), kolmy(o.u), k);
function dorovnaj(m, p) {
  const o = osi(m, p.e.id), A = p.body[0]; if (!o) return; if (!p.e.m || !p.e.p || dlzka(odcitaj(A, p.e.p)) > POSUN) { p.e.m = doPrvku(o, A); p.e.p = A.slice(); return; }
  const d = odcitaj(zPrvku(o, p.e.m), A); if (dlzka(d) > 1 + POSUN) { p.body = p.body.map(q => r(plus(q, d))); p.e.p = p.body[0].slice(); }      // 1 mm = zaokrúhlenie
}
export function obnovPopisy(m) {
  const listy = ((m.vykresy || {}).listy || []), P = m.prvky.filter(p => p.typ === 'popis' && p.e), K = listy.flatMap(l => l.prvky.filter(p => p.typ === 'popis' && p.e).map(p => ({p, v: l.prvky.find(q => q.id === p.pd)}))); if (!P.length && !K.length) return;
  const text = oznacovac(m), prec = new Set(), uprav = p => { const t = text(p.e); if (t == null) return false; if (t !== p.t) p.t = t; return true; };
  for (const p of P) if (uprav(p)) dorovnaj(m, p); else prec.add(p.id); for (const {p, v} of K) if (uprav(p) && v && v.druh === 'podorys') dorovnaj(m, p); if (prec.size) m.prvky = m.prvky.filter(p => !prec.has(p.id));
}
export function premenujPopis(p, M) { if (!p.e) return; const [id, o] = jeOtvor(p.e.id) ? [rozlozOtvor(p.e.id).stena, ':' + rozlozOtvor(p.e.id).otvor] : [p.e.id, '']; if (M.has(id)) p.e.id = M.get(id) + o; }
