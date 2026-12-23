// Pravý panel spojov: vybraté spoje, značka v ruke, miesto bez spoja a skladanie nového detailu. Panel má len nastavenia toho, čo je vybraté: čo spája, prečo nesedí, kovanie (diel, počet, klince), strana, rozostup; zriedkavé (pridať alebo odobrať diel, výška) sú pod „Ďalšie nastavenia“.
//   Zmena obsahu platí pre celý kód, alebo len pre vybraté – tie dostanú ďalšie číslo. Pri veľkosti dielu je hneď napísané, čo na vybratom mieste nesadne a prečo.
// Vlastník: tento súbor; zvonka panelSpojov(c, P), panelKodu(c, kód) (značka v ruke), panelMiesta(c, miesto), panelNoveho(c), polozNovy(c) → true, keď sa mal čo položiť. c = {m, K, spoje, o} (app/prvky/prvky.js).
import {h} from '../spolocne/ui.js';
import {cast, pole, hodnota, tlacidlo, seg, spolocne, dalsie} from '../zakazka/polia.js';
import {ikonaZnacky} from './ikona.js';
import {VYBER, diel, kratko} from './diely.js';
import {rovnaky, najviacKusov} from './detaily.js';
import {KUSY, novyKus, pridajKus, zmenDiel, poradieVelkosti, menoDetailu, kodNoveho} from './novy.js';

const RODINA = {uholnik: 'D', spojka: 'E', strmen: 'H', patka: 'H', pas: 'C', skrutka: 'B', svornik: 'I', kotva: 'A'}, KDE = [['d', 'Dole'], ['h', 'Hore'], ['hd', 'Oboje']], AKO = [['bok', 'Z boku'], ['zhora', 'Zhora'], ['rovno', 'Cez čelo']];
const klavesy = ev => { if (ev.key === 'Enter') ev.target.blur(); ev.stopPropagation(); };
// počet s jednotkou: „2 ks“ = na spoj, „8 /ks“ = klincov na jeden kus
const cislo = (v, popis, najviac, daj, data, jednotka = 'ks') => h('label', {trieda: 'spj-pocet-pole'}, h('input', {value: v, inputmode: 'numeric', 'aria-label': popis, title: popis, onkeydown: klavesy, onchange: ev => { const x = Math.round(+ev.target.value.replace(',', '.')); if (x >= 1 && x <= najviac) daj(x); else ev.target.value = v; }, ...data}), h('i', {}, jednotka));
const vyber = (id, L, daj, velkosti = null) => h('select', {trieda: 'rp-sel', 'aria-label': 'diel', 'data-diel': id, onchange: ev => daj(ev.target.value)}, (L.includes(id) ? L : [id, ...L]).map(x => { const v = velkosti && velkosti.find(q => q.d === x); return h('option', {value: x, selected: x === id}, kratko(x) + (v && v.preco && x !== id ? ' – ' + v.preco : '')); }));      // prečo nesadne vybraná veľkosť, je napísané pod kovaním
const nazov = (v, daj) => h('input', {trieda: 'spj-nazov', value: v, maxlength: 60, spellcheck: 'false', 'aria-label': 'názov detailu', onkeydown: klavesy, onchange: ev => { const t = ev.target.value.trim(); if (t) daj(t); else ev.target.value = v; }});
const co = t => h('div', {trieda: 'spj-co', 'data-spaja': ''}, t);

// kovanie detailu: každý diel veľkosť a počet, k nemu klince na jeden kus; odober = dá sa z neho aj ubrať
function kovanie(d, uprav, {SP, ciel = null, odober = false}) {
  return d.kov.flatMap((k, i) => [h('div', {trieda: 'spj-diel' + (odober ? ' tri' : '')}, vyber(k.d, VYBER[diel(k.d).t] || [], v => uprav(x => { x.kov[i] = zmenDiel(x.kov[i], v); }), ciel && SP.velkosti(ciel, {...d, kov: [k]})), cislo(k.n, 'kusov na spoj', najviacKusov(k.t), v => uprav(x => { x.kov[i].n = v; }), {'data-pocet': i}), odober ? h('button', {type: 'button', title: 'odobrať', 'aria-label': 'odobrať diel', 'data-odober': i, onclick: () => uprav(x => { x.kov.splice(i, 1); })}, '×') : null),
    ...(k.s || []).map(([id, n], j) => diel(id).t === 'klinec' ? h('div', {trieda: 'spj-diel' + (odober ? ' tri' : '')}, vyber(id, VYBER.klinec, v => uprav(x => { x.kov[i].s[j][0] = v; })), cislo(n, 'klincov na jeden kus', 200, v => uprav(x => { x.kov[i].s[j][1] = v; }), {'data-klince': i}, '/ks')) : null)]).filter(Boolean);
}
// ďalší diel do detailu: veľkosť, ktorá na mieste sadne (najprv tie, ktoré sú v knižnici)
const kusy = (d, uprav, {SP, ciel = null}) => h('div', {trieda: 'spj-kusy'}, KUSY.map(([t, n]) => h('button', {type: 'button', 'data-kus': t, title: 'pridať – ' + n.toLowerCase(), onclick: async () => { const L = poradieVelkosti(t), id = await SP.najdiVelkost(ciel, {...d, kov: [novyKus(t, L[0], d.tvar)]}, L); uprav(x => pridajKus(x, t, id)); }}, ikonaZnacky({kod: RODINA[t] + '00', v: '', kov: [novyKus(t, poradieVelkosti(t)[0])]}, 20), h('span', {}, n))));
const kde = (d, uprav) => seg('Výška', d.v, KDE, v => uprav(x => { x.v = v; }), 'data-vyska');
const ako = (d, uprav) => { const i = d.kov.findIndex(k => k.t === 'skrutka'); return i < 0 ? null : seg('Skrutka', d.kov[i].ako || 'bok', AKO, v => uprav(x => { x.kov[i].ako = v; }), 'data-ako'); };

