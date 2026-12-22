// Pravý panel pre krov: nástroje Väzník, Priečna väzba, Pozdĺžna väzba a ich vybraté kusy. Typ (V1…, K1…, P1…) je spoločný – zmena rozmeru zmení všetky jeho kusy.
// Vlastník: tento súbor; zvonka nastrojKrovu({S, K, Z}, druh) a vyberKrovu({S, K}, prvky jedného druhu, zmiesane) → riadky, castTypu(S, typ, druh?) → riadky (aj Rez), castPomurnic(S, podlažie, potom(M)).
import {h} from '../spolocne/ui.js';
import {novyRozostup, rozostup} from '../model/vaznik.js';
import {drzOdkvap} from '../model/odkvap.js';
import {hreben, osadenie, dosadnutie, typKrovu} from '../model/krov.js';
import {drevaModelu, typyDruhu, predvolenyTyp, PISMENO} from '../model/dreva.js';
import {plus} from '../model/rovina.js';
import {noveId, POMURNICE} from '../projekt/model.js';
import {pole, dvojica, cast, spolocne} from './polia.js';

const NAZOV = {vaznik: ['Väzník', 'Väzníky'], krov: ['Priečna väzba', 'Priečne väzby'], vaznica: ['Pozdĺžna väzba', 'Pozdĺžne väzby']}, mm = v => Math.round(v).toLocaleString('sk-SK');
const novyTyp = (m, druh, vzor) => { const t = Object.assign(JSON.parse(JSON.stringify(vzor || predvolenyTyp(druh))), {id: noveId(m.typy, PISMENO[druh])}); m.typy.push(t); return t; };
const tlacidlo = (t, data, onclick) => h('button', {trieda: 'rp-zmaz rp-naviaz', type: 'button', [data]: '', onclick}, t), hodnota = (n, v) => h('div', {trieda: 'rp-r'}, h('span', {}, n), h('b', {trieda: 'rp-hodn'}, v));
const prepinac = (n, zap, zmen) => h('label', {trieda: 'rp-r'}, h('span', {}, n), h('input', {type: 'checkbox', trieda: 'rp-prep rp-prep-r', role: 'switch', 'aria-label': n, checked: zap, onchange: ev => zmen(ev.target.checked)}));

