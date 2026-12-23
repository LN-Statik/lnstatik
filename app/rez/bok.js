// Pravý panel rezu: len nastavenia toho, čo je vybraté (22. 12. používateľ: „ak kliknem na spodný pás, vtedy sa otvorí nastavenie spodného pása“); bez výberu to, čo sa dá na väzbu pridať. Údaje a výpis kusov sú vľavo (info.js).
// Vlastník: tento súbor; zvonka riadkyRezu({S, x, D, uprav(m, x, úchop, s, z, chytit), styk(i, koniec, co, v), sumerne (zmeny aj zrkadlovo), vyber: {druh, prut, iste (viac prútov), usek, uchop, opora}, zmenVyplne(fn), zmaz, nastroj, rozmer, zmenRozmer, obnov() (nakresliť panel znova)}) → riadky ([] = nie je čo nastaviť).
import {h} from '../spolocne/ui.js';
import {pole, dvojica, cast, hodnota, seg, spolocne} from '../zakazka/polia.js';
import {castTypu, riadkyKusov} from '../zakazka/pravyKrov.js';
import {jePom, idyPom, rozlozId, rozmerPom} from '../model/pomurnica.js';
import {drzOdkvap} from '../model/odkvap.js';
import {lomuV, nastavPresah, presahKonca, nastavSpoj, typVModeli, vyskaKusu, zmenVyskuKusu} from './druhy.js';
import {TVARY, tvarPasu, nastavTvarPasu} from './tvarPasu.js';
import {naprotivok} from './sumernost.js';
import {mm} from './kresba.js';

const PRIDAT = {vaznik: [], krov: ['hambálok', 'klieština', 'väzný trám', 'stĺpik', 'vzpera'], vaznica: ['stĺpik', 'pásik']};
const tl = (t, data, onclick, trieda = 'rp-zmaz') => h('button', {trieda, type: 'button', [data]: '', onclick}, t);
let lenTato = false;      // pomúrnice: meniť len vybratú alebo všetky na podlaží