let lenVybrate = true;      // kam ide zmena obsahu: len vybraté (dostanú ďalšie číslo), alebo celý kód; drží sa, kým je appka otvorená
export function panelKodu(c, kod, P = []) {
  const SP = c.spoje, d = SP.detail(kod); if (!d) return []; const ids = P.map(p => p.id), vsetkych = c.m.prvky.filter(p => p.typ === 'spoj' && p.kod === kod).length, len = P.length > 0 && P.length < vsetkych;
  const uprav = fn => { if (len && lenVybrate) SP.zmenVybrate(ids, fn); else SP.zmenKod(kod, fn); }, o = {SP, ciel: ids[0] || null};
  return [h('div', {trieda: 'spj-h'}, ikonaZnacky(d, 24), nazov(d.n, t => SP.zmenKod(kod, x => { x.n = t; }))), cast('Kovanie'), len ? h('div', {trieda: 'rp-seg rp-seg-cela'}, [[true, 'Len vybraté'], [false, 'Všetky ' + kod]].map(([v, n]) => h('button', {type: 'button', trieda: lenVybrate === v ? 'on' : '', 'data-rozsah': v ? 'v' : 'k', onclick: () => { lenVybrate = v; c.K.nastav(() => {}); }}, n))) : null, ...kovanie(d, uprav, o),
    ...dalsie('spoj', [ako(d, uprav), kde(d, uprav), cast('Pridať'), kusy(d, uprav, o), ...(d.kov.length > 1 ? [cast('Odobrať'), ...d.kov.map((k, i) => h('button', {type: 'button', trieda: 'spj-kod', 'data-odober': i, onclick: () => uprav(x => { x.kov.splice(i, 1); })}, h('span', {}, diel(k.d).n), h('b', {}, '×')))] : [])].filter(Boolean))];
}
const zmenRad = k => v => p => { const r = {...(p.rad || {})}; if (v == null) delete r[k]; else r[k] = v; if (Object.keys(r).length) p.rad = r; else delete p.rad; };
export function panelSpojov(c, P) {
  const SP = c.spoje, V = SP.V(), ids = P.map(p => p.id), kod = spolocne(P, p => p.kod), R = P.map(p => ({p, r: V && V.spoje[p.id]})).filter(x => x.r), zle = new Map(); for (const {p, r} of R) if (r.preco) (zle.get(r.preco) || zle.set(r.preco, []).get(r.preco)).push(p.id);
  const vyberSpoje = L => c.K.vyber(L), kody = [...new Set(P.map(p => p.kod))].sort(), d = kod && SP.detail(kod), jednostranny = d && d.kov.some(k => k.n % 2 && ['uholnik', 'spojka', 'pas'].includes(k.t)), poRade = d && d.tvar === 'dlzka' && R.length === P.length && R.every(x => x.r.tvar === 'dlzka');
  const rucne = P.flatMap(p => [...((p.rad || {}).bez || []), ...((p.rad || {}).navyse || [])]).length, rad = k => v => SP.uprav(ids, zmenRad(k)(v)), po = P.map(p => (p.rad || {}).po || d && d.rad && d.rad.po), od = P.map(p => (p.rad || {}).od == null ? d && d.rad && d.rad.od : p.rad.od);
  return [P.length === 1 && R.length ? co(R[0].r.popis) : null, ...[...zle].map(([t, L]) => h('button', {type: 'button', trieda: 'spj-zle', 'data-dovod': '', onclick: () => vyberSpoje(L)}, (P.length > 1 ? L.length + '× ' : '') + t)),
    ...(kod ? panelKodu(c, kod, P) : kody.map(k => { const x = SP.detail(k); return h('button', {type: 'button', trieda: 'spj-kod', onclick: () => vyberSpoje(P.filter(p => p.kod === k).map(p => p.id))}, ikonaZnacky(x, 20), h('span', {}, (x || {n: k}).n), h('b', {}, P.filter(p => p.kod === k).length + '×')); })),
    jednostranny || poRade ? cast('Umiestnenie') : null, jednostranny ? tlacidlo('Na druhú stranu', 'data-strana', () => { const S = new Map(R.map(({p, r}) => [p.id, p.s || r.s || 1])); SP.uprav(ids, p => { p.s = -(S.get(p.id) || p.s || 1); }); }) : null,
    ...(poRade ? [pole('Rozostup', spolocne(po, x => x), 'mm', rad('po'), {min: 100, max: 20000, prazdne: true}), pole('Od konca', spolocne(od, x => x), 'mm', rad('od'), {min: 0, max: 5000, prazdne: true}), hodnota('Kusov', String(R.reduce((a, x) => a + x.r.n, 0))),
      rucne ? tlacidlo('Zrušiť ručné zmeny (' + rucne + ')', 'data-rad-vratit', () => SP.uprav(ids, p => { if (p.rad) { delete p.rad.bez; delete p.rad.navyse; if (!Object.keys(p.rad).length) delete p.rad; } })) : null] : []),
    P.length === 1 && R.length && R[0].r.m ? tlacidlo('Tu spoj netreba', 'data-netreba', () => { c.K.vyber([]); SP.netreba(ids[0]); }) : null].filter(Boolean);
}
// miesto bez spoja (krúžok na ploche): čo sa tu stretáva, návrh a „netreba“
export function panelMiesta(c, g) { const SP = c.spoje; return [co(g.popis), ...g.navrh.map(x => h('button', {type: 'button', trieda: 'spj-kod', 'data-poloz': x.kod, onclick: () => SP.poloz(g, x.kod, {rad: x.rad, novy: x.novy})}, ikonaZnacky(x.novy || SP.detail(x.kod), 20), h('span', {}, (x.novy || SP.detail(x.kod)).n), h('b', {}, x.kod))), g.netreba ? null : tlacidlo('Tu spoj netreba', 'data-netreba', () => SP.netreba(g.id))]; }

