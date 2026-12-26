// Kontrola drevodomu: čo je v drevených stenách a otvoroch zle a prečo (rám, otvory, dlhý panel, stuženie doskou alebo diagonálami, styky dosiek, typ obvodovej steny vnútri domu a naopak).
// Vlastník: tento súbor (čisté výpočty); zvonka kontrolaDrevodomu(m, V) → [{ids, text, sekcia? ('stavba' – otvor murovanej steny), oprava?: {n, fn(model)}}]; volá ju kontrola.js.
import {cisloPrvku} from './cisloPrvku.js';
import {jeDrevena, vsetkyTypy, typSteny} from './typSteny.js';
import {deliaceMiesta, zmenTyp} from './drevostena.js';
import {stuzenie, coDrzi, navrhDiagonal, priecnikyPodStyk} from './stuzenieSteny.js';
import {plochyDosiek, kusyPlochy} from './dosky.js';
import {SPONKY} from './kladenie.js';
import {pridajKus} from './kusySteny.js';
import {rozdel} from './ciaraPrvku.js';
import {telesaStien, rozsahRamu} from './steny.js';
import {chybyOtvorov} from './otvory.js';
import {obrysyDomu, domPod} from './obrysDomu.js';
import {plus} from './rovina.js';

const VEDLA = 60;      // mm od líca steny: na ktorej jej strane je dom
// stena vnútri domu s typom obvodovej, alebo stena na obvode s typom vnútornej (dom = uzavreté steny podlažia); oprava = typ, ktorý už majú iné také steny, inak prvý
function zlyTyp(m, V) {
  const out = []; for (const pd of m.podlazia) { const X = V.filter(x => x.p.typ === 'stena' && (m.podlazia.find(q => q.id === x.p.pd) || m.podlazia[0]) === pd); if (!X.length) continue; const domy = obrysyDomu(m.prvky.filter(p => p.typ === 'stena' && (m.podlazia.find(q => q.id === p.pd) || m.podlazia[0]) === pd));
    for (const x of domy.length ? X : []) { const w = x.p, S = [(w.a[0] + w.b[0]) / 2, (w.a[1] + w.b[1]) / 2], [a, b] = [1, -1].map(k => domPod(domy, plus(S, x.n, k * (w.t / 2 + VEDLA)))), ma = a && b ? 'IW' : a || b ? 'AW' : null; if (!ma || x.typ.pred === ma || !['AW', 'IW'].includes(x.typ.pred)) continue;
      const vzor = X.find(q => q.typ.pred === ma), typ = vzor ? vzor.typ : vsetkyTypy(m.typy).find(t => t.pred === ma), tid = typ && typ.id; out.push({ids: [w.id], text: x.znacka + ': stena ' + (ma === 'IW' ? 'vnútri domu má typ obvodovej' : 'na obvode domu má typ vnútornej'), ...(typ ? {oprava: {n: ma === 'IW' ? 'Zmeniť na vnútornú' : 'Zmeniť na obvodovú', fn: M => { const q = M.prvky.find(p => p.id === w.id); if (!q) return; if (!M.typy.some(t => t.id === tid)) M.typy.push(JSON.parse(JSON.stringify(typSteny(M.typy, tid)))); zmenTyp(M.prvky, M.typy, q, tid); }}} : {})}); } }
  return out;
}

// obvodové steny bez dosky OSB / preglejky aj bez diagonál (alebo len s diagonálami jedným smerom): nič ich nedrží proti zošikmeniu – jeden riadok pre všetky. Kým stuženie nemá žiadna (kreslí sa len rám), nehlási sa nič
function bezStuzenia(m, V) {
  const W = V.filter(x => x.p.typ === 'stena' && x.typ.pred === 'AW' && x.tvar).map(x => ({x, D: coDrzi(x, plochyDosiek(m, V, x.p.id))})), zle = W.some(q => q.D.dosky.length || q.D.diagonaly) ? W.filter(q => !q.D.drzi).map(q => q.x) : []; if (!zle.length) return []; const n = zle.map(x => x.znacka);
  return [{ids: zle.map(x => x.p.id), text: (n.length > 3 ? n.slice(0, 3).join(', ') + ' a ďalšie (' + n.length + ')' : n.join(', ')) + ': ' + (n.length > 1 ? 'steny nedrží' : 'stenu nedrží') + ' proti zošikmeniu doska ani diagonály', oprava: {n: 'Navrhnúť diagonály', fn: M => { for (const x of zle) { const w = M.prvky.find(p => p.id === x.p.id); if (w && !(w.k || []).some(k => k.d === 'di')) navrhDiagonal(x).forEach(k => pridajKus(w, k)); } }}}];
}

