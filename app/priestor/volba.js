// Čo je na skúšobnej stránke práve zvolené: časť kruhu, nástroj, jeho druh, rozmer a miesto držania, podlažie, otvorený panel a pohľad. Jediné miesto, kde sa to mení; obal (obal/obal.js) si odtiaľto berie, čo má ukázať a čo sa po kliknutí stane. Druhy a rozmery sú v nastroje.js.
//   Každý nástroj si pamätá svoj druh, každý materiál svoj naposledy zvolený druh a každý druh svoj rozmer. V priestore zatiaľ nič nie je, preto panely hovoria, že sú prázdne – nič sa nepredstiera.
// Vlastník: tento súbor; zvonka volba({naSiet(on), naVzhlad(), naCele()}) → V (všetko, čo žiada obal, a navyše pohlad, zavriVlavo(), spat() – Esc).
import {h, vymen} from '../spolocne/ui.js';
import {znak} from '../obal/ikony.js';
import {nadpisPanela} from '../obal/panely.js';
import {CASTI, KRESBA, UPRAVY, NASTROJE, DRUHY, KROKY, KRATKO, RAMY, MIERA, RADA} from './nastroje.js';
import {ciaraSvg, srafaSvg} from '../zakazka/vzorkovnik.js';
import {obrazokMiery} from '../zakazka/obrazokMiery.js';

const POHLADY = [['3d', '3D'], ['2d', '2D'], ['vykres', 'Report']], POMOCKY = [['chyt', 'Chytanie'], ['orto', 'Rovno'], ['uhol', 'Po 30°'], ['zdom', 'Dĺžka pri kurzore']], IKONY = {zaklady: 'zaklady', stavba: 'stavba', strecha: 'strechaCast', spoje: 'spoje'};
const VLAVO = {domov: ['Domov', 'Zatiaľ prázdne.'], oznamenia: ['Oznámenia', 'Nič nové.'], prehlad: ['Prehľad', 'Zatiaľ nič nakreslené.'], spravy: ['Poznámky']}, VPRAVO = {prvok: ['Nastavenia prvku', 'Nič nie je vybraté.'], podlazie: ['Podlažia'], hladiny: ['Hladiny', 'Zatiaľ prázdne.'], kontrola: ['Kontrola', 'Nie je čo kontrolovať.'], sklad: ['Sklad', 'Zatiaľ prázdny.'], nastavenia: ['Nastavenia', 'Zatiaľ prázdne.']};
const castNastroja = k => Object.keys(CASTI).find(c => CASTI[c].skupiny.flat().some(q => q.k === k)), holy = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), cislo = x => parseFloat(x.replace(/[^\d,]/g, '').replace(',', '.')), metre = mm => (mm < 0 ? '−' : '+') + (Math.abs(mm) / 1000).toFixed(3).replace('.', ',');
// obrázok v kruhu: rozmery sú tu len slová, preto sa berú čísla z nich; m = zvolené miesto držania
const OBRAZOK = {stena: ([w = 300]) => ({d: 'pas', w, srafa: 'tehla'}), okno: ([w, h], m) => ({d: 'okno', w, h, p: m, kr: 1}), dvere: ([w], m) => ({d: 'dvere', w, ruka: m, kr: 1}), ...Object.fromEntries(['stlp', 'patka', 'komin', 'nosnik', 'otvorStropu', 'zaklad', 'veniec'].map(k => [k, ([a = 200, b = 0], m) => ({d: 'prierez', a, b: b > 20 ? b : a, bod: Number.isInteger(m)})])), ...Object.fromEntries(['vaznik', 'krov', 'vaznica'].map(k => [k, () => ({d: 'rad', rad: false})]))};