// ── nový detail: o.novy = {d (detail), ciel: null | {id (miesto), popis} | {k, b, popis} (drevá ukázané ručne), meno (dal mu ho používateľ)}
export const osadNovy = (SP, {d, ciel}) => ciel && d.kov.length ? ciel.id ? SP.skus(ciel.id, d) : SP.skusDreva(ciel, d) : null;
export function panelNoveho(c) {
  const SP = c.spoje, {d, ciel} = c.o.novy; if (!ciel) return [co('Ukáž, čo má spojiť')]; const o = {SP, ciel: ciel.id || null}, r = osadNovy(SP, c.o.novy), g = SP.V().miesta.find(q => q.id === ciel.id) || (r && r.miesto) || {}, uz = d.kov.length ? rovnaky(c.m, d) : null;
  const uprav = fn => c.K.nastav(M => { const x = M.spoj.novy; if (!x) return; fn(x.d); if (!x.meno) x.d.n = menoDetailu(x.d); });
  return [co(ciel.popis), cast('Z čoho'), kusy(d, uprav, {...o, ciel: ciel.id || {k: ciel.k, b: ciel.b}}), ...(d.kov.length ? [cast('Kovanie'), ...kovanie(d, uprav, {...o, odober: true}), ako(d, uprav), g.vys === 'hd' && d.tvar === 'bod' ? kde(d, uprav) : null, r && r.preco ? h('div', {trieda: 'spj-zle'}, r.preco) : null,
    ...(d.rad ? [cast('Umiestnenie'), pole('Rozostup', d.rad.po, 'mm', v => uprav(x => { x.rad.po = v; }), {min: 100, max: 20000}), pole('Od konca', d.rad.od, 'mm', v => uprav(x => { x.rad.od = v; }), {min: 0, max: 5000})] : []),
    cast(uz ? 'Taký už máš' : 'Názov'), uz ? h('div', {trieda: 'spj-kod', 'data-uz': uz}, ikonaZnacky(SP.detail(uz), 20), h('span', {}, SP.detail(uz).n), h('b', {}, uz)) : h('div', {trieda: 'spj-h'}, ikonaZnacky({...d, kod: kodNoveho(c.m, d)}, 24), nazov(d.n, t => c.K.nastav(M => { M.spoj.novy.d.n = t; M.spoj.novy.meno = true; }))),
    h('button', {type: 'button', trieda: 'spj-poloz', 'data-poloz-novy': '', title: 'Enter', onclick: () => polozNovy(c)}, 'Položiť')] : [])].filter(Boolean);
}
// položí skladaný detail (alebo ten, ktorý už taký je) a nechá ho v ruke
export function polozNovy(c) {
  const {novy} = c.o, SP = c.spoje; if (!novy || !novy.ciel || !novy.d.kov.length) return false; const {d, ciel} = novy, uz = rovnaky(c.m, d), kod = kodNoveho(c.m, d), std = uz && SP.detail(uz).rad, rad = std && (std.po !== d.rad.po || std.od !== d.rad.od) ? {...d.rad} : null, x = {rad, novy: uz ? null : {...JSON.parse(JSON.stringify(d)), kod}}, g = ciel.id && SP.V().miesta.find(q => q.id === ciel.id);
  c.K.nastav(M => Object.assign(M.spoj, {kod, novy: null, s: null, rad})); if (g) SP.poloz(g, kod, x); else SP.polozNaDreva(ciel.k, ciel.b, kod, x); return true;
}
