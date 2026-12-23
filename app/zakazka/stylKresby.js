// Vzhľad kresby v pravom paneli (plocha aj výkresy): typ čiary, hrúbka, mierka typu, farba, druh šrafy a výška písma.
// Vlastník: tento súbor; zvonka stylKresby(farby?) → {riadkyStylu(hodnoty, nastav(fn), srafa?), castSrafy(hodnoty, nastav), vyskaPisma(vp, nastav), druhaStrana(prvky, nastav) (čiara so značkami len na jednej strane)} – riadky panela; null = rôzne hodnoty vybratých.
import {h} from '../spolocne/ui.js';
import {HRUBKY, FARBY as FARBY_PLOCHY} from '../model/kresba.js';
import {jednostranna} from '../model/typyCiar.js';
import {vyberCiary, vyberSrafy} from './vzorkovnik.js';
import {pole, cast, tlacidlo} from './polia.js';

export function stylKresby(FARBY = FARBY_PLOCHY) {      // na papieri iné farby ako na tmavej ploche
  // vzhľad kresby: typ, hrúbka · mierka typu čiary (vždy – 21. 12. používateľ: „chýba mierka typu čiary“), farba
  function riadkyStylu(o, nastav, srafa = false) {      // srafa: bez typu čiary a jeho mierky (šrafa má svoj zoznam)
    const hr = h('select', {trieda: 'rp-sel', 'aria-label': 'hrúbka čiary', 'data-hrubka': '', onchange: () => nastav(x => { x.hrubka = +hr.value; })},
      ...(o.hrubka == null ? [h('option', {value: '', selected: true, disabled: true}, 'rôzne')] : []), ...HRUBKY.map(v => h('option', {value: v, selected: v === o.hrubka}, String(v).replace('.', ','))));      // mm sa nepíše (ako v ukážke: 0,5 · 20)
    const mierka = h('input', {value: o.mierka == null ? '' : String(o.mierka).replace('.', ','), inputmode: 'decimal', placeholder: o.mierka == null ? '–' : '', 'aria-label': 'mierka typu', title: 'mierka typu čiary'});
    { mierka.addEventListener('keydown', ev => { if (ev.key === 'Enter') mierka.blur(); ev.stopPropagation(); }); mierka.addEventListener('change', () => { const v = +mierka.value.replace(',', '.'); if (v >= 0.1 && v <= 1e4) nastav(x => { x.mierka = v; }); }); }
    return [cast('Vzhľad'), srafa ? null : vyberCiary(o.ciara, k => nastav(x => { x.ciara = k; })),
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
  const castSrafy = (o, nastav) => [cast('Šrafa'), vyberSrafy(o.vzor, k => nastav(x => { x.vzor = k; })),
    pole('Mierka', o.roz, 'mm', v => nastav(x => { x.roz = v; })), pole('Uhol', o.uhol, '°', v => nastav(x => { x.uhol = v; }), {min: -360, max: 360})];
  const vyskaPisma = (vp, nastav) => pole('Výška písma', vp, 'mm', v => nastav(x => { x.vp = v; }), {max: 1e4});
  const druhaStrana = (P, nastav) => P.every(p => p.typ === 'ciara' && jednostranna(p.ciara)) ? tlacidlo('Značky na druhú stranu', 'data-druha-strana', () => nastav(x => { x.body.reverse(); })) : null;
  return {riadkyStylu, castSrafy, vyskaPisma, druhaStrana};
}
