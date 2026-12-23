// Pravý panel pohľadu na drevenú stenu: len nastavenia – bez výberu rohy, stuženie a typ, pri vybratom kuse alebo otvore jeho vlastné. Údaje a výpis kusov sú vľavo (info.js).
// Vlastník: tento súbor; zvonka panelSteny({S, x, vyber, vsetky, nastroj, moznosti, obnov(), cely(), zvol(výber), zmaz()}) → riadky, zvonka() → pozerá sa zvonka (inak zvnútra).
import {h} from '../spolocne/ui.js';
import {pole, cast, seg, hodnota, tlacidlo} from '../zakazka/polia.js';
import {castTypu, odkazViac, castSkladby} from '../zakazka/pravyStena.js';
import {panelNastroja, vyberOtvorov} from '../prvky/otvor.js';
import {cislaKusov} from '../model/drevostena.js';
import {POLIA, vyskaPrekladu} from '../model/typSteny.js';
import {jeUpravena, daSaPosunut, rozsahKusu, posunStojku, sirkaStojky, vratKus, vratVsetko} from '../model/upravyRamu.js';
import {susedneOsi} from '../model/kotySteny.js';
import {nazovKusa} from '../model/nazvyDreva.js';
import {zmenOtvor} from '../model/otvory.js';
import {pridajKus, zmenKus} from '../model/kusySteny.js';
import {coDrzi, navrhDiagonal, priecnikyPodStyk} from '../model/stuzenieSteny.js';
import {jeKusom, riadkyNastrojaKusu, riadkyVlastneho} from './stenaKusyBok.js';
import {riadkyVystuze} from './stenaVystuz.js';
import {VOLBY} from './stenaKusy.js';
import {plochyDosiek} from '../model/dosky.js';
import {typSteny} from '../model/typSteny.js';
import {zapamatajNastroje} from '../zakazka/pamatStien.js';
import {riadokVzoru, mriezkaVzorov, nazovVzoru} from '../zakazka/vzoryStien.js';
import {mm} from './kresba.js';

let odVonku = false; export const zvonka = () => odVonku;