// styky dosiek: vodorovný bez dreva pod ním (oprava = priečniky) a zvislý na stojke, na ktorej nie je miesto pre dva rady sponiek – každá doska potrebuje 15 mm od svojho kraja a 15 mm od hrany dreva (DREVODOM.md); úzka stojka raz za typ
function stykyDosiek(m, V) {
  const out = [], uzke = new Map(); for (const x of V) { if (x.p.typ !== 'stena' || !x.typ) continue; const P = plochyDosiek(m, V, x.p.id); if (!P.length) continue; const K = priecnikyPodStyk(x, P);
    if (K.length) out.push({ids: [x.p.id], text: x.znacka + ': vodorovný styk dosiek nemá pod sebou drevo', oprava: {n: 'Pridať rozpery', fn: M => { const w = M.prvky.find(p => p.id === x.p.id); if (w) K.forEach(k => pridajKus(w, k)); }}});
    if (x.typ.b < 4 * SPONKY.hrana && P.some(p => new Set(kusyPlochy(p).map(k => k.bunka[0])).size > 1)) (uzke.get(x.typ.id) || uzke.set(x.typ.id, {typ: x.typ, ids: []}).get(x.typ.id)).ids.push(x.p.id); }
  return [...out, ...[...uzke.values()].map(({typ, ids}) => ({ids, text: typ.n + ': styk dvoch dosiek na stĺpiku ' + typ.b + ' mm – na sponky treba ' + 4 * SPONKY.hrana + ' mm (15 mm od kraja dosky a 15 mm od hrany dreva z každej strany)'}))];
}

// čo je v stenách zle a prečo; oprava len tam, kde je jednoznačná. V = drevaModelu(…) (tretí údaj spoločného tvaru kontroly – telesá – tu netreba)
export function kontrolaDrevodomu(m, V) {
  const out = [], pd = w => m.podlazia.find(x => x.id === w.pd) || m.podlazia[0], ine = m.prvky.filter(p => p.typ === 'stena' && !jeDrevena(p) && p.otvory);
  for (const x of V) { if (x.p.typ !== 'stena') continue; const w = x.p, zac = x.znacka + ': ';
    for (const c of x.chyby) { if (c.info) continue; out.push({ids: [c.o ? w.id + ':' + c.o : w.id], text: zac + c.t, ...(c.dlha && deliaceMiesta(x).length ? {oprava: {n: 'Rozdeliť na panely', fn: M => { const q = M.prvky.find(p => p.id === w.id); for (const s of deliaceMiesta(x).reverse()) rozdel(M.prvky, q.id, s, M.typy); }}} : {})}); }
    const U = stuzenie(x); if (w.otvory && x.typ.pred === 'AW' && !U.useky.some(q => q[2])) out.push({ids: [w.id], text: zac + 'žiadny úsek medzi otvormi nemá aspoň štvrtinu výšky steny – do stuženia sa neráta'}); }
  out.push(...bezStuzenia(m, V), ...stykyDosiek(m, V), ...zlyTyp(m, V)); if (ine.length) { const T = telesaStien(m.prvky.filter(p => p.typ === 'stena')); for (const w of ine) for (const c of chybyOtvorov(w, ...rozsahRamu(w, T.get(w.id).stena), w.v)) out.push({sekcia: 'stavba', ids: [w.id + ':' + c.o], text: 'Stena ' + cisloPrvku(w) + ' (' + pd(w).n + '): ' + c.t}); }
  return out;
}
