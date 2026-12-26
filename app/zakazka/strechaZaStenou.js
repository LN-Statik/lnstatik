// Stena sa posunula a strecha nad ňou ostala: hore sa ukáže veta s tlačidlom, ktoré stranu strechy posunie rovnako (krov ide so strechou). Samo sa nič neposunie (22. 12. používateľ: „chcem vedieť, čo pritom robím“).
//   Berie sa len strana, ktorá pred zmenou ležala na vonkajšom líci steny; strecha, ktorá sa zmenila v tom istom kroku, sa nerieši. Vypína sa v okne kontroly spolu s ostatnými hláseniami pri kreslení.
// Vlastník: tento súbor; zvonka strechaZaStenou({S, K}) → {zrus()}, strechyZaStenami(prvky pred zmenou, prvky) → [{id, body (nový obrys), D (o koľko mm von ktorá strana), steny: [id]}].
import {cisloId} from '../model/cisloPrvku.js';
import {odcitaj, jednotkovy, skalar, vektorovy, dlzka} from '../model/rovina.js';
import {stranaVon, posunStrany} from '../model/rohObrysu.js';
import {volbyKontroly} from '../spolocne/skratky.js';

const NA_LICI = 1, mm = v => Math.round(v).toLocaleString('sk-SK');      // mm: strana leží na líci steny
const smer = w => jednotkovy(odcitaj(w.b, w.a)), J = JSON.stringify;
export function strechyZaStenami(P0, P) {
  const nove = new Map(P.map(p => [p.id, p])); return P0.filter(p => p.typ === 'strecha').flatMap(r0 => { const r = nove.get(r0.id); if (!r || J(r.body) !== J(r0.body)) return []; const steny = new Set();
    const D = r.body.map((A, i) => { const {u, von} = stranaVon(r.body, i), L = dlzka(odcitaj(r.body[(i + 1) % r.body.length], A)), od = w => skalar(odcitaj(w.a, A), von) + w.t / 2; let d = null;
      for (const w0 of P0) { if (w0.typ !== 'stena' || w0.pd !== r.pd || Math.abs(vektorovy(u, smer(w0))) > 0.01 || Math.abs(od(w0)) > NA_LICI) continue; const S = [w0.a, w0.b].map(q => skalar(odcitaj(q, A), u)), w = nove.get(w0.id); if (Math.min(L, Math.max(...S)) - Math.max(0, Math.min(...S)) < L / 3 || !w || w.pd !== r.pd || Math.abs(vektorovy(u, smer(w))) > 0.01) continue; const x = od(w); if (d == null || Math.abs(x) < Math.abs(d)) d = x; if (Math.abs(x) > NA_LICI) steny.add(w.id); } return d || 0; });      // časť steny, ktorá ostala, drží aj strechu
    if (!D.some(d => Math.abs(d) > NA_LICI)) return []; const body = posunStrany(r.body, D); return body ? [{id: r.id, body, D, steny: [...steny]}] : []; });
}
export function strechaZaStenou({S, K}) {
  S = S.plocha; const vyber = () => J(S.p.model.prvky.filter(p => p.typ === 'stena' || p.typ === 'strecha').map(({id, typ, pd, a, b, t, body}) => ({id, typ, pd, a, b, t, body}))); let pred = vyber();
  const odhlas = S.naZmenu(() => { const teraz = vyber(); if (teraz === pred) return; const Z = strechyZaStenami(JSON.parse(pred), JSON.parse(teraz)); pred = teraz; if (!Z.length || !volbyKontroly().hned) return; const o = Math.max(...Z.flatMap(z => z.D.map(Math.abs))), W = [...new Set(Z.flatMap(z => z.steny))].map(id => cisloId(S.p.model.prvky, id));
    setTimeout(() => K.hlasZmenu(`Vonkajšie líce ${W.length > 1 ? 'stien' : 'steny'} ${W.join(', ')} sa posunulo o ${mm(o)} mm, strecha ostala.`, {n: 'Posunúť strechu', fn: () => { K.prerus(); S.zmen(m => { for (const z of Z) { const r = m.prvky.find(p => p.id === z.id); if (r) r.body = z.body; } }); }})); });
  return {zrus: odhlas};
}
