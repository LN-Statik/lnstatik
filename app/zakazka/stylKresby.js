// Vzhľad kresby v pravom paneli (plocha aj výkresy): typ čiary, hrúbka, mierka typu, farba, druh šrafy, výplň uzavretej čiary a výška písma.
// Vlastník: tento súbor; zvonka stylKresby({farby, vyplne (farby výplne), roz (predvolený rozostup šrafy)}?) → {riadkyStylu(hodnoty, nastav(fn), srafa?), castVyplne([{vypln, farba}…], nastav) (výplň uzavretých – kresba.js), castSrafy(hodnoty, nastav) (pri nástroji aj ako sa kreslí – hodnoty.tvar), vyskaPisma(vp, nastav), druhaStrana(prvky, nastav) (čiara so značkami len na jednej strane), oznacenie(prvky, nastav) (popis viazaný na prvok)} – riadky panela; null = rôzne hodnoty vybratých.
import {h, s} from '../spolocne/ui.js';
import {HRUBKY, FARBY as FARBY_PLOCHY} from '../model/kresba.js';
import {jednostranna} from '../model/typyCiar.js';
import {vyberCiary, vyberSrafy} from './vzorkovnik.js';
import {pole, cast, seg, tlacidlo, spolocne, dole} from './polia.js';

