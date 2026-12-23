// Pravý panel: nastavenia práve používaného nástroja alebo vybratých prvkov. Bez nástroja a výberu je skrytý.
// Rozdelený na časti (21. 12. používateľ: „nie je to kategorizované… pomiešané nastavenie pomúrnice s nastavením steny“; voľby čo najkratšie):
//   nadpis (názov + značka), časti s malým nadpisom (Stena / Pomúrnica, Vzhľad / Tvar…), rozmery, ktoré patria k sebe, v jednom poli (300 × 2800).
//   Stena (nástroj): kreslí sa os / ľavý / pravý líc, hrúbka, výška (prázdne = podľa podlažia), pomúrnica; materiál, preklady, veniec, základ: pravyMurivo.js.
//   Stena (vybratá): čo ostane na mieste pri zmene hrúbky (os / ľavý / pravý líc), hrúbka, výška, pomúrnica; pri jednej stene dĺžka a posun líca o vzdialenosť (rohy idú s ňou).
//   Pomúrnica (vybratá samostatne): šírka, výška; pri jednom kuse posun, predĺženie začiatku / konca, rozdelenie, naviazanie späť na stenu.
//   Kresba (čiara, obdĺžnik, kruh, oblúk, šrafa, kóty, texty…): hrúbka, farba, typ čiary, mierka typu; výška písma, vzor šrafy; pri jednej dĺžka / polomer / text / smer kóty / výška.
//   Drevená stena: pravyStena.js, okno a dvere: app/prvky/otvor.js. Krov (väzník, väzba, väznica): pravyKrov.js. Ďalšie druhy (stĺp…): app/prvky/.
//   Strešná rovina: sklon, presah, odkvap: čo na stene leží (krokva, HP, SP), skutočný rez okrajom a výška; presahy strán sú na ploche – presahy.js (hrany nie – tie cez plochu). Plocha strechy: druh (ikony), sklon, výška polvalby, bod do stredu jej hrany.
// Hodnoty sa zapisujú po Enter alebo odchode z poľa; pri viacerých prvkoch s rôznou hodnotou je pole prázdne („rôzne“).
// Vlastník: tento súbor; zvonka pravyPanel({stav, kreslenie, zobrazenie, spoje, naRez(id), naSkladbu(id) (skladba na karte Projekt)}) → {prvok}.
import {h, s} from '../spolocne/ui.js';
import {POMURNICE} from '../projekt/model.js';
import {odcitaj, jednotkovy, kolmy, dlzka, skalar} from '../model/rovina.js';
import {spojSteny} from '../model/ciaraPrvku.js';
import {posunKoniec, posunRovnobezne, zmenHrubku, zmenLic} from '../model/upravy.js';
import {telesaStien} from '../model/steny.js';
import {UI, NASTROJE_PRVKOV} from '../prvky/prvky.js';
import {jePom, rozlozId, idPom, prevezmi, posunKus, koniecKus, rozdel, naviaz, rozmerPom} from '../model/pomurnica.js';
import {JE_KROV} from '../model/dreva.js';
import {pridajBod} from './uchopyStrechy.js';
import {jePlocha, rozlozPlochu, POLVALBA, presahHrany, nastavPresah} from '../model/strecha.js';
import {jeKresba, dlzkaKresby, jeUzavreta, nazovCiary} from '../model/kresba.js';
import {odstup, upravKotu, zmenSmer} from '../model/koty.js';
import {mmT, pole, dvojica, prepinac, seg, cast, nadpis, spolocne} from './polia.js';
import {rolaSteny} from '../model/rolaSteny.js';
import {stylKresby} from './stylKresby.js';
import {nastrojKrovu, vyberKrovu, castPomurnic} from './pravyKrov.js';
import {nastrojDrevenej, vyberDrevenych, vyberTypuSteny} from './pravyStena.js';
import {riadkyMuriva, radyMuriva, pevnostMuriva, castVenca, castZakladu} from './pravyMurivo.js';
import {riadokSkladby} from './ponukaSkladieb.js';
import {jeDrevena, typSteny} from '../model/typSteny.js';
import {znackaSteny, zmenTyp, novyTyp} from '../model/drevostena.js';
import {jeOtvor, najdiOtvor, rozlozOtvor} from '../model/otvory.js';
import {vyberOtvorov, nazovOtvoru} from '../prvky/otvor.js';
import {panelMiesta} from '../spoje/panel.js';
import {ULOZENIA, vyskaOdkvapu, nazovOdkvapu, nastavVysku, jeAutomaticka, upravStrechu, drzOdkvap, osadStrechu, novaStrecha, vyskaStrany, nastavVyskuStrany, osadStranu, stranaOsadena} from '../model/odkvap.js';
import {obrazokOdkvapu} from './obrazokOdkvapu.js';
import {vsetkyNastroje} from './nastroje.js';
const ikonaHrany = d => s('svg', {viewBox: '0 0 16 12', width: 16, height: 12, 'aria-hidden': 'true'}, s('path', {d: {sklon: 'M1 11 8 2l7 9', stit: 'M3 11V2h10v9', polvalba: 'M1 11l3-5h8l3 5M4 6V2h8v4'}[d], fill: 'none', stroke: 'currentColor', 'stroke-width': 1.5, 'stroke-linejoin': 'round'}));
// ako sa kreslia steny: po bodoch za sebou, alebo celý obdĺžnik dvoma rohmi (23. 12. používateľ: „rýchle kreslenie prvkov“)
const ikonaTvaru = d => s('svg', {viewBox: '0 0 16 12', width: 16, height: 12, 'aria-hidden': 'true'}, s('path', {d, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.5, 'stroke-linejoin': 'round'}));
const TVARY_STIEN = [['retaz', ikonaTvaru('M1 10 6 3h9'), 'Po bodoch'], ['obdlznik', ikonaTvaru('M2 2h12v8H2z'), 'Obdĺžnik – dva protiľahlé rohy; šírka, Tab, výška']];
const DRUHY_HRAN = [['sklon', ikonaHrany('sklon'), 'Sklon'], ['stit', ikonaHrany('stit'), 'Štít'], ['polvalba', ikonaHrany('polvalba'), 'Polvalba']];

