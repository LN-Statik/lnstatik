// Panel Hladiny vpravo pod vlastnou ikonou (26. 12. používateľ: „hladiny by som možno aj presunul na pravú stranu“, „pre hladiny na pravo sprav ikonu“): len tie, ktoré majú prvky na aktívnej úrovni, aktívna a prázdne (21. 12.).
//   Klik = aktívna (nové prvky idú do nej), ovládač ukázať · len táto · zamknúť. Šípka (aj dvojklik) prejde na kartu hladiny s názvom, tlačou a priehľadnosťou, šípka v hlavičke vráti zoznam (26. 12. „toto nechcem rozbaľovacie.. nech prejde na ďalšiu kartu“).
//   Zatvorí ho len jeho ikona, nie klik na plochu ani Esc (22. 12. používateľ).
// Vlastník: tento súbor; zvonka hladinyPanel({stav, zobrazenie}) → {prvok, zrus()} (obal/panely.js).
import {h, vymen} from '../spolocne/ui.js';
import {ikonaNastroja, znak} from '../obal/ikony.js';
import {tl} from '../obal/sleduj.js';
import {noveId} from '../projekt/model.js';
import {vUrovni} from '../model/urovne.js';
import {ovladac} from './ovladacRiadku.js';

const prvkov = n => n + ' ' + (n === 1 ? 'prvok' : n > 1 && n < 5 ? 'prvky' : 'prvkov');
export function hladinyPanel({stav: S, zobrazenie: Z}) {
  let otvorena = null; const prvok = h('div', {trieda: 'lp'});      // hladina, ktorej karta je otvorená (null = zoznam)
  const m = () => S.p.model, patri = p => p.hl || m().hladiny[0].id, pocet = id => m().prvky.filter(p => patri(p) === id).length, zmen = (id, f) => S.zmen(M => { const x = M.hladiny.find(z => z.id === id); if (x) f(x); }), otvor = id => { otvorena = id; kresli(); };
  const tu = () => { const akt = Z.hladina().id, u = Z.uroven(); return m().hladiny.filter(x => x.id === akt || !pocet(x.id) || m().prvky.some(p => patri(p) === x.id && vUrovni(u, m(), p))); };
  const tri = x => ovladac(x.id, [x.vid !== false, Z.st.lenHladina === x.id, !!x.zam], [zap => zmen(x.id, y => { y.vid = zap; }), zap => Z.nastav(st => { st.lenHladina = zap ? x.id : null; }), zap => zmen(x.id, y => { y.zam = zap; })]);
  const riadok = x => h('div', {trieda: 'lp-r lp-hl-r' + (x.id === Z.hladina().id ? ' on' : '') + (x.vid === false ? ' vyp' : ''), 'data-hladina': x.id, onclick: () => Z.nastav(st => { st.hladina = x.id; }), ondblclick: () => otvor(x.id)}, h('span', {trieda: 'lp-meno'}, x.n), tri(x), tl({n: 'Vlastnosti hladiny', data: {'data-vlastnosti': x.id}}, ev => { ev.stopPropagation(); otvor(x.id); }, 'lp-dalej', znak('dalej', 14)));
  const nova = () => S.zmen(M => { const id = noveId(M.hladiny, 'h'); M.hladiny.push({id, n: 'Hladina ' + id.slice(1), vid: true, zam: false, tlac: true, prieh: 0}); });
  const zoznam = () => [h('h2', {}, h('span', {}, 'Hladiny'), tl({n: 'Pridať hladinu', data: {'data-hladina-nova': ''}}, nova, 'lp-hore', ikonaNastroja('sjNovy', 16))), h('div', {trieda: 'lp-telo'}, tu().map(riadok))];
  const karta = x => { const n = pocet(x.id); return [h('h2', {trieda: 'lp-spat'}, tl({n: 'Späť na hladiny', data: {'data-na-hladiny': ''}}, () => otvor(null), 'lp-hore', znak('vlavo', 18)), h('span', {}, x.n), tri(x)),
    h('div', {trieda: 'lp-telo lp-uprava'}, h('label', {}, 'Názov', h('input', {value: x.n, maxlength: 30, spellcheck: 'false', 'data-hladina-nazov': x.id, onkeydown: ev => { if (ev.key === 'Enter') ev.target.blur(); ev.stopPropagation(); }, onchange: ev => { const t = ev.target.value.trim(); if (t) zmen(x.id, y => { y.n = t; }); else kresli(); }})),
      h('label', {}, 'Tlačiť', h('input', {type: 'checkbox', trieda: 'rp-prep', role: 'switch', checked: x.tlac !== false, 'data-tlac': x.id, onchange: ev => zmen(x.id, y => { y.tlac = ev.target.checked; })})),
      h('label', {trieda: 'lp-prieh'}, 'Priehľadnosť', h('input', {type: 'range', min: 0, max: 90, step: 10, value: x.prieh || 0, 'data-prieh': x.id, onchange: ev => zmen(x.id, y => { y.prieh = +ev.target.value; })}), h('i', {}, (x.prieh || 0) + ' %')),
      h('span', {trieda: 'lp-pocet'}, prvkov(n)), m().hladiny.length > 1 && !n ? h('button', {trieda: 'lp-akcia lp-zmaz', type: 'button', onclick: () => { otvorena = null; S.zmen(M => { M.hladiny = M.hladiny.filter(z => z.id !== x.id); }); }}, 'Zmazať hladinu') : null)]; };
  function kresli() { const e = document.activeElement; if (prvok.contains(e) && e.type === 'text') return; const x = m().hladiny.find(z => z.id === otvorena); vymen(prvok, x ? karta(x) : zoznam()); }      // nerušiť písanie
  kresli(); const odhlas = [S, Z].map(x => x.naZmenu(kresli)); return {prvok, zrus() { odhlas.forEach(f => f()); }};
}
