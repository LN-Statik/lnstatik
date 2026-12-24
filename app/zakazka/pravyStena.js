// Pravý panel drevenej steny: nástroj Drevená stena a vybraté drevené steny. Typ (skladba rámu) je spoločný – zmena rozmeru zmení všetky jeho steny; zriedkavé hodnoty sú po rozbalení.
// Vlastník: tento súbor; zvonka nastrojDrevenej({S, K, Z, REF, naSkladbu, naDetail}), vyberDrevenych({S, K, Z, REF, naRez, naSkladbu, naDetail}, steny, zmiesane) → riadky, vyberTypuSteny(m, tid | null, vyber(tid | null)) → riadok výberu typu (aj Murovaná), castTypu(S, typ, naDetail) → riadky typu (naDetail({druh, kluc(m), prirad(m, kľúč), typy, novy, …}) otvorí okno detailu – app/detail/), odkazViac(), castSkladby(S, typ, naSkladbu?) (aj pohľad na stenu); naSkladbu(id) = otvorí skladbu na karte Projekt.
import {h} from '../spolocne/ui.js';
import {pole, dvojica, seg, cast, spolocne, tlacidlo, hodnota, prepinac} from './polia.js';
import {vsetkyTypy, typSteny, POLIA} from '../model/typSteny.js';
import {ramOtvoru, zmenRamTypu} from '../model/ramOtvoru.js';
import {OTVOR, OTVOR_DNU} from '../model/otvory.js';
import {riadokVzoru} from './vzoryStien.js';
import {zapamatajTyp} from './pamatStien.js';
import {rozdel} from '../model/ciaraPrvku.js';
import {ramy, ocislujSteny, zmenTyp, upravTyp, novyTyp, deliaceMiesta, vonkajsia, hmotnost} from '../model/drevostena.js';
import {posunKoniec, posunRovnobezne, zmenLic} from '../model/upravy.js';
import {drzOdkvap} from '../model/odkvap.js';
import {smery} from '../model/miestoOtvoru.js';
import {odcitaj, jednotkovy, dlzka, plus} from '../model/rovina.js';
import {jadroTypu} from '../model/skladbyProjektu.js';
import {riadokSkladby} from './ponukaSkladieb.js';
import {castOplastenia, riadkyVysky} from './doskyPanel.js';
import {plochyDosiek, ramDosky} from '../model/dosky.js';

const mm = v => Math.round(v).toLocaleString('sk-SK');
let viac = false;      // rozbalené ďalšie nastavenia
export const odkazViac = () => h('button', {trieda: 'pk-odkaz rp-viac', type: 'button', 'data-viac': '', onclick: ev => { viac = !viac; const p = ev.target.closest('.rp'); if (p) p.dispatchEvent(new CustomEvent('obnov')); }}, viac ? 'Menej' : 'Ďalšie nastavenia');

export function vyberTypuSteny(m, tid, vyber) {
  const T = vsetkyTypy(m.typy), sel = h('select', {trieda: 'rp-sel', 'aria-label': 'typ steny', 'data-typ-steny': '', onchange: () => vyber(sel.value === 'm' ? null : sel.value)},
    ...(tid === undefined ? [h('option', {value: '', selected: true, disabled: true}, 'rôzne')] : []), h('option', {value: 'm', selected: tid === null}, 'Murovaná'), ...T.map(t => h('option', {value: t.id, selected: t.id === tid}, t.n)), h('option', {value: '+'}, '+ nový typ'));
  return h('div', {trieda: 'rp-r'}, h('span', {}, 'Typ'), sel);
}

