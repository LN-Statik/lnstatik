// Posun vybratých prvkov o vektor (21. 12. používateľ: „vytvor mi funkciu posun… skratka V… nech sa viem chytiť hociakého bodu či hrán“).
// Stena ide celá aj so svojou pomúrnicou (aj s vlastnými kusmi); samostatne vybratý kus pomúrnice ide sám (naviazaná pomúrnica ide len so stenou);
// okno a dvere vybraté bez steny idú po svojej stene; plocha strechy posunie celú strechu; kresba (čiara, kruh, oblúk, šrafa, kóty, texty…) celá. Susedné prvky sa nenaťahujú – posun je presun.
// Vlastník: tento súbor; zvonka posunPrvky(prvky, ids, [dx, dy]) – mení prvky na mieste (volá sa vnútri stav.zmen alebo na kópii pre náhľad).
import {jePom, rozlozId} from './pomurnica.js';
import {JE_KROV} from './dreva.js';
import {jePlocha, rozlozPlochu} from './strecha.js';
import {PRVKY} from './prvky.js';
import {jeOtvor, rozlozOtvor, posunOtvor} from './otvory.js';

const pohni = (P, [dx, dy]) => { P[0] = Math.round(P[0] + dx); P[1] = Math.round(P[1] + dy); };

export function posunPrvky(prvky, ids, d) {
  const cele = new Set(ids.map(id => jePlocha(id) ? rozlozPlochu(id).strecha : id)), kusy = ids.filter(jePom).map(rozlozId).filter(k => !cele.has(k.stena));
  for (const p of prvky) {
    if (!cele.has(p.id)) continue;
    if (p.typ === 'stena') { pohni(p.a, d); pohni(p.b, d); if (p.pom && p.pom.kusy) for (const k of p.pom.kusy) { pohni(k.a, d); pohni(k.b, d); } }
    else if (PRVKY.has(p.typ)) PRVKY.get(p.typ).body(p).forEach(B => pohni(B, d));
    else if (JE_KROV(p.typ)) { pohni(p.a, d); pohni(p.b, d); }
    else if (p.typ === 'kruh') pohni(p.s, d);
    else if (Array.isArray(p.body)) p.body.forEach(B => pohni(B, d));      // strecha a ostatná kresba (body)
  }
  for (const id of ids) if (jeOtvor(id) && !cele.has(rozlozOtvor(id).stena)) posunOtvor(prvky, id, d);
  for (const {stena, i} of kusy) { const w = prvky.find(p => p.id === stena), k = w && w.pom && w.pom.kusy && w.pom.kusy[i]; if (k) { pohni(k.a, d); pohni(k.b, d); } }
}
