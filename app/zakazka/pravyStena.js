// Pravý panel drevenej steny: nástroj Drevená stena a vybraté drevené steny. Typ (skladba rámu) je spoločný – zmena rozmeru zmení všetky jeho steny; zriedkavé hodnoty sú po rozbalení.
// Vlastník: tento súbor; zvonka nastrojDrevenej({S, K, Z, REF}), vyberDrevenych({S, K, Z, REF, naRez}, steny, zmiesane) → riadky, vyberSkladby(m, tid | null, vyber(tid | null)) → riadok výberu typu (aj Murovaná), castTypu(S, typ) → riadky typu a odkazViac() (aj pohľad na stenu).
import {h} from '../spolocne/ui.js';
import {pole, dvojica, seg, cast, spolocne, tlacidlo, hodnota, prepinac} from './polia.js';
import {vsetkyTypy, typSteny, POLIA} from '../model/typSteny.js';
import {rozdel} from '../model/ciaraPrvku.js';
import {ramy, ocislujSteny, zmenTyp, upravTyp, novyTyp, deliaceMiesta, vonkajsia, hmotnost} from '../model/drevostena.js';
import {posunKoniec, posunRovnobezne, zmenLic} from '../model/upravy.js';
import {drzOdkvap} from '../model/odkvap.js';
import {smery} from '../model/miestoOtvoru.js';
import {odcitaj, jednotkovy, dlzka, plus} from '../model/rovina.js';
import {noveId} from '../projekt/model.js';

const mm = v => Math.round(v).toLocaleString('sk-SK');
let viac = false;      // rozbalené ďalšie nastavenia
export const odkazViac = () => h('button', {trieda: 'pk-odkaz rp-viac', type: 'button', 'data-viac': '', onclick: ev => { viac = !viac; const p = ev.target.closest('.rp'); if (p) p.dispatchEvent(new CustomEvent('obnov')); }}, viac ? 'Menej' : 'Ďalšie nastavenia');

export function vyberSkladby(m, tid, vyber) {
  const T = vsetkyTypy(m.typy), sel = h('select', {trieda: 'rp-sel', 'aria-label': 'typ steny', 'data-typ-steny': '', onchange: () => vyber(sel.value === 'm' ? null : sel.value)},
    ...(tid === undefined ? [h('option', {value: '', selected: true, disabled: true}, 'rôzne')] : []), h('option', {value: 'm', selected: tid === null}, 'Murovaná'), ...T.map(t => h('option', {value: t.id, selected: t.id === tid}, t.n)), h('option', {value: '+'}, '+ nový typ'));
  return h('div', {trieda: 'rp-r'}, h('span', {}, 'Typ'), sel);
}