// skladba celej steny – jedna pre všetky steny typu
export const castSkladby = (S, typ, naSkladbu = null) => [cast('Skladba'), ...riadokSkladby({S, druh: 'stena', id: typ.skl || null, jadro: jadroTypu(typ), uprav: naSkladbu, vyber: (M, id) => upravTyp(M, typ.id, t => { if (id) t.skl = id; else delete t.skl; })})];
export function castTypu(S, typ, naDetail) {
  const zmen = fn => { S.zmen(M => upravTyp(M, typ.id, fn)); zapamatajTyp(S.p.model.typy.find(t => t.id === typ.id)); }, daj = k => v => zmen(t => { t[k] = v; }), M = k => ({min: POLIA[k][0], max: POLIA[k][1]}), r = (n, k, jedn = 'mm') => pole(n, typ[k], jedn, daj(k), M(k)), po = (n, a, b, na, nb) => dvojica(n, [[na, typ[a], daj(a), M(a)], [nb, typ[b], daj(b), M(b)]]);
  // roh, styk a orámovanie otvorov: vybratý spôsob patrí typu; upravuje sa v okne detailu
  const detail = (n, druh, co) => riadokVzoru(n, {druh, typ, hodnota: typ[co], detaily: {S, typy: S.p.model.typy, prirad: priradTypu(typ.id, (t, k) => { t[co] = k; }), otvor: novy => naDetail({druh, typy: [typ.id, typ.id], kluc: m => typSteny(m.typy, typ.id)[co], prirad: priradTypu(typ.id, (t, k) => { t[co] = k; }), novy})}});
  const ram = (n, d) => { const m = S.p.model, R = M => ramOtvoru(typSteny(M.typy, typ.id), {d}, M.typy), prirad = priradTypu(typ.id, (t, k) => zmenRamTypu(t, d, 'v', k)); return riadokVzoru(n, {druh: d, typ, hodnota: R(m).v, detaily: {S, typy: m.typy, prirad, otvor: novy => naDetail({druh: 'otvor', typy: [typ.id], otvor: {d, ...(typ.pred === 'IW' ? OTVOR_DNU : OTVOR)[d]}, vyska: (m.prvky.find(p => p.tid === typ.id) || {v: m.podlazia[0].h}).v, ram: R, kluc: M => R(M).v, prirad, novy})}}); };
  const zakladne = [seg('Stena', typ.pred, [['AW', 'Obvodová', 'značka AW01, AW02…'], ['IW', 'Vnútorná', 'značka IW01, IW02…']], daj('pred'), 'data-pred'), prepinac('Nosná', typ.nos, daj('nos')), po('Stĺpik', 'b', 'h', 'šírka stĺpika', 'hĺbka stĺpika – hrúbka rámu'), r('Raster', 'roz'), po('Dolný prah, počet', 'prah', 'prahn', 'výška dolného prahu', 'počet dolných prahov na sebe'), po('Horný prah, počet', 'vrch', 'vrchn', 'výška horného prahu', 'počet horných prahov na sebe'), ...detail('Rohy', 'roh', 'rohT'), ...detail('Styk so stenou', 'styk', 'stT'), ...ram('Okolo okien', 'okno'), ...ram('Okolo dverí', 'dvere')]; if (!viac) return zakladne;
  const meno = h('input', {value: typ.n, spellcheck: 'false', 'aria-label': 'názov typu', 'data-nazov-typu': '', maxlength: 40}); meno.addEventListener('keydown', ev => { if (ev.key === 'Enter') meno.blur(); ev.stopPropagation(); }); meno.addEventListener('change', () => { const t = meno.value.trim(); if (t) zmen(x => { x.n = t; }); });
  return [...zakladne, r('Hranol v rohu', 'roh'), r('Stĺpikov na osi styku', 'tn', ''), r('Rozpery po', 'rb'), r('Preklad', 'pr'), pole('Nad svetlosť', typ.prs || null, 'mm', v => zmen(t => { t.prs = v || 0; }), {prazdne: true, min: 0, max: POLIA.prs[1], placeholder: 'rovnaký'}), typ.prs ? r('Preklad nad ňou', 'prv') : null,
    pole('Šírka prekladu', typ.prb || null, 'mm', v => zmen(t => { t.prb = v || 0; }), {prazdne: true, min: 0, max: POLIA.prb[1], placeholder: 'celá stena'}), typ.prb ? r('Vedľa seba', 'prn', '') : null, r('Pod prekladom', 'trn', ''), r('Parapetná priečka', 'pa'), prepinac('Prah aj cez dvere', typ.prahDvere, daj('prahDvere')),
    r('Zapustenie stĺpikov', 'zap'), r('Okraj dosky', 'uz'), r('Najdlhší kus', 'kus'), r('Rozstup stykov', 'sty'), r('Najdlhší panel', 'pan'), r('Hmotnosť', 'hm', 'kg/m³'),
    h('label', {trieda: 'rp-r'}, h('span', {}, 'Názov'), meno)];
}