const ikonaTvaru = (...D) => s('svg', {viewBox: '0 0 16 12', width: 16, height: 12, 'aria-hidden': 'true'}, ...D.map(([d, vypln]) => s('path', {d, fill: vypln ? 'currentColor' : 'none', stroke: vypln ? 'none' : 'currentColor', 'stroke-width': 1.5, 'stroke-linejoin': 'round'})));
const TVARY_SRAFY = () => [['plocha', ikonaTvaru(['M2 1.5h12v9H2z'], ['M8 4a2 2 0 1 0 .01 0z', true]), 'Klik dovnútra – celá uzavretá plocha aj s otvormi'], ['obrys', ikonaTvaru(['M2 9.5 4.5 2.5l9 1-2 7z'], ['M.8 8.3h2.4v2.4H.8zM3.3 1.3h2.4v2.4H3.3zM12.3 2.3h2.4v2.4h-2.4z', true]), 'Obrys po bodoch']];
const VYPLNE_PLOCHY = ['#3A4149', '#6F7A86', '#8A6B3E', '#2F5C94', '#2F6E57', '#7A3442', '#8A7A2E'], DRUHY_VYPLNE = [['bez', 'Bez'], ['farba', 'Farba'], ['srafa', 'Šrafa']], druhVyplne = p => !p.vypln ? 'bez' : p.vypln.vzor === 'plna' ? 'farba' : 'srafa';
export function stylKresby({farby: FARBY = FARBY_PLOCHY, vyplne = VYPLNE_PLOCHY, roz = 100} = {}) {      // na papieri iné farby ako na tmavej ploche
  // vzhľad kresby: typ, hrúbka · mierka typu čiary (vždy – 21. 12. používateľ: „chýba mierka typu čiary“), farba
  function riadkyStylu(o, nastav, srafa = false) {      // srafa: bez typu čiary a jeho mierky (šrafa má svoj zoznam)
    const hr = h('select', {trieda: 'rp-sel', 'aria-label': 'hrúbka čiary', 'data-hrubka': '', onchange: () => nastav(x => { x.hrubka = +hr.value; })},
      ...(o.hrubka == null ? [h('option', {value: '', selected: true, disabled: true}, 'rôzne')] : []), ...HRUBKY.map(v => h('option', {value: v, selected: v === o.hrubka}, String(v).replace('.', ','))));      // mm sa nepíše (ako v ukážke: 0,5 · 20)
    const mierka = h('input', {value: o.mierka == null ? '' : String(o.mierka).replace('.', ','), inputmode: 'decimal', placeholder: o.mierka == null ? '–' : '', 'aria-label': 'mierka typu', title: 'mierka typu čiary'});
    { mierka.addEventListener('keydown', ev => { if (ev.key === 'Enter') mierka.blur(); ev.stopPropagation(); }); mierka.addEventListener('change', () => { const v = +mierka.value.replace(',', '.'); if (v >= 0.1 && v <= 1e4) nastav(x => { x.mierka = v; }); }); }
    return [cast('Vzhľad'), srafa ? null : dole(vyberCiary(o.ciara, k => nastav(x => { x.ciara = k; })), 'druh'),
      srafa ? h('div', {trieda: 'rp-r'}, h('span', {}, 'Hrúbka'), hr) : h('div', {trieda: 'rp-r'}, h('span', {}, 'Hrúbka · mierka'), h('div', {trieda: 'rp-dv rp-dv-sel'}, hr, h('i', {}, '·'), mierka)),
      riadokFarby(farby(o.farba, f => nastav(x => { x.farba = f; })))];
  }
  const riadokFarby = F => h('div', {trieda: 'rp-r rp-farby-r'}, h('span', {}, 'Farba'), h('div', {trieda: 'rp-farby'}, ...F));
  // farby: ponuka + vlastná (tlačidlo s dúhou otvorí výber farby); vlastná farba prvku sa ukáže ako ďalšia vzorka
  function farby(akt, nastav, F = FARBY) {
    const vzorka = f => { const b = h('button', {type: 'button', trieda: akt === f ? 'on' : '', title: f, 'aria-label': 'farba ' + f, 'data-farba': f, onclick: () => nastav(f)}); b.style.background = f; return b; };
    const vyber = h('input', {type: 'color', value: akt && /^#[0-9A-Fa-f]{6}$/.test(akt) ? akt : '#E6E9EE', 'aria-label': 'vlastná farba', 'data-vlastna': '', onchange: ev => nastav(ev.target.value.toUpperCase())});
    return [...F.map(vzorka), akt && !F.includes(akt) ? vzorka(akt) : null, h('label', {trieda: 'rp-farba-vl', title: 'vlastná farba'}, vyber)];
  }
  // šrafa (22. 12. používateľ: „zoznam ako pre typ čiary… nerozober to na vzor a typ čiary“): druh šrafy zo zoznamu, mierka (rozostup) a uhol
  const castSrafy = (o, nastav) => [cast('Šrafa'), o.tvar ? dole(seg('Kreslí sa', o.tvar, TVARY_SRAFY(), v => nastav(x => { x.tvar = v; }), 'data-tvar-srafy')) : null, dole(vyberSrafy(o.vzor, k => nastav(x => { x.vzor = k; })), 'druh'),
    dole(pole('Mierka', o.roz, 'mm', v => nastav(x => { x.roz = v; })), 'miera'), pole('Uhol', o.uhol, '°', v => nastav(x => { x.uhol = v; }), {min: -360, max: 360})];
  // výplň uzavretej čiary a kruhu (23. 12. používateľ): bez, farba alebo šrafa; šrafa má predvolene farbu čiary
  function castVyplne(P, nastav) {
    const druh = spolocne(P, druhVyplne), spol = k => spolocne(P, p => p.vypln && p.vypln[k]), zmen = o => nastav(p => { if (p.vypln) p.vypln = {...p.vypln, ...o}; });
    const daj = d => nastav(p => { if (d === 'bez') delete p.vypln; else if (druhVyplne(p) !== d) p.vypln = {roz, uhol: 0, ...p.vypln, vzor: d === 'farba' ? 'plna' : 'sikma', farba: d === 'farba' ? vyplne[0] : null}; });
    return [cast('Výplň'), h('div', {trieda: 'rp-seg rp-seg-cela'}, DRUHY_VYPLNE.map(([k, n]) => h('button', {type: 'button', trieda: druh === k ? 'on' : '', 'data-vypln': k, onclick: () => daj(k)}, n))),
      ...(druh === 'srafa' ? [vyberSrafy(spol('vzor'), k => zmen({vzor: k})), pole('Mierka', spol('roz'), 'mm', v => zmen({roz: v})), pole('Uhol', spol('uhol'), '°', v => zmen({uhol: v}), {min: -360, max: 360}), riadokFarby(farby(spolocne(P, p => p.vypln.farba || p.farba), f => zmen({farba: f})))] : []),
      druh === 'farba' ? riadokFarby(farby(spol('farba'), f => zmen({farba: f}), vyplne)) : null];
  }
  const vyskaPisma = (vp, nastav) => pole('Výška písma', vp, 'mm', v => nastav(x => { x.vp = v; }), {max: 1e4});
  const druhaStrana = (P, nastav) => P.every(p => p.typ === 'ciara' && jednostranna(p.ciara)) ? dole(tlacidlo('Značky na druhú stranu', 'data-druha-strana', () => nastav(x => { x.body.reverse(); }))) : null;
  // popis viazaný na prvok: celé alebo krátke označenie; Vlastné = text ostane a ďalej sa mení len rukou
  const oznacenie = (P, nastav) => P.every(p => p.typ === 'popis' && p.e) ? [seg('Znenie', P.every(p => p.e.k) ? 'kratke' : P.some(p => p.e.k) ? null : 'cele', [['cele', 'Celé'], ['kratke', 'Krátke'], ['vlastne', 'Vlastné']], v => nastav(p => { if (v === 'vlastne') delete p.e; else if (v === 'kratke') p.e.k = true; else delete p.e.k; }), 'data-oznacenie')] : [];
  return {riadkyStylu, castSrafy, castVyplne, vyskaPisma, druhaStrana, oznacenie};
}