// vrstvy na jednej strane = skladba z karty Projekt; nová dostane jednu vrstvu OSB, ďalej sa upravuje tam
const NOVA = {n: 'Opláštenie OSB', vrstvy: [{m: 'OSB', t: 15, g: 7}]};
function vyberVrstiev(S, typ, strana, nazov) {
  const L = S.p.model.zadanie.skladby, sel = h('select', {trieda: 'rp-sel', 'aria-label': 'vrstvy ' + nazov.toLowerCase(), ['data-vrstvy-' + strana]: '', onchange: () => S.zmen(M => { let id = sel.value || null; if (id === '+') { id = noveId(M.zadanie.skladby, 's'); M.zadanie.skladby.push({id, ...JSON.parse(JSON.stringify(NOVA))}); } upravTyp(M, typ.id, t => { t[strana] = id; }); })},
    h('option', {value: '', selected: !L.some(s => s.id === typ[strana])}, 'bez vrstiev'), ...L.map(s => h('option', {value: s.id, selected: s.id === typ[strana]}, s.n || s.id.toUpperCase())), h('option', {value: '+'}, '+ nová skladba'));
  return h('div', {trieda: 'rp-r'}, h('span', {}, nazov), sel);
}
export function castTypu(S, typ) {
  const zmen = fn => S.zmen(M => upravTyp(M, typ.id, fn)), daj = k => v => zmen(t => { t[k] = v; }), M = k => ({min: POLIA[k][0], max: POLIA[k][1]}), r = (n, k, jedn = 'mm') => pole(n, typ[k], jedn, daj(k), M(k)), po = (n, a, b, na, nb) => dvojica(n, [[na, typ[a], daj(a), M(a)], [nb, typ[b], daj(b), M(b)]]);
  const zakladne = [po('Stojka', 'b', 'h', 'šírka stojky', 'hĺbka stojky – hrúbka rámu'), r('Raster', 'roz'), po('Prah – výška, počet', 'prah', 'prahn', 'výška prahu', 'počet prahov'), po('Vrch – výška, počet', 'vrch', 'vrchn', 'výška vrchného dreva', 'počet na sebe'), vyberVrstiev(S, typ, 'von', 'Vrstvy zvonka'), vyberVrstiev(S, typ, 'dnu', 'Vrstvy zvnútra')]; if (!viac) return zakladne;
  const meno = h('input', {value: typ.n, spellcheck: 'false', 'aria-label': 'názov typu', 'data-nazov-typu': '', maxlength: 40}); meno.addEventListener('keydown', ev => { if (ev.key === 'Enter') meno.blur(); ev.stopPropagation(); }); meno.addEventListener('change', () => { const t = meno.value.trim(); if (t) zmen(x => { x.n = t; }); });
  return [...zakladne, r('Rohová stojka', 'roh'), r('Stojok pri styku', 'tn', ''), r('Preklad', 'pr'), pole('Nad svetlosť', typ.prs || null, 'mm', v => zmen(t => { t.prs = v || 0; }), {prazdne: true, min: 0, max: POLIA.prs[1], placeholder: 'rovnaký'}), typ.prs ? r('Preklad nad ňou', 'prv') : null,
    pole('Šírka prekladu', typ.prb || null, 'mm', v => zmen(t => { t.prb = v || 0; }), {prazdne: true, min: 0, max: POLIA.prb[1], placeholder: 'celá stena'}), typ.prb ? r('Vedľa seba', 'prn', '') : null, r('Krátkych stojok', 'trn', ''), r('Parapet', 'pa'), prepinac('Prah aj cez dvere', typ.prahDvere, daj('prahDvere')),
    r('Zapustenie stojok', 'zap'), r('Okraj dosky', 'uz'), r('Najdlhší kus', 'kus'), r('Rozstup stykov', 'sty'), r('Najdlhší panel', 'pan'), po('Formát dosky', 'dw', 'dh', 'šírka dosky', 'výška dosky'), r('Doska do hrúbky', 'dt'), r('Hmotnosť', 'hm', 'kg/m³'),
    h('label', {trieda: 'rp-r'}, h('span', {}, 'Názov'), meno), seg('Druh', typ.pred, [['AW', 'Obvodová', 'značka AW01, AW02…'], ['IW', 'Vnútorná', 'značka IW01, IW02…']], daj('pred'), 'data-pred')];
}

export function nastrojDrevenej({S, K, Z, REF}) {
  const o = K.moznosti.dstena, n = fn => K.nastav(M => fn(M.dstena)), typ = typSteny(S.p.model.typy, o.tid);
  return [h('div', {trieda: 'rp-h'}, h('b', {}, 'Drevená stena')), cast('Stena'), seg('Kreslí sa', o.ref, REF, v => n(x => { x.ref = v; })), pole('Výška', o.v, 'mm', v => n(x => { x.v = v; }), {prazdne: true, placeholder: mm(Z.podlazie().h)}),
    cast('Skladba'), vyberSkladby(S.p.model, typ.id, id => { if (!id) return K.nastroj('stena'); if (id === '+') S.zmen(M => { id = novyTyp(M, typ).id; }); n(x => { x.tid = id; }); }), ...castTypu(S, typ), odkazViac()];
}