export function riadkyRezu({S, x, D, uprav, styk, sumerne, vyber, zmenVyplne, zmaz, nastroj, rozmer, zmenRozmer, obnov}) {
  const m = S.p.model, vaznik = x.p.typ === 'vaznik', kusov = m.prvky.filter(p => p.typ === x.p.typ && p.tid === x.typ.id).length, typ = x.typ.id + ' · ' + kusov + ' ks', out = [];
  const NOVY = {dp: 'Nový kus spodného pásu', hp: 'Nový kus horného pásu', di: 'Nová diagonála', kr: 'Nová krokva', kl: 'Nová klieština 2 ×', prut: 'Nový prút'}[nastroj];
  if (NOVY) return out.concat([cast(NOVY), vaznik ? pole('Štandardná výška', rozmer.v, 'mm', v => zmenRozmer({v})) : dvojica('Štandardný rozmer', [['šírka', rozmer.s, s => zmenRozmer({s})], ['výška', rozmer.v, v => zmenRozmer({v})]])]);
  const {druh, prut, iste, usek, uchop, opora} = vyber, d = prut != null && x.dreva.find(q => q.i === prut), q = D.uchopy(x, vyber).find(u => u.kluc === (uchop || (druh === 'vaz' ? opora : null))), vaz = druh === 'vaz' && x.tvar.vaznice.find(v => !opora || v.x.p.id === opora);
  if (druh === 'pom') return riadkyPom(S, x, x.tvar.opory, opora, obnov).filter(Boolean);
  if (d) { const p = (x.typ.pruty || [])[prut], daj = k => v => zmenVyplne(P => { const j = sumerne ? naprotivok(P, prut) : -1; P[prut][k] = v; if (j >= 0) P[j][k] = v; }), vyska = p ? p.v : x.typ.di;
    out.push(cast(({hp: 'Horný pás – kus · ', dp: 'Dolný pás – kus · ', di: 'Diagonála · ', krokva: 'Krokva – kus · ', 'klieština': 'Klieština · '}[druh] || 'Prút · ') + typ), vaznik ? pole('Výška', vyska, 'mm', daj('v')) : dvojica('Šírka × výška', [['šírka prúta', (p && p.s) || (druh === 'klieština' ? x.typ.kls : x.typ.ks), daj('s')], ['výška prúta', vyska, daj('v')]])); }
  else if (iste) { const P = iste.map(i => (x.typ.pruty || [])[i]), daj = k => v => zmenVyplne(L => { for (const i of iste) L[i][k] = v; }), v = spolocne(P, p => p ? p.v : x.typ.di); out.push(cast(D.skupiny.find(s => s[0] === druh)[1] + ' (' + iste.length + ') · ' + typ), vaznik ? pole('Výška', v, 'mm', daj('v')) : dvojica('Šírka × výška', [['šírka prútov', spolocne(P, p => (p && p.s) || x.typ.ks), daj('s')], ['výška prútov', v, daj('v')]])); }
  else if (druh === 'di') { const jeDi = p => !p.d, P = x.typ.pruty && x.typ.pruty.filter(jeDi); out.push(cast('Diagonály · ' + typ), pole('Výška', P && P.length ? spolocne(P, p => p.v) : x.typ.di, 'mm', v => S.zmen(M => { const t = typVModeli(M, x); t.di = v; if (t.pruty) t.pruty.filter(jeDi).forEach(p => { p.v = v; }); })), ...castTypu(S, x.typ, 'vypln')); }
  else if (vaz) out.push(cast('Väznica · ' + vaz.x.typ.id), ...castTypu(S, vaz.x.typ, 'väznica'));
  else if (druh === 'prút') { const P = (x.typ.pruty || []).filter(p => !p.d), vsetky = fn => zmenVyplne(L => L.filter(p => !p.d).forEach(fn)); if (P.length) out.push(cast('Prúty · ' + typ), dvojica('Šírka × výška', [['šírka prútov', spolocne(P, p => p.s || x.typ.ks), v => vsetky(p => { p.s = v; })], ['výška prútov', spolocne(P, p => p.v), v => vsetky(p => { p.v = v; })]])); }
  else if ((druh === 'hp' || druh === 'dp') && usek != null && x.tvar.vysky[druh].length > 1) out.push(cast((druh === 'hp' ? 'Horný pás' : 'Dolný pás') + ' – kus · ' + typ), pole('Výška kusu', vyskaKusu(x, druh, usek), 'mm', v => S.zmen(M => { zmenVyskuKusu(M, x, druh, usek, v); if (sumerne) zmenVyskuKusu(M, x, druh, x.tvar.vysky[druh].length - 1 - usek, v); })));
  else if (druh) out.push(cast(D.skupiny.find(s => s[0] === druh)[1] + ' · ' + typ), ...castTypu(S, x.typ, druh));
  else { const R = PRIDAT[x.p.typ].flatMap(k => castTypu(S, x.typ, k)); if (R.length) out.push(cast(typ), ...R); }
  // tvar celého pásu
  if ((druh === 'dp' || druh === 'hp') && !d) { const T = tvarPasu(x, druh), daj = z => S.zmen(M => nastavTvarPasu(M, x, druh, z)); if (T) { out.push(cast('Tvar pásu'), seg('Tvar', T.tvar, TVARY[druh], v => daj({tvar: v}), 'data-tvar-pasu'));
    if (T.tvar && T.tvar !== 'rovny') out.push(pole('Zdvih', T.zdvih, 'mm', v => daj({zdvih: v}), {min: 1})); if (T.tvar === 'rovina') out.push(pole('Šírka roviny', T.sirka, 'mm', v => daj({sirka: v}), {min: 100})); if (T.tvar === 'obluk') out.push(pole('Počet kusov', T.kusy, '', v => daj({kusy: v}), {min: 4, max: 24})); } }
  if ((druh === 'dp' || druh === 'hp') && !d) out.push(...riadkyKusov(S, x, druh, false));
  if (q && q.spoj) return out.concat([cast(q.nazov), pole('Od začiatku pásu', q.spoj.l, 'mm', v => S.zmen(M => { nastavSpoj(M, x, q.spoj, v); }))]).filter(Boolean);
  // konce pásov (presah od obrysu stien; prázdne = podľa uloženia strechy)
  if ((druh === 'hp' || druh === 'dp') && !d && x.tvar.presah) { const k = druh[0]; out.push(...[['v', 'Presah vľavo', 0], ['p', 'Presah vpravo', 1]].map(([s, n, i]) => { const vl = presahKonca(x, druh, i); return pole(n, vl == null ? null : vl, 'mm', v => S.zmen(M => { const t = typVModeli(M, x); for (const j of sumerne ? [0, 1] : [i]) nastavPresah(t, x, druh, j, v); }), {prazdne: true, min: -1e5, placeholder: mm(x.tvar.presah[k][i])}); })); }
  if (q && !q.vlastnost) { const zmen = (s, z) => S.zmen(M => { uprav(M, x, q, s, z, 0); }), od = x.tvar.W ? x.tvar.W.S0 : x.tvar.S[0]; if (q.kon != null && q.pas !== druh) { const vl = presahKonca(x, q.pas, q.kon); out.push(cast(q.nazov), pole('Presah', vl == null ? null : vl, 'mm', v => S.zmen(M => { const t = typVModeli(M, x); for (const j of sumerne ? [0, 1] : [q.kon]) nastavPresah(t, x, q.pas, j, v); }), {prazdne: true, min: -1e5, placeholder: mm(q.presah || 0)})); }
    if (q.kon == null) out.push(cast(q.nazov), pole('Od začiatku', q.s - od, 'mm', v => zmen(od + v, q.z), {min: -1e5}));
    if (q.vrch != null) out.push(pole('Vrch nad stenou', q.vrch, 'mm', v => zmen(q.s, q.z + v - q.vrch), {min: -1e5}));
    if (q.lom) { const v0 = lomuV(x, q), zn = q.pas === 'hp' ? -1 : 1; out.push(pole(q.pas === 'hp' ? 'Pod strechou' : 'Zdvih', v0, 'mm', v => zmen(q.s, q.z + zn * (v - v0)), {min: q.pas === 'hp' ? 0 : -1e4})); }
    if (q.prut) out.push(pole('Nad uložením', q.z - x.tvar.W.z0, 'mm', v => zmen(q.s, x.tvar.W.z0 + v), {min: -1e4})); }
  // pripojenie koncov v uzloch (tie isté voľby ako šípky na prúte)
  if (d && d.styk) { const p = x.typ.pruty && x.typ.pruty[prut], vlastne = p && ['pa', 'pb', 'oa', 'ob'].some(k => p[k]); for (const [j, kon] of [[0, 'a'], [1, 'b']]) { const Q = d.styk[kon]; if (!Q) continue; out.push(cast(d.uz[j][1] >= d.uz[1 - j][1] ? 'Horný koniec' : 'Dolný koniec'));
    if (Q.pocet > 1) out.push(seg('Dosadnutie', Q.plny ? 'c' : 'z', [['c', 'Celý', 'celý – dosadne na pás po celej šírke'], ['z', 'Zarezaný', 'zarezaný – ide po boku suseda']], v => styk(prut, kon, 'p', v === 'c'), 'data-styk-' + kon));
    out.push(seg('Uzlom ide', Q.poloha, [['l', 'Hrana', 'ľavá hrana prúta'], ['s', 'Os', 'os prúta'], ['p', 'Hrana', 'pravá hrana prúta']], v => styk(prut, kon, 'o', v), 'data-poloha-' + kon)); }
    if (vlastne) out.push(tl('Konce automaticky', 'data-styk-auto', () => { zmenVyplne(P => { const L = [prut, sumerne ? naprotivok(P, prut) : -1].filter(i => i >= 0); for (const i of L) for (const k of ['pa', 'pb', 'oa', 'ob']) delete P[i][k]; }); }, 'rp-zmaz rp-naviaz')); }
  if (d || iste) out.push(tl(d ? 'Zmazať prút' : 'Zmazať prúty (' + iste.length + ')', 'data-zmaz-prut', zmaz)); else if ((druh === 'di' || druh === 'prút') && usek == null) out.push(tl('Zmazať všetky', 'data-zmaz-druh', zmaz)); else if (q && q.vlastny) out.push(tl('Zmazať lom', 'data-zmaz-lom', zmaz));
  if (['hp', 'dp'].includes(druh) && !d) { const k = {hp: ['hl', 'hk', 'hpv', 'hpp', 'hzv', 'hzp'], dp: ['dl', 'dk', 'dpv', 'dpp']}[druh]; if (k.some(z => x.typ[z] != null)) out.push(tl('Pás znova podľa strechy', 'data-pas-auto', () => S.zmen(M => { const t = typVModeli(M, x); k.forEach(z => { delete t[z]; }); }), 'rp-zmaz rp-naviaz')); }
  return out.filter(Boolean);
}
// pomúrnica pod väzbou: rozmer (len táto / všetky na podlaží) a posun od osi steny; strechy s uložením idú s ňou
function riadkyPom(S, x, O, opora, obnov) {
  const m = S.p.model, P = O.filter(o => o.pom), ids = opora ? [opora] : P.map(o => o.id), pd = x.p.pd, vsetky = M => M.prvky.filter(p => p.typ === 'stena' && p.pd === pd && p.pom).flatMap(idyPom); if (!ids.length) return [hodnota('Pomúrnica', 'nie je')];
  const kus = id => { const {stena, i} = rozlozId(id), w = m.prvky.find(p => p.id === stena); return w && w.pom ? (w.pom.kusy ? w.pom.kusy[i] : w.pom) : null; }, K = ids.filter(jePom).map(kus).filter(Boolean);
  const daj = k => v => S.zmen(M => drzOdkvap(M, () => rozmerPom(M.prvky, lenTato ? ids : vsetky(M), k, v))), w = opora && m.prvky.find(p => p.id === rozlozId(opora).stena), rozsah = v => { lenTato = v === 'tato'; obnov(); };
  return [cast('Pomúrnica' + (opora ? ' ' + rozlozId(opora).stena.toUpperCase() : '')), seg('Zmeniť', lenTato ? 'tato' : 'vsetky', [['vsetky', 'Všetky', 'všetky na podlaží'], ['tato', ids.length > 1 ? 'Tieto' : 'Táto', 'len vybraté']], rozsah, 'data-rozsah'),
    dvojica('Šírka × výška', [['šírka pomúrnice', spolocne(K, k => k.s), daj('s')], ['výška pomúrnice', spolocne(K, k => k.v), daj('v')]]),
    w && w.pom && !w.pom.kusy ? pole('Posun od osi', w.pom.e || 0, 'mm', v => S.zmen(M => { const p = M.prvky.find(q => q.id === w.id).pom; if (v) p.e = v; else delete p.e; }), {min: -1e4, max: 1e4}) : null];
}
