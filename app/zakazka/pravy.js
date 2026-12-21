// Pravý panel (ako v starej appke): nastavenia práve používaného nástroja alebo vybratých prvkov. Bez nástroja a výberu je skrytý.
//   Stena: hrúbka, výška (vrch pomúrnice od podlahy; prázdne = podľa podlažia), pomúrnica (šírka × výška); pri jednej stene aj dĺžka.
//   Strešná rovina: sklon, presah, odkvap od vrchu stien; pri jednej streche hrany (sklon / štít, uhol).
// Hodnoty sa zapisujú po Enter alebo odchode z poľa; pri viacerých prvkoch s rôznou hodnotou je pole prázdne („rôzne“).
// Vlastník: tento súbor; zvonka pravyPanel({stav, kreslenie, zobrazenie}) → {prvok}.
import {h} from '../spolocne/ui.js';
import {odcitaj, jednotkovy, plus, dlzka} from '../model/rovina.js';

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
  const nadpis = t => h('div', {trieda: 'rp-h'}, h('b', {}, t));
  const spolocne = (L, f) => { const v = L.map(f); return v.every(x => x === v[0]) ? v[0] : null; };

  function nastrojStena() { const o = K.moznosti.stena, n = fn => K.nastav(M => fn(M.stena));
    return [nadpis('Murovaná stena'), pole('Hrúbka', o.t, 'mm', v => n(x => { x.t = v; })),
      pole('Výška', o.v, 'mm', v => n(x => { x.v = v; }), {prazdne: true, placeholder: String(Z.podlazie().h)}),
      h('label', {trieda: 'rp-r rp-ch'}, h('span', {}, 'Pomúrnica'), h('input', {type: 'checkbox', checked: o.pom, onchange: ev => n(x => { x.pom = ev.target.checked; })})),
      o.pom ? pole('Pomúrnica šírka', o.ps, 'mm', v => n(x => { x.ps = v; })) : null, o.pom ? pole('Pomúrnica výška', o.pv, 'mm', v => n(x => { x.pv = v; })) : null]; }
  function nastrojStrecha() { const o = K.moznosti.strecha, n = fn => K.nastav(M => fn(M.strecha));
    return [nadpis('Strešná rovina'), pole('Sklon', o.u, '°', v => n(x => { x.u = v; }), {max: 89}), pole('Presah', o.presah, 'mm', v => n(x => { x.presah = v; }), {min: 0}),
      pole('Odkvap od vrchu stien', o.dz, 'mm', v => n(x => { x.dz = v; }), {min: -1e5})]; }

  // vybraté prvky – úprava všetkých naraz
  function vyber(ids) {
    const P = S.p.model.prvky.filter(p => ids.includes(p.id)), W = P.filter(p => p.typ === 'stena'), R = P.filter(p => p.typ === 'strecha');
    const zmenVsetky = (typ, fn) => S.zmen(M => M.prvky.forEach(p => { if (ids.includes(p.id) && p.typ === typ) fn(p); }));
    const out = [nadpis(P.length === 1 ? (W.length ? 'Stena ' : 'Strecha ') + P[0].id.toUpperCase() : 'Vybraté (' + P.length + ')')];
    if (W.length) {
      if (P.length > 1) out.push(h('div', {trieda: 'rp-sk'}, 'Steny (' + W.length + ')'));
      if (W.length === 1) { const w = W[0]; out.push(pole('Dĺžka', dlzka(odcitaj(w.b, w.a)), 'mm', v => zmenVsetky('stena', p => { p.b = plus(p.a, jednotkovy(odcitaj(p.b, p.a)), v).map(Math.round); }))); }
      out.push(pole('Hrúbka', spolocne(W, w => w.t), 'mm', v => zmenVsetky('stena', p => { p.t = v; })), pole('Výška', spolocne(W, w => w.v), 'mm', v => zmenVsetky('stena', p => { p.v = v; })),
        pole('Pomúrnica šírka', spolocne(W, w => w.pom ? w.pom.s : 0), 'mm', v => zmenVsetky('stena', p => { p.pom = v ? {s: v, v: p.pom ? p.pom.v : K.moznosti.stena.pv} : null; }), {min: 0}),
        pole('Pomúrnica výška', spolocne(W, w => w.pom ? w.pom.v : 0), 'mm', v => zmenVsetky('stena', p => { if (p.pom) p.pom.v = v; })));
    }
    if (R.length) {
      if (P.length > 1) out.push(h('div', {trieda: 'rp-sk'}, 'Strechy (' + R.length + ')'));
      out.push(pole('Sklon (všetky hrany)', spolocne(R, r => spolocne(r.hrany.filter(x => x.d === 'sklon'), x => x.u)), '°', v => zmenVsetky('strecha', p => p.hrany.forEach(x => { x.u = v; })), {max: 89}),
        pole('Presah', spolocne(R, r => r.presah), 'mm', v => zmenVsetky('strecha', p => { p.presah = v; }), {min: 0}),
        pole('Odkvap od vrchu stien', spolocne(R, r => r.dz || 0), 'mm', v => zmenVsetky('strecha', p => { p.dz = v; }), {min: -1e5}));
      if (R.length === 1) { const r = R[0];
        out.push(h('div', {trieda: 'rp-sk'}, 'Hrany'), ...r.hrany.map((x, i) => { const a = r.body[i], b = r.body[(i + 1) % r.body.length];
          return h('div', {trieda: 'rp-hr'}, h('span', {}, (i + 1) + ' · ' + (dlzka(odcitaj(b, a)) / 1000).toFixed(2).replace('.', ',') + ' m'),
            h('div', {trieda: 'rp-seg'}, ['sklon', 'stit'].map(d => h('button', {type: 'button', trieda: x.d === d ? 'on' : '', onclick: () => zmenVsetky('strecha', p => { p.hrany[i].d = d; })}, d === 'sklon' ? 'Sklon' : 'Štít'))),
            x.d === 'sklon' ? pole('', x.u, '°', v => zmenVsetky('strecha', p => { p.hrany[i].u = v; }), {max: 89}) : h('i', {trieda: 'rp-hr-p'})); })); }
    }
    out.push(h('button', {trieda: 'rp-zmaz', type: 'button', onclick: () => { K.vyber([]); S.zmen(M => { M.prvky = M.prvky.filter(p => !ids.includes(p.id)); }); }}, 'Zmazať'));
    return out;
  }

  function kresli() {
    if (prvok.contains(document.activeElement) && document.activeElement.tagName === 'INPUT' && document.activeElement.type !== 'checkbox') return;      // nerušiť písanie
    const n = K.aktivny(), ids = K.vybrane(), obsah = n === 'stena' ? nastrojStena() : n === 'strecha' ? nastrojStrecha() : ids.length ? vyber(ids) : null;
    prvok.hidden = !obsah; if (obsah) prvok.replaceChildren(...obsah.filter(Boolean));
  }
  K.naZmenu(kresli); S.naZmenu(kresli); Z.naZmenu(kresli); kresli();
  return {prvok};
}