export function vyberDrevenych({S, K, REF, naRez}, W, zmiesane) {
  const m = S.p.model, ids = new Set(W.map(w => w.id)), kazda = fn => S.zmen(M => M.prvky.filter(p => ids.has(p.id)).forEach(p => fn(p, M))), jedna = fn => S.zmen(M => fn(M.prvky, M.prvky.find(p => p.id === W[0].id), M)), sVyskou = v => S.zmen(M => drzOdkvap(M, () => M.prvky.filter(p => ids.has(p.id)).forEach(p => { p.v = v; })));
  const tid = spolocne(W, w => w.tid), typ = tid && typSteny(m.typy, tid), kusov = m.prvky.filter(p => p.typ === 'stena' && p.tid === tid).length, X = ramy(m.prvky, m.typy, m.podlazia).filter(x => ids.has(x.p.id)), w = W.length === 1 ? W[0] : null, x = w && X[0], out = [cast(zmiesane || !w ? 'Drevené steny (' + W.length + ')' : 'Stena')];
  for (const c of new Set(X.flatMap(q => q.chyby.filter(c => !c.info).map(c => (w ? '' : q.znacka + ': ') + c.t)))) out.push(h('div', {trieda: 'rp-kol'}, c[0].toUpperCase() + c.slice(1) + '.'));
  out.push(seg('Kreslí sa', spolocne(W, q => q.ref || 'os'), REF, v => kazda((p, M) => zmenLic(M.prvky, p, v))), pole('Výška', spolocne(W, q => q.v), 'mm', sVyskou));
  if (w) { const u = jednotkovy(odcitaj(w.b, w.a)), D = x ? deliaceMiesta(x) : [];
    out.push(pole('Dĺžka', dlzka(odcitaj(w.b, w.a)), 'mm', v => jedna((L, p) => posunKoniec(L, p, 'b', plus(p.a, u, v)))), Object.assign(pole('Posunúť o', null, 'mm', v => { if (v) jedna((L, p) => posunRovnobezne(L, p, v)); }, {prazdne: true, min: -1e5, max: 1e5, placeholder: '±'}), {title: '+ k ľavému lícu, − k pravému (podľa smeru steny), Enter'}));
    out.push(tlacidlo('Pohľad na stenu', 'data-pohlad-steny', () => naRez(w.id)), D.length ? tlacidlo('Rozdeliť na panely (' + (D.length + 1) + ')', 'data-panely', () => jedna((L, p, M) => { for (const s of D.slice().reverse()) rozdel(L, p.id, s, M.typy); })) : null); }
  const zmen = id => { S.zmen(M => { if (id === '+') id = novyTyp(M, typ || typSteny(M.typy, W[0].tid)).id; for (const p of M.prvky.filter(q => ids.has(q.id))) zmenTyp(M.prvky, M.typy, p, id, id ? null : K.moznosti.stena.t); if (id && !M.typy.some(t => t.id === id)) M.typy.push(JSON.parse(JSON.stringify(typSteny(M.typy, id)))); }); };
  out.push(cast(typ ? 'Skladba · ' + kusov + ' ks' : 'Skladba'), vyberSkladby(m, tid || undefined, zmen)); if (typ) out.push(...castTypu(S, typ)); out.push(odkazViac());
  if (typ && kusov > W.length) out.push(tlacidlo('Vybrať všetky – ' + typ.n, 'data-vsetky', () => K.vyber(m.prvky.filter(p => p.typ === 'stena' && p.tid === tid).map(p => p.id))));
  if (viac) out.push(...riadkyRastra(m, W, w, x, {kazda, jedna, K}), tlacidlo('Prečíslovať všetky steny', 'data-precislovat', () => S.zmen(M => ocislujSteny(M.prvky, M.typy, true))));
  return out.filter(Boolean);
}
// raster (od ktorého konca a o koľko posunutý), vonkajšia strana (značka a kóty sú zvonka, pohľad je zvnútra), rozdelenie na panely
function riadkyRastra(m, W, w, x, {kazda, jedna, K}) {
  const od = v => kazda(p => { if (v === 'b') p.rk = 'b'; else delete p.rk; }), ro = pole('Posun rastra', spolocne(W, q => q.ro) || null, 'mm', v => kazda(p => { if (v) p.ro = v; else delete p.ro; }), {prazdne: true, min: -5000, max: 5000, placeholder: '0'}); if (!w) return [cast('Raster'), seg('Raster od', spolocne(W, q => q.rk || 'a'), [['a', 'Začiatok'], ['b', 'Koniec']], od, 'data-raster'), ro];
  const [a, b] = smery(w), kon = [['a', a], ['b', b]], bok = {Vľavo: ['Hore', 'Dole'], Vpravo: ['Dole', 'Hore'], Dole: ['Vľavo', 'Vpravo'], Hore: ['Vpravo', 'Vľavo']}[a].map((n, i) => [i ? -1 : 1, n]); if (a === 'Vpravo' || a === 'Hore') kon.reverse(); if (bok[0][1] === 'Vpravo' || bok[0][1] === 'Dole') bok.reverse();
  return [cast('Raster a panel'), seg('Raster od', w.rk || 'a', kon, od, 'data-raster'), ro, seg('Vonkajšia strana', vonkajsia(w, m.prvky.filter(p => p.typ === 'stena')), bok, v => jedna((L, p) => { p.von = v; }), 'data-von'),
    pole('Rozdeliť v', null, 'mm', v => { const s0 = x ? x.tvar.S[0] : 0; let R = null; jedna((L, p, M) => { R = rozdel(L, p.id, s0 + v, M.typy); }); if (R && R.ids) K.vyber(R.ids); else if (R) K.hlas(R.chyba); }, {prazdne: true, min: 200, placeholder: 'od začiatku'}),
    pole('Číslo značky', w.c, '', v => jedna((L, p, M) => { for (const q of L) if (q !== p && q.typ === 'stena' && q.tid && q.c === v && typSteny(M.typy, q.tid).pred === typSteny(M.typy, p.tid).pred) q.c = p.c; p.c = v; }), {max: 999}), x ? hodnota('Kusov · hmotnosť', x.dreva.length + ' · ' + mm(hmotnost(x)) + ' kg') : null];
}
