// Kreslenie väzníkov (22. 12. používateľ: „A má byť hlavné kreslenie“): 1. a 2. bod = čiara väzby, potom rad po kurzor. Náhľad aj výsledok počíta tá istá funkcia.
// Vlastník: tento súbor; model mení až kreslenie.js. Zvonka navrhRadu(model, body, K, moznosti, {pd, hl}) → {prvky, ids, typy, popis(vazniky), chyba(), platne()},
//   bodRadu(body, K, L) → bod v kolmej vzdialenosti L na strane K, vaznikPod(vazniky, [x, y], obr) → id väzníka najviac DOSAH px od kurzora.
import {radVazieb, vazniky, TYP_VAZNIKA} from '../model/vaznik.js';
import {odcitaj, jednotkovy, kolmy, plus, vektorovy, dlzka} from '../model/rovina.js';
import {noveId} from '../projekt/model.js';

const DOSAH = 6, cislo = n => Math.round(n).toLocaleString('sk-SK');

export function navrhRadu(m, body, K, o, {pd, hl}) {
  const typy = m.typy.length ? m.typy : [Object.assign({id: 'V1'}, TYP_VAZNIKA)], typ = typy.find(t => t.id === o.tid) || typy[typy.length - 1], a = body[0], b = body[1] || K;
  const prvky = m.prvky.slice(), ids = []; if (dlzka(odcitaj(b, a)) < 1) return {prvky, ids, typy, popis: () => '', chyba: () => null, platne: () => prvky};
  for (const [A, B] of body[1] ? radVazieb(a, b, K, o.roz, o.koniec, typ.t) : [[a, b]]) { const id = noveId(prvky, 'v'); ids.push(id); prvky.push({id, typ: 'vaznik', pd, hl, a: A, b: B, tid: typ.id}); }
  const nove = V => V.filter(x => ids.includes(x.p.id)), spocitaj = () => nove(vazniky(prvky, typy, m.podlazia));
  return {prvky, ids, typy, chyba: () => spocitaj()[0].chyba || null,
    platne() { const zle = new Set(spocitaj().filter(x => x.chyba).map(x => x.p.id)); return prvky.filter(p => !zle.has(p.id)); },      // miesta radu mimo strechy sa vynechajú
    popis(V) { const N = nove(V); if (!body[1]) return N[0] && N[0].chyba ? N[0].chyba : cislo(dlzka(odcitaj(b, a))) + ' mm';
      const p = N.filter(x => x.tvar).length, d = Math.abs(vektorovy(jednotkovy(odcitaj(b, a)), odcitaj(K, a))), zv = Math.round(d % o.roz); return p + ' ks · ' + cislo(d) + ' mm' + (o.koniec && zv >= typ.t && d > o.roz ? ' · posledné pole ' + cislo(zv) : ''); }};
}
export function bodRadu([a, b], K, L) { const u = jednotkovy(odcitaj(b, a)); return plus(a, kolmy(u), (Math.sign(vektorovy(u, odcitaj(K, a))) || 1) * L).map(Math.round); }

export function vaznikPod(V, [mx, my], obr) {
  let naj = DOSAH, id = null;
  for (const x of V) { const [A, B] = x.tvar.S.map(s => obr(plus(x.p.a, x.u, s), x.tvar.z0)), e = odcitaj(B, A), L2 = e[0] * e[0] + e[1] * e[1] || 1, t = Math.max(0, Math.min(1, ((mx - A[0]) * e[0] + (my - A[1]) * e[1]) / L2)), d = Math.hypot(mx - A[0] - e[0] * t, my - A[1] - e[1] * t); if (d < naj) { naj = d; id = x.p.id; } }
  return id;
}
