// Strešné okno na obrazovke: klik na plochu strechy (2D aj 3D). So zapnutým prichytením sadne na stred medzi krokvy; so zadanou výškou spodku ide klik len po odkvape. Číslo = vzdialenosť po odkvape, Tab = výška spodku nad podlahou; hotovému sa vzdialenosť dá prepísať. Model: app/model/stresneOkno.js.
import {h} from '../spolocne/ui.js';
import {noveId} from '../projekt/model.js';
import {OKNO0, ROZMERY, oknoNaStreche, spodokOkna, naVysku, medziKrokvy, cezKrokvy} from '../model/stresneOkno.js';
import {drevaModelu} from '../model/dreva.js';
import {cast, dvojica, pole, spolocne, tlacidlo, dole} from '../zakazka/polia.js';
import {riadkyVymeny} from './vymena.js';
import {uchopyObdlznika} from './obdlznik.js';
import {riadokMerania} from '../zakazka/okolieVybrateho.js';

const mm = v => Math.round(v).toLocaleString('sk-SK'), nazov = s => mm(s[0]) + ' × ' + mm(s[1]), pdOf = (m, p) => m.podlazia.find(q => q.id === p.pd) || m.podlazia[0];
// rozmer z ponuky alebo vlastný (dve čísla)
function rozmer(s0, s1, daj) {
  const i = ROZMERY.findIndex(([a, b]) => a === s0 && b === s1), sel = h('select', {trieda: 'rp-sel', 'aria-label': 'rozmer z ponuky', 'data-rozmer-okna': '', onchange: () => { const r = ROZMERY[+sel.value]; if (r) daj(p => { p.s = r.slice(); }); }}, ...(i < 0 ? [h('option', {value: '', selected: true, disabled: true}, s0 == null || s1 == null ? 'rôzne' : 'vlastný')] : []), ...ROZMERY.map((r, j) => h('option', {value: j, selected: j === i}, nazov(r))));
  return [dole(h('div', {trieda: 'rp-r'}, h('span', {}, 'Z ponuky'), sel), 'miera'), dole(dvojica('Šírka × výška', [['šírka okna', s0, v => daj(p => { p.s = [v, p.s[1]]; })], ['výška okna po svahu', s1, v => daj(p => { p.s = [p.s[0], v]; })]]), 'miera')];
}
const medzera = (m, daj) => pole('Medzera ku výmene', m, 'mm', v => daj(p => { p.m = v; }), {min: 0});

const STRED = uchopyObdlznika({stred: 'bod', min: 0, boky: () => false});      // rozmer okna je z ponuky, boky sa neťahajú
export const STRESNE_OKNO_UI = {
  typ: 'stresneOkno', nazov: 'Strešné okno',
  nastroje: {stresneOkno: {
    moznosti: {...OKNO0, par: null}, naStreche: true, bezCiary: true, miery: true,
    panel(c) { const daj = fn => c.K.nastav(M => fn(M.stresneOkno)); return [cast('Osadenie'), ...rozmer(c.o.s[0], c.o.s[1], daj), riadokMerania('stresneOkno', () => daj(() => {})), dole(pole('Nad podlahou', c.o.par, 'mm', v => daj(p => { p.par = v; }), {prazdne: true, min: -1e5, placeholder: 'kde kliknem'})), medzera(c.o.m, daj)]; },
    navrh(c, body, K) {
      const {par, ...o} = JSON.parse(JSON.stringify(c.o)), id = noveId(c.m.prvky, 'so'), p = {id, typ: 'stresneOkno', pd: c.pd.id, hl: c.hl.id, a: K.map(v => Math.round(v * 10) / 10), ...o}, nad = () => oknoNaStreche(c.m.prvky, c.m.typy, c.m.podlazia, p), V = c.dreva(); let q = nad();
      if (q.rov && par != null && !c.pevne(q.g)) { p.a = naVysku(q, c.pd, par); q = nad(); } const M = q.rov && c.prichyt && !c.pevne(q.e) ? medziKrokvy(q, V, p.s[0]) : null; if (M) { p.a = M.a; q = nad(); } if (q.chyba) return {prvky: c.m.prvky, ids: [], chyba: q.chyba};
      return {prvky: c.m.prvky.concat([p]), ids: [id], hotovo: true, popis: nazov(p.s) + ' · spodok ' + mm(spodokOkna(q, c.pd)) + (cezKrokvy(q, V).length ? ' · v ceste je krokva' : '')}; },
  }},
  panel(c, P) {
    const ids = new Set(P.map(p => p.id)), daj = fn => c.S.zmen(M => M.prvky.filter(p => ids.has(p.id)).forEach(fn)), V = drevaModelu(c.m.prvky, c.m.typy, c.m.podlazia), O = new Map(P.map(p => [p.id, oknoNaStreche(c.m.prvky, c.m.typy, c.m.podlazia, p)])), na = P.filter(p => O.get(p.id).rov), S = p => spodokOkna(O.get(p.id), pdOf(c.m, p));
    const stred = na.map(p => [p, medziKrokvy(O.get(p.id), V, p.s[0])]).filter(([p, q]) => q && Math.hypot(q.a[0] - p.a[0], q.a[1] - p.a[1]) > 1);
    return [cast('Osadenie'), ...rozmer(spolocne(P, p => p.s[0]), spolocne(P, p => p.s[1]), daj), P.length === 1 && na.length ? riadokMerania('stresneOkno', () => c.K.vyber(c.K.vybrane())) : null, na.length === P.length ? dole(pole('Nad podlahou', spolocne(P, S), 'mm', v => daj(p => { p.a = naVysku(O.get(p.id), pdOf(c.m, p), v); }), {min: -1e5})) : null, medzera(spolocne(P, p => p.m), daj),
      stred.length ? dole(tlacidlo('Na stred medzi krokvy', 'data-medzi-krokvy', () => daj(p => { const q = stred.find(x => x[0].id === p.id); if (q) p.a = q[1].a; }))) : null, ...riadkyVymeny(c, P, na.some(p => !p.vym && cezKrokvy(O.get(p.id), V).some(x => x.p.typ === 'krov')))]; },
  vyskaUchopu: (p, pd, m) => oknoNaStreche(m.prvky, m.typy, m.podlazia, p).zC || pd.z + pd.h,
  ...STRED, uchopy: (p, z) => STRED.uchopy(p, z).map(u => ({...u, naStreche: true})),
};
