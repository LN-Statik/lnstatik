// Pravý panel pre väzníky: nástroj (typ, rad) a vybraté väzníky (typ, rozostup, rez, odpojenie). Typ je spoločný – zmena rozmeru zmení všetky jeho kusy.
// Vlastník: tento súbor; zvonka nastrojVaznik({S, K}), vyberVaznikov({S, K, naRez}, W, zmiesane) → riadky, castTypu(S, typ) → riadky (aj okno Rez), novyTyp(model, vzor) → typ.
import {h} from '../spolocne/ui.js';
import {vazniky, TYP_VAZNIKA, novyRozostup, rozostup} from '../model/vaznik.js';
import {noveId} from '../projekt/model.js';
import {pole, dvojica, cast, spolocne} from './polia.js';

export function novyTyp(m, vzor) { const t = Object.assign(JSON.parse(JSON.stringify(vzor || TYP_VAZNIKA)), {id: noveId(m.typy, 'V')}); m.typy.push(t); return t; }
const tlacidlo = (t, data, onclick) => h('button', {trieda: 'rp-zmaz rp-naviaz', type: 'button', [data]: '', onclick}, t);

export function castTypu(S, typ) {
  const zmen = fn => S.zmen(M => { if (!M.typy.length) novyTyp(M); fn(M.typy.find(t => t.id === typ.id)); }), r = (n, k) => pole(n, typ[k], 'mm', v => zmen(t => { t[k] = v; }));
  return [dvojica('Horný pás', [['hrúbka dreva', typ.t, v => zmen(t => { t.t = v; })], ['výška horného pásu', typ.hp, v => zmen(t => { t.hp = v; })]]), r('Dolný pás', 'dp'), r('Diagonály', 'di'), r('Najväčšie pole', 'pole'),
    typ.uzly ? tlacidlo('Uzly znova automaticky', 'data-uzly-auto', () => zmen(t => { delete t.uzly; })) : null];
}
function vyberTypu(typy, akt, vyber, novy) {
  const sel = h('select', {trieda: 'rp-sel', 'aria-label': 'typ väzníka', 'data-typ-vaznika': '', onchange: () => sel.value === '+' ? novy() : vyber(sel.value)},
    ...(akt == null ? [h('option', {value: '', selected: true, disabled: true}, 'rôzne')] : []), ...typy.map(t => h('option', {value: t.id, selected: t.id === akt}, t.id)), h('option', {value: '+'}, '+ nový typ'));
  return h('div', {trieda: 'rp-r'}, h('span', {}, 'Typ'), sel);
}

export function nastrojVaznik({S, K}) {
  const m = S.p.model, o = K.moznosti.vaznik, typy = m.typy.length ? m.typy : [Object.assign({id: 'V1'}, TYP_VAZNIKA)], typ = typy.find(t => t.id === o.tid) || typy[typy.length - 1], n = fn => K.nastav(M => fn(M.vaznik));
  return [h('div', {trieda: 'rp-h'}, h('b', {}, 'Väzník')), cast('Rad'), pole('Rozostup', o.roz, 'mm', v => n(x => { x.roz = v; }), {min: 50}),
    h('label', {trieda: 'rp-r'}, h('span', {}, 'Aj na konci radu'), h('input', {type: 'checkbox', trieda: 'rp-prep rp-prep-r', role: 'switch', 'aria-label': 'väzník aj na konci radu', checked: o.koniec, onchange: ev => n(x => { x.koniec = ev.target.checked; })})),
    cast('Typ ' + typ.id), vyberTypu(typy, typ.id, id => n(x => { x.tid = id; }), () => { let id; S.zmen(M => { if (!M.typy.length) novyTyp(M); id = novyTyp(M, M.typy.find(t => t.id === typ.id)).id; }); n(x => { x.tid = id; }); }), ...castTypu(S, typ)];
}

export function vyberVaznikov({S, K, naRez}, W, zmiesane) {
  const m = S.p.model, ids = W.map(p => p.id), V = vazniky(m.prvky, m.typy, m.podlazia).filter(x => ids.includes(x.p.id)), tid = spolocne(W, p => p.tid), typ = m.typy.find(t => t.id === tid), kusov = m.prvky.filter(p => p.typ === 'vaznik' && p.tid === tid).length;
  const uprav = fn => S.zmen(M => fn(M, M.prvky.filter(p => ids.includes(p.id)))), daj = id => uprav((M, P) => P.forEach(p => { p.tid = id; }));
  const odpoj = () => uprav((M, P) => { const t = novyTyp(M, M.typy.find(x => x.id === P[0].tid)); P.forEach(p => { p.tid = t.id; }); }), roz = rozostup(W), t1 = V.length === 1 && V[0].tvar, hodnota = (n, v) => h('div', {trieda: 'rp-r'}, h('span', {}, n), h('b', {trieda: 'rp-hodn'}, v));
  const out = [cast(zmiesane ? 'Väzníky (' + W.length + ')' : W.length > 1 ? 'Väzníky' : 'Väzba')]; for (const c of new Set(V.map(x => x.chyba).filter(Boolean))) out.push(h('div', {trieda: 'rp-kol'}, c));
  if (V.length === 1) out.push(hodnota('Značka', V[0].znacka));
  if (t1) out.push(hodnota('Dĺžka × výška', Math.round(t1.S[1] - t1.S[0]) + ' × ' + Math.round(Math.max(...t1.H.map(q => q[1])) - t1.z0)));
  if (roz !== undefined) out.push(pole('Rozostup', roz, 'mm', v => uprav((M, P) => novyRozostup(P, v)), {min: 50}));
  if (t1) out.push(tlacidlo('Otvoriť rez', 'data-rez', () => naRez(ids[0])));
  out.push(cast(typ ? 'Typ ' + typ.id + ' · ' + kusov + ' ks' : 'Typ'), vyberTypu(m.typy, tid, daj, odpoj)); if (typ) out.push(...castTypu(S, typ));
  if (typ && kusov > W.length) out.push(tlacidlo('Vybrať všetky ' + typ.id, 'data-vsetky', () => K.vyber(m.prvky.filter(p => p.typ === 'vaznik' && p.tid === tid).map(p => p.id))), tlacidlo('Odpojiť ako nový typ', 'data-odpoj', odpoj));
  return out;
}