export function panelSteny({S, x, vyber, vsetky, nastroj, moznosti, obnov, cely, zvol, zmaz}) {
  const m = S.p.model, w = x.p, t = x.typ, [L0, L1] = x.tvar.S, vpravo = (odVonku ? -x.von : x.von) > 0, C = cislaKusov(vsetky), zmen = fn => { let kus = null; S.zmen(M => { kus = fn(M.prvky.find(p => p.id === w.id)); }); if (kus) zvol({druh: 'stojka', kus}); }, out = [];
  if (nastroj === 'stojka') return []; if (jeKusom(nastroj)) return riadkyNastrojaKusu(nastroj, x, obnov); if (nastroj === 'vystuz') return riadkyVystuze(x, obnov); if (nastroj === 'okno' || nastroj === 'dvere') return panelNastroja(nastroj, moznosti[nastroj], fn => { fn(moznosti[nastroj]); zapamatajNastroje(moznosti); obnov(); }, t.pred === 'AW' ? 'von' : 'dnu');
  if (vyber.druh === 'otvor' && vyber.kus) return out.concat(vyberOtvorov({S, m, konce: vpravo ? ['Vľavo', 'Vpravo'] : ['Vpravo', 'Vľavo']}, [w.id + ':' + vyber.kus], false), [h('button', {trieda: 'rp-zmaz', type: 'button', 'data-zmaz-kus': '', onclick: zmaz}, 'Zmazať')]);
  const d = vyber.kus && x.dreva.find(q => q.kluc === vyber.kus); if (d) return out.concat(d.vlastny ? riadkyVlastneho({x, d, cislo: C.get(d), zmen: fn => S.zmen(M => zmenKus(M.prvky.find(p => p.id === w.id), d.vlastny, fn)), doKriza: () => S.zmen(M => { const {id, a, b, ...o} = w.k.find(q => q.id === d.vlastny); pridajKus(M.prvky.find(p => p.id === w.id), {...o, a: [b[0], a[1]], b: [a[0], b[1]]}); })}) : riadkyKusu(d), riadkyTlacidiel(d), d.vlastny ? [] : vzorKusu(d)).filter(Boolean);
  out.push(cast('Stena'), seg('Pohľad', odVonku ? 'von' : 'dnu', [['dnu', 'Zvnútra'], ['von', 'Zvonka']], v => { odVonku = v === 'von'; obnov(); cely(); }, 'data-pohlad-z'));
  out.push(...rohy());
  const plochy = plochyDosiek(m, vsetky, w.id), drzi = coDrzi(x, plochy), pod = priecnikyPodStyk(x, plochy), pridaj = L => S.zmen(M => { const W = M.prvky.find(p => p.id === w.id); L.forEach(k => pridajKus(W, k)); });
  const stuz = [drzi.dosky.length || drzi.diagonaly ? null : tlacidlo('Navrhnúť diagonály', 'data-navrh-diag', () => { const D = navrhDiagonal(x, {dr: VOLBY.diagonala.dr}); if (D.length) pridaj(D); }), pod.length ? tlacidlo('Rozpery pod styk dosiek', 'data-pod-styk', () => pridaj(pod)) : null].filter(Boolean); if (stuz.length) out.push(cast('Stuženie'), ...stuz);
  if (jeUpravena(w)) out.push(tlacidlo('Vrátiť rám podľa pravidiel', 'data-vrat-ram', () => zmen(vratVsetko)));
  return out.concat([cast('Typ · ' + t.n)], castTypu(S, t), [odkazViac()], castSkladby(S, t)).filter(Boolean);

  // rohy a styky tejto steny: spôsob platí len tu, inak podľa typu; voľba rohu je zapísaná pri stene, ktorá ide cez roh, voľba styku pri stene, ktorá dosadá
  function volbaRohu(co, id, kon, hodnota, z) { const q = m.prvky.find(p => p.id === id), t2 = typSteny(m.typy, (z || q).tid); return {druh: co, kluc: co + id + kon, typ: t2, hodnota, zmen: k => S.zmen(M => { const W = M.prvky.find(p => p.id === id), r = {...W.rt}; if (k === (co === 'roh' ? t2.rohT : t2.stT)) delete r[kon]; else r[kon] = k; if (Object.keys(r).length) W.rt = r; else delete W.rt; })}; }
  function znackaSteny(id) { const q = vsetky.find(y => y.p.id === id); return q ? q.znacka : id.toUpperCase(); }
  function rohy() {
    const strany = vpravo ? ['a', 'b'] : ['b', 'a'], K = strany.flatMap((k, i) => { const d = x.druhy[k]; if (!d) return []; const n = i ? 'vpravo' : 'vľavo'; return d.co === 'roh' ? riadokVzoru('Roh ' + n, volbaRohu('roh', d.w, d.kon, d.k)) : riadokVzoru('Styk ' + n, volbaRohu('styk', d.w, d.kon, d.k, m.prvky.find(p => p.id === d.s))); });
    const T = x.styky.flatMap(q => riadokVzoru('Styk s ' + znackaSteny(q.id), volbaRohu('styk', q.id, q.kon, q.k, w))); return K.length + T.length ? [cast('Rohy a styky'), ...K, ...T] : [];
  }
  // kus, ktorý patrí k rohu alebo styku, ukáže aj jeho spôsob
  function vzorKusu(q) {
    const r = /^k([ab])/.exec(q.kluc), t2 = /^t(.+?):/.exec(q.kluc), d = r && x.druhy[r[1]], s = t2 && x.styky.find(y => y.id === t2[1]); if (d) return [cast(d.co === 'roh' ? 'Roh' : 'Styk s ' + znackaSteny(d.s)), mriezkaVzorov(volbaRohu(d.co, d.w, d.kon, d.k, d.co === 'styk' ? m.prvky.find(p => p.id === d.s) : null)), hodnota('Spôsob', nazovVzoru(d.co, d.k))];
    return s ? [cast('Styk s ' + znackaSteny(s.id)), mriezkaVzorov(volbaRohu('styk', s.id, s.kon, s.k, w)), hodnota('Spôsob', nazovVzoru('styk', s.k))] : [];
  }
  function riadkyKusu(q) {
    const [s0, s1] = rozsahKusu(q), posuvna = daSaPosunut(q), o = q.meno === 'preklad' && (w.otvory || []).find(y => q.kluc.startsWith(y.id + ':')), O = posuvna && susedneOsi(x, q), posunO = v => zmen(W => posunStojku(W, q, s0 + v));
    return [cast(nazovKusa(q, x) + ' č. ' + C.get(q)), ...(posuvna ? [pole('Šírka', s1 - s0, 'mm', v => zmen(W => sirkaStojky(W, q, v)), {min: POLIA.b[0], max: 600}), pole('Od kraja', vpravo ? s0 - L0 : L1 - s1, 'mm', v => zmen(W => posunStojku(W, q, vpravo ? L0 + v : L1 - v - (s1 - s0))), {min: 0}), pole('Osovo vľavo', vpravo ? O.l : O.p, 'mm', v => posunO(vpravo ? v - O.l : O.p - v), {min: 0}), pole('Osovo vpravo', vpravo ? O.p : O.l, 'mm', v => posunO(vpravo ? O.p - v : v - O.l), {min: 0})] : []),
      o ? pole('Výška', o.pr == null ? null : o.pr, 'mm', v => zmen(W => { zmenOtvor(W, o.id, y => { if (v) y.pr = v; else delete y.pr; }); }), {prazdne: true, min: 20, max: 1999, placeholder: mm(vyskaPrekladu(t, {...o, pr: null}))}) : null];
  }
  function riadkyTlacidiel(q) { return [q.rucna ? tlacidlo('Vrátiť podľa pravidiel', 'data-vrat-kus', () => { zvol({}); S.zmen(M => vratKus(M.prvky.find(p => p.id === w.id), q)); }) : null, q.meno === 'stojka' || q.vlastny ? h('button', {trieda: 'rp-zmaz', type: 'button', 'data-zmaz-kus': '', onclick: zmaz}, q.vlastny ? 'Zmazať' : 'Zmazať stĺpik') : null]; }
}