export function pravyPanel({stav: S, kreslenie: K, zobrazenie: Z, spoje: SP, naRez, naSkladbu}) {
  const prvok = h('aside', {trieda: 'rp', hidden: true});
  ['pointerdown', 'wheel'].forEach(t => prvok.addEventListener(t, ev => ev.stopPropagation(), {passive: true}));

  // prepínač s ikonami (čiara steny, druh hrany) je v stĺpci hodnôt; s textom cez celú šírku
  // čiara steny: tri malé ikony (os / ľavý líc / pravý líc), názov v bubline
  const ikonaRef = r => s('svg', {viewBox: '0 0 18 12', width: 18, height: 12, 'aria-hidden': 'true'}, s('rect', {x: 1, y: 2, width: 16, height: 8, fill: 'none', stroke: 'currentColor', 'stroke-opacity': 0.45}), s('line', {x1: 1, x2: 17, y1: {os: 6, l: 2, p: 10}[r], y2: {os: 6, l: 2, p: 10}[r], stroke: 'currentColor', 'stroke-width': 1.8}));
  const REF = [['os', ikonaRef('os'), 'Os'], ['l', ikonaRef('l'), 'Ľavý líc'], ['p', ikonaRef('p'), 'Pravý líc']];

  // pomúrnica: predvoľby (Väzníky, Klasika) alebo vlastná, rozmer šírka × výška
  function castPom(zap, rozmer, zapni, nastav) {
    const out = [cast('Pomúrnica', {zap, zmen: zapni})];
    if (!zap) return out;
    const k = rozmer ? (POMURNICE.find(([, , r]) => r.s === rozmer.s && r.v === rozmer.v) || ['vlastna'])[0] : null;
    out.push(h('div', {trieda: 'rp-seg rp-seg-cela'}, [...POMURNICE.map(([kl, nazov]) => [kl, nazov]), ['vlastna', 'Vlastná']].map(([kl, n]) => h('button', {type: 'button', trieda: k === kl ? 'on' : '', 'data-pom': kl, onclick: () => { const r = (POMURNICE.find(q => q[0] === kl) || [])[2]; if (r) nastav(r.s, r.v); }}, n))),
      dvojica('Šírka × výška', [['šírka pomúrnice', rozmer && rozmer.s, v => nastav(v, null)], ['výška pomúrnice', rozmer && rozmer.v, v => nastav(null, v)]]));
    return out;
  }
  function nastrojStena() { const o = K.moznosti.stena, n = fn => K.nastav(M => fn(M.stena));
    return [nadpis('Murovaná stena'), cast('Stena'), seg('Tvar', o.tvar, TVARY_STIEN, v => { K.prerus(); n(x => { x.tvar = v; }); }, 'data-tvar'), seg('Kreslí sa', o.ref, REF, v => n(x => { x.ref = v; })), ...riadkyMuriva(o, {mat: v => n(x => { x.mat = v; }), t: v => n(x => { x.t = v; }), pk: v => n(x => { x.pk = v; })}),
      dvojica('Hrúbka × výška', [['hrúbka', o.t, v => n(x => { x.t = v; })], ['výška', o.v, v => n(x => { x.v = v; }), {prazdne: true, placeholder: String(Z.podlazie().h)}]]),
      ...castPom(o.pom, {s: o.ps, v: o.pv}, z => n(x => { x.pom = z; }), (sv, vv) => n(x => { if (sv) x.ps = sv; if (vv) x.pv = vv; }))]; }
  function nastrojStrecha() { const o = K.moznosti.strecha, n = fn => K.nastav(M => fn(M.strecha));
    return [nadpis('Strešná rovina'), cast('Strecha'), pole('Sklon', o.u, '°', v => n(x => { x.u = v; }), {max: 89}), pole('Presah', o.presah, 'mm', v => n(x => { x.presah = v; }), {min: 0}),
      ...castOdkvapu(novaStrecha(S.p.model, o, {pd: Z.podlazie().id}), o.vyska == null, k => n(x => { x.uloz = k; x.vyska = null; }), v => n(x => { x.vyska = v; })), ...(o.uloz === 'krokva' ? castPomurnic(S, Z.podlazie().id) : [])]; }
  // odkvap: tri uloženia ako malé rezy, pod nimi rez so skutočnými výškami a číslo; po zadanej výške vráti presné uloženie tlačidlo
  function castOdkvapu(r, auto, uloz, vyska) { const m = S.p.model, v = vyskaOdkvapu(m, r);
    return [cast('Odkvap'), h('div', {trieda: 'rp-ulozenia'}, ULOZENIA.map(([k, nazov, popis]) => h('button', {type: 'button', 'data-uloz': k, trieda: r.uloz === k ? 'on' : '', title: popis, onclick: () => uloz(k)}, obrazokOdkvapu(m, novaStrecha(m, {u: 35, presah: 500, uloz: k, vyska: null}, {pd: r.pd}), {sirka: 76, vyska: 44}), nazov))),
      r.uloz ? obrazokOdkvapu(m, r, {sirka: 248, vyska: 150, kota: true}) : null, pole(nazovOdkvapu(r), v, 'mm', vyska, {min: -1e5}),
      r.uloz && !auto ? h('button', {trieda: 'rp-zmaz rp-naviaz', type: 'button', 'data-odkvap-auto': '', onclick: () => uloz(r.uloz)}, 'Podľa uloženia') : null]; }

  const {riadkyStylu, castSrafy, castVyplne, vyskaPisma, druhaStrana, oznacenie} = stylKresby();      // vzhľad kresby (stylKresby.js)
  const NAZOV_KRESBY = {ciara: 'Čiara', obdlznik: 'Obdĺžnik', kruh: 'Kruh', obluk: 'Oblúk', srafa: 'Šrafa', pomocna: 'Pomocná čiara', kota: 'Kóta', kotaU: 'Uhlová kóta', kotaR: 'Kóta polomeru', popis: 'Popis', text: 'Text', vyska: 'Výšková kóta'};
  const S_TEXTOM = new Set(['kota', 'kotaU', 'kotaR', 'popis', 'text', 'vyska']), S_VYPLNOU = new Set(['ciara', 'obdlznik', 'kruh']);      // nástroje a prvky s výškou písma; nástroje, z ktorých môže byť uzavretý tvar
  function nastrojKresba(n) { const kde = n === 'srafa' ? 'srafa' : 'kresba', o = K.moznosti[kde], nast = fn => K.nastav(M => fn(M[kde]));      // šrafa má vlastnú hrúbku a farbu
    return [nadpis(NAZOV_KRESBY[n]), ...riadkyStylu(o, nast, n === 'srafa'), ...(S_VYPLNOU.has(n) ? castVyplne([o], nast) : []), S_TEXTOM.has(n) ? vyskaPisma(o.vp, nast) : null, n === 'kota' ? pole('Rozostup kót', K.pomocky.kotaRoz, 'mm', v => K.nastav((_, P) => { P.kotaRoz = v; })) : null, ...(n === 'srafa' ? castSrafy(o, nast) : []), ...(NASTROJE_PRVKOV[n] ? NASTROJE_PRVKOV[n].panel({...ctx(), o: K.moznosti[n]}) : [])]; }
  function vyberKresby(P) {
    const spol = k => spolocne(P, p => p[k]), o = {hrubka: spol('hrubka'), farba: spol('farba'), ciara: spol('ciara'), mierka: spol('mierka')};
    const zmen = fn => S.zmen(M => M.prvky.forEach(p => { if (P.some(q => q.id === p.id)) fn(p); })), p = P[0], jedna = fn => S.zmen(M => fn(M.prvky.find(x => x.id === p.id)));
    const out = [...oznacenie(P, zmen), ...riadkyStylu(o, zmen, P.every(q => q.typ === 'srafa'))];
    if (P.every(jeUzavreta)) out.push(...castVyplne(P, zmen)); if (P.every(q => S_TEXTOM.has(q.typ))) out.push(vyskaPisma(spol('vp'), zmen));
    if (P.every(q => q.typ === 'srafa')) out.push(...castSrafy({vzor: spol('vzor'), roz: spol('roz'), uhol: spol('uhol')}, zmen));
    out.push(druhaStrana(P, zmen)); if (P.length !== 1) return out;
    if (p.typ === 'text') out.push(cast('Text'), pole('Uhol', p.u || 0, '°', v => jedna(x => { x.u = v; }), {min: -360, max: 360}));
    else if (p.typ === 'vyska') out.push(cast('Hodnota'), pole('Výška', p.v, 'mm', v => jedna(x => { x.v = v; }), {min: -1e6}));
    else if (p.typ === 'kota') out.push(cast('Kóta'), seg('Smer', p.smer, [['h', 'vodorovná', 'vodorovná'], ['v', 'zvislá', 'zvislá'], ['z', 'zarovnaná', 'zarovnaná']], v => jedna(x => zmenSmer(x, v)), 'data-smer'),
      pole('Odstup', Math.round(odstup(p)), 'mm', v => S.zmen(M => upravKotu(M.prvky, p.id, 2, p.body[2], v))), h('button', {trieda: 'rp-zmaz rp-naviaz', type: 'button', 'data-kota-dalej': '', onclick: () => K.pokracujKotu(p.id)}, 'Pridať ďalšie body'));
    else if (p.typ === 'kruh') out.push(cast('Tvar'), pole('Polomer', p.r, 'mm', v => jedna(x => { x.r = v; })));
    else if (p.typ === 'ciara' || p.typ === 'obluk') out.push(cast('Tvar'), h('div', {trieda: 'rp-r'}, h('span', {}, 'Dĺžka'), h('b', {trieda: 'rp-hodn'}, mmT(dlzkaKresby(p)) + ' mm')));
    return out;
  }

  const ctx = () => ({S, K, Z, naSkladbu, spoje: SP, m: S.p.model, pd: Z.podlazie(), hl: Z.hladina()});      // pre ďalšie druhy prvkov (app/prvky/)

  // vybraté prvky – úprava všetkých naraz
  function vyber(ids) {
    const P = S.p.model.prvky.filter(p => ids.includes(p.id)), W = P.filter(p => p.typ === 'stena' && !jeDrevena(p)), DS = P.filter(jeDrevena), O0 = ids.filter(id => jeOtvor(id) && !ids.includes(rozlozOtvor(id).stena) && najdiOtvor(S.p.model.prvky, id)), R = P.filter(p => p.typ === 'strecha'), M0 = ids.filter(jePom);
    const zmenVsetky = (typ, fn) => S.zmen(M => M.prvky.forEach(p => { if (ids.includes(p.id) && p.typ === typ) fn(p, M); }));
    const jeW = new Set(W.map(w => w.id)), zmenSOdkvapom = fn => S.zmen(M => drzOdkvap(M, () => M.prvky.forEach(p => { if (jeW.has(p.id)) fn(p); })));      // jeW = murované (drevené majú svoju časť panelu); výška steny a pomúrnice: strecha drží svoj odkvap
    const F0 = ids.filter(jePlocha), vsetky = P.length + M0.length + F0.length + O0.length, znacka = w => jeDrevena(w) ? znackaSteny(w, S.p.model.typy) : (UI.get(w.typ) || {}).znacka ? UI.get(w.typ).znacka(w) : w.id.toUpperCase();
    const out = [vsetky > 1 ? nadpis('Vybraté', String(vsetky)) : M0.length ? nadpis('Pomúrnica', rozlozId(M0[0]).stena.toUpperCase()) : F0.length ? nadpis('Plocha strechy', rozlozPlochu(F0[0]).strecha.toUpperCase()) : O0.length ? (N => nadpis(nazovOtvoru(N.o), znacka(N.w)))(najdiOtvor(S.p.model.prvky, O0[0]))
      : nadpis(P[0].typ === 'ciara' ? nazovCiary(P[0]) : ({stena: jeDrevena(P[0]) ? 'Drevená stena' : 'Stena', strecha: 'Strecha', vaznik: 'Väzník', krov: 'Priečna väzba', vaznica: 'Pozdĺžna väzba', panel: 'Zavetrenie a rebrík'}[P[0].typ] || (UI.get(P[0].typ) || {}).nazov || NAZOV_KRESBY[P[0].typ] || ''), JE_KROV(P[0].typ) ? null : znacka(P[0]))];
    // podlažie vybratých prvkov – dá sa zmeniť (22. 12. používateľ); pomúrnica a plocha strechy patria k svojej stene / streche
    const hlavne = [...new Set(ids.map(id => jePom(id) ? rozlozId(id).stena : jeOtvor(id) ? rozlozOtvor(id).stena : jePlocha(id) ? rozlozPlochu(id).strecha : id))].map(id => S.p.model.prvky.find(p => p.id === id)).filter(p => p && !(UI.get(p.typ) || {}).bezPodlazia);
    if (hlavne.length) { const akt = spolocne(hlavne, p => p.pd), sel = h('select', {trieda: 'rp-sel', 'aria-label': 'podlažie', 'data-podlazie-prvku': '', onchange: () => S.zmen(M => M.prvky.forEach(p => { if (hlavne.some(q => q.id === p.id)) p.pd = sel.value; }))},
        ...(akt == null ? [h('option', {value: '', selected: true, disabled: true}, 'rôzne')] : []), ...S.p.model.podlazia.map(x => h('option', {value: x.id, selected: x.id === akt}, x.n)));
      out.push(h('div', {trieda: 'rp-r'}, h('span', {}, 'Podlažie'), sel)); }
    const pocet = (n, jedno, viac) => vsetky > n ? viac + ' (' + n + ')' : jedno;      // nadpis časti: pri zmiešanom výbere s počtom
    if (W.length) {
      const jedna = (fn) => S.zmen(M => { const w = M.prvky.find(p => p.id === W[0].id); if (w) fn(M.prvky, w); });
      const steny = fn => S.zmen(M => M.prvky.filter(p => jeW.has(p.id)).forEach(p => fn(M.prvky, p))), nosna = (w, L) => rolaSteny(w, L.filter(q => q.typ === 'stena'), S.p.model.typy).nosna;
      out.push(cast(pocet(W.length, 'Stena', 'Steny')), vyberTypuSteny(S.p.model, null, id => { if (id) S.zmen(M => { if (id === '+') id = novyTyp(M, typSteny(M.typy, 'DS1')).id; else if (!M.typy.some(t => t.id === id)) M.typy.push(JSON.parse(JSON.stringify(typSteny(M.typy, id)))); M.prvky.filter(p => W.some(w => w.id === p.id)).forEach(p => zmenTyp(M.prvky, M.typy, p, id)); }); }), seg('Kreslí sa', spolocne(W, w => w.ref || 'os'), REF, v => steny((L, p) => zmenLic(L, p, v))), ...riadkyMuriva({mat: spolocne(W, w => w.mat), t: spolocne(W, w => w.t), pk: spolocne(W, w => !!w.pk)}, {mat: v => steny((L, p) => { if (v) { if (!p.mat) p.pk = true; p.mat = v; } else { delete p.mat; delete p.pk; } }), t: v => steny((L, p) => zmenHrubku(L, p, v)), pk: v => steny((L, p) => { if (v) p.pk = true; else delete p.pk; })}),
        dvojica('Hrúbka × výška', [['hrúbka', spolocne(W, w => w.t), v => steny((L, p) => zmenHrubku(L, p, v))], ['výška', spolocne(W, w => w.v), v => zmenSOdkvapom(p => { p.v = v; })]]), ...radyMuriva(W), ...pevnostMuriva(W, fn => steny((L, p) => fn(p))), prepinac('Nosná', spolocne(W, w => nosna(w, S.p.model.prvky)), v => steny((L, p) => { delete p.nos; if (nosna(p, L) !== v) p.nos = v; })));
      if (W.length === 1) { const w = W[0]; out.push(pole('Dĺžka', dlzka(odcitaj(w.b, w.a)), 'mm', v => jedna((L, x) => posunKoniec(L, x, 'b', [x.a[0] + jednotkovy(odcitaj(x.b, x.a))[0] * v, x.a[1] + jednotkovy(odcitaj(x.b, x.a))[1] * v])))); }
      // posun steny rovnobežne (22. 12. používateľ: „nechcem šípky“): číslo so znamienkom + Enter, + k ľavému lícu, − k pravému (podľa smeru steny); napojené rohy idú so stenou
      if (W.length === 1) out.push(Object.assign(pole('Posunúť o', null, 'mm', v => { if (v) jedna((L, x) => posunRovnobezne(L, x, v)); }, {prazdne: true, min: -1e5, max: 1e5, placeholder: '±'}), {title: '+ k ľavému lícu, − k pravému (podľa smeru steny), Enter'}));
      // dve steny za sebou v jednej priamke → jedna (opak Rozdeliť)
      const [w1, w2] = W; if (W.length === 2 && spojSteny(JSON.parse(JSON.stringify(S.p.model.prvky)), w1.id, w2.id)) out.push(h('button', {trieda: 'rp-zmaz rp-naviaz', type: 'button', 'data-spoj-steny': '', onclick: () => { S.zmen(M => spojSteny(M.prvky, w1.id, w2.id)); K.vyber([w1.id]); }}, 'Spojiť do jednej steny'));
      const S0 = K.moznosti.stena, zap = spolocne(W, w => !!w.pom);
      out.push(...castPom(zap, {s: spolocne(W, w => w.pom ? w.pom.s : null), v: spolocne(W, w => w.pom ? w.pom.v : null)},
        z => zmenSOdkvapom(p => { p.pom = z ? (p.pom || {s: S0.ps, v: S0.pv}) : null; }),
        (sv, vv) => zmenSOdkvapom(p => { if (!p.pom) return; if (sv) p.pom.s = sv; if (vv) p.pom.v = vv; })), ...castVenca(S, W), ...castZakladu(S, W));
    }
    if (DS.length) out.push(...vyberDrevenych({S, K, Z, REF, naRez, naSkladbu}, DS, vsetky > DS.length));
    if (O0.length) out.push(...vyberOtvorov(ctx(), O0, vsetky > O0.length));
    if (R.length) {
      out.push(cast(pocet(R.length, 'Strecha', 'Strechy')), pole('Sklon', spolocne(R, r => spolocne(r.hrany.filter(x => x.d === 'sklon'), x => x.u)), '°', v => zmenVsetky('strecha', (p, M) => upravStrechu(M, p, q => q.hrany.forEach(x => { x.u = v; }))), {max: 89}),
        pole('Presah všade', spolocne(R, r => spolocne(r.hrany.map((_, i) => presahHrany(r, i)), x => x)), 'mm', v => zmenVsetky('strecha', (p, M) => upravStrechu(M, p, q => nastavPresah(q, v))), {min: 0}));
      if (R.length === 1) { const r = R[0], jedna = fn => S.zmen(M => fn(M, M.prvky.find(p => p.id === r.id))); out.push(...castOdkvapu(r, jeAutomaticka(S.p.model, r), k => jedna((M, x) => osadStrechu(M, x, k)), v => jedna((M, x) => nastavVysku(M, x, v))),
        ...(r.uloz === 'krokva' ? castPomurnic(S, r.pd, M => osadStrechu(M, M.prvky.find(p => p.id === r.id))) : [])); }
      else if (spolocne(R, r => r.uloz === 'sp') != null) out.push(pole(nazovOdkvapu(R[0]), spolocne(R, r => vyskaOdkvapu(S.p.model, r)), 'mm', v => zmenVsetky('strecha', (p, M) => nastavVysku(M, p, v)), {min: -1e5}));
      const skl = R.every(r => r.skl === R[0].skl) ? R[0].skl || null : undefined, idR = new Set(R.map(r => r.id)); out.push(cast('Skladba'), ...riadokSkladby({S, druh: 'strecha', id: skl, uprav: naSkladbu, vyber: (M, id) => M.prvky.filter(p => idR.has(p.id)).forEach(p => { if (id) p.skl = id; else delete p.skl; })}));
    }
    const KR = P.filter(jeKresba); if (KR.length) { if (vsetky > KR.length) out.push(cast('Kresba (' + KR.length + ')')); out.push(...vyberKresby(KR)); }
    for (const d of ['vaznik', 'krov', 'vaznica', 'panel']) { const L = P.filter(p => p.typ === d); if (L.length) out.push(...vyberKrovu({S, K}, L, vsetky > L.length)); }
    for (const x of UI.values()) { const L = P.filter(p => p.typ === x.typ); if (L.length) out.push(...x.panel(ctx(), L, vsetky > L.length)); }
    if (F0.length) out.push(...vyberPlochy(F0));
    if (M0.length) out.push(...vyberPom(M0, vsetky > M0.length ? 'Pomúrnice (' + M0.length + ')' : 'Rozmer'));
    out.push(h('button', {trieda: 'rp-zmaz', type: 'button', onclick: K.zmaz}, 'Zmazať'));
    return out;
  }

  // vybraté plochy strechy: druh hrany (sklon / štít / polvalba), sklon, výška polvalby (21. 12. používateľ: „kliknem na plochu a bude tam výber“)
  function vyberPlochy(ids) {
    const H = ids.map(id => { const {strecha, i} = rozlozPlochu(id), r = S.p.model.prvky.find(p => p.id === strecha); return r && r.hrany[i]; }).filter(Boolean);
    const uprav = fn => S.zmen(M => { for (const id of ids) { const {strecha, i} = rozlozPlochu(id), r = M.prvky.find(p => p.id === strecha); if (r && r.hrany[i]) upravStrechu(M, r, q => fn(q.hrany[i])); } });
    const druh = spolocne(H, x => x.d), out = [cast('Plocha'), seg('Druh', druh, DRUHY_HRAN, d => uprav(x => { x.d = d; }), 'data-druh')];      // hrany strechy sa nastavujú len cez plochu (21. 12. používateľ: „hrany z panela preč… pri tej danej rovine“)
    if (druh !== 'stit') out.push(pole('Sklon', spolocne(H, x => x.u), '°', v => uprav(x => { x.u = v; }), {max: 89}));
    if (ids.length) { const P = ids.map(id => { const {strecha, i} = rozlozPlochu(id), r = S.p.model.prvky.find(p => p.id === strecha); return r ? presahHrany(r, i) : null; });
      out.push(pole('Presah', spolocne(P, x => x), 'mm', v => S.zmen(M => ids.forEach(id => { const {strecha, i} = rozlozPlochu(id), r = M.prvky.find(p => p.id === strecha); if (r) upravStrechu(M, r, q => nastavPresah(q, v, i)); })), {min: 0})); }
    // vlastná výška odkvapu strany (23. 12. používateľ: „strechy s rôznymi výškami“); tlačidlá len keď majú čo zmeniť
    const Q = ids.map(id => { const {strecha, i} = rozlozPlochu(id), r = S.p.model.prvky.find(p => p.id === strecha); return r && r.uloz && r.hrany[i] ? {r, i} : null; }), strany = fn => S.zmen(M => Q.forEach(({r, i}) => { const x = M.prvky.find(p => p.id === r.id); if (x && x.hrany[i].d !== 'stit') fn(M, x, i); })), akcia = (n, data, fn) => out.push(h('button', {trieda: 'rp-zmaz rp-naviaz', type: 'button', ...data, onclick: () => strany(fn)}, n));
    if (druh !== 'stit' && Q.length && Q.every(Boolean)) { out.push(pole(nazovOdkvapu(Q[0].r), spolocne(Q, q => vyskaStrany(S.p.model, q.r, q.i)), 'mm', v => strany((M, x, i) => nastavVyskuStrany(M, x, i, v)), {min: -1e5}));
      if (Q.some(q => !stranaOsadena(S.p.model, q.r, q.i))) akcia('Osadiť na jej stenu', {'data-osad-stranu': ''}, osadStranu); if (Q.some(q => q.r.hrany[q.i].z)) akcia('Ako ostatné strany', {'data-ako-ostatne': ''}, (M, x, i) => { delete x.hrany[i].z; }); }
    if (druh === 'polvalba') out.push(pole('Výška polvalby', spolocne(H, x => x.pv || POLVALBA), 'mm', v => uprav(x => { x.pv = v; })));
    if (ids.length === 1) { const {strecha, i} = rozlozPlochu(ids[0]);      // bod do stredu hrany tejto plochy
      out.push(h('button', {trieda: 'rp-zmaz rp-naviaz', type: 'button', 'data-pridaj-bod': i, onclick: () => S.zmen(M => { const r = M.prvky.find(p => p.id === strecha); if (r) pridajBod(r, i); })}, '+ Bod do stredu hrany')); }
    return out;
  }

  // vybraté kusy pomúrnice: rozmery; pri jednom kuse posun, konce, rozdelenie, naviazanie späť na stenu (21. 12. používateľ)
  function vyberPom(ids, nazovCasti) {
    const kusy = ids.map(id => { const {stena, i} = rozlozId(id), w = S.p.model.prvky.find(p => p.id === stena); return w && w.pom ? {w, i, k: w.pom.kusy ? w.pom.kusy[i] : w.pom} : null; }).filter(Boolean);
    const uprav = fn => S.zmen(M => { const T = telesaStien(M.prvky.filter(p => p.typ === 'stena'));
      for (const id of ids) { const {stena, i} = rozlozId(id), w = M.prvky.find(p => p.id === stena); if (!w || !w.pom) continue; prevezmi(w, T.get(w.id).pom); if (w.pom.kusy[i]) fn(w, w.pom.kusy[i], i); } });
    const rozmer = (k, v) => S.zmen(M => drzOdkvap(M, () => rozmerPom(M.prvky, ids, k, v)));
    const out = [cast(nazovCasti), dvojica('Šírka × výška', [['šírka', spolocne(kusy, x => x.k.s), v => rozmer('s', v)], ['výška', spolocne(kusy, x => x.k.v), v => rozmer('v', v)]])];
    if (kusy.length === 1) {
      const {w} = kusy[0], cislo = el => +el.value.replace(',', '.').replace(/\s/g, '');
      const vstup = (meno, ph = 'mm') => { const i = h('input', {value: '', inputmode: 'numeric', placeholder: ph, 'aria-label': meno}); i.addEventListener('keydown', ev => ev.stopPropagation()); return i; };
      // posun od osi steny (22. 12. používateľ: „posunúť excentricky… konce ostanú napojené“, bez šípok): naviazaná ostáva naviazaná (pom.e), kus sa posunie kolmo
      const nW = kolmy(jednotkovy(odcitaj(w.b, w.a))), odOsi = w.pom.kusy ? Math.round(skalar(odcitaj(kusy[0].k.a, w.a), nW)) : (w.pom.e || 0);
      const posunOd = v => w.pom.kusy ? uprav((x, k) => { const nk = kolmy(jednotkovy(odcitaj(k.b, k.a))); posunKus(k, (v - skalar(odcitaj(k.a, x.a), nW)) * Math.sign(skalar(nk, nW) || 1)); })
        : S.zmen(M => { const x = M.prvky.find(p => p.id === w.id); if (x && x.pom) { if (v) x.pom.e = v; else delete x.pom.e; } });
      out.push(cast('Úpravy'), Object.assign(pole('Posun od osi', odOsi, 'mm', posunOd, {min: -1e4, max: 1e4}), {title: '+ k ľavému lícu, − k pravému (podľa smeru steny)'}),
        pole('Predĺžiť začiatok', null, 'mm', v => uprav((_, k) => koniecKus(k, 'a', v)), {prazdne: true, min: -1e5, placeholder: '0'}),
        pole('Predĺžiť koniec', null, 'mm', v => uprav((_, k) => koniecKus(k, 'b', v)), {prazdne: true, min: -1e5, placeholder: '0'}));
      const r = vstup('rozdeliť vo vzdialenosti', 'v strede');
      out.push(h('div', {trieda: 'rp-r rp-posun'}, h('span', {}, 'Rozdeliť v'), r, h('div', {trieda: 'rp-seg'}, h('button', {type: 'button', 'data-rozdel': '', title: 'rozdeliť', 'aria-label': 'rozdeliť', onclick: () => { const t = r.value.trim() ? cislo(r) : null; uprav((x, _, i) => rozdel(x, i, t)); }}, s('svg', {viewBox: '0 0 16 16', width: 14, height: 14, class: 'ik', 'aria-hidden': 'true'}, s('path', {d: 'M1.5 5.5h5v5h-5zM9.5 5.5h5v5h-5z', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.4, 'stroke-linejoin': 'round'}))))));
      if (w.pom.kusy) out.push(h('button', {trieda: 'rp-zmaz rp-naviaz', type: 'button', 'data-naviaz': '', onclick: () => { K.vyber([idPom(w)]); S.zmen(M => naviaz(M.prvky.find(p => p.id === w.id))); }}, 'Naviazať na stenu'));
    }
    return out;
  }

  let oSpojoch = false;      // panel ukazuje spoje; inak sa po ich výpočte v pozadí neprekresľuje – tlačidlo by sa vymenilo pod kurzorom a klik by sa stratil
  function kresli() {
    if (prvok.contains(document.activeElement) && document.activeElement.tagName === 'INPUT' && document.activeElement.type !== 'checkbox') return;      // nerušiť písanie
    const n = K.aktivny(), ids = K.vybrane(), miesto = SP.st.miesto && SP.V().miesta.find(g => g.id === SP.st.miesto), obsah = n === 'stena' ? nastrojStena() : n === 'dstena' ? nastrojDrevenej({S, K, Z, REF, naSkladbu}) : n === 'strecha' ? nastrojStrecha() : JE_KROV(n) ? nastrojKrovu({S, K, Z}, n) : NAZOV_KRESBY[n] ? nastrojKresba(n) : NASTROJE_PRVKOV[n] && NASTROJE_PRVKOV[n].panel ? [NASTROJE_PRVKOV[n].nadpis ? nadpis(...NASTROJE_PRVKOV[n].nadpis(K.moznosti[n], S.p.model)) : nadpis(vsetkyNastroje().find(x => x.k === n).n), ...NASTROJE_PRVKOV[n].panel({...ctx(), o: K.moznosti[n]})] : ids.length ? vyber(ids) : miesto ? [nadpis('Miesto'), ...panelMiesta(ctx(), miesto)] : null;
    oSpojoch = n === 'spoj' || !!miesto || ids.some(id => (S.p.model.prvky.find(p => p.id === id) || {}).typ === 'spoj'); prvok.hidden = !obsah; if (obsah) prvok.replaceChildren(...obsah.filter(Boolean));
  }
  prvok.addEventListener('obnov', kresli); K.naZmenu(kresli); S.naZmenu(kresli); Z.naZmenu(kresli); SP.naZmenu(() => { if (oSpojoch || SP.st.miesto) kresli(); }); kresli();
  return {prvok};
}
