// Pravý panel pre krov: nástroje Väzník, Priečna väzba, Pozdĺžna väzba a ich vybraté kusy. Rozmery vybratého kusa platia pre všetky s rovnakou značkou (alebo len pre vybraté), rozmery nástroja pre kusy, ktoré sa ešte len nakreslia (model/rovnakeKusy.js).
// Vlastník: tento súbor; zvonka nastrojKrovu({S, K, Z}, druh) a vyberKrovu({S, K, spolu (Set – doplní kusy, ktoré sa menia s vybratými), naRez(id)}, prvky jedného druhu, zmiesane) → riadky, znackaKrovu(m, prvok) → [názov, značka, „3 z 5“ | null], celaZnacka(m, prvok), castTypu([typ…], zmen(fn(typ)), druh?) → riadky (aj Rez), zmenaTypov(S, typy(M) → [typ…]) → zmen, castPomurnic(S, podlažie, potom(M)), riadkyKusov(S, x, pás?) → delenie pásov na kusy reziva.
import {h} from '../spolocne/ui.js';
import {ikonaNastroja, znak} from '../obal/ikony.js';
import {novyRozostup, rozostup, medzery, citajRozostup, pisRozostup} from '../model/rad.js';
import {drzOdkvap} from '../model/odkvap.js';
import {hreben, osadenie, dosadnutie, typKrovu} from '../model/krov.js';
import {drevaModelu, maRez} from '../model/dreva.js';
import {PODDRUHY, PO_HRANE, PO_JEDNOM, nazovDruhu, predpona, vrstvy} from '../model/druhy.js';
import {cislaModelu, znackaPrvku, znackaVazby, obsahTypu, spolocnyTyp, rovnake, typNaZmenu, typyKusa, typNovych} from '../model/rovnakeKusy.js';
import {deleniePasov} from '../model/delenie.js';
import {vyskaKusu, rozdelVysku, bezCiapky, rezivaPod, pridajReziva} from '../model/ciapka.js';
import {kratkePomurnice, predlzPom} from '../model/predlzPom.js';
import {medziVaznikmi, rozdelUzlabnu} from '../model/koniecKrokvy.js';
import {SCHOD} from '../model/schody.js';
import {PRESAH} from '../model/vaznik.js';
import {ukonceny, drzStyky, dotiahni} from '../model/nadvaznost.js';
import {vlastnePasy, pasyZnova, vyplnZnova} from '../model/tvarTypu.js';
import {vratZmazane} from '../model/zmazaneKusy.js';
import {posunKusy, plochyNad} from './posunKrovu.js';
import {typTu, rozTu} from './kreslenieKrovu.js';
import {uchopyKrovu, navrhPrvkuKrovu} from './uchopyKrovu.js';
import {miestaDreva} from '../model/miestaDreva.js';
import {objemDreva} from '../model/vykaz.js';
import {akoNaposledy} from './pamatKrovu.js';
import {plus, odcitaj, dlzka} from '../model/rovina.js';
import {POMURNICE} from '../projekt/model.js';
import {pole, poleTextu, dvojica, seg, cast, spolocne, tlacidlo, hodnota, prepinac, dole, upravy} from './polia.js';
import {castOplastenia} from './doskyPanel.js';
import {riadokKraja} from '../prvky/poKraji.js';
import {riadkyKlasiky, radPlnych, plneVybrate, konceVaznice} from './pravyKlasika.js';

const NAZOV = {vaznik: ['Väzník', 'Väzníky'], krov: ['Priečna väzba', 'Priečne väzby'], vaznica: ['Pozdĺžna väzba', 'Pozdĺžne väzby'], panel: ['Zavetrenie a rebrík', 'Zavetrenie a rebríky']}, mm = v => Math.round(v).toLocaleString('sk-SK');
// zmena rozmerov: strecha uložená na krove a kusy, ktoré na sebe končia, idú s ňou
const drzane = (S, fn) => S.zmen(M => drzOdkvap(M, () => drzStyky(M, () => fn(M))));
export const zmenaTypov = (S, typy) => fn => drzane(S, M => typy(M).forEach(fn));