// riadky typu: bez druhu všetky, inak len jedna časť (rez: vybratý pás, krokva…)
export function castTypu(S, typ, druh = null) {
  const zmen = fn => S.zmen(M => drzOdkvap(M, () => { let t = M.typy.find(x => x.id === typ.id); if (!t) M.typy.push(t = JSON.parse(JSON.stringify(typ))); fn(t); })), daj = k => v => zmen(t => { t[k] = v; });
  const r = (n, k, o) => pole(n, typ[k], 'mm', daj(k), o), rozmer = (n, a, b) => dvojica(n, [[n + ' – šírka', typ[a], daj(a)], [n + ' – výška', typ[b], daj(b)]]);
  const zap = (n, k, a, b) => { const R = prepinac(n, typ[k], daj(k)); if (!typ[k]) return R; const D = rozmer(n, a, b); D.firstChild.append(' ', R.querySelector('input')); D.classList.add('rp-zap'); return D; };      // časť krovu: prepínač pri názve, zapnutá má vedľa rozmer
  const sHrubkou = (n, k, popis) => dvojica(n, [['hrúbka dreva', typ.t, daj('t')], [popis, typ[k[0] + 'k'] ? null : typ[k], v => zmen(t => { t[k] = v; delete t[k[0] + 'k']; (t.pruty || []).forEach(p => { if (p.d === k) p.v = v; }); })]]), vypln = () => [typ.pruty ? null : r('Najväčšie pole', 'pole'), typ.uzly || typ.pruty ? tlacidlo('Výplň znova automaticky', 'data-uzly-auto', () => zmen(t => { delete t.uzly; delete t.pruty; delete t.od; })) : null];
  const C = {V: {hp: () => [sHrubkou(druh ? 'Hrúbka × výška' : 'Horný pás', 'hp', 'výška horného pásu')], dp: () => [druh ? sHrubkou('Hrúbka × výška', 'dp', 'výška dolného pásu') : pole('Dolný pás', typ.dk ? null : typ.dp, 'mm', v => zmen(t => { t.dp = v; delete t.dk; }))], ...(druh ? {} : {di: () => [r('Diagonály', 'di')]}), vypln},
    P: {'väznica': () => [rozmer('Väznica', 's', 'v')], 'stĺpik': () => [zap('Stĺpiky', 'stlpiky', 'ss', 'sv'), ...(typ.stlpiky ? [r('Rozostup najviac', 'roz'), r('Krajný od konca', 'prvy', {min: 0}), r('Päta nad stenou', 'pata', {min: 0})] : [])],
      'pásik': () => typ.stlpiky ? [zap('Pásiky', 'pasiky', 'ps', 'pv'), typ.pasiky ? r('Rameno pásika', 'pr') : null] : []},
    K: {krokva: () => [rozmer('Krokva', 'ks', 'kv'), r('Zárez krokvy', 'zarez', {min: 0})],
      'klieština': () => [zap('Klieštiny 2 ×', 'kl', 'kls', 'klv'), ...(typ.kl ? [r('Výška nad stenou', 'klz', {min: 0}), pole('Medzi klieštinami', typ.klm || null, 'mm', v => zmen(t => { t.klm = v || 0; }), {prazdne: true, min: 0, placeholder: 'krokva'})] : [])], 'väzný trám': () => [zap('Väzný trám', 'tram', 'ts', 'tv')]}}[typ.id[0]];
  return (druh ? [druh] : Object.keys(C)).flatMap(k => C[k] ? C[k]() : []);
}
function vyberTypu(typy, akt, vyber, novy) {
  const sel = h('select', {trieda: 'rp-sel', 'aria-label': 'typ', 'data-typ-krovu': '', onchange: () => sel.value === '+' ? novy() : vyber(sel.value)},
    ...(akt == null ? [h('option', {value: '', selected: true, disabled: true}, 'rôzne')] : []), ...typy.map(t => h('option', {value: t.id, selected: t.id === akt}, t.id)), h('option', {value: '+'}, '+ nový typ'));
  return h('div', {trieda: 'rp-r'}, h('span', {}, 'Typ'), sel);
}
// strecha na podlaží musí byť v takej výške, aby krokvy sadli na pomúrnicu so zárezom typu – jedno tlačidlo ju osadí
// pomúrnica pre väzníky je pre krokvy nízka (zarezali by do steny) – tlačidlo ju zároveň zmení na klasickú
const [, , pv] = POMURNICE.find(x => x[0] === 'vazniky'), [, , pk] = POMURNICE.find(x => x[0] === 'klasika'), nizkePom = (M, pdId) => M.prvky.filter(p => p.typ === 'stena' && p.pd === pdId && p.pom && !p.pom.kusy && p.pom.v === pv.v);
const naKlasiku = W => W.forEach(w => { w.pom.s = pk.s; w.pom.v = pk.v; });
// panel strechy s krokvou: nízke pomúrnice sa zmenia tlačidlom (a s nimi strecha, ktorej sa to týka)
export function castPomurnic(S, pdId, potom = () => {}) { return !nizkePom(S.p.model, pdId).length ? [] : [hodnota('Pomúrnica', pv.s + ' × ' + pv.v + ' → ' + pk.s + ' × ' + pk.v), tlacidlo('Zmeniť pomúrnice', 'data-pomurnice', () => S.zmen(M => { naKlasiku(nizkePom(M, pdId)); potom(M); }))]; }
function castOsadenia(S, typ, pdId) {
  const m = S.p.model, nizke = M => nizkePom(M, pdId);
  if (nizke(m).length && m.prvky.some(p => p.typ === 'strecha' && p.pd === pdId)) return [hodnota('Pomúrnica', pv.s + ' × ' + pv.v + ' → ' + pk.s + ' × ' + pk.v), tlacidlo('Pripraviť pomúrnice a strechu', 'data-osadit', () => S.zmen(M => {
    naKlasiku(nizke(M)); for (const r of M.prvky.filter(p => p.typ === 'strecha' && p.pd === pdId)) { const dz = osadenie(M.prvky, typ, M.podlazia, r); if (dz != null) { r.dz = dz; r.uloz = 'krokva'; } } }))];
  return m.prvky.filter(p => p.typ === 'strecha' && p.pd === pdId).map(r => [r, osadenie(m.prvky, typ, m.podlazia, r)]).filter(([r, dz]) => dz != null && Math.abs(dz - (r.dz || 0)) > 1)
    .flatMap(([r, dz]) => { const d = dz - (r.dz || 0); return [tlacidlo('Osadiť strechu (' + (d > 0 ? '+' : '−') + mm(Math.abs(d)) + ')', 'data-osadit', () => S.zmen(M => { const x = M.prvky.find(p => p.id === r.id); x.dz = dz; x.uloz = 'krokva'; }))]; });
}

