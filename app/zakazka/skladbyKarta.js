// Skladby na karte Projekt: zoznam skladieb projektu, jedna otvorená na úpravu – obrázok rezu a vrstvy (látka, hrúbka, objemová tiaž, poradie ťahaním). Nová sa vyberie z pripravených (ponukaSkladieb.js).
// Vlastník: tento súbor; zvonka skladbyKarta({S, kocky (text, cislo – projektKarta.js), prekresli, otvorena?}) → {riadky() → prvky, otvor(id)}.
import {h} from '../spolocne/ui.js';
import {noveId} from '../projekt/model.js';
import {DRUHY_SKLADIEB, NOSNE, vrstvaZ, sJadrom, hrubka} from '../model/skladba.js';
import {SKUPINY_LATOK, latka, jeKladena} from '../model/latky.js';
import {formatDosky, sponkyVrstvy} from '../model/dosky.js';
import {upravSkladbu, odoberSkladbu, pridajSkladbu, pouzitie, tiazVProjekte} from '../model/skladbyProjektu.js';
import {obrazokSkladby} from './obrazokSkladby.js';
import {obsahPonuky, doKniznice} from './ponukaSkladieb.js';
import {oknoVedla} from './oknoVedla.js';
import {srafaSvg, ciaraSvg, skupinyVzorov} from './vzorkovnik.js';

const des = (v, d = 2) => v == null ? '' : String(+v.toFixed(d)).replace('.', ',');
const vzorka = (x, w, v) => !x || !x.s ? h('i', {trieda: 'sk-nic'}) : x.folia ? ciaraSvg(x.s, w, v) : srafaSvg(x.s, w, v, 7);
const SKUPINY = SKUPINY_LATOK.map(([n, L]) => [n, L.map(x => [x.k, x.n])]), SO_ZIADNOU = [['Medzera', [['', 'bez výplne']]], ...SKUPINY.filter(([n]) => n === 'Izolácie')];