let viac = false;      // rozbalené ďalšie nastavenia väzníka
const VRSTVY = [[1, '1'], [2, '2×'], [3, '3×'], [4, '4×']];      // strojený väzník: rovnaké vrstvy tesne vedľa seba
// riadky typov T (rôzne hodnoty = prázdne pole „rôzne“): bez druhu všetky, inak len jedna časť (rez: vybratý pás, krokva…)
export function castTypu(T, zmen, druh = null, bez = []) {
  const typ = spolocnyTyp(T), ine = k => typ.rozne.has(k), daj = k => v => zmen(t => { t[k] = v; });
  const r = (n, k, o) => pole(n, typ[k], 'mm', daj(k), o), rozmer = (n, a, b) => dvojica(n, [[n + ' – šírka', typ[a], daj(a)], [n + ' – výška', typ[b], daj(b)]]);
  const zap = (n, k, a, b) => { const R = prepinac(n, typ[k], daj(k)); if (!typ[k]) return R; const D = rozmer(n, a, b); D.firstChild.append(' ', R.querySelector('input')); D.classList.add('rp-zap'); return D; };      // časť krovu: prepínač pri názve, zapnutá má vedľa rozmer
  const sHrubkou = (n, k, popis) => dvojica(n, [['hrúbka dreva', typ.t, daj('t')], [popis, typ[k[0] + 'k'] || ine(k[0] + 'k') ? null : typ[k], v => zmen(t => { t[k] = v; delete t[k[0] + 'k']; (t.pruty || []).forEach(p => { if (p.d === k) p.v = v; }); })]]), vypln = () => [typ.pruty ? null : r('Najväčšie pole', 'pole'), T.some(t => t.uzly || t.pruty) ? tlacidlo('Výplň znova automaticky', 'data-uzly-auto', () => zmen(vyplnZnova)) : null, !druh && T.some(vlastnePasy) ? tlacidlo('Pásy znova podľa strechy', 'data-pasy-auto', () => zmen(pasyZnova)) : null];
  // čo má väzník navyše (vidno po rozbalení alebo keď je nastavené): pás pod krokvou a rebríkom, atika, delenie na čiapku
  const volba = (n, k, ph, zapni) => pole(n, typ[k] == null ? null : typ[k], 'mm', v => zmen(t => { if (v == null || v === 0 && k !== 'pod') delete t[k]; else t[k] = v; if (zapni) zapni(t, v); }), {prazdne: true, min: 0, placeholder: ine(k) ? 'rôzne' : ph});
  const ciapka = () => [volba('Deliť vo výške', 'del', 'nedeliť', (t, v) => { if (v && t.pod == null) t.pod = 45; }), typ.del ? volba('Rezivo pod čiapkou', 'pod', 'bez') : null];
  const pocetVrstiev = () => viac || T.some(t => t.vr > 1) ? [seg('Vrstvy', ine('vr') ? null : vrstvy(typ), VRSTVY, v => zmen(t => { if (v > 1) t.vr = v; else delete t.vr; }), 'data-vrstvy-typu')] : [];
  const viacMenej = () => h('button', {trieda: 'pk-odkaz rp-viac', type: 'button', 'data-viac': '', onclick: ev => { viac = !viac; const p = ev.target.closest('.rp'); if (p) p.dispatchEvent(new CustomEvent('obnov')); }}, viac ? 'Menej' : 'Ďalšie nastavenia');
  const navyse = () => { const M = [['kr', volba('Krokva na páse', 'kr', 'bez')], ['reb', volba('Pás pod rebríkom', 'reb', 'nie')], ['atv', volba('Atika vľavo', 'atv', 'bez')], ['atp', volba('Atika vpravo', 'atp', 'bez')]], je = M.filter(([k]) => viac || k !== 'kr' && T.some(t => t[k])); return [...je.map(x => x[1]), ...(viac || T.some(t => t.zs) ? [prepinac('Zvislica po strechu', ine('zs') ? null : !!typ.zs, v => zmen(t => { if (v) t.zs = 1; else delete t.zs; }))] : []), ...(viac ? castSchodu(typ, zmen, true) : []), ...(viac || T.some(t => t.del) ? ciapka() : []), viacMenej()]; };
  const rod = {V: 'V', N: 'V', PN: 'V', P: 'P', K: 'K', KR: 'K', NK: 'K', UK: 'K', W: 'W', GL: 'GL'}[predpona(typ.id)];
  const C = {V: {hp: () => [sHrubkou(druh ? 'Hrúbka × výška' : 'Horný pás', 'hp', 'výška horného pásu')], dp: () => [sHrubkou(druh ? 'Hrúbka × výška' : 'Dolný pás', 'dp', 'výška dolného pásu')], ...(druh ? {} : {di: () => [rozmer('Diagonály', 't', 'di')]}), vypln, ...(druh && druh !== 'čiapka' ? {} : predpona(typ.id) === 'V' ? druh ? {[druh]: ciapka} : {vrstvy: pocetVrstiev, navyse} : {za: () => [r('Pás za nosný väzník', 'za', {min: 0}), ...(predpona(typ.id) === 'N' ? [viac ? volba('Krokva na páse', 'kr', 'bez') : null, viacMenej()] : [])]})},
    W: {w: () => [r('Hrúbka', 't'), r('Šírka pásov', 'v'), r('Diagonály', 'di'), prepinac('Rám pri stene', typ.zv, daj('zv'))]}, GL: {gl: () => [rozmer('Drevo', 't', 'v'), r('Rozostup priečok', 'roz')]},
    ...(rod === 'P' || rod === 'K' ? {[rod]: riadkyKlasiky(typ, {r, rozmer, zap, prepinac, daj, ine}, !!druh)} : {})}[rod];
  const zmazane = T.reduce((n, t) => n + (t.bez || []).length, 0); return (druh ? [druh] : Object.keys(C).filter(k => !bez.includes(k))).flatMap(k => C[k] ? C[k]() : []).concat(!druh && zmazane ? [tlacidlo('Vrátiť zmazané kusy (' + zmazane + ')', 'data-vrat-zmazane', () => zmen(t => { vratZmazane(t); }))] : []);
}
// steny rôznej výšky pod väzníkom (schody.js): dolný pás leží na oboch, alebo ostane rovný na vyššej
function castSchodu(typ, zmen, cisla) {
  const daj = k => v => zmen(t => { t[k] = v; }), c = (n, k, j) => pole(n, typ[k] == null ? SCHOD[k] : typ[k], j, daj(k), {min: k === 'schu' ? 5 : 0, max: k === 'schu' ? 85 : 1e4});
  return [prepinac('Pás po stenách', typ.rozne && typ.rozne.has('sch') ? null : !!typ.sch, v => zmen(t => { if (v) t.sch = 1; else delete t.sch; })), ...(cisla && typ.sch ? [c('Sklon schodu', 'schu', '°'), c('Vôľa pri stene', 'schv', 'mm')] : [])];
}
const rozneSteny = x => { const O = x.tvar.opory; return O.length > 1 && Math.max(...O.map(o => o.z)) - Math.min(...O.map(o => o.z)) > x.typ.dp; };
// výber značky, ktorej rozmery sa majú použiť: L = [[id, názov]…]; akt = null → na začiatku stojí text prazdna
function ponukaZnaciek(popis, L, akt, prazdna, vyber) {
  const sel = h('select', {trieda: 'rp-sel', 'aria-label': popis, 'data-typ-krovu': '', onchange: () => vyber(sel.value)}, akt == null ? h('option', {value: '', selected: true, disabled: true}, prazdna) : null, ...L.map(([id, n]) => h('option', {value: id, selected: id === akt}, n)));
  return h('div', {trieda: 'rp-r'}, h('span', {}, popis), sel);
}
const podlaCisla = Z => [...Z].sort((a, b) => a.localeCompare(b, 'sk', {numeric: true})), znacky = Z => { const L = podlaCisla(Z); return L.length > 3 ? L.slice(0, 2).join(', ') + ' …' : L.join(', '); };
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