export function nastrojKrovu({S, K, Z}, druh) {
  const m = S.p.model, o = K.moznosti[druh], n = fn => K.nastav(M => fn(M[druh])), daj = k => v => n(x => { x[k] = v; });
  const T = typyDruhu(m.typy, druh), typy = T.length ? T : [predvolenyTyp(druh)], typ = typy.find(t => t.id === o.tid) || typy[typy.length - 1];
  return [h('div', {trieda: 'rp-h'}, h('b', {}, NAZOV[druh][0])), ...(druh === 'krov' ? castOsadenia(S, typ, Z.podlazie().id) : []), cast('Rad'),
    druh === 'vaznica' ? pole('Rozostup', o.roz, 'mm', daj('roz'), {prazdne: true, min: 50, placeholder: 'len 2 krajné'}) : pole('Rozostup', o.roz, 'mm', daj('roz'), {min: 50}), o.roz ? prepinac('Aj na konci radu', o.koniec, daj('koniec')) : null,
    cast('Typ ' + typ.id), vyberTypu(typy, typ.id, daj('tid'), () => { let id; S.zmen(M => { if (!T.length) novyTyp(M, druh); id = novyTyp(M, druh, M.typy.find(t => t.id === typ.id)).id; }); n(x => { x.tid = id; }); }), ...castTypu(S, typ)];
}

export function vyberKrovu({S, K}, W, zmiesane) {
  const m = S.p.model, druh = W[0].typ, ids = W.map(p => p.id), V = drevaModelu(m.prvky, m.typy, m.podlazia).filter(x => ids.includes(x.p.id)), jeden = V.length === 1 && V[0].tvar ? V[0] : null;
  const uprav = fn => S.zmen(M => fn(M, M.prvky.filter(p => ids.includes(p.id)))), kazdy = fn => uprav((M, P) => P.forEach(p => fn(p, M))), [n1, n2] = NAZOV[druh], roz = rozostup(W);
  const tid = spolocne(W, p => p.tid), typ = m.typy.find(t => t.id === tid), kusov = m.prvky.filter(p => p.typ === druh && p.tid === tid).length;
  const odpoj = () => uprav((M, P) => { const t = novyTyp(M, druh, M.typy.find(x => x.id === P[0].tid)); P.forEach(p => { p.tid = t.id; }); });
  const out = [cast(zmiesane ? n2 + ' (' + W.length + ')' : W.length > 1 ? n2 : n1)]; for (const c of new Set(V.map(x => x.chyba).filter(Boolean))) out.push(h('div', {trieda: 'rp-kol'}, c));
  if (jeden && druh === 'vaznik') out.push(hodnota('Značka', jeden.znacka));
  if (jeden) out.push(hodnota(druh === 'vaznica' ? 'Dĺžka' : 'Dĺžka × výška', mm(jeden.tvar.S[1] - jeden.tvar.S[0]) + (druh === 'vaznica' ? '' : ' × ' + mm(Math.max(...jeden.tvar.H.map(q => q[1])) - (jeden.tvar.zU == null ? jeden.tvar.z0 : jeden.tvar.zU)))));
  if (druh === 'vaznica') {
    out.push(pole('Vrch nad stenou', spolocne(W, p => p.z), 'mm', v => kazdy(p => { p.z = v; }), {min: -1e5}));
    const H = W.map(p => hreben(m.prvky, m.typy, m.podlazia, p)), D = W.map(p => dosadnutie(m.prvky, m.typy, m.podlazia, p));
    if (H.every(x => x != null)) out.push(pole('Od hrebeňa', spolocne(H, x => Math.round(Math.abs(x))), 'mm', v => kazdy((p, M) => { const x = V.find(q => q.p.id === p.id), s = hreben(M.prvky, M.typy, M.podlazia, p), d = s - (Math.sign(s) || 1) * v, r = q => plus(q, x.n, d).map(Math.round); p.a = r(p.a); p.b = r(p.b); }), {min: 0}));
    if (D.some((z, i) => z != null && Math.abs(z - W[i].z) > 1)) out.push(tlacidlo('Dosadnúť pod krokvy' + (jeden ? ' (' + mm(W[0].z) + ' → ' + mm(D[0]) + ')' : ''), 'data-dosadnut', () => kazdy((p, M) => { const z = dosadnutie(M.prvky, M.typy, M.podlazia, p); if (z != null) p.z = z; })));
  }
  if (druh === 'krov' && V.some(x => x.tvar && x.tvar.zarez != null && Math.abs(x.tvar.zarez - x.typ.zarez) > 1)) out.push(...castOsadenia(S, typKrovu(m.typy, W[0].tid), W[0].pd));
  if (roz !== undefined) out.push(pole('Rozostup', roz, 'mm', v => uprav((M, P) => novyRozostup(P, v)), {min: 50}));
  out.push(cast(typ ? 'Typ ' + typ.id + ' · ' + kusov + ' ks' : 'Typ'), vyberTypu(typyDruhu(m.typy, druh), tid, id => kazdy(p => { p.tid = id; }), odpoj)); if (typ) out.push(...castTypu(S, typ));
  if (typ && kusov > W.length) out.push(tlacidlo('Vybrať všetky ' + typ.id, 'data-vsetky', () => K.vyber(m.prvky.filter(p => p.typ === druh && p.tid === tid).map(p => p.id))), tlacidlo('Odpojiť ako nový typ', 'data-odpoj', odpoj));
  return out;
}
