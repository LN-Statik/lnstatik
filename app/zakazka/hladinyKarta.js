// Karta Hladiny v ľavom paneli: len tie, ktoré majú prvky na aktívnej úrovni, aktívna a prázdne (21. 12. používateľ). Klik = aktívna (nové prvky idú do nej), dvojklik na názov = premenovať, ovládač ukázať · len táto · zamknúť, šípka = vlastnosti (21. 12.: „tlačiť alebo nie, priehľadnosť…“).
// Vlastník: tento súbor; zvonka hladinyKarta({stav, zobrazenie, rozbalene (Set), obnov}) → () → obsah karty.
import {h} from '../spolocne/ui.js';
import {ikonaNastroja} from '../obal/ikony.js';
import {noveId} from '../projekt/model.js';
import {vUrovni} from '../model/urovne.js';
import {ovladac, sipka} from './ovladacRiadku.js';

const prvkov = n => n + ' ' + (n === 1 ? 'prvok' : n > 1 && n < 5 ? 'prvky' : 'prvkov');
export function hladinyKarta({stav: S, zobrazenie: Z, rozbalene, obnov}) {
  const m = () => S.p.model;
  function riadok(x) {
    const hlP = p => p.hl || m().hladiny[0].id, pocet = m().prvky.filter(p => hlP(p) === x.id).length, id = x.id, hl = f => S.zmen(M => { const y = M.hladiny.find(z => z.id === id); if (y) f(y); }), otv = rozbalene.has('h:' + id), akt = Z.hladina().id;
    const meno = h('span', {trieda: 'lp-meno', title: 'dvojklik = premenovať', ondblclick: () => { const i = h('input', {value: x.n, spellcheck: 'false', onkeydown: ev => { if (ev.key === 'Enter') i.blur(); ev.stopPropagation(); }, onchange: () => { const t = i.value.trim(); if (t) hl(y => { y.n = t.slice(0, 30); }); else obnov(); }}); meno.replaceWith(i); i.focus(); i.select(); }}, x.n);
    const r = h('div', {trieda: 'lp-r lp-hl-r' + (otv ? ' otv' : '') + (id === akt ? ' on' : '') + (x.vid === false ? ' vyp' : ''), onclick: () => Z.nastav(st => { st.hladina = id; })}, sipka(otv, 'vlastnosti hladiny', () => { otv ? rozbalene.delete('h:' + id) : rozbalene.add('h:' + id); obnov(); }, {'data-vlastnosti': id}), meno,
      ovladac(id, [x.vid !== false, Z.st.lenHladina === id, !!x.zam], [zap => hl(y => { y.vid = zap; }), zap => Z.nastav(s => { s.lenHladina = zap ? id : null; }), zap => hl(y => { y.zam = zap; })]));
    if (!otv) return r;
    return [r, h('div', {trieda: 'lp-uprava lp-vl'},
      h('label', {}, 'Tlačiť', h('input', {type: 'checkbox', trieda: 'rp-prep', role: 'switch', 'aria-label': 'Tlačiť', checked: x.tlac !== false, 'data-tlac': id, onchange: ev => hl(y => { y.tlac = ev.target.checked; })})),
      h('label', {trieda: 'lp-prieh'}, 'Priehľadnosť', h('input', {type: 'range', min: 0, max: 90, step: 10, value: x.prieh || 0, 'aria-label': 'priehľadnosť', 'data-prieh': id, onchange: ev => hl(y => { y.prieh = +ev.target.value; })}), h('i', {}, (x.prieh || 0) + ' %')),
      h('span', {trieda: 'lp-pocet'}, prvkov(pocet)),
      m().hladiny.length > 1 && !pocet ? h('button', {trieda: 'lp-akcia lp-zmaz', type: 'button', onclick: () => S.zmen(M => { M.hladiny = M.hladiny.filter(z => z.id !== id); })}, 'Zmazať hladinu') : null)];
  }
  return function karta() {
    const akt = Z.hladina().id, u = Z.uroven(), hlP = p => p.hl || m().hladiny[0].id, tu = x => x.id === akt || m().prvky.some(p => hlP(p) === x.id && vUrovni(u, m(), p)) || !m().prvky.some(p => hlP(p) === x.id);
    return [m().hladiny.filter(tu).map(riadok), h('button', {trieda: 'lp-plus', type: 'button', title: 'pridať hladinu', onclick: () => S.zmen(M => { const id = noveId(M.hladiny, 'h'); M.hladiny.push({id, n: 'Hladina ' + id.slice(1), vid: true, zam: false, tlac: true, prieh: 0}); })}, ikonaNastroja('sjNovy', 14))];
  };
}