// delenie pásu na kusy podľa kupovaného reziva; bez zadania sa vyberú samy, dolný pás môže mať celý kus v strede (pri úložnom priestore)
const MENO_PASU = {hp: 'Horný pás', dp: 'Dolný pás'}, DELENIE = {hp: 'sh', dp: 'sd'};
export function riadkyKusov(S, x, pas) {
  const k = DELENIE[pas], je = x.typ[k]; if (!(x.delenie || deleniePasov(x, S.p.model.rezivo)).some(q => !q.ciapka && q.pas === pas)) return [];
  const zmen = v => S.zmen(M => typyKusa(M, x).forEach(t => { if (v) t[k] = v; else delete t[k]; }));
  const R = [pas === 'dp' ? seg(MENO_PASU.dp, je === 'stred' ? 'stred' : Array.isArray(je) ? 'vlastne' : 'auto', [['auto', 'Od kraja'], ['stred', 'Stred celý', 'celý kus v strede pásu – bez plechu v strede rozpätia']], v => zmen(v === 'stred' ? 'stred' : null), 'data-kusy') : null, Array.isArray(je) ? tlacidlo(MENO_PASU[pas] + ' – delenie automaticky', 'data-kusy-auto', () => zmen(null)) : null].filter(Boolean); return R.length ? [cast('Kusy reziva'), ...R] : [];
}
// prepravná výška (nastavuje sa v okne Sklad): vyšší väzník appka ponúkne rozdeliť (sama nič nedelí); pod čiapku ponúkne rezivá
function castPrepravy(S, x) {
  const m = S.p.model, lim = m.rezivo.vyska, v = vyskaKusu(x), c = x.tvar.ciapka, out = [];
  if (predpona(x.typ.id) !== 'V') return out; if (lim && v > lim) out.push(Object.assign(hodnota('Vyšší ako preprava', mm(v) + ' > ' + mm(lim)), {className: 'rp-r rp-zle'}));
  const zvysok = bezCiapky(x); if (zvysok) out.push(hodnota('Vrch bez čiapky', mm(zvysok)), tlacidlo('Deliť nižšie, s čiapkou', 'data-del-nizsie', () => S.zmen(M => rozdelVysku(M, x))));
  if (lim && v > lim && !c) out.push(tlacidlo('Rozdeliť na čiapku (' + mm(lim) + ')', 'data-rozdel-vysku', () => S.zmen(M => rozdelVysku(M, x, lim))));
  const V = c && c.pod ? drevaModelu(m.prvky, m.typy, m.podlazia).filter(q => q.p.typ === 'vaznik') : [], R = c && c.pod ? rezivaPod(m, V, x) : []; if (R.length && !m.prvky.some(p => p.typ === 'vaznica' && p.pd === x.p.pd && Math.abs(p.z - R[0].z) < 2)) out.push(tlacidlo('Pridať rezivá pod čiapky (' + R.length + ' ks)', 'data-reziva', () => S.zmen(M => { pridajReziva(M, V, x); })));
  return out;
}
// úkosy koncov v pôdoryse: 90° = kolmo na väzbu (prázdne); pri námetku a nárožnom prvku ich navrhne kreslenie
function castKoncov(x, uprav) {
  const f = Math.atan2(x.u[1], x.u[0]) * 180 / Math.PI, na = a => a == null ? null : Math.round((((a - f) % 180 + 180) % 180) * 10) / 10, riadok = (n, k) => { const e = pole(n, null, '°', v => uprav((M, P) => P.forEach(p => { if (v == null || Math.abs(v - 90) < 0.05) delete p[k]; else p[k] = Math.round((((v + f) % 180 + 180) % 180) * 1000) / 1000; })), {prazdne: true, min: 5, max: 175, placeholder: '90'}), v = na(x.p[k]); if (v != null) e.querySelector('input').value = String(v).replace('.', ','); e.querySelector('input').dataset.ukos = k; return dole(e, x.p.ra == null && x.p.rb == null ? 'viac' : 'uprava'); };
  return [riadok('Úkos na začiatku', 'ra'), riadok('Úkos na konci', 'rb')];
}
// štítový väzník pod rebríkom: horný pás o výšku rebríka nižšie, ostatné väzníky ostanú
function castStitu(S, x) {
  const m = S.p.model, D = drevaModelu(m.prvky, m.typy, m.podlazia), C = cislaModelu(D), V = D.filter(v => v.p.typ === 'vaznik' && v.tvar && predpona(v.typ.id) === 'V' && !v.typ.reb && Math.abs(v.u[0] * x.u[1] - v.u[1] * x.u[0]) < 0.01 && Math.abs((x.p.a[0] - v.p.a[0]) * v.n[0] + (x.p.a[1] - v.p.a[1]) * v.n[1]) < x.p.w / 2 - v.sirka); if (!V.length) return [];
  return [tlacidlo('Znížiť štítový väzník pod rebrík (−' + mm(x.typ.v) + ')', 'data-stit', () => S.zmen(M => typNaZmenu(M, C, V.map(v => v.p.id), V.map(v => v.typ)).forEach(t => { t.reb = x.typ.v; })))];
}

