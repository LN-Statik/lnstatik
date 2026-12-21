// Pravý panel (ako v starej appke): nastavenia práve používaného nástroja alebo vybratých prvkov. Bez nástroja a výberu je skrytý.
//   Stena (nástroj): kreslí sa os / ľavý / pravý líc, hrúbka, výška (prázdne = podľa podlažia), pomúrnica.
//   Stena (vybratá): čo ostane na mieste pri zmene hrúbky (os / ľavý / pravý líc), hrúbka, výška, pomúrnica; pri jednej stene dĺžka a posun líca o vzdialenosť (rohy idú s ňou).
//   Strešná rovina: sklon, presah, odkvap od vrchu stien; pri jednej streche hrany (sklon / štít, uhol).
// Hodnoty sa zapisujú po Enter alebo odchode z poľa; pri viacerých prvkoch s rôznou hodnotou je pole prázdne („rôzne“).
// Vlastník: tento súbor; zvonka pravyPanel({stav, kreslenie, zobrazenie}) → {prvok}.
import {h, s} from '../spolocne/ui.js';
import {POMURNICE} from '../projekt/model.js';
import {odcitaj, jednotkovy, kolmy, dlzka} from '../model/rovina.js';
import {posunKoniec, posunRovnobezne, zmenHrubku, zmenLic} from '../model/upravy.js';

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

  // vybraté prvky – úprava všetkých naraz
  function vyber(ids) {
    const P = S.p.model.prvky.filter(p => ids.includes(p.id)), W = P.filter(p => p.typ === 'stena'), R = P.filter(p => p.typ === 'strecha');
    const zmenVsetky = (typ, fn) => S.zmen(M => M.prvky.forEach(p => { if (ids.includes(p.id) && p.typ === typ) fn(p); }));
    const out = [nadpis(P.length === 1 ? (W.length ? 'Stena ' : 'Strecha ') + P[0].id.toUpperCase() : 'Vybraté (' + P.length + ')')];
    if (W.length) {
      if (P.length > 1) out.push(h('div', {trieda: 'rp-sk'}, 'Steny (' + W.length + ')'));
      const jedna = (fn) => S.zmen(M => { const w = M.prvky.find(p => p.id === W[0].id); if (w) fn(M.prvky, w); });
      if (W.length === 1) { const w = W[0]; out.push(pole('Dĺžka', dlzka(odcitaj(w.b, w.a)), 'mm', v => jedna((L, x) => posunKoniec(L, x, 'b', [x.a[0] + jednotkovy(odcitaj(x.b, x.a))[0] * v, x.a[1] + jednotkovy(odcitaj(x.b, x.a))[1] * v])))); }
      out.push(seg('Čiara steny', spolocne(W, w => w.ref || 'os'), REF, v => S.zmen(M => M.prvky.filter(p => ids.includes(p.id) && p.typ === 'stena').forEach(p => zmenLic(M.prvky, p, v)))),
        pole('Hrúbka', spolocne(W, w => w.t), 'mm', v => S.zmen(M => M.prvky.filter(p => ids.includes(p.id) && p.typ === 'stena').forEach(p => zmenHrubku(M.prvky, p, v)))), pole('Výška', spolocne(W, w => w.v), 'mm', v => zmenVsetky('stena', p => { p.v = v; })),
        pole('Pomúrnica šírka', spolocne(W, w => w.pom ? w.pom.s : 0), 'mm', v => zmenVsetky('stena', p => { p.pom = v ? {s: v, v: p.pom ? p.pom.v : K.moznosti.stena.pv} : null; }), {min: 0}),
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
