// Vzhľad kresby v pravom paneli (plocha aj výkresy): typ čiary, hrúbka, mierka typu, farba, druh šrafy a výška písma.
// Vlastník: tento súbor; zvonka stylKresby(panel, farby?) → {riadkyStylu(hodnoty, nastav(fn), srafa?), castSrafy(hodnoty, nastav), vyskaPisma(vp, nastav)} – riadky panela; null = rôzne hodnoty vybratých; panel = prvok, vedľa ktorého sa otvorí zoznam.
import {h, s} from '../spolocne/ui.js';
import {HRUBKY, FARBY as FARBY_PLOCHY, TYPY} from '../model/kresba.js';
import {VZORY_SRAFY, tvar} from '../model/kresbaTvary.js';
import {pole, cast} from './polia.js';

export function stylKresby(prvok, FARBY = FARBY_PLOCHY) {      // na papieri iné farby ako na tmavej ploche
  // štýl kresby (čiara, obdĺžnik, kruh): hrúbka, farba, typ čiary, mierka typu – pre nástroj aj pre vybraté prvky (hodnoty spolu = null pri rôznych)
  const vzorka = typ => { const V = (TYPY.find(t => t[0] === typ) || TYPY[0])[3], k = 30 / Math.max(24, V.reduce((a, b) => a + b, 0) * 1.2);      // vzor zmenšený tak, aby sa zmestili aspoň ~1,2 opakovania
    const ciara = typ === 'vlnovka' ? s('polyline', {points: Array.from({length: 11}, (_, i) => (2 + i * 3) + ',' + (i % 2 ? 2.5 : 7.5)).join(' '), fill: 'none', stroke: 'currentColor', 'stroke-width': 1.3, 'stroke-linejoin': 'round'})
      : s('line', {x1: 2, y1: 5, x2: 32, y2: 5, stroke: 'currentColor', 'stroke-width': 1.5, 'stroke-linecap': 'round', 'stroke-dasharray': V.length ? V.map(v => Math.max(0.01, v * k)).join(' ') : '0'});
    return s('svg', {viewBox: '0 0 34 10', width: 34, height: 10, 'aria-hidden': 'true'}, ciara); };
  // výber zo zoznamu (typ čiary, šrafa): tlačidlo s ukážkou a názvom → zoznam zvlášť vedľa panela (ukážka, názov, krátky popis); zatvorí sa výberom, klikom mimo alebo Esc
  // polozky = [[kľúč, názov, popis]…], vzorka(kľúč) → svg, znak = data-atribút (tlačidlo: data-<znak>y, položka: data-<znak>)
  function zoznam(popis, akt, polozky, vzorka, vyber, znak) {
    const T = polozky.find(t => t[0] === akt), tl = h('button', {type: 'button', trieda: 'rp-typ', ['data-' + znak + 'y']: '', 'aria-haspopup': 'listbox', title: T ? T[1] + ' – ' + T[2] : null}, T ? vzorka(T[0]) : null, h('span', {}, T ? T[1] : 'rôzne'));
    let zoz = null;
    const zavri = () => { if (!zoz) return; zoz.remove(); zoz = null; document.removeEventListener('pointerdown', mimo, true); document.removeEventListener('keydown', esc, true); };
    const mimo = ev => { if (!zoz.contains(ev.target) && !tl.contains(ev.target)) zavri(); }, esc = ev => { if (ev.key === 'Escape') { ev.stopPropagation(); zavri(); } };
    tl.addEventListener('click', () => {
      if (zoz) return zavri();
      zoz = h('div', {trieda: 'rp-zoz', role: 'listbox'}, polozky.map(([k, n, opis]) => h('button', {type: 'button', role: 'option', trieda: k === akt ? 'on' : '', ['data-' + znak]: k, onclick: () => { zavri(); vyber(k); }}, vzorka(k), h('span', {}, n), h('small', {}, opis))));
      const r = tl.getBoundingClientRect(), pl = prvok.parentNode.getBoundingClientRect(), pr = prvok.getBoundingClientRect();
      zoz.classList.add('rp-zoz-plav'); prvok.parentNode.append(zoz);
      zoz.style.right = Math.round(pl.right - pr.left + 8) + 'px'; zoz.style.top = Math.round(Math.max(8, Math.min(r.top - pl.top - 8, pl.height - zoz.offsetHeight - 8))) + 'px';
      document.addEventListener('pointerdown', mimo, true); document.addEventListener('keydown', esc, true);
    });
    return h('div', {trieda: 'rp-r'}, h('span', {}, popis), tl);
  }
  // ukážka šrafy: skutočný vzor (ten istý výpočet ako na ploche) v malom obdĺžniku
  const vzorkaSrafy = k => { const O = tvar({typ: 'srafa', body: [[0, 0], [340, 0], [340, 100], [0, 100]], vzor: k, roz: 55, uhol: 0});
    return s('svg', {viewBox: '0 0 34 10', width: 34, height: 10, 'aria-hidden': 'true'}, ...O.plochy.map(() => s('rect', {x: 0, y: 0, width: 34, height: 10, fill: 'currentColor', 'fill-opacity': 0.8})),
      s('path', {d: O.ciary.map(c => 'M' + c.B.map(q => (q[0] / 10).toFixed(1) + ' ' + (10 - q[1] / 10).toFixed(1)).join('L')).join(''), fill: 'none', stroke: 'currentColor', 'stroke-width': 0.8, 'stroke-linecap': 'round'})); };
  // vzhľad kresby: typ, hrúbka · mierka typu čiary (vždy – 21. 12. používateľ: „chýba mierka typu čiary“), farba
  function riadkyStylu(o, nastav, srafa = false) {      // srafa: bez typu čiary a jeho mierky (šrafa má svoj zoznam)
    const hr = h('select', {trieda: 'rp-sel', 'aria-label': 'hrúbka čiary', 'data-hrubka': '', onchange: () => nastav(x => { x.hrubka = +hr.value; })},
      ...(o.hrubka == null ? [h('option', {value: '', selected: true, disabled: true}, 'rôzne')] : []), ...HRUBKY.map(v => h('option', {value: v, selected: v === o.hrubka}, String(v).replace('.', ','))));      // mm sa nepíše (ako v ukážke: 0,5 · 20)
    const mierka = h('input', {value: o.mierka == null ? '' : String(o.mierka).replace('.', ','), inputmode: 'decimal', placeholder: o.mierka == null ? '–' : '', 'aria-label': 'mierka typu', title: 'mierka typu čiary'});
    { mierka.addEventListener('keydown', ev => { if (ev.key === 'Enter') mierka.blur(); ev.stopPropagation(); }); mierka.addEventListener('change', () => { const v = +mierka.value.replace(',', '.'); if (v >= 0.1 && v <= 1e4) nastav(x => { x.mierka = v; }); }); }
    return [cast('Vzhľad'), srafa ? null : zoznam('Typ', o.ciara, TYPY, vzorka, k => nastav(x => { x.ciara = k; }), 'typ'),
      srafa ? h('div', {trieda: 'rp-r'}, h('span', {}, 'Hrúbka'), hr) : h('div', {trieda: 'rp-r'}, h('span', {}, 'Hrúbka · mierka'), h('div', {trieda: 'rp-dv rp-dv-sel'}, hr, h('i', {}, '·'), mierka)),
      h('div', {trieda: 'rp-r rp-farby-r'}, h('span', {}, 'Farba'), h('div', {trieda: 'rp-farby'}, ...farby(o.farba, f => nastav(x => { x.farba = f; }))))];
  }
  // farby: ponuka + vlastná (tlačidlo s dúhou otvorí výber farby); vlastná farba prvku sa ukáže ako ďalšia vzorka
  function farby(akt, nastav) {
    const vzorka = f => { const b = h('button', {type: 'button', trieda: akt === f ? 'on' : '', title: f, 'aria-label': 'farba ' + f, 'data-farba': f, onclick: () => nastav(f)}); b.style.background = f; return b; };
    const vyber = h('input', {type: 'color', value: akt && /^#[0-9A-Fa-f]{6}$/.test(akt) ? akt : '#E6E9EE', 'aria-label': 'vlastná farba', 'data-vlastna': '', onchange: ev => nastav(ev.target.value.toUpperCase())});
    return [...FARBY.map(vzorka), akt && !FARBY.includes(akt) ? vzorka(akt) : null, h('label', {trieda: 'rp-farba-vl', title: 'vlastná farba'}, vyber)];
  }
  // šrafa (22. 12. používateľ: „zoznam ako pre typ čiary… nerozober to na vzor a typ čiary“): druh šrafy zo zoznamu, mierka (rozostup) a uhol
  const castSrafy = (o, nastav) => [cast('Šrafa'), zoznam('Šrafa', o.vzor, VZORY_SRAFY, vzorkaSrafy, k => nastav(x => { x.vzor = k; }), 'vzor'),
    pole('Mierka', o.roz, 'mm', v => nastav(x => { x.roz = v; })), pole('Uhol', o.uhol, '°', v => nastav(x => { x.uhol = v; }), {min: -360, max: 360})];
  const vyskaPisma = (vp, nastav) => pole('Výška písma', vp, 'mm', v => nastav(x => { x.vp = v; }), {max: 1e4});
  return {riadkyStylu, castSrafy, vyskaPisma};
}