// rozostup radu: číslo, alebo zoznam polí „1000 5x840 1000“ (posledné sa opakuje)
const ZVYSOK = [['koniec', 'Na konci', 'posledné pole kratšie'], ['stred', 'V strede', 'rovnaké polia od oboch krajov'], ['rovno', 'Rovno', 'rovnaké polia, najviac po rozostupe']];
const poleRozostupu = (hodnota, uloz, popis = 'Rozostup') => Object.assign(poleTextu(popis, pisRozostup(hodnota), t => { const v = citajRozostup(t); return v != null && [].concat(v).every(x => x >= 50) ? (uloz(v), true) : false; }), {title: 'číslo, alebo polia za sebou: 1000 5x840 1000'});

export function nastrojKrovu({S, K, Z}, druh) {
  const m = S.p.model, o = K.moznosti[druh], n = fn => K.nastav(M => fn(M[druh])), daj = k => v => n(x => { x[k] = v; });
  const typ = typTu(m, druh, o, Z.podlazie().id), pred = predpona(typ.id), P = PODDRUHY[druh], V = drevaModelu(m.prvky, m.typy, m.podlazia), C = cislaModelu(V);
  const nadpis = h('div', {trieda: 'rp-h'}, h('b', {}, NAZOV[druh][0])), druhy = P.length > 1 ? dole(seg('Druh', pred, P, v => n(x => { x.pred = v; x.tid = null; }), 'data-poddruh'), 'druh') : null;
  // rozmery kusa, ktorý sa ešte len nakreslí: podľa niektorého nakresleného, alebo vlastné (kam = kde si nástroj pamätá typ, bez = typ, ktorý sa neponúka)
  function novyKus(t, kam, bez = null) {
    const nazov = nazovDruhu(pred), zena = /[aá]$/.test(nazov.split(' ')[0]), G = new Map(); for (const x of V) if (x.p.typ === druh && predpona(x.p.tid) === pred && x.typ.id !== bez) { const k = obsahTypu(x.typ); (G.get(k) || G.set(k, {id: x.typ.id, Z: new Set()}).get(k)).Z.add(znackaVazby(x)); }
    const ako = G.get(obsahTypu(t)), zmen = fn => { let id; zmenaTypov(S, M => { const q = typNovych(M, C, t); id = q.id; return [q]; })(fn); n(x => { x[kam] = id; }); };
    return [cast((zena ? 'Nová ' : 'Nový ') + nazov[0].toLowerCase() + nazov.slice(1)), G.size ? ponukaZnaciek(zena ? 'Rovnaká ako' : 'Rovnaký ako', [...G.values()].map(g => [g.id, znacky(g.Z)]), ako ? ako.id : null, 'vlastné', daj(kam)) : null, ...castTypu([t], zmen)];
  }
  const N = PO_HRANE.has(pred) ? null : akoNaposledy(m, K.moznosti, druh), naposledy = N ? [tlacidlo('Ako naposledy' + (N.text ? ' (' + N.text + ')' : ''), 'data-naposledy', () => { S.zmen(N.typy); K.nastav(N.nastav); })] : [];
  if (druh === 'panel' || PO_HRANE.has(pred) && typ.zarez > 0) return [nadpis, druhy, ...novyKus(typ, 'tid')];      // kladú sa po jednom klikom
  const plne = druh === 'krov' && pred === 'K' && o.rad ? radPlnych({S, K}, typ, o) : {riadky: [], typ}, T1 = plne.typ;
  // Rad je voľba: bez nej sú dva kliky jeden kus; na nároží a v úžľabí rad nie je
  const jeRad = o.rad && !PO_JEDNOM.has(pred), kraj = PO_JEDNOM.has(pred) ? null : riadokKraja(o.kraj, n), rozNa = (p, popis) => poleRozostupu(rozTu(o, p), v => n(x => { x.rozy = {...x.rozy, [p]: v}; }), popis), rad = PO_JEDNOM.has(pred) ? [] : [cast('Rad', {zap: !!o.rad, zmen: daj('rad')})]; if (jeRad) rad.push(
    druh === 'vaznica' ? pole('Rozostup', o.roz, 'mm', daj('roz'), {prazdne: true, min: 50, placeholder: 'len 2 krajné'}) : rozNa(pred), o.zvysok && !Array.isArray(rozTu(o, pred)) ? seg('Zvyšok', o.zvysok, ZVYSOK, daj('zvysok'), 'data-zvysok') : null, o.roz && (!o.zvysok || o.zvysok === 'koniec' || Array.isArray(rozTu(o, pred))) ? prepinac('Aj na konci radu', o.koniec, daj('koniec')) : null, ...plne.riadky);
  // miesta medzi susedmi, ktoré sa len ukážu (24. 12. používateľ: „rozdeľ na časti tak, aby si dodržal raster max 1000 mm.. ale nech to viem nastaviť“)
  const {rovno} = K.pomocky, dajRovno = z => K.nastav((_, P) => { P.rovno = {...P.rovno, ...z}; }), rovnomerne = PO_JEDNOM.has(pred) ? [] : [cast('Rovnomerne', {zap: rovno.on, zmen: on => dajRovno({on})}), rovno.on ? pole('Najviac po', rovno.po, 'mm', po => dajRovno({po}), {min: 100}) : null];
  return [nadpis, druhy, kraj, ...upravy(naposledy, pred === 'K' ? castOsadenia(S, typ, Z.podlazie().id) : [], rad, rovnomerne), ...(T1 === typ ? novyKus(typ, 'tid') : novyKus(T1, 'tidP', typ.id))];
}