const priradTypu = (id, daj) => (m, k) => { upravTyp(m, id, t => daj(t, k)); zapamatajTyp(m.typy.find(t => t.id === id)); };

export function nastrojDrevenej({S, K, Z, REF, naSkladbu, naDetail}) {
  const o = K.moznosti.dstena, n = fn => K.nastav(M => fn(M.dstena)), typ = typSteny(S.p.model.typy, o.tid);
  return [h('div', {trieda: 'rp-h'}, h('b', {}, 'Drevená stena')), cast('Stena'), seg('Kreslí sa', o.ref, REF, v => n(x => { x.ref = v; })), pole('Výška', o.v, 'mm', v => n(x => { x.v = v; }), {prazdne: true, placeholder: mm(Z.podlazie().h)}),
    cast('Typ'), vyberTypuSteny(S.p.model, typ.id, id => { if (!id) return K.nastroj('stena'); if (id === '+') S.zmen(M => { id = novyTyp(M, typ).id; }); n(x => { x.tid = id; }); }), ...castTypu(S, typ, naDetail), odkazViac(), ...castSkladby(S, typ, naSkladbu)];
}

export function vyberDrevenych({S, K, REF, naRez, naSkladbu, naDetail}, W, zmiesane) {
  const m = S.p.model, ids = new Set(W.map(w => w.id)), kazda = fn => S.zmen(M => M.prvky.filter(p => ids.has(p.id)).forEach(p => fn(p, M))), jedna = fn => S.zmen(M => fn(M.prvky, M.prvky.find(p => p.id === W[0].id), M)), sVyskou = v => S.zmen(M => drzOdkvap(M, () => M.prvky.filter(p => ids.has(p.id)).forEach(p => { p.v = v; })));
  const tid = spolocne(W, w => w.tid), typ = tid && typSteny(m.typy, tid), kusov = m.prvky.filter(p => p.typ === 'stena' && p.tid === tid).length, R = ramy(m.prvky, m.typy, m.podlazia), X = R.filter(x => ids.has(x.p.id)), w = W.length === 1 ? W[0] : null, x = w && X[0], out = [cast(zmiesane || !w ? 'Drevené steny (' + W.length + ')' : 'Stena')];
  for (const c of new Set(X.flatMap(q => q.chyby.filter(c => !c.info).map(c => (w ? '' : q.znacka + ': ') + c.t)))) out.push(h('div', {trieda: 'rp-kol'}, c[0].toUpperCase() + c.slice(1) + '.'));
  out.push(seg('Kreslí sa', spolocne(W, q => q.ref || 'os'), REF, v => kazda((p, M) => zmenLic(M.prvky, p, v))), pole('Výška', spolocne(W, q => q.v), 'mm', sVyskou));
  if (w) { const u = jednotkovy(odcitaj(w.b, w.a)), D = x ? deliaceMiesta(x) : [];
    out.push(pole('Dĺžka', dlzka(odcitaj(w.b, w.a)), 'mm', v => jedna((L, p) => posunKoniec(L, p, 'b', plus(p.a, u, v)))), Object.assign(pole('Posunúť o', null, 'mm', v => { if (v) jedna((L, p) => posunRovnobezne(L, p, v)); }, {prazdne: true, min: -1e5, max: 1e5, placeholder: '±'}), {title: '+ k ľavému lícu, − k pravému (podľa smeru steny), Enter'}));
    out.push(tlacidlo('Pohľad na stenu', 'data-pohlad-steny', () => naRez(w.id)), D.length ? tlacidlo('Rozdeliť na panely (' + (D.length + 1) + ')', 'data-panely', () => jedna((L, p, M) => { for (const s of D.slice().reverse()) rozdel(L, p.id, s, M.typy); })) : null); }
  const zmen = id => { S.zmen(M => { if (id === '+') id = novyTyp(M, typ || typSteny(M.typy, W[0].tid)).id; for (const p of M.prvky.filter(q => ids.has(q.id))) zmenTyp(M.prvky, M.typy, p, id, id ? null : K.moznosti.stena.t); if (id && !M.typy.some(t => t.id === id)) M.typy.push(JSON.parse(JSON.stringify(typSteny(M.typy, id)))); }); };
  out.push(cast(typ ? 'Typ · ' + kusov + ' ks' : 'Typ'), vyberTypuSteny(m, tid || undefined, zmen)); if (typ) out.push(...castTypu(S, typ, naDetail)); out.push(odkazViac());
  if (typ && kusov > W.length) out.push(tlacidlo('Vybrať všetky – ' + typ.n, 'data-vsetky', () => K.vyber(m.prvky.filter(p => p.typ === 'stena' && p.tid === tid).map(p => p.id))));
  if (viac) out.push(...riadkyRastra(m, W, w, x, {kazda, jedna, K}), tlacidlo('Prečíslovať všetky steny', 'data-precislovat', () => S.zmen(M => ocislujSteny(M.prvky, M.typy, true))));
  const D = typ && spolocne(W, q => q.v) != null ? X.flatMap(q => plochyDosiek(m, R, q.p.id)).map(q => q.v) : [], navyse = D.length && D.every(v => JSON.stringify([v.f, v.vod]) === JSON.stringify([D[0].f, D[0].vod])) ? riadkyVysky(ramDosky(W[0], typ), D[0], sVyskou) : [];      // ako dosky sadnú na výšku steny
  const op = k => { const v = spolocne(W, q => JSON.stringify(q.op && q.op[k] !== undefined ? q.op[k] : 0)); return v === null ? 'rozne' : v === '0' ? undefined : JSON.parse(v); }; out.push(...castOplastenia([['von', 'Zvonka', op('von')], ['dnu', 'Zvnútra', op('dnu')]], {skladba: true, navyse, vyska: typ ? ramDosky(W[0], typ) : W[0].v, zmen: (k, v) => kazda(p => { const o = {...p.op}; if (v === undefined) delete o[k]; else o[k] = v; if (Object.keys(o).length) p.op = o; else delete p.op; })}));
  if (typ) out.push(...castSkladby(S, typ, naSkladbu)); return out.filter(Boolean);
}
// raster (od ktorého konca a o koľko posunutý), vonkajšia strana (značka a kóty sú zvonka, pohľad je zvnútra), rozdelenie na panely
function riadkyRastra(m, W, w, x, {kazda, jedna, K}) {
  const od = v => kazda(p => { if (v === 'b') p.rk = 'b'; else delete p.rk; }), ro = pole('Posun rastra', spolocne(W, q => q.ro) || null, 'mm', v => kazda(p => { if (v) p.ro = v; else delete p.ro; }), {prazdne: true, min: -5000, max: 5000, placeholder: '0'}); if (!w) return [cast('Raster'), seg('Raster od', spolocne(W, q => q.rk || 'a'), [['a', 'Začiatok'], ['b', 'Koniec']], od, 'data-raster'), ro];
  const [a, b] = smery(w), kon = [['a', a], ['b', b]], bok = {Vľavo: ['Hore', 'Dole'], Vpravo: ['Dole', 'Hore'], Dole: ['Vľavo', 'Vpravo'], Hore: ['Vpravo', 'Vľavo']}[a].map((n, i) => [i ? -1 : 1, n]); if (a === 'Vpravo' || a === 'Hore') kon.reverse(); if (bok[0][1] === 'Vpravo' || bok[0][1] === 'Dole') bok.reverse();
  return [cast('Raster a panel'), seg('Raster od', w.rk || 'a', kon, od, 'data-raster'), ro, seg('Vonkajšia strana', vonkajsia(w, m.prvky.filter(p => p.typ === 'stena')), bok, v => jedna((L, p) => { p.von = v; }), 'data-von'),
    pole('Rozdeliť v', null, 'mm', v => { const s0 = x ? x.tvar.S[0] : 0; let R = null; jedna((L, p, M) => { R = rozdel(L, p.id, s0 + v, M.typy); }); if (R && R.ids) K.vyber(R.ids); else if (R) K.hlas(R.chyba); }, {prazdne: true, min: 200, placeholder: 'od začiatku'}),
    pole('Číslo značky', w.c, '', v => jedna((L, p, M) => { for (const q of L) if (q !== p && q.typ === 'stena' && q.tid && q.c === v && typSteny(M.typy, q.tid).pred === typSteny(M.typy, p.tid).pred) q.c = p.c; p.c = v; }), {max: 999}), x ? hodnota('Kusov · hmotnosť', x.dreva.length + ' · ' + mm(hmotnost(x)) + ' kg') : null];
}