export function skladbyKarta({S, kocky: {text, cislo}, prekresli, otvorena = null}) {
  const zmen = (id, fn) => S.zmen(M => upravSkladbu(M, id, fn));
  // výber látky v okne pod tlačidlom
  const vyberLatky = (x, popis, vyber, skupiny = SKUPINY) => { const tl = h('button', {type: 'button', trieda: 'sk-latka', title: popis, 'aria-label': popis, 'data-latka': x ? x.k : ''}, vzorka(x, 30, 18));
    oknoVedla(tl, 'vz', zavri => skupinyVzorov({akt: x ? x.k : null, skupiny, znak: 'latkaVyber', trieda: 'vz-srafy', polozka: ([k, n]) => h('button', {}, vzorka(latka(k), 62, 40), h('span', {}, n)), vyber: k => { zavri(); vyber(k || null); }})); return tl; };

  function riadokVrstvy(s, v, i, J) {
    const u = fn => zmen(s.id, o => fn(o.vrstvy[i], o)), ram = v.jadro && !v.k, rost = !v.jadro && v.b > 0, zvyrazni = on => () => { const g = riadok.closest('.sk-karta').querySelector(`[data-vrstva="${i}"]`); if (g) g.classList.toggle('on', on); };
    const riadok = h('div', {trieda: 'sk-r', 'data-riadok': i, onpointerenter: zvyrazni(true), onpointerleave: zvyrazni(false)}, h('span', {trieda: 'sk-uchop', title: 'potiahnuť na iné miesto', 'data-tahaj': '', onpointerdown: ev => tahaj(ev, s, i)}, String(i + 1)),
      ram ? h('i', {trieda: 'sk-latka sk-ram'}) : vyberLatky(latka(v.k), 'látka', k => u((o, sk) => { const n = vrstvaZ(k); sk.vrstvy[i] = v.jadro ? {k: n.k, m: n.m, t: n.t, g: n.g, jadro: true} : n; })), text('názov vrstvy', v.m, t => u(o => { o.m = t; }), ram ? NOSNE[s.d] || NOSNE.podlaha : 'vrstva'),
      v.jadro && J ? h('b', {title: 'podľa prvku'}, des(J.t, 1)) : cislo('hrúbka', v.t, '', t => u(o => { o.t = t; }), {max: 5000, d: 1}), ram ? h('span') : cislo('objemová tiaž', v.g, '', g => u(o => { o.g = g; }), {max: 200}), h('button', {trieda: 'pk-x', type: 'button', title: 'odobrať vrstvu', 'aria-label': 'odobrať vrstvu', onclick: () => zmen(s.id, o => { o.vrstvy.splice(i, 1); })}, '×'));
    if (v.k && jeKladena(v.k)) { const [w, d] = formatDosky(v), S0 = sponkyVrstvy(v), f = (j, x) => x && u(o => { const a = [w, d]; a[j] = x; o.f = a; }), sp = (j, x) => x && u(o => { const a = [S0.okraj, S0.pole]; a[j] = x; o.sp = a; }); return [riadok, h('div', {trieda: 'sk-dopln', 'data-doplnok': i}, h('span', {}, 'formát'), cislo('šírka dosky', w, '', x => f(0, x), {min: 300, max: 7000, d: 0}), h('span', {}, '×'), cislo('dĺžka dosky', d, '', x => f(1, x), {min: 300, max: 7000, d: 0}), h('span', {title: 'rozostup na okraji a v poli dosky'}, 'sponky'), cislo('sponky na okraji', S0.okraj, '', x => sp(0, x), {min: 20, max: 1000, d: 0}), cislo('sponky v poli', S0.pole, '', x => sp(1, x), {min: 20, max: 1000, d: 0}))]; }
    if (!ram && !rost) return [riadok]; const vypln = vyberLatky(latka(v.v), 'výplň', k => u(o => { o.v = k; }), SO_ZIADNOU);
    return [riadok, h('div', {trieda: 'sk-dopln', 'data-doplnok': i}, ...(rost ? [h('span', {}, 'šírka'), cislo('šírka laty', v.b, '', b => u(o => { if (b) o.b = b; }), {min: 5, max: 1000, d: 0}), h('span', {}, 'po'), cislo('rozstup lát', v.roz, '', r => u(o => { if (r) o.roz = r; }), {min: 20, max: 5000, d: 0})] : []), h('span', {}, 'výplň'), vypln, ram && v.v ? cislo('hrúbka výplne', v.tv, '', t => u(o => { if (t) o.tv = t; else delete o.tv; }), {min: 1, max: 5000, d: 0}) : null)];
  }
  // presunutie vrstvy: čiara ukazuje, kam si sadne; skok až po pustení
  function tahaj(ev, s, i) {
    ev.preventDefault(); const L = [...ev.target.closest('.sk-vrstvy').querySelectorAll('[data-riadok]')], ciel = y => { const j = L.findIndex(r => { const b = r.getBoundingClientRect(); return y < b.top + b.height / 2; }); return j < 0 ? L.length : j; }; let j = i;
    const pohyb = e => { j = ciel(e.clientY); L.forEach((r, q) => { r.classList.toggle('sk-pred', q === j && j !== i && j !== i + 1); r.classList.toggle('sk-za', q === L.length - 1 && j === L.length && i !== L.length - 1); }); }, koniec = () => { document.removeEventListener('pointermove', pohyb); document.removeEventListener('pointerup', koniec); L.forEach(r => r.classList.remove('sk-pred', 'sk-za')); if (j !== i && j !== i + 1) zmen(s.id, o => { const [v] = o.vrstvy.splice(i, 1); o.vrstvy.splice(j > i ? j - 1 : j, 0, v); }); };
    document.addEventListener('pointermove', pohyb); document.addEventListener('pointerup', koniec);
  }
  function karta(s) {
    const m = S.p.model, P = pouzitie(m, s.id), J = (P[0] || {}).jadro || null, L = sJadrom(s, J), on = otvorena === s.id, sucet = h('b', {trieda: 'pk-sucet'}, des(hrubka(s, J), 0) + ' mm · ' + des(tiazVProjekte(m, s), 2) + ' kN/m²'), prepni = () => { otvorena = on ? null : s.id; prekresli(); };
    if (!on) return h('button', {type: 'button', trieda: 'pk-karta sk-mala', 'data-skladba': s.id, onclick: prepni}, obrazokSkladby(L, s.d || 'stena', 92, 46), h('span', {}, s.n || 'bez názvu'), sucet);
    const pridaj = h('button', {trieda: 'pk-odkaz', type: 'button', 'data-vrstva-nova': ''}, '+ vrstva'); oknoVedla(pridaj, 'vz', zavri => skupinyVzorov({akt: null, skupiny: SKUPINY, znak: 'latkaVyber', trieda: 'vz-srafy', polozka: ([k, n]) => h('button', {}, vzorka(latka(k), 62, 40), h('span', {}, n)), vyber: k => { zavri(); zmen(s.id, o => { o.vrstvy.push(vrstvaZ(k)); }); }}));
    return h('div', {trieda: 'pk-karta sk-karta', 'data-skladba': s.id},
      h('div', {trieda: 'pk-hl'}, text('názov skladby', s.n, v => zmen(s.id, o => { o.n = v; }), 'názov skladby'), sucet, h('button', {trieda: 'pk-x', type: 'button', title: 'zavrieť úpravu', 'aria-label': 'zavrieť úpravu', 'data-zbal': '', onclick: prepni}, '–'), h('button', {trieda: 'pk-x', type: 'button', title: 'zmazať skladbu', 'aria-label': 'zmazať skladbu', onclick: () => { otvorena = null; S.zmen(M => odoberSkladbu(M, s.id)); }}, '×')),
      h('div', {trieda: 'sk-telo'}, h('div', {}, obrazokSkladby(L, s.d || 'stena', 250, 190), h('div', {trieda: 'rp-seg rp-seg-cela'}, DRUHY_SKLADIEB.map(([k, n]) => h('button', {type: 'button', trieda: s.d === k ? 'on' : '', 'data-druh-skladby': k, onclick: () => zmen(s.id, o => { o.d = k; })}, n))), P.length ? h('p', {trieda: 'sk-kde'}, [...new Set(P.map(q => q.n))].join(', ')) : null),
        h('div', {trieda: 'sk-vrstvy'}, h('div', {trieda: 'sk-r sk-hl'}, h('span'), h('span'), h('span', {}, s.d === 'stena' ? 'Zvonka dnu' : 'Zhora nadol'), h('span', {}, 'Hrúbka'), h('span', {trieda: 'sk-male'}, 'kN/m³'), h('span')), ...s.vrstvy.flatMap((v, i) => riadokVrstvy(s, v, i, J)),
          h('div', {trieda: 'pk-akcie'}, pridaj, s.vrstvy.some(v => v.jadro) ? null : h('button', {trieda: 'pk-odkaz', type: 'button', 'data-nosna': '', onclick: () => zmen(s.id, o => { o.vrstvy.push({k: null, m: '', t: 140, g: null, jadro: true, v: null}); })}, '+ nosná vrstva'), h('button', {trieda: 'pk-odkaz', type: 'button', 'data-do-kniznice': s.id, onclick: ev => { doKniznice(s).then(() => { ev.target.textContent = 'Uložené v počítači'; }); }}, 'Uložiť do počítača')))));
  }
  function riadky() {
    const nova = h('button', {trieda: 'rp-zmaz rp-naviaz pk-plus', type: 'button', 'data-nova-skladba': ''}, '+ Nová skladba');
    oknoVedla(nova, 'sk-okno', zavri => [...obsahPonuky({skladby: [], vyber: vzor => { zavri(); S.zmen(M => { otvorena = pridajSkladbu(M, vzor); }); }}), h('button', {type: 'button', trieda: 'pk-odkaz sk-bez', 'data-prazdna-skladba': '', onclick: () => { zavri(); S.zmen(M => { const L = M.zadanie.skladby, id = noveId(L, 's'); L.push({id, n: '', d: 'stena', vrstvy: [{k: null, m: '', t: 140, g: null, jadro: true, v: 'mw'}]}); otvorena = id; }); }}, 'Prázdna')]);
    return [...S.p.model.zadanie.skladby.map(karta), nova];
  }
  return {riadky, otvor: id => { otvorena = id; }};
}
