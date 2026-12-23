// Návrh stien pri kreslení (náhľad aj výsledok): reťaz po bodoch alebo obdĺžnik z dvoch rohov, murované aj drevené (typ).
//   Reťaz: rohy sa prepočítajú (os z líca, na ktorom sa kreslí), pribudne nová stena; začiatok a koniec na rohu líca inej steny sa napoja (roh L).
// Vlastník: tento súbor (čisté výpočty nad modelom); zvonka spatPoRetazi(body, K), navrhSteny({m, o, typ, v, pd, hl, body, retaz, zaciatok}, K, {zavri?, nahlad?}) → {prvky, typy | null, novy, ids, zac}, navrhObdlznika(tie isté, K) → {prvky, typy | null, ids} | null.
//   o = voľby nástroja {ref, t?, pom?, ps, pv, mat?, pk?}, typ = typ drevenej steny alebo null, v = výška steny, retaz = id už nakreslených stien reťaze, zaciatok = [id, koniec] steny, na ktorú je reťaz napojená.
import {odcitaj, skalar} from '../model/rovina.js';
import {napojNaRoh, osZLica} from '../model/upravy.js';
import {noveCislo} from '../model/druhy.js';
import {ocislujSteny, dosadRohy} from '../model/drevostena.js';

const SPAT_COS = Math.cos(5 * Math.PI / 180), kopia = x => JSON.parse(JSON.stringify(x));      // uhol, pri ktorom nová stena leží na predošlej
// kurzor späť po reťazi (na jej bode alebo ponad posledný úsek – napr. keď sa tam len chytá vodiaca čiara): stena by ležala na predošlej, preto sa nepridá
//   (22. 12. používateľ: „chcel som stenu podržať na bode… a takto mi blbo zmizla“)
export function spatPoRetazi(body, K) { const n = body.length; if (n < 2) return false; if (body.some((b, i) => (i || n < 3) && Math.hypot(b[0] - K[0], b[1] - K[1]) < 1)) return true;
  const u = odcitaj(K, body[n - 1]), v = odcitaj(body[n - 2], body[n - 1]), L = Math.hypot(...u) * Math.hypot(...v); return L > 0 && skalar(u, v) / L > SPAT_COS; }

const hrubka = c => c.typ ? c.typ.h : c.o.t;
function pridaj(c, P, a, b) { const id = noveCislo(P, 's'), pom = !c.typ && c.o.pom; P.push({id, typ: 'stena', pd: c.pd, hl: c.hl, a, b, t: hrubka(c), v: c.v, ref: c.o.ref, pom: pom ? {s: c.o.ps, v: c.o.pv} : null, ...(c.typ ? {tid: c.typ.id} : c.o.mat ? {mat: c.o.mat, ...(c.o.pk ? {pk: true} : {})} : {})}); return id; }
// drevené steny: nový typ do projektu, značky a rohy; vráti typy, keď sa zmenili
function drevene(c, P, ids) { if (!c.typ) return null; const T = c.m.typy, typy = T.some(t => t.id === c.typ.id) ? null : T.concat([kopia(c.typ)]); ocislujSteny(P, typy || T); dosadRohy(P, ids); return typy; }

export function navrhSteny(c, K, {zavri = false, nahlad = false} = {}) {
  const {body, retaz, zaciatok} = c; if (nahlad && spatPoRetazi(body, K)) return {prvky: c.m.prvky, typy: null, ids: retaz};
  const P = kopia(c.m.prvky), os = osZLica(body.concat([zavri ? body[0] : K]), c.o.ref, hrubka(c), zavri); retaz.forEach((id, i) => { const w = P.find(x => x.id === id); if (w) { w.a = os[i]; w.b = os[i + 1]; } });
  const novy = pridaj(c, P, os[os.length - 2], os[os.length - 1]), ids = retaz.concat([novy]);
  // začiatok reťaze na rohu líca inej steny = roh L (napojenie sa určí pri prvej stene a ďalej sa drží)
  const prvy = P.find(x => x.id === ids[0]), N = zaciatok && P.find(x => x.id === zaciatok[0]); let zac = zaciatok; if (N) prvy.a = N[zaciatok[1]].slice(); else if (!zavri) zac = napojNaRoh(P, prvy, 'a', body[0]);
  if (nahlad && !zavri) napojNaRoh(P, P[P.length - 1], 'b', K);      // náhľad ukáže koniec pod kurzorom už spojený; uloží sa pri ukončení reťaze
  return {prvky: P, typy: drevene(c, P, ids), novy, ids, zac};
}
// štyri steny naraz z dvoch protiľahlých rohov, v smere ťahania
export function navrhObdlznika(c, [x, y]) {
  const [a, b] = c.body[0]; if (Math.abs(x - a) < 1 || Math.abs(y - b) < 1) return null;
  const P = kopia(c.m.prvky), B = [[a, b], [x, b], [x, y], [a, y]], os = osZLica([...B, B[0]], c.o.ref, hrubka(c), true), ids = B.map((_, i) => pridaj(c, P, os[i], os[i + 1])); return {prvky: P, typy: drevene(c, P, ids), ids};
}