export function volba({naSiet, naVzhlad, naCele}) {
  const P = [], druh = {}, posledny = {}, rozmer = {}, miesto = {}, vlastne = {}, poznamky = [], pom = {chyt: true, orto: true, uhol: false, zdom: false}, zmena = () => P.forEach(f => f());
  let cast = 'stavba', stlpec = true, nastroj = null, siet = true, L = [{id: 'S', n: 'Strecha', cast: 'strecha'}, {id: 'p1', n: '1.NP', cast: 'stavba', z: 0, h: 2800}, {id: 'Z', n: 'Základy', cast: 'zaklady', teren: 300, mraz: 800}], podlazie = 'p1', otvorene = {vlavo: null, vpravo: null}, cislovanie = 1, pohlad = '3d';
  // ── zvolený druh, rozmer a miesto držania
  const druhy = () => DRUHY[nastroj] || [], akt = () => druh[nastroj] || 0, coJe = () => druhy()[akt()] || {r: null, a: 0, p: null}, kroky = () => KROKY[nastroj] || [['', druhy().map((_, i) => i)]], krok = () => kroky().findIndex(q => q[1].includes(akt())), kluc = () => nastroj + akt(), rozmery = () => coJe().r && (vlastne[kluc()] || coJe().r), mam = () => rozmer[kluc()] ?? coJe().a;
  const zvolDruh = (i, typ = null) => { (posledny[nastroj] ||= {}); druh[nastroj] = i; posledny[nastroj][krok()] = i; if (typ != null) rozmer[kluc()] = typ; zmena(); }, zvolKrok = j => { if (j !== krok()) druh[nastroj] = (posledny[nastroj] || {})[j] ?? kroky()[j][1][0]; zmena(); };
  function vlastny(t) { const R = [...rozmery()]; if (!R.includes(t)) { const j = R.findIndex(x => cislo(x) > cislo(t)); R.splice(j < 0 ? R.length : j, 0, t); vlastne[kluc()] = R; } rozmer[kluc()] = R.indexOf(t); zmena(); }
  const zapni = k => { nastroj = k === nastroj ? null : k; zmena(); }, otvor = (kde, k) => { otvorene[kde] = otvorene[kde] === k ? null : k; zmena(); };
  // ── podlažia zhora nadol; zvolené podlažie a časť kruhu idú spolu
  const naPodlazie = id => { podlazie = id; cast = L.find(x => x.id === id).cast; zmena(); }, zvolCast = k => { const je = cast === k && stlpec; cast = k; stlpec = !je; if (k !== 'spoje' && L.find(x => x.id === podlazie).cast !== k) podlazie = L.find(x => x.cast === k).id; zmena(); };
  function pridaj() { const N = L.filter(x => x.z != null), p = N[0], id = 'p' + ++cislovanie; L.splice(L.indexOf(p), 0, {id, n: N.length + 1 + '.NP', cast: 'stavba', z: p.z + p.h, h: p.h}); naPodlazie(id); }
  const odober = id => { L = L.filter(x => x.id !== id); naPodlazie(L[1].id); };

  // ── panely
  function panelPodlazi() {
    const telo = h('div'), pole = (n, x, k) => h('label', {}, n, h('input', {value: x[k], 'aria-label': n, onkeydown: ev => { ev.stopPropagation(); if (ev.key === 'Enter') ev.target.blur(); }, onchange: ev => { const v = k === 'n' ? ev.target.value.trim() : Math.round(+ev.target.value.replace(',', '.')); if (k === 'n' ? v : Number.isFinite(v)) { if (k === 'h') for (const y of L) if (y.z > x.z) y.z += v - x.h; x[k] = v; } zmena(); }}));
    const kresli = () => vymen(telo, nadpisPanela('Podlažia'), L.map(x => [h('button', {type: 'button', trieda: 'rad', 'data-rad': x.id, 'aria-current': x.id === podlazie ? 'true' : null, onclick: () => naPodlazie(x.id)}, h('span', {}, x.n), x.z != null ? h('i', {}, metre(x.z)) : null),
      ...(x.id !== podlazie ? [] : x.z != null ? [pole('Názov', x, 'n'), pole('Podlaha', x, 'z'), pole('Výška stien', x, 'h'), L.filter(y => y.z != null).length > 1 ? h('button', {type: 'button', trieda: 'pridat', 'data-odober': '', onclick: () => odober(x.id)}, 'Zmazať podlažie') : null] : x.teren != null ? [pole('Terén pod podlahou', x, 'teren'), pole('Nezámrzná hĺbka', x, 'mraz')] : [])]), h('button', {type: 'button', trieda: 'pridat', 'data-pridaj': '', onclick: pridaj}, 'Pridať podlažie'));
    P.push(kresli); kresli(); return {prvok: telo, zrus() { P.splice(P.indexOf(kresli), 1); }};
  }
  function panelPoznamok() {
    const novaP = h('input', {placeholder: 'Nová poznámka', 'aria-label': 'Nová poznámka', autocomplete: 'off', maxlength: 120, onkeydown: ev => { ev.stopPropagation(); if (ev.key === 'Enter' && novaP.value.trim()) { poznamky.unshift(novaP.value.trim()); novaP.value = ''; zoznam(); } else if (ev.key === 'Escape') novaP.blur(); }}), listP = h('div');
    const zoznam = () => vymen(listP, poznamky.length ? poznamky.map((t, i) => h('div', {trieda: 'pozn'}, h('span', {}, t), h('button', {type: 'button', title: 'Zmazať poznámku', 'aria-label': 'Zmazať poznámku', onclick: () => { poznamky.splice(i, 1); zoznam(); }}, znak('zavri')))) : h('p', {}, 'Zatiaľ žiadna.')); zoznam(); return {prvok: [nadpisPanela('Poznámky'), novaP, listP]};
  }
  const OBSAH = {podlazie: panelPodlazi, spravy: panelPoznamok};

  // ── čo žiada obal
  const nast = q => ({k: q.k, ik: q.k, n: q.n, kratko: q.kratko, on: q.k === nastroj, klik: () => zapni(q.k)}), ikona = kde => ([k, n]) => ({k, n, on: otvorene[kde] === k, klik: () => otvor(kde, k)});
  return {naZmenu: f => { P.push(f); f(); }, get pohlad() { return pohlad; }, zavriVlavo() { if (!otvorene.vlavo) return false; otvorene.vlavo = null; zmena(); return true; },
    spat() { if (nastroj) { nastroj = null; zmena(); } else if (otvorene.vlavo) otvor('vlavo', otvorene.vlavo); else if (otvorene.vpravo) otvor('vpravo', otvorene.vpravo); },
    horna: () => ({menu: [], prikaz: true, vlavo: ['domov', 'oznamenia', 'prehlad', 'spravy'].map(k => ikona('vlavo')([k, VLAVO[k][0]])), vpravo: [{k: 'spat', n: 'Späť', vyp: true}, {k: 'dopredu', n: 'Dopredu', vyp: true}, ikona('vpravo')(['sklad', 'Sklad']), {k: 'mriezka', n: 'Mriežka', zap: siet, klik() { siet = !siet; naSiet(siet); zmena(); }}, {k: 'vzhlad', n: 'Tmavý / svetlý', klik: naVzhlad}, ikona('vpravo')(['nastavenia', 'Nastavenia'])]}),
    podlazia: () => ({n: 'Podlažia', L: L.map(x => ({k: x.id, n: x.n, z: x.z == null ? '' : metre(x.z), popis: x.n, on: x.id === podlazie, klik: () => naPodlazie(x.id), dvojklik: () => { if (otvorene.vpravo !== 'podlazie') otvor('vpravo', 'podlazie'); }, data: {'data-podlazie': x.n}}))}),
    casti: () => Object.entries(CASTI).map(([k, {n}]) => ({k, n, ik: IKONY[k], on: stlpec && cast === k, klik: () => zvolCast(k)})), stred: () => ({ik: nastroj, n: nastroj ? NASTROJE.find(q => q.k === nastroj).n + ' – klik ukončí kreslenie' : 'Výber', klik() { nastroj = null; zmena(); }}),
    stlpec: () => stlpec ? CASTI[cast].skupiny.map(S => S.map(nast)) : null, spodna: () => [KRESBA, UPRAVY].map(P => P.map(S => S.map(nast))),
    lista() {
      if (!nastroj) return null; const D = druhy(), R = rozmery(), ramy = (RAMY[nastroj] || {})[akt()], p = coJe().p, meno = i => nastroj === 'stlp' && i === 4 ? 'Hranatý' : KRATKO[D[i].n] || D[i].n;
      const typy = i => D[i].r.map((n, j) => ({k: 'typ' + j, n, kratko: n, on: akt() === i && mam() === j, klik: () => zvolDruh(i, j)})), jeden = i => ({k: String(i), n: D[i].n, kratko: meno(i), on: i === akt(), klik: () => zvolDruh(i), ...(D[i].vzor ? {obrazok: () => nastroj === 'srafa' ? srafaSvg(D[i].vzor, 32, 24) : ciaraSvg(D[i].vzor, 32, 20)} : {})});
      return {n: NASTROJE.find(q => q.k === nastroj).n, rada: RADA[nastroj], kroky: D.length > 1 ? kroky().map(([n, I], j) => ({n, on: j === krok(), klik: () => zvolKrok(j), druhy: nastroj === 'stena' && I[0] === 4 ? typy(4) : I.map(jeden)})) : [], typ: ramy && ramy[mam()], miera: R && !ramy ? {n: MIERA[nastroj] || 'hrúbka', H: R, i: mam(), naHodnotu(i) { rozmer[kluc()] = i; }, naVlastnu: vlastny} : null, obr: OBRAZOK[nastroj] ? OBRAZOK[nastroj]((R && !ramy ? R[mam()] : '').split('×').map(cislo).filter(Number.isFinite), miesto[nastroj] ?? (p && p.akt)) : null, kresli: obrazokMiery, drz: p && {typ: p.typ, L: p.L, akt: miesto[nastroj] ?? p.akt, daj(v) { miesto[nastroj] = v; zmena(); }}};
    },
    pomocky: () => nastroj ? POMOCKY.map(([k, n]) => ({k, n, zap: pom[k], klik() { pom[k] = !pom[k]; zmena(); }})) : null,
    kraj: () => [['prvok', 'podlazie', 'hladiny', 'kontrola'].map(k => ({k, n: VPRAVO[k][0], zap: otvorene.vpravo === k, klik: () => otvor('vpravo', k)})), [{k: 'len', n: 'Len toto podlažie', vyp: true}, {k: 'cely', n: 'Celý dom', klik: naCele}]],
    panel(kde) { const k = otvorene[kde], q = k && (kde === 'vlavo' ? VLAVO : VPRAVO)[k]; return q ? {k, n: q[0], daj: OBSAH[k] || (() => ({prvok: [nadpisPanela(q[0]), h('p', {}, q[1])]}))} : null; },
    pohlady: () => POHLADY.map(([k, n]) => ({k, n, on: k === pohlad, klik() { pohlad = k; zmena(); }})),
    // príkaz: nájde nástroj, druh (tehla = stena z tehly) aj pohľad, bez dĺžňov a mäkčeňov
    najdi(t) {
      const hl = holy(t.trim()), O = []; if (!hl) return O; const pozri = (n, x, v = 0) => { const m = holy(n), a = m.startsWith(hl) ? 0 : m.split(/[ ,]+/).some(w => w.startsWith(hl)) ? 1 : 9; if (a < 9 && !O.some(o => o.n === n)) O.push({n, ...x, a: a + v}); };
      const urob = (k, i = null) => () => { const c = castNastroja(k); if (c) { cast = c; stlpec = true; if (c !== 'spoje' && L.find(x => x.id === podlazie).cast !== c) podlazie = L.find(x => x.cast === c).id; } otvorene.vlavo = null; nastroj = k; if (i != null) zvolDruh(i); else zmena(); };
      for (const [k, n] of POHLADY) pozri(n, {klik() { pohlad = k; zmena(); }}); for (const x of L) pozri(x.n, {klik: () => naPodlazie(x.id)});
      for (const q of NASTROJE) { pozri(q.n, {ik: q.k, klik: urob(q.k)}); const D = DRUHY[q.k] || []; if (D.length > 1) D.forEach((x, i) => pozri(`${q.n}, ${/^[A-ZŽ]{2}/.test(x.n) ? x.n : x.n.toLowerCase()}`, {ik: q.k, klik: urob(q.k, i)}, 0.5)); }
      return O.sort((a, b) => a.a - b.a).slice(0, 7);
    }};
}
