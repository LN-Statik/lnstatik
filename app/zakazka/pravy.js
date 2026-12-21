// Pravý panel (ako v starej appke): nastavenia práve používaného nástroja alebo vybratých prvkov. Bez nástroja a výberu je skrytý.
//   Stena (nástroj): kreslí sa os / ľavý / pravý líc, hrúbka, výška (prázdne = podľa podlažia), pomúrnica.
//   Stena (vybratá): čo ostane na mieste pri zmene hrúbky (os / ľavý / pravý líc), hrúbka, výška, pomúrnica; pri jednej stene dĺžka a posun líca o vzdialenosť (rohy idú s ňou).
//   Pomúrnica (vybratá samostatne): šírka, výška; pri jednom kuse posun, predĺženie začiatku / konca, rozdelenie, naviazanie späť na stenu.
//   Kresba (čiara, obdĺžnik, kruh): hrúbka, farba, typ čiary, mierka typu; pri jednej dĺžka / polomer.
//   Strešná rovina: sklon, presah, odkvap od vrchu stien; pri jednej streche hrany (sklon / štít / polvalba, uhol). Plocha strechy: druh, sklon, výška polvalby.
// Hodnoty sa zapisujú po Enter alebo odchode z poľa; pri viacerých prvkoch s rôznou hodnotou je pole prázdne („rôzne“).
// Vlastník: tento súbor; zvonka pravyPanel({stav, kreslenie, zobrazenie}) → {prvok}.
import {h, s} from '../spolocne/ui.js';
import {POMURNICE} from '../projekt/model.js';
import {odcitaj, jednotkovy, kolmy, dlzka} from '../model/rovina.js';
import {posunKoniec, posunRovnobezne, zmenHrubku, zmenLic} from '../model/upravy.js';
import {telesaStien} from '../model/steny.js';
import {jePom, rozlozId, idPom, prevezmi, posunKus, koniecKus, rozdel, naviaz} from '../model/pomurnica.js';
import {zmazVybrate} from '../model/zmazanie.js';
import {kolizie} from '../model/kolizie.js';
import {pridajBod} from './uchopyStrechy.js';
import {jePlocha, rozlozPlochu, POLVALBA} from '../model/strecha.js';
import {HRUBKY, FARBY, TYPY, jeKresba, dlzkaKresby} from '../model/kresba.js';
const DRUHY_HRAN = [['sklon', 'Sklon'], ['stit', 'Štít'], ['polvalba', 'Polvalba']];

const mmT = v => v == null ? '' : String(Math.round(v));

