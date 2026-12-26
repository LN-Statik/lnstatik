// Nosník na obrazovke: čiara (2 body); s rozostupom aj tretí bod = rad. Koniec na stene sa hneď v náhľade dotiahne o uloženie do nej. Model: app/model/nosnik.js, čo na čom leží: app/model/podopretie.js.
import {noveId} from '../projekt/model.js';
import {NOSNIK0, vyskyNosnika, zadajVysku, nastavVrch} from '../model/nosnik.js';
import {riadkyMaterialu} from './material.js';
import {doSteny, podKrovom} from '../model/podopretie.js';
import {drevaModelu} from '../model/dreva.js';
import {radVazieb} from '../model/rad.js';
import {odcitaj, jednotkovy, plus, dlzka, vektorovy} from '../model/rovina.js';
import {cast, pole, seg, spolocne, tlacidlo, hodnota, upravy} from '../zakazka/polia.js';
import {uchopyKrovu, navrhPrvkuKrovu, popisPrvkuKrovu} from '../zakazka/uchopyKrovu.js';
import {riadokKraja, naOs} from './poKraji.js';

const mm = v => Math.round(v).toLocaleString('sk-SK'), dl = p => dlzka(odcitaj(p.b, p.a));
// riadky spoločné pre nástroj aj vybraté nosníky: h = hodnoty (null = rôzne), daj(fn) zapíše zmenu
const riadky = (h, daj) => [cast('Materiál'), ...riadkyMaterialu(h, daj, true),
  ...upravy(seg('Zadáva sa', h.ref, [['vrch', 'Vrch'], ['spodok', 'Spodok']], v => daj((p, pd) => zadajVysku(p, pd, {ref: v})), 'data-hrana'), seg('Meria sa od', h.od, [['steny', 'Vrchu stien'], ['podlaha', 'Podlahy']], v => daj((p, pd) => zadajVysku(p, pd, {od: v})), 'data-od'),
  pole('Výška', h.z, 'mm', v => daj(p => { p.z = v; }), {min: -1e5}))];
const hodnoty = f => ({s0: f(p => p.s[0]), s1: f(p => p.s[1]), mat: f(p => p.mat), pf: f(p => p.pf), c: f(p => p.c), ref: f(p => p.ref), od: f(p => p.od), z: f(p => p.z)});

function postav(c, ciary) {
  const prvky = c.m.prvky.slice(), ids = []; for (const C of ciary) { const {roz, kraj, ...o} = JSON.parse(JSON.stringify(c.o)), [a, b] = naOs(C, o.s[0], kraj), id = noveId(prvky, 'no'), p = {id, typ: 'nosnik', pd: c.pd.id, hl: c.hl.id, a, b, ...o}; Object.assign(p, doSteny(c.m.prvky, p, c.pd, ['a', 'b'], c.betony())); if (dl(p) < 1) continue; ids.push(id); prvky.push(p); }
  return {prvky, ids, popis: ids.length ? mm(dl(prvky.find(p => p.id === ids[0]))) + ' mm' : ''};
}

export const NOSNIK_UI = {
  typ: 'nosnik', nazov: 'Nosník',
  nastroje: {nosnik: {
    moznosti: {...NOSNIK0, roz: null}, rad: true, usek: true, bezCiary: true, vyska: c => vyskyNosnika(c.o, c.pd)[1],
    panel(c) { const daj = fn => c.K.nastav(M => fn(M.nosnik, c.pd)); const R = riadky(hodnoty(f => f(c.o)), daj); return [R[0], riadokKraja(c.o.kraj, daj), ...R.slice(1), ...upravy(pole('Uloženie v stene', c.o.ul, 'mm', v => daj(p => { p.ul = v; }), {min: 0}), pole('Rozostup radu', c.o.roz, 'mm', v => daj(p => { p.roz = v; }), {prazdne: true, min: 50, placeholder: 'jeden'}))]; },
    navrh(c, body, K) { if (!body.length || dlzka(odcitaj(body[1] || K, body[0])) < 1) return null; const [a, b] = [body[0], body[1] || K]; if (!body[1]) return {...postav(c, [[a, b]]), hotovo: !c.o.roz};
      const N = postav(c, radVazieb(a, b, K, c.o.roz, true, c.o.s[0])); return {...N, popis: N.ids.length + ' ks · ' + mm(Math.abs(vektorovy(jednotkovy(odcitaj(b, a)), odcitaj(K, a)))) + ' mm', hotovo: true}; },
    enter: (c, body) => body.length === 2 ? {...postav(c, [body]), hotovo: true} : null,
  }},
  panel(c, P) {
    const ids = new Set(P.map(p => p.id)), pd = p => c.m.podlazia.find(q => q.id === p.pd) || c.m.podlazia[0], daj = fn => c.S.zmen(M => M.prvky.filter(p => ids.has(p.id)).forEach(p => fn(p, pd(p), M))), sp = f => spolocne(P, f), V = drevaModelu(c.m.prvky, c.m.typy, c.m.podlazia);
    const pod = P.map(p => podKrovom(c.m, V, p)), o = pod.map((z, i) => z == null ? 0 : Math.round(z - vyskyNosnika(P[i], pd(P[i]))[1])), d = spolocne(o, x => x);
    return [...riadky(hodnoty(sp), daj), ...upravy(o.some(x => Math.abs(x) > 1) ? tlacidlo('Dosadnúť pod krov' + (d == null ? '' : ' (' + (d > 0 ? '+' : '−') + mm(Math.abs(d)) + ')'), 'data-pod-krov', () => c.S.zmen(M => P.forEach((p, i) => { if (pod[i] != null) nastavVrch(M.prvky.find(q => q.id === p.id), pd(p), pod[i]); }))) : null,
      P.length === 1 ? pole('Dĺžka', dl(P[0]), 'mm', v => daj(p => { p.b = plus(p.a, jednotkovy(odcitaj(p.b, p.a)), v).map(Math.round); })) : null, pole('Uloženie v stene', sp(p => p.ul), 'mm', v => daj((p, x, M) => { p.ul = v; Object.assign(p, doSteny(M.prvky, p, x)); }), {min: 0})), P.length === 1 ? null : hodnota('Dĺžka', sp(p => Math.round(dl(p))) == null ? 'rôzna' : mm(dl(P[0])))]; },
  uchopy: uchopyKrovu, navrhUchopu: navrhPrvkuKrovu, popisUchopu: popisPrvkuKrovu, vyskaUchopu: (p, pd) => vyskyNosnika(p, pd)[1],
  ciele(p, pd) { const S = [(p.a[0] + p.b[0]) / 2, (p.a[1] + p.b[1]) / 2], Z = vyskyNosnika(p, pd); return {body: Z.flatMap(z => [[...p.a, z, 'koncove'], [...p.b, z, 'koncove'], [...S, z, 'stredy']]), hrany: Z.map(z => [p.a, p.b, z])}; },
};
