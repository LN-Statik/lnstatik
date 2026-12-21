// Karta Projekt (21. 12. používateľ: „základné informácie o stavbe, zaťaženie snehom, vetrom, stále a premenné zaťaženia, skladby uložiť a neskôr použiť“).
// Karty vľavo (ako Správca): Stavba · Sneh · Vietor · Stále zaťaženia · Premenné zaťaženia · Skladby. Riadky podľa DIZAJN.md (popis vľavo, hodnota vpravo).
// Len zadanie (údaje projektu, krok späť ako každá zmena modelu); výpočty zaťažení budú na serveri. Skladby sa dajú uložiť do knižnice
// tohto počítača a použiť v inom projekte. Vlastník: tento súbor; zvonka projektKarta({stav}) → {prvok, zrus}.
import {h} from '../spolocne/ui.js';
import {idb} from '../spolocne/idb.js';
import {VOLBY, platneZadanie, tiazSkladby} from '../projekt/zadanie.js';
import {noveId} from '../projekt/model.js';

const KARTY = [['stavba', 'Stavba'], ['sneh', 'Sneh'], ['vietor', 'Vietor'], ['stale', 'Stále zaťaženia'], ['premenne', 'Premenné zaťaženia'], ['skladby', 'Skladby']];
const kniznica = idb('skladby');
const des = (v, d = 2) => v == null ? '' : String(+v.toFixed(d)).replace('.', ',');