export function pravyPanel({stav: S, kreslenie: K, zobrazenie: Z}) {
  const prvok = h('aside', {trieda: 'rp', hidden: true});
  ['pointerdown', 'wheel'].forEach(t => prvok.addEventListener(t, ev => ev.stopPropagation(), {passive: true}));

  // riadok s číslom: popis | pole | jednotka; ulozit(v) dostane číslo (alebo null pri prázdnom, ak prazdne=true)
  const pole = (popis, hodnota, jednotka, ulozit, {prazdne = false, min = 1, max = 1e6, placeholder = ''} = {}) => {
    const i = h('input', {value: mmT(hodnota), inputmode: 'numeric', placeholder: hodnota == null ? (placeholder || 'rôzne') : '', 'aria-label': popis});
    i.addEventListener('keydown', ev => { if (ev.key === 'Enter') i.blur(); if (ev.key === 'Escape') { i.value = mmT(hodnota); i.blur(); } ev.stopPropagation(); });
    i.addEventListener('change', () => { const t = i.value.trim().replace(',', '.').replace(/\s/g, ''); if (!t && prazdne) return ulozit(null); const v = +t; if (Number.isFinite(v) && v >= min && v <= max) ulozit(v); else i.value = mmT(hodnota); });
    return h('label', {trieda: 'rp-r'}, h('span', {}, popis), i, h('i', {}, jednotka));
  };
  const REF = [['os', 'Os'], ['l', 'Ľavý líc'], ['p', 'Pravý líc']];
  const seg = (popis, hodnota, moz, ulozit, znak = 'data-ref') => h('div', {trieda: 'rp-r rp-segr'}, h('span', {}, popis), h('div', {trieda: 'rp-seg'}, moz.map(([k, n]) => h('button', {type: 'button', trieda: hodnota === k ? 'on' : '', [znak]: k, onclick: () => ulozit(k)}, n))));
  // šípka v smere (svet: x doprava, y hore) – na obrazovke otočená
  const sipka = ([x, y]) => s('svg', {viewBox: '0 0 16 16', width: 14, height: 14, class: 'ik', 'aria-hidden': 'true'}, s('path', {d: 'M2 8h11M9 4l4 4-4 4', transform: `rotate(${(-Math.atan2(y, x) * 180 / Math.PI).toFixed(1)} 8 8)`, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'}));      // otočenie atribútom SVG (prísna ochrana stránky nedovolí štýl v atribúte)
  const nadpis = t => h('div', {trieda: 'rp-h'}, h('b', {}, t));
  const spolocne = (L, f) => { const v = L.map(f); return v.every(x => x === v[0]) ? v[0] : null; };

  function nastrojStena() { const o = K.moznosti.stena, n = fn => K.nastav(M => fn(M.stena));
    return [nadpis('Murovaná stena'), seg('Kreslí sa', o.ref, REF, v => n(x => { x.ref = v; })), pole('Hrúbka', o.t, 'mm', v => n(x => { x.t = v; })),
      pole('Výška', o.v, 'mm', v => n(x => { x.v = v; }), {prazdne: true, placeholder: String(Z.podlazie().h)}),
      h('label', {trieda: 'rp-r rp-ch'}, h('span', {}, 'Pomúrnica'), h('input', {type: 'checkbox', checked: o.pom, onchange: ev => n(x => { x.pom = ev.target.checked; })})),
      o.pom ? seg('Pomúrnica pre', (POMURNICE.find(([, , r]) => r.s === o.ps && r.v === o.pv) || [null])[0], POMURNICE.map(([k, nazov, r]) => [k, nazov + ' ' + r.s + ' × ' + r.v]), k => n(x => { const r = POMURNICE.find(q => q[0] === k)[2]; x.ps = r.s; x.pv = r.v; }), 'data-pom') : null,
      o.pom ? pole('Pomúrnica šírka', o.ps, 'mm', v => n(x => { x.ps = v; })) : null, o.pom ? pole('Pomúrnica výška', o.pv, 'mm', v => n(x => { x.pv = v; })) : null]; }
  function nastrojStrecha() { const o = K.moznosti.strecha, n = fn => K.nastav(M => fn(M.strecha));
    return [nadpis('Strešná rovina'), pole('Sklon', o.u, '°', v => n(x => { x.u = v; }), {max: 89}), pole('Presah', o.presah, 'mm', v => n(x => { x.presah = v; }), {min: 0}),
      pole('Odkvap od vrchu stien', o.dz, 'mm', v => n(x => { x.dz = v; }), {min: -1e5})]; }

  // štýl kresby (čiara, obdĺžnik, kruh): hrúbka, farba, typ čiary, mierka typu – pre nástroj aj pre vybraté prvky (hodnoty spolu = null pri rôznych)
  const vzorka = typ => { const V = (TYPY.find(t => t[0] === typ) || TYPY[0])[3], k = 30 / Math.max(24, V.reduce((a, b) => a + b, 0) * 1.2);      // vzor zmenšený tak, aby sa zmestili aspoň ~1,2 opakovania
    return s('svg', {viewBox: '0 0 34 10', width: 34, height: 10, 'aria-hidden': 'true'}, s('line', {x1: 2, y1: 5, x2: 32, y2: 5, stroke: 'currentColor', 'stroke-width': 1.5, 'stroke-linecap': 'round', 'stroke-dasharray': V.length ? V.map(v => Math.max(0.01, v * k)).join(' ') : '0'})); };
  // typ čiary: tlačidlo s ukážkou a názvom → zoznam (ukážka, názov, krátky popis); zatvorí sa výberom, klikom mimo alebo Esc
  function typCiary(o, nastav) {
    const T = TYPY.find(t => t[0] === o.ciara), tl = h('button', {type: 'button', trieda: 'rp-typ', 'data-typy': '', 'aria-haspopup': 'listbox'}, T ? vzorka(T[0]) : null, h('span', {}, T ? T[1] : 'rôzne'));
    let zoz = null;
    const zavri = () => { if (!zoz) return; zoz.remove(); zoz = null; document.removeEventListener('pointerdown', mimo, true); document.removeEventListener('keydown', esc, true); };
    const mimo = ev => { if (!zoz.contains(ev.target) && !tl.contains(ev.target)) zavri(); }, esc = ev => { if (ev.key === 'Escape') { ev.stopPropagation(); zavri(); } };
    tl.addEventListener('click', () => {
      if (zoz) return zavri();
      zoz = h('div', {trieda: 'rp-zoz', role: 'listbox'}, TYPY.map(([k, n, popis]) => h('button', {type: 'button', role: 'option', trieda: k === o.ciara ? 'on' : '', 'data-typ': k, onclick: () => { zavri(); nastav(x => { x.ciara = k; }); }}, vzorka(k), h('span', {}, n), h('small', {}, popis))));
      tl.parentNode.after(zoz); document.addEventListener('pointerdown', mimo, true); document.addEventListener('keydown', esc, true);
    });
    return [h('div', {trieda: 'rp-r rp-typ-r'}, h('span', {}, 'Typ čiary'), tl)];
  }
  function riadkyStylu(o, nastav) {
    const hr = h('select', {trieda: 'rp-sel', 'aria-label': 'hrúbka čiary', 'data-hrubka': '', onchange: () => nastav(x => { x.hrubka = +hr.value; })},
      ...(o.hrubka == null ? [h('option', {value: '', selected: true, disabled: true}, 'rôzne')] : []), ...HRUBKY.map(v => h('option', {value: v, selected: v === o.hrubka}, String(v).replace('.', ',') + ' mm')));
    return [h('div', {trieda: 'rp-r'}, h('span', {}, 'Hrúbka'), hr),
      h('div', {trieda: 'rp-r rp-farby-r'}, h('span', {}, 'Farba'), h('div', {trieda: 'rp-farby'}, FARBY.map(f => { const b = h('button', {type: 'button', trieda: o.farba === f ? 'on' : '', title: f, 'aria-label': 'farba ' + f, 'data-farba': f, onclick: () => nastav(x => { x.farba = f; })}); b.style.background = f; return b; }))),
      ...typCiary(o, nastav),
      o.ciara !== 'plna' ? pole('Mierka typu', o.mierka, '', v => nastav(x => { x.mierka = v; }), {min: 0.1, max: 1e4}) : null];
  }
  const NAZOV_KRESBY = {ciara: 'Čiara', obdlznik: 'Obdĺžnik', kruh: 'Kruh'};
  function nastrojKresba(n) { const o = K.moznosti.kresba; return [nadpis(NAZOV_KRESBY[n]), ...riadkyStylu(o, fn => K.nastav(M => fn(M.kresba)))]; }
  function vyberKresby(P) {
    const spol = k => spolocne(P, p => p[k]), o = {hrubka: spol('hrubka'), farba: spol('farba'), ciara: spol('ciara'), mierka: spol('mierka')};
    const out = riadkyStylu(o, fn => S.zmen(M => M.prvky.forEach(p => { if (P.some(q => q.id === p.id)) fn(p); })));
    if (P.length === 1 && P[0].typ === 'kruh') out.unshift(pole('Polomer', P[0].r, 'mm', v => S.zmen(M => { M.prvky.find(p => p.id === P[0].id).r = v; })));
    else if (P.length === 1) out.unshift(h('div', {trieda: 'rp-r'}, h('span', {}, 'Dĺžka'), h('b', {trieda: 'rp-hodn'}, mmT(dlzkaKresby(P[0])) + ' mm')));
    return out;
  }

  // vybraté prvky – úprava všetkých naraz
  function vyber(ids) {
    const P = S.p.model.prvky.filter(p => ids.includes(p.id)), W = P.filter(p => p.typ === 'stena'), R = P.filter(p => p.typ === 'strecha'), M0 = ids.filter(jePom);
    const zmenVsetky = (typ, fn) => S.zmen(M => M.prvky.forEach(p => { if (ids.includes(p.id) && p.typ === typ) fn(p); }));
    const F0 = ids.filter(jePlocha), vsetky = P.length + M0.length + F0.length;
    const out = [nadpis(vsetky > 1 ? 'Vybraté (' + vsetky + ')' : M0.length ? 'Pomúrnica ' + rozlozId(M0[0]).stena.toUpperCase() : F0.length ? 'Plocha strechy ' + rozlozPlochu(F0[0]).strecha.toUpperCase() : ({stena: 'Stena ', strecha: 'Strecha ', ciara: P[0].zavreta && P[0].body.length === 4 ? 'Obdĺžnik ' : 'Čiara ', kruh: 'Kruh '}[P[0].typ] || '') + P[0].id.toUpperCase())];
    if (W.length) {
      if (P.length > 1) out.push(h('div', {trieda: 'rp-sk'}, 'Steny (' + W.length + ')'));
      const jedna = (fn) => S.zmen(M => { const w = M.prvky.find(p => p.id === W[0].id); if (w) fn(M.prvky, w); });
      if (W.length === 1) { const w = W[0]; out.push(pole('Dĺžka', dlzka(odcitaj(w.b, w.a)), 'mm', v => jedna((L, x) => posunKoniec(L, x, 'b', [x.a[0] + jednotkovy(odcitaj(x.b, x.a))[0] * v, x.a[1] + jednotkovy(odcitaj(x.b, x.a))[1] * v])))); }
      out.push(seg('Čiara steny', spolocne(W, w => w.ref || 'os'), REF, v => S.zmen(M => M.prvky.filter(p => ids.includes(p.id) && p.typ === 'stena').forEach(p => zmenLic(M.prvky, p, v)))),
        pole('Hrúbka', spolocne(W, w => w.t), 'mm', v => S.zmen(M => M.prvky.filter(p => ids.includes(p.id) && p.typ === 'stena').forEach(p => zmenHrubku(M.prvky, p, v)))), pole('Výška', spolocne(W, w => w.v), 'mm', v => zmenVsetky('stena', p => { p.v = v; })),
        pole('Pomúrnica šírka', spolocne(W, w => w.pom ? w.pom.s : 0), 'mm', v => zmenVsetky('stena', p => { p.pom = v ? Object.assign(p.pom || {v: K.moznosti.stena.pv}, {s: v}) : null; }), {min: 0}),
        pole('Pomúrnica výška', spolocne(W, w => w.pom ? w.pom.v : 0), 'mm', v => zmenVsetky('stena', p => { if (p.pom) p.pom.v = v; })));
      if (W.length === 1) {      // posun líca o vzdialenosť: číslo + šípka strany (doľava / doprava od smeru steny)
        const n = kolmy(jednotkovy(odcitaj(W[0].b, W[0].a))), d = h('input', {value: '', inputmode: 'numeric', placeholder: 'mm', 'aria-label': 'posun o'});
        d.addEventListener('keydown', ev => ev.stopPropagation());
        const posun = zn => { const v = +d.value.replace(',', '.').replace(/\s/g, ''); if (Number.isFinite(v) && v > 0) jedna((L, x) => posunRovnobezne(L, x, zn * v)); };
        out.push(h('div', {trieda: 'rp-r rp-posun'}, h('span', {}, 'Posunúť o'), d, h('div', {trieda: 'rp-seg'}, h('button', {type: 'button', title: 'posunúť na túto stranu', 'data-posun': '1', onclick: () => posun(1)}, sipka(n)), h('button', {type: 'button', title: 'posunúť na túto stranu', 'data-posun': '-1', onclick: () => posun(-1)}, sipka([-n[0], -n[1]])))));
      }
    }
    if (R.length) {
      if (P.length > 1) out.push(h('div', {trieda: 'rp-sk'}, 'Strechy (' + R.length + ')'));
      out.push(pole('Sklon (všetky hrany)', spolocne(R, r => spolocne(r.hrany.filter(x => x.d === 'sklon'), x => x.u)), '°', v => zmenVsetky('strecha', p => p.hrany.forEach(x => { x.u = v; })), {max: 89}),
        pole('Presah', spolocne(R, r => r.presah), 'mm', v => zmenVsetky('strecha', p => { p.presah = v; }), {min: 0}),
        pole('Odkvap od vrchu stien', spolocne(R, r => r.dz || 0), 'mm', v => zmenVsetky('strecha', p => { p.dz = v; }), {min: -1e5}));
      if (R.length === 1) { const r = R[0];
        out.push(h('div', {trieda: 'rp-sk'}, 'Hrany'), ...r.hrany.map((x, i) => { const a = r.body[i], b = r.body[(i + 1) % r.body.length];
          return h('div', {trieda: 'rp-hr'}, h('span', {}, (i + 1) + ' · ' + (dlzka(odcitaj(b, a)) / 1000).toFixed(2).replace('.', ',') + ' m'),
            h('div', {trieda: 'rp-seg'}, DRUHY_HRAN.map(([d, n]) => h('button', {type: 'button', trieda: x.d === d ? 'on' : '', onclick: () => zmenVsetky('strecha', p => { p.hrany[i].d = d; })}, n))),
            x.d !== 'stit' ? pole('', x.u, '°', v => zmenVsetky('strecha', p => { p.hrany[i].u = v; }), {max: 89}) : h('i', {trieda: 'rp-hr-p'}),
            h('button', {type: 'button', trieda: 'rp-hr-plus', title: 'pridať bod do stredu hrany', 'aria-label': 'pridať bod do stredu hrany', 'data-pridaj-bod': i, onclick: () => zmenVsetky('strecha', p => pridajBod(p, i))}, '+')); })); }
    }
    // kontrola prenikania: pri vybratých prvkoch, kde zasahujú do iných a prečo (21. 12. používateľ)
    const m = S.p.model, cislo = id => (jePom(id) ? rozlozId(id).stena : id).toUpperCase(), kto = id => (jePom(id) ? 'Pomúrnica ' : 'Stena ') + cislo(id), koho = id => (jePom(id) ? 'pomúrnice ' : 'steny ') + cislo(id);
    for (const k of kolizie(m.prvky, id => (m.podlazia.find(x => x.id === id) || m.podlazia[0]).z).filter(k => ids.includes(k.a) || ids.includes(k.b)))
      out.splice(1, 0, h('div', {trieda: 'rp-kol'}, (ids.includes(k.a) ? kto(k.a) + ' zasahuje do ' + koho(k.b) : kto(k.b) + ' zasahuje do ' + koho(k.a)) + ': ' + k.preco));
    const KR = P.filter(jeKresba); if (KR.length) { if (vsetky > KR.length) out.push(h('div', {trieda: 'rp-sk'}, 'Kresba (' + KR.length + ')')); out.push(...vyberKresby(KR)); }
    if (F0.length) out.push(...vyberPlochy(F0));
    if (M0.length) { if (vsetky > M0.length) out.push(h('div', {trieda: 'rp-sk'}, 'Pomúrnice (' + M0.length + ')')); out.push(...vyberPom(M0)); }
    out.push(h('button', {trieda: 'rp-zmaz', type: 'button', onclick: () => { K.vyber([]); S.zmen(M => zmazVybrate(M, ids)); }}, 'Zmazať'));
    return out;
  }

  // vybraté plochy strechy: druh hrany (sklon / štít / polvalba), sklon, výška polvalby (21. 12. používateľ: „kliknem na plochu a bude tam výber“)
  function vyberPlochy(ids) {
    const H = ids.map(id => { const {strecha, i} = rozlozPlochu(id), r = S.p.model.prvky.find(p => p.id === strecha); return r && r.hrany[i]; }).filter(Boolean);
    const uprav = fn => S.zmen(M => { for (const id of ids) { const {strecha, i} = rozlozPlochu(id), r = M.prvky.find(p => p.id === strecha); if (r && r.hrany[i]) fn(r.hrany[i]); } });
    const druh = spolocne(H, x => x.d), out = [seg('Plocha', druh, DRUHY_HRAN, d => uprav(x => { x.d = d; }), 'data-druh')];
    if (druh !== 'stit') out.push(pole('Sklon', spolocne(H, x => x.u), '°', v => uprav(x => { x.u = v; }), {max: 89}));
    if (druh === 'polvalba') out.push(pole('Výška polvalby', spolocne(H, x => x.pv || POLVALBA), 'mm', v => uprav(x => { x.pv = v; })));
    return out;
  }

  // vybraté kusy pomúrnice: rozmery; pri jednom kuse posun, konce, rozdelenie, naviazanie späť na stenu (21. 12. používateľ)
  function vyberPom(ids) {
    const kusy = ids.map(id => { const {stena, i} = rozlozId(id), w = S.p.model.prvky.find(p => p.id === stena); return w && w.pom ? {w, i, k: w.pom.kusy ? w.pom.kusy[i] : w.pom} : null; }).filter(Boolean);
    const uprav = fn => S.zmen(M => { const T = telesaStien(M.prvky.filter(p => p.typ === 'stena'));
      for (const id of ids) { const {stena, i} = rozlozId(id), w = M.prvky.find(p => p.id === stena); if (!w || !w.pom) continue; prevezmi(w, T.get(w.id).pom); if (w.pom.kusy[i]) fn(w, w.pom.kusy[i], i); } });
    const rozmer = (k, v) => S.zmen(M => { for (const id of ids) { const {stena, i} = rozlozId(id), w = M.prvky.find(p => p.id === stena); const x = w && w.pom && (w.pom.kusy ? w.pom.kusy[i] : w.pom); if (x) x[k] = v; } });      // naviazaná ostáva naviazaná
    const out = [pole('Šírka', spolocne(kusy, x => x.k.s), 'mm', v => rozmer('s', v)), pole('Výška', spolocne(kusy, x => x.k.v), 'mm', v => rozmer('v', v))];
    if (kusy.length === 1) {
      const {w} = kusy[0], k0 = w.pom.kusy ? kusy[0].k : w, n = kolmy(jednotkovy(odcitaj(k0.b, k0.a))), cislo = el => +el.value.replace(',', '.').replace(/\s/g, '');
      const vstup = (meno, ph = 'mm') => { const i = h('input', {value: '', inputmode: 'numeric', placeholder: ph, 'aria-label': meno}); i.addEventListener('keydown', ev => ev.stopPropagation()); return i; };
      const d = vstup('posun pomúrnice o'), posun = zn => { const v = cislo(d); if (Number.isFinite(v) && v > 0) uprav((_, k) => posunKus(k, zn * v)); };
      out.push(h('div', {trieda: 'rp-r rp-posun'}, h('span', {}, 'Posunúť o'), d, h('div', {trieda: 'rp-seg'}, h('button', {type: 'button', 'data-pposun': '1', onclick: () => posun(1)}, sipka(n)), h('button', {type: 'button', 'data-pposun': '-1', onclick: () => posun(-1)}, sipka([-n[0], -n[1]])))),
        pole('Predĺžiť začiatok', null, 'mm', v => uprav((_, k) => koniecKus(k, 'a', v)), {prazdne: true, min: -1e5, placeholder: '0'}),
        pole('Predĺžiť koniec', null, 'mm', v => uprav((_, k) => koniecKus(k, 'b', v)), {prazdne: true, min: -1e5, placeholder: '0'}));
      const r = vstup('rozdeliť vo vzdialenosti', 'v strede');
      out.push(h('div', {trieda: 'rp-r rp-posun'}, h('span', {}, 'Rozdeliť v'), r, h('div', {trieda: 'rp-seg'}, h('button', {type: 'button', 'data-rozdel': '', title: 'rozdeliť', 'aria-label': 'rozdeliť', onclick: () => { const t = r.value.trim() ? cislo(r) : null; uprav((x, _, i) => rozdel(x, i, t)); }}, s('svg', {viewBox: '0 0 16 16', width: 14, height: 14, class: 'ik', 'aria-hidden': 'true'}, s('path', {d: 'M1.5 5.5h5v5h-5zM9.5 5.5h5v5h-5z', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.4, 'stroke-linejoin': 'round'}))))));
      if (w.pom.kusy) out.push(h('button', {trieda: 'rp-zmaz rp-naviaz', type: 'button', 'data-naviaz': '', onclick: () => { K.vyber([idPom(w)]); S.zmen(M => naviaz(M.prvky.find(p => p.id === w.id))); }}, 'Naviazať na stenu'));
    }
    return out;
  }

  function kresli() {
    if (prvok.contains(document.activeElement) && document.activeElement.tagName === 'INPUT' && document.activeElement.type !== 'checkbox') return;      // nerušiť písanie
    const n = K.aktivny(), ids = K.vybrane(), obsah = n === 'stena' ? nastrojStena() : n === 'strecha' ? nastrojStrecha() : NAZOV_KRESBY[n] ? nastrojKresba(n) : ids.length ? vyber(ids) : null;
    prvok.hidden = !obsah; if (obsah) prvok.replaceChildren(...obsah.filter(Boolean));
  }
  K.naZmenu(kresli); S.naZmenu(kresli); Z.naZmenu(kresli); kresli();
  return {prvok};
}