// na ktorej strane v pôdoryse je koniec prvku
const strana = (p, k) => { const [x, y] = odcitaj(p[k], p[k === 'a' ? 'b' : 'a']); return Math.abs(x) > Math.abs(y) ? x < 0 ? 'vľavo' : 'vpravo' : y > 0 ? 'hore' : 'dole'; };

// dosky OSB na boku väzníka (štít): strany podľa pôdorysu
function castOplasteniaVaznika(W, jeden, kazdy) {
  const rovnobezne = W.every(p => Math.abs((p.b[0] - p.a[0]) * (W[0].b[1] - W[0].a[1]) - (p.b[1] - p.a[1]) * (W[0].b[0] - W[0].a[0])) < 1 && (p.b[0] - p.a[0]) * (W[0].b[0] - W[0].a[0]) + (p.b[1] - p.a[1]) * (W[0].b[1] - W[0].a[1]) > 0), n = [-(W[0].b[1] - W[0].a[1]), W[0].b[0] - W[0].a[0]], [l, p] = !rovnobezne ? ['Ľavá strana', 'Pravá strana'] : Math.abs(n[0]) > Math.abs(n[1]) ? (n[0] < 0 ? ['Vľavo', 'Vpravo'] : ['Vpravo', 'Vľavo']) : n[1] > 0 ? ['Hore', 'Dole'] : ['Dole', 'Hore'];
  const op = k => { const v = spolocne(W, q => JSON.stringify(q.op && q.op[k] || null)); return v === null ? 'rozne' : JSON.parse(v); }; return castOplastenia([['l', l, op('l')], ['p', p, op('p')]], {vyska: jeden ? Math.max(...jeden.tvar.H.map(q => q[1])) - jeden.tvar.z0 : 0, zmen: (k, v) => kazdy(q => { const o = {...q.op}; if (v) o[k] = v; else delete o[k]; if (Object.keys(o).length) q.op = o; else delete q.op; })});
}
// presah väzníka od stien: rovnaký na oboch koncoch je jedno číslo; prepísaný patrí len týmto kusom, prázdne = podľa strechy
function riadokPresahu(W, V, kazdy) {
  const je = (x, i) => x.tvar && x.tvar.presah && !x.tvar.vnutorny[i] && x.tvar.presah.h[i] > 1, konce = ['a', 'b'].filter((k, i) => V.some(x => je(x, i)) || W.some(p => p[PRESAH[k]] != null)); if (!konce.length) return null;
  const H = konce.map(k => { const i = k === 'b' ? 1 : 0; return spolocne(V, x => x.p[PRESAH[k]] != null ? x.p[PRESAH[k]] : je(x, i) ? Math.round(x.tvar.presah.h[i]) : null); }), daj = L => v => kazdy(p => L.forEach(k => { if (v == null) delete p[PRESAH[k]]; else p[PRESAH[k]] = v; })), o = {prazdne: true, min: -1e5, placeholder: 'rôzne'};
  return H.every(v => v === H[0]) ? pole('Presah', H[0], 'mm', daj(konce), o) : dvojica('Presah', konce.map((k, i) => ['presah ' + strana(W[0], k), H[i], daj([k]), o]));
}
// názov, značka a ktorý z rovnakých kusov to je – do nadpisu
export function znackaKrovu(m, p) { const V = drevaModelu(m.prvky, m.typy, m.podlazia), C = cislaModelu(V), L = rovnake(m, C, [p.id]), x = V.find(q => q.p.id === p.id); return [nazovDruhu(predpona(p.tid)) || NAZOV[p.typ][0], x && x.znacka || znackaPrvku(C, p), L.length > 1 ? L.indexOf(p.id) + 1 + ' z ' + L.length : null]; }
// celá značka: väzník delený na výšku má dva kusy, V1a a V1b
export function celaZnacka(m, p) { const x = drevaModelu(m.prvky, m.typy, m.podlazia).find(q => q.p.id === p.id), z = znackaKrovu(m, p)[1]; return x && x.tvar && x.tvar.ciapka && x.tvar.ciapka.H ? z + 'a, ' + z + 'b' : z; }
let lenTieto = '';      // výber (id kusov), pri ktorom sa menia len vybraté kusy; pri inom sa zasa menia všetky s rovnakou značkou
export function vyberKrovu({S, K, spolu, naRez}, W, zmiesane) {
  const m = S.p.model, druh = W[0].typ, ids = W.map(p => p.id), D = drevaModelu(m.prvky, m.typy, m.podlazia), V = D.filter(x => ids.includes(x.p.id)), C = cislaModelu(D), rovnakych = rovnake(m, C, ids), len = lenTieto === ids.join() && rovnakych.length > ids.length, jeden = V.length === 1 && V[0].tvar ? {...V[0], lenTento: len} : null;
  const uprav = fn => S.zmen(M => fn(M, M.prvky.filter(p => ids.includes(p.id)))), kazdy = fn => uprav((M, P) => P.forEach(p => fn(p, M))), [, n2] = NAZOV[druh], roz = rozostup(W);
  const pred = spolocne(W, p => predpona(p.tid)), out = [zmiesane ? cast(n2 + ' (' + W.length + ')') : null, ...[...new Set(V.map(x => x.chyba).filter(Boolean))].map(c => h('div', {trieda: 'rp-kol'}, c))];
  // dole: dĺžka, presah a úpravy
  if (jeden && miestaDreva(jeden)) { const u = uchopyKrovu(jeden.p, 0, jeden)[2], kus = P => JSON.stringify(P.find(p => p.id === jeden.p.id)); out.push(dole(pole('Dĺžka', u.dlzka, 'mm', v => { const P = navrhPrvkuKrovu(m.prvky, u, u.bod, v, m); if (kus(P) === kus(m.prvky)) return false; S.zmen(M => { M.prvky = P; }); }, {min: 100}))); }      // koniec má miesto, od ktorého sa nepohne (podpera, odkvap): pole sa vráti na skutočnú dĺžku
  if (druh === 'vaznik') out.push(dole(riadokPresahu(W, V, kazdy)));
  if (jeden && maRez(jeden.p)) out.push(dole(tlacidlo('Upraviť v reze', 'data-do-rezu', () => naRez(jeden.p.id), ikonaNastroja('vaznik', 18))));
  if (druh === 'vaznik' && V.some(x => !x.orez && ukonceny(m, x.p))) out.push(dole(tlacidlo('Ukončiť na nosnom väzníku', 'data-ukoncit', () => kazdy((p, M) => { const r = ukonceny(M, p); if (r) for (const k of ['a', 'b', 'ra', 'rb']) if (r[k] == null) delete p[k]; else p[k] = r[k]; }))));
  if (pred === 'V') { const KP = V.flatMap(x => kratkePomurnice(m, x)); if (KP.length) out.push(dole(tlacidlo('Predĺžiť pomúrnice po väzník', 'data-predlz-pom', () => S.zmen(M => predlzPom(M, KP))))); }
  if (jeden && (druh === 'vaznik' || druh === 'krov')) out.push(...castKoncov(jeden, uprav));
  if (jeden && pred === 'GL') out.push(...upravy(castStitu(S, jeden)));
  if (druh === 'vaznica') {
    out.push(dole(pole('Vrch nad stenou', spolocne(W, p => p.z), 'mm', v => kazdy(p => { p.z = v; }), {min: -1e5})));
    const H = W.map(p => hreben(m.prvky, m.typy, m.podlazia, p)), D = W.map(p => dosadnutie(m.prvky, m.typy, m.podlazia, p));
    if (H.every(x => x != null)) out.push(dole(pole('Od hrebeňa', spolocne(H, x => Math.round(Math.abs(x))), 'mm', v => kazdy((p, M) => { const x = V.find(q => q.p.id === p.id), s = hreben(M.prvky, M.typy, M.podlazia, p), d = s - (Math.sign(s) || 1) * v, r = q => plus(q, x.n, d).map(Math.round); p.a = r(p.a); p.b = r(p.b); }), {min: 0})));
    const [presah, okraj] = konceVaznice(S, W); if (presah) out.push(dole(presah));
    if (D.some((z, i) => z != null && Math.abs(z - W[i].z) > 1)) out.push(dole(tlacidlo('Dosadnúť pod krokvy' + (jeden ? ' (' + mm(W[0].z) + ' → ' + mm(D[0]) + ')' : ''), 'data-dosadnut', () => kazdy((p, M) => { const z = dosadnutie(M.prvky, M.typy, M.podlazia, p); if (z != null) p.z = z; }))));
    if (okraj) out.push(dole(okraj));
  }
  // námetková krokva: po posune sa konce dajú znova dotiahnuť po nárožie, úžľabie alebo hrebeň
  const namet = pred === 'KR' && W.every(p => (m.typy.find(t => t.id === p.tid) || {}).zarez > 0); if (namet) { const N = plochyNad(m), D = W.map(p => { const F = N(p), q = F && dotiahni(F, p.a, p.b); return q && Math.max(dlzka(odcitaj(q.a, p.a)), dlzka(odcitaj(q.b, p.b))) > 1 ? q : null; }); if (D.some(Boolean)) out.push(dole(tlacidlo('Dotiahnuť po hranu strechy', 'data-dotiahnut', () => uprav((M, P) => P.forEach(p => { const q = D[W.findIndex(w => w.id === p.id)]; if (q) { p.a = q.a; p.b = q.b; } }))))); }
  if (pred === 'K' && V.some(x => x.tvar && x.tvar.zarez != null && Math.abs(x.tvar.zarez - x.typ.zarez) > 1)) out.push(...upravy(castOsadenia(S, typKrovu(m.typy, W[0].tid), W[0].pd)));
  if (pred === 'UK' && W.some(p => medziVaznikmi(m, p))) out.push(dole(tlacidlo('Rozdeliť medzi väzníky', 'data-rozdel-uzlabnu', () => { let N = []; S.zmen(M => { N = ids.flatMap(id => { const L = rozdelUzlabnu(M, id); return L.length ? L : [id]; }); }); K.vyber(N); })));
  if (roz !== undefined) out.push(dole(poleRozostupu(roz == null ? medzery(W) : roz, v => uprav((M, P) => posunKusy(M, P, () => novyRozostup(P, v))))));
  if (roz !== undefined && W.length > 2 && W.every(p => predpona(p.tid) === 'K')) out.push(...upravy(plneVybrate(S, W)));
  if (rovnakych.length > ids.length) out.push(dole(tlacidlo('Vybrať všetky · ' + rovnakych.length, 'data-vsetky', () => K.vyber(rovnakych), znak('prvky', 18))));
  // vpravo: rezivo, opláštenie, výkaz
  if (pred) out.push(...castZnacky()); if (druh === 'vaznik') out.push(...castOplasteniaVaznika(W, jeden, kazdy));
  return [...out, cast('Výkaz'), jeden ? hodnota(druh === 'vaznica' ? 'Dĺžka' : 'Dĺžka × výška', mm(jeden.tvar.S[1] - jeden.tvar.S[0]) + (druh === 'vaznica' ? '' : ' × ' + mm((jeden.tvar.vrch || Math.max(...jeden.tvar.H.map(q => q[1]))) - (jeden.tvar.zU == null ? jeden.tvar.z0 : jeden.tvar.zU)))) : null, hodnota('Rezivo', objemDreva(V.flatMap(x => x.dreva || [])).toLocaleString('sk-SK', {minimumFractionDigits: 3, maximumFractionDigits: 3}) + ' m³')].filter(Boolean);
  // rozmery: menia sa všetkým kusom s rovnakou značkou, alebo len vybratým; ostatné kusy sa nepohnú
  function castZnacky() {
    const menia = len ? ids : rovnakych, Z = new Set(W.map(p => znackaPrvku(C, p))), kto = Z.size > 1 ? 'rovnaké' : [...Z][0], T = [...new Map(V.map(x => [x.typ.id, x.typ])).values()], zmen = zmenaTypov(S, M => typNaZmenu(M, C, menia, T)), zmenKusy = fn => drzane(S, M => M.prvky.forEach(p => { if (menia.includes(p.id)) fn(p, M); }));
    const R = [cast('Rezivo')], viacKusov = rovnakych.length > ids.length;
    menia.forEach(id => spolu.add(id)); if (viacKusov) R.push(seg('', len ? 'len' : 'vsetky', [['vsetky', 'Všetky ' + kto, 'všetky kusy s rovnakou značkou'], ['len', ids.length > 1 ? 'Len vybraté' : 'Len tento', 'ostatné rovnaké ostanú, ako sú']], v => { lenTieto = v === 'len' ? ids.join() : ''; K.vyber(ids); }, 'data-rozsah-zmeny'));
    if (jeden && druh === 'vaznik') R.push(...castPrepravy(S, jeden)); if (jeden && pred === 'V' && !viac && rozneSteny(jeden)) R.push(...castSchodu(jeden.typ, zmen, false));
    if (pred === 'N' || pred === 'PN') R.push(pole('Horný pás za väzník', spolocne(W, p => p.za == null ? null : p.za), 'mm', v => zmenKusy(p => { if (v == null) delete p.za; else p.za = v; }), {prazdne: true, min: 0, placeholder: mm(spolocne(T, t => t.za) || 0)}));      // kus ho má podľa miesta, kde stojí (prázdne = podľa rozmerov)
    R.push(...castTypu(T, zmen, null, ['za', 'vrstvy']));
    if (druh === 'vaznik') { const T = p => m.typy.find(t => t.id === p.tid), v = spolocne(W, p => vrstvy(T(p), p)); if (viac || v !== 1) R.push(seg('Vrstvy', v, VRSTVY, n => S.zmen(M => drzStyky(M, () => { for (const p of M.prvky) if (ids.includes(p.id)) { if (n === vrstvy(M.typy.find(t => t.id === p.tid))) delete p.vr; else p.vr = n; } })), 'data-vrstvy')); }
    const ine = new Set(m.prvky.filter(p => p.typ === druh && predpona(p.tid) === pred).map(p => znackaPrvku(C, p)).filter(z => !Z.has(z))); if (ine.size) R.push(ponukaZnaciek('Zmeniť na', podlaCisla(ine).map(z => [z, z]), null, '–', z => { const {tid} = m.prvky.find(p => p.typ === druh && znackaPrvku(C, p) === z); zmenKusy(p => { p.tid = tid; }); }));
    return R;
  }
}