export function projektKarta({stav: S}) {
  let karta = 'stavba', kniz = [];
  const taby = h('div', {trieda: 'sp-karty'}), obsah = h('div', {trieda: 'pk'}), nadpis = h('h1', {});
  const prvok = h('div', {trieda: 'sp'}, h('nav', {trieda: 'ns-nav sp-nav'}, taby), h('div', {trieda: 'sp-telo'}, nadpis, obsah));
  const Z = () => platneZadanie(S.p.model.zadanie);
  const zmen = fn => S.zmen(M => { const z = platneZadanie(M.zadanie); fn(z); M.zadanie = z; });

  // stavebné kocky (rovnaké ako pravý panel): text, číslo s jednotkou, výber, segmenty
  const kluc = el => { el.addEventListener('keydown', ev => { if (ev.key === 'Enter') el.blur(); ev.stopPropagation(); }); return el; };
  const riadok = (popis, hodnota) => h('div', {trieda: 'rp-r pk-r'}, h('span', {}, popis), hodnota);
  const text = (meno, hodnota, ulozit, ph = '') => kluc(h('input', {trieda: 'pk-text', value: hodnota || '', placeholder: ph, 'aria-label': meno, onchange: ev => ulozit(ev.target.value.trim())}));
  const cislo = (meno, hodnota, jednotka, ulozit, {min = 0, max = 1e6, d = 2} = {}) => {
    const i = kluc(h('input', {value: des(hodnota, d), inputmode: 'decimal', placeholder: '–', 'aria-label': meno, onchange: () => { const t = i.value.trim().replace(',', '.').replace(/\s/g, ''), v = +t; if (!t) return ulozit(null); if (Number.isFinite(v) && v >= min && v <= max) ulozit(v); else i.value = des(hodnota, d); }}));
    return jednotka ? h('div', {trieda: 'rp-dv'}, i, h('i', {}, jednotka)) : i;
  };
  const vyber = (meno, hodnota, moz, ulozit) => h('select', {trieda: 'rp-sel', 'aria-label': meno, onchange: ev => ulozit(ev.target.value || null)},
    h('option', {value: '', selected: !hodnota}, '–'), ...moz.map(([k, n]) => h('option', {value: k, selected: k === hodnota}, n)));
  const seg = (moz, hodnota, ulozit, znak) => h('div', {trieda: 'rp-seg pk-seg'}, moz.map(([k, n]) => h('button', {type: 'button', trieda: hodnota === k ? 'on' : '', [znak]: k, onclick: () => ulozit(hodnota === k ? null : k)}, n)));
  const dvojice = L => L.map(x => Array.isArray(x) ? x : [x, x]);
  const cast = t => h('div', {trieda: 'rp-sk'}, h('span', {}, t));
  const x = (title, f) => h('button', {trieda: 'pk-x', type: 'button', title, 'aria-label': title, onclick: f}, '×');
  const plus = (t, f, data) => h('button', {trieda: 'rp-zmaz rp-naviaz pk-plus', type: 'button', [data]: '', onclick: f}, '+ ' + t);

  function stavba(z) { const s = z.stavba, n = f => zmen(q => f(q.stavba));
    return [riadok('Názov stavby', text('názov stavby', s.nazov, v => n(o => { o.nazov = v; }))), riadok('Miesto', text('miesto', s.miesto, v => n(o => { o.miesto = v; }))),
      riadok('Nadmorská výška', cislo('nadmorská výška', s.nadmorska, 'm n. m.', v => n(o => { o.nadmorska = v; }), {min: -500, max: 9000, d: 0})),
      riadok('Druh stavby', vyber('druh stavby', s.druh, dvojice(VOLBY.druh), v => n(o => { o.druh = v; }))),
      cast('Spoľahlivosť'), riadok('Trieda následkov', seg(dvojice(VOLBY.trieda), s.trieda, v => n(o => { o.trieda = v; }), 'data-trieda')),
      riadok('Návrhová životnosť', seg(VOLBY.zivotnost.map(k => [k, k + ' r.']), s.zivotnost, v => n(o => { o.zivotnost = v; }), 'data-zivotnost'))]; }
  function sneh(z) { const s = z.sneh, n = f => zmen(q => f(q.sneh));
    return [riadok('Snehová oblasť', seg(dvojice(VOLBY.oblast), s.oblast, v => n(o => { o.oblast = v; }), 'data-oblast')),
      riadok('Zaťaženie snehom sk', cislo('zaťaženie snehom sk', s.sk, 'kN/m²', v => n(o => { o.sk = v; }), {max: 50})),
      riadok('Expozícia', seg(VOLBY.expozicia, s.expozicia, v => n(o => { o.expozicia = v; }), 'data-expozicia')),
      riadok('Tepelný súčiniteľ Ct', cislo('tepelný súčiniteľ', s.ct, '', v => n(o => { o.ct = v; }), {max: 5}))]; }
  function vietor(z) { const s = z.vietor, n = f => zmen(q => f(q.vietor));
    return [riadok('Rýchlosť vetra vb,0', cislo('rýchlosť vetra', s.vb0, 'm/s', v => n(o => { o.vb0 = v; }), {max: 100, d: 1})),
      riadok('Kategória terénu', seg(dvojice(VOLBY.teren), s.teren, v => n(o => { o.teren = v; }), 'data-teren')),
      riadok('Výška stavby', cislo('výška stavby', s.vyska, 'm', v => n(o => { o.vyska = v; }), {max: 500}))]; }

  // stále zaťaženia: zo skladby (tiaž sa doplní zo skladby) alebo vlastná hodnota; premenné: hodnota
  function zatazenia(z, druh) {
    const L = z[druh], zmenR = (id, f) => zmen(q => { const r = q[druh].find(y => y.id === id); if (r) f(r); }), skl = z.skladby.map(s => [s.id, s.n || s.id.toUpperCase()]);
    const out = L.map(r => h('div', {trieda: 'pk-karta', 'data-zataz': r.id},
      h('div', {trieda: 'pk-hl'}, text('názov', r.n, v => zmenR(r.id, o => { o.n = v; }), druh === 'stale' ? 'napr. krytina' : 'napr. úžitkové'), x('odobrať', () => zmen(q => { q[druh] = q[druh].filter(y => y.id !== r.id); }))),
      druh === 'stale' ? riadok('Skladba', vyber('skladba', r.skladba, skl, v => zmenR(r.id, o => { o.skladba = v; }))) : null,
      druh === 'stale' && r.skladba ? riadok('Tiaž gk', h('b', {trieda: 'rp-hodn'}, des((z.skladby.find(s => s.id === r.skladba) ? tiazSkladby(z.skladby.find(s => s.id === r.skladba)) : 0), 3) + ' kN/m²'))
        : riadok(druh === 'stale' ? 'Tiaž gk' : 'Zaťaženie qk', cislo('hodnota', druh === 'stale' ? r.gk : r.qk, 'kN/m²', v => zmenR(r.id, o => { o[druh === 'stale' ? 'gk' : 'qk'] = v; }), {max: 1000, d: 3})),
      riadok('Pôsobí na', vyber('pôsobí na', r.kde, VOLBY.kde, v => zmenR(r.id, o => { o.kde = v; })))));
    return [...out, plus(druh === 'stale' ? 'Stále zaťaženie' : 'Premenné zaťaženie', () => zmen(q => { q[druh].push({id: noveId(q[druh], druh === 'stale' ? 'g' : 'q'), n: '', kde: 'strecha'}); }), 'data-pridaj-zataz')];
  }

  // skladby: vrstvy (materiál, hrúbka mm, objemová tiaž kN/m³), súčet; uložiť do knižnice / pridať z knižnice
  function skladby(z) {
    const zmenS = (id, f) => zmen(q => { const s = q.skladby.find(y => y.id === id); if (s) f(s); });
    const out = z.skladby.map(s => h('div', {trieda: 'pk-karta', 'data-skladba': s.id},
      h('div', {trieda: 'pk-hl'}, text('názov skladby', s.n, v => zmenS(s.id, o => { o.n = v; }), 'napr. strecha – škridla'), h('b', {trieda: 'pk-sucet'}, des(tiazSkladby(s), 3) + ' kN/m²'), x('zmazať skladbu', () => zmen(q => { q.skladby = q.skladby.filter(y => y.id !== s.id); }))),
      h('div', {trieda: 'pk-vrstvy'}, h('span', {}, 'Materiál'), h('span', {}, 'Hrúbka'), h('span', {}, 'γ kN/m³'), h('span', {}),
        ...s.vrstvy.flatMap((w, i) => [text('materiál', w.m, v => zmenS(s.id, o => { o.vrstvy[i].m = v; })), cislo('hrúbka', w.t, '', v => zmenS(s.id, o => { o.vrstvy[i].t = v; }), {max: 5000, d: 0}),
          cislo('objemová tiaž', w.g, '', v => zmenS(s.id, o => { o.vrstvy[i].g = v; }), {max: 200}), x('odobrať vrstvu', () => zmenS(s.id, o => { o.vrstvy.splice(i, 1); }))])),
      h('div', {trieda: 'pk-akcie'}, h('button', {trieda: 'pk-odkaz', type: 'button', 'data-vrstva': '', onclick: () => zmenS(s.id, o => { o.vrstvy.push({m: '', t: null, g: null}); })}, '+ vrstva'),
        h('button', {trieda: 'pk-odkaz', type: 'button', 'data-do-kniznice': s.id, onclick: async () => { await kniznica.put(s.id + '-' + Date.now().toString(36), {n: s.n, vrstvy: s.vrstvy}).catch(() => null); nacitajKniznicu(); }}, 'Uložiť do knižnice'))));
    out.push(plus('Nová skladba', () => zmen(q => { q.skladby.push({id: noveId(q.skladby, 's'), n: '', vrstvy: [{m: '', t: null, g: null}]}); }), 'data-nova-skladba'));
    if (kniz.length) out.push(cast('Knižnica tohto počítača'), ...kniz.map(k => h('div', {trieda: 'rp-r pk-r'}, h('span', {}, k.n || 'bez názvu'),
      h('button', {trieda: 'pk-odkaz', type: 'button', 'data-z-kniznice': '', onclick: () => zmen(q => { q.skladby.push({id: noveId(q.skladby, 's'), n: k.n, vrstvy: JSON.parse(JSON.stringify(k.vrstvy))}); })}, 'Použiť'))));
    return out;
  }
  const nacitajKniznicu = () => kniznica.vsetky().then(L => { kniz = (L || []).filter(k => k && Array.isArray(k.vrstvy)).slice(0, 200); if (karta === 'skladby') kresli(); }).catch(() => {});

  function kresli() {
    if (obsah.contains(document.activeElement) && document.activeElement.tagName === 'INPUT') return;      // nerušiť písanie
    const z = Z(); nadpis.textContent = KARTY.find(k => k[0] === karta)[1];
    taby.replaceChildren(...KARTY.map(([k, n]) => h('button', {type: 'button', trieda: k === karta ? 'on' : '', 'data-karta-pk': k, onclick: () => { karta = k; kresli(); }}, n)));
    obsah.replaceChildren(...[karta === 'stavba' ? stavba(z) : karta === 'sneh' ? sneh(z) : karta === 'vietor' ? vietor(z) : karta === 'skladby' ? skladby(z) : zatazenia(z, karta)].flat().filter(Boolean));
  }
  const odhlas = S.naZmenu(kresli); nacitajKniznicu(); kresli();
  return {prvok, zrus: odhlas};
}
