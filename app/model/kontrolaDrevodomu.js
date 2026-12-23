// Kontrola drevodomu: čo je v drevených stenách a otvoroch zle a prečo (rám, otvory, dlhý panel, stuženie).
// Vlastník: tento súbor (čisté výpočty); zvonka kontrolaDrevodomu(m, V) → [{ids, text, sekcia? ('stavba' – otvor murovanej steny), oprava?: {n, fn(model)}}]; volá ju kontrola.js.
import {jeDrevena} from './typSteny.js';
import {deliaceMiesta, stuzenie} from './drevostena.js';
import {rozdel} from './ciaraPrvku.js';
import {telesaStien, rozsahRamu} from './steny.js';
import {chybyOtvorov} from './otvory.js';

// čo je v stenách zle a prečo; oprava len tam, kde je jednoznačná. V = drevaModelu(…) (tretí údaj spoločného tvaru kontroly – telesá – tu netreba)
export function kontrolaDrevodomu(m, V) {
  const out = [], pd = w => m.podlazia.find(x => x.id === w.pd) || m.podlazia[0], ine = m.prvky.filter(p => p.typ === 'stena' && !jeDrevena(p) && p.otvory);
  for (const x of V) { if (x.p.typ !== 'stena') continue; const w = x.p, zac = x.znacka + ': ';
    for (const c of x.chyby) { if (c.info) continue; out.push({ids: [c.o ? w.id + ':' + c.o : w.id], text: zac + c.t, ...(c.dlha && deliaceMiesta(x).length ? {oprava: {n: 'Rozdeliť na panely', fn: M => { const q = M.prvky.find(p => p.id === w.id); for (const s of deliaceMiesta(x).reverse()) rozdel(M.prvky, q.id, s, M.typy); }}} : {})}); }
    const U = stuzenie(x); if (w.otvory && x.typ.pred === 'AW' && !U.useky.some(q => q[2])) out.push({ids: [w.id], text: zac + 'žiadny úsek medzi otvormi nemá aspoň štvrtinu výšky steny – do stuženia sa neráta'}); }
  if (ine.length) { const T = telesaStien(m.prvky.filter(p => p.typ === 'stena')); for (const w of ine) for (const c of chybyOtvorov(w, ...rozsahRamu(w, T.get(w.id).stena), w.v)) out.push({sekcia: 'stavba', ids: [w.id + ':' + c.o], text: 'Stena ' + w.id.toUpperCase() + ' (' + pd(w).n + '): ' + c.t}); }
  return out;
}
