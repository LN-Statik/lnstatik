// Sklad v pravom paneli – provizórny sklad reziva (22. 12. používateľ: „vytvor provizórne aj sklad s rezivami“; 25. 12. 20:08 „sklad pridaj na pravú stranu“): hore, čo treba na tento projekt, pod tým, čo sa nastavuje – prierezy na sklade, kupovaná dĺžka, deliace body a preprava.
//   Pri rezive aj dosky a laty zo skladieb, murovaná stavba (model/vykazMuriva.js) a spojovací materiál (spoje/okno.js).
// Údaje sú v projekte (rezivo – model/delenie.js), počítač si ich pamätá pre ďalší nový projekt. Vlastník: tento súbor; zvonka skladKarta({stav, spoje}) → {prvok, zrus}.
import {h} from '../spolocne/ui.js';
import {nadpisPanela} from '../obal/panely.js';
import {pole, cast} from './polia.js';
import {drevaModelu} from '../model/dreva.js';
import {platneRezivo} from '../model/delenie.js';
import {vykazReziva} from '../model/vykaz.js';
import {vykazDosiek} from '../model/vykazDosiek.js';
import {vykazMuriva} from '../model/vykazMuriva.js';
import {vypisStuzenia} from '../model/stuzenie.js';
import {PREPRAVA} from '../model/ciapka.js';
import {zapamatajRezivo} from '../spolocne/skratky.js';
import {tabulkaMaterialu} from '../spoje/okno.js';

const cislo = v => v.toLocaleString('sk-SK');
export function skladKarta({stav: S, spoje: SP}) {
  const lavo = h('div', {trieda: 'sk-l'}), pravo = h('div', {trieda: 'sk-p'}), prvok = h('div', {trieda: 'sk rp'}, nadpisPanela('Sklad'), pravo, lavo), pusti = SP.drz();
  const zmen = fn => { S.zmen(M => { fn(M.rezivo); M.rezivo = platneRezivo(M.rezivo); }); zapamatajRezivo(S.p.model.rezivo); };
  function novy() { const a = h('input', {inputmode: 'numeric', placeholder: 'šírka', 'aria-label': 'nová šírka'}), b = h('input', {inputmode: 'numeric', placeholder: 'výška', 'aria-label': 'nová výška'}), pridaj = () => { const v = [+a.value, +b.value]; if (v.every(x => x > 0) && !S.p.model.rezivo.prierezy.some(q => q[0] === v[0] && q[1] === v[1])) zmen(r => { r.prierezy.push(v); r.prierezy.sort((p, q) => p[0] - q[0] || p[1] - q[1]); }); };
    for (const i of [a, b]) i.addEventListener('keydown', ev => { if (ev.key === 'Enter') pridaj(); ev.stopPropagation(); }); return h('div', {trieda: 'rp-r sk-novy'}, h('button', {type: 'button', trieda: 'pk-odkaz', 'data-sklad-pridaj': '', onclick: pridaj}, '+ Pridať prierez'), h('div', {trieda: 'rp-dv'}, a, h('i', {}, '×'), b)); }
  function kresli() {
    if (prvok.contains(document.activeElement) && document.activeElement.tagName === 'INPUT') document.activeElement.blur();
    const m = S.p.model, r = m.rezivo, daj = k => v => zmen(x => { x[k] = v; }), V = drevaModelu(m.prvky, m.typy, m.podlazia), L = vykazReziva(V, r), O = vykazDosiek(m, V), Q = vykazMuriva(m), ST = vypisStuzenia(V), jednotka = q => q ? cislo(q[0]) + ' ' + q[1] : '–', K = tabulkaMaterialu(m, SP.V());
    lavo.replaceChildren(cast('Prierezy na sklade'), h('div', {trieda: 'sk-prierezy'}, r.prierezy.map(([a, b]) => h('span', {'data-prierez': a + 'x' + b}, a + ' × ' + b, h('button', {type: 'button', title: 'odobrať', 'aria-label': 'odobrať ' + a + ' × ' + b, onclick: () => zmen(x => { x.prierezy = x.prierezy.filter(q => q[0] !== a || q[1] !== b); })}, '×')))), novy(), cast('Rezivo'), pole('Kupovaná dĺžka', r.dl, 'mm', daj('dl'), {min: 1000}), pole('Rezerva na rez', r.rez, 'mm', daj('rez'), {min: 0}), pole('Deliace body po', r.krok, 'mm', daj('krok'), {min: 50}), pole('Plech od uzla aspoň', r.uzol, 'mm', daj('uzol'), {min: 0}),
      h('p', {trieda: 'sk-body', 'data-sklad-body': ''}, Array.from({length: 40}, (_, i) => r.dl - r.rez - i * r.krok).filter(v => v > 0).reverse().map(cislo).join(' · ')),
      cast('Preprava'), pole('Najväčšia výška', r.vyska, 'mm', daj('vyska'), {prazdne: true, min: 500, placeholder: PREPRAVA.join(' / ')}));
    pravo.replaceChildren(cast('Treba na projekt'), h('div', {trieda: 'sk-tab'}, ...['Prierez', 'Kusov', 'Bežné m', 'Dosiek'].map(t => h('b', {}, t)), ...L.flatMap(x => [h('span', {trieda: x.naSklade ? '' : 'zle', title: x.naSklade ? null : 'prierez nie je na sklade'}, x.a + ' × ' + x.b), ...[x.kusov, x.bm, x.dosiek].map(v => h('span', {}, cislo(v)))])),
      L.some(x => !x.naSklade) ? h('p', {trieda: 'sk-zle'}, 'Červený prierez nie je na sklade') : '',
      ...(O.length ? [cast('Dosky a laty'), h('div', {trieda: 'sk-tab sk-tab5', 'data-vrstvy': ''}, ...['Vrstva', 'Hrúbka', 'Spolu', 'Dosiek', 'Sponiek'].map(t => h('b', {}, t)), ...O.flatMap(q => [h('span', {title: q.f ? q.f.map(cislo).join(' × ') : null}, q.n + (q.f ? ' ' + q.f.map(cislo).join(' × ') : '')), ...[cislo(q.t), q.bm ? cislo(q.bm) + ' m' : cislo(q.plocha) + ' m²', q.dosiek ? cislo(q.dosiek) : '–', q.sponiek ? cislo(q.sponiek) : '–'].map(v => h('span', {}, v))]))] : []), ...(ST.length ? [cast('Stuženie'), h('div', {trieda: 'sk-tab sk-tabs', 'data-stuzenie-vypis': ''}, ...ST.flatMap(q => [h('span', {}, q.znacka + ' ' + q.a + ' × ' + q.b + ' ' + q.tr), h('span', {}, q.kusy.map(([L, n]) => n + ' × ' + cislo(L)).join(', ')), h('span', {}, cislo(q.bm) + ' m')]))] : []), ...Q.flatMap(s => [cast(s.n), h('div', {trieda: 'sk-tab sk-tabm', 'data-murivo-vykaz': s.n}, ...s.L.flatMap(x => [h('span', {}, x.n), h('span', {}, jednotka(x.rozmer)), h('span', {}, x.objem ? cislo(x.objem) + ' m³' : '–'), h('span', {}, jednotka(x.pocet))]))]), ...(K.length ? [cast('Spojovací materiál'), ...K] : []));
  }
  kresli(); const odhlas = [S.naZmenu(kresli), SP.naZmenu(kresli)]; return {prvok, zrus() { odhlas.forEach(f => f()); pusti(); }};
}
