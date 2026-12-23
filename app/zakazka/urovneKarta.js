// Karta Podlažia v ľavej lište: úrovne stavby zhora nadol ako v reze (Strecha · podlažia · Základy). Klik = aktívna; ovládač ukázať · len táto · zamknúť; šípka = nastavenia úrovne; plus hore pridá podlažie navrch, plus dole pod najnižšie.
//   (23. 12. používateľ: „tie nastavenia podlaží sú zatiaľ slabé“, „podlažia sú dôležité.. pomocou nich sa viem ľahšie orientovať po stavbe a jednoduchšie by som mal vedieť selektovať“.)
//   Mazanie podlažia s obsahom sa potvrdí druhým klikom na to isté tlačidlo; všetko sa dá vrátiť krokom späť.
// Vlastník: tento súbor; model: podlazia.js, urovne.js. Zvonka urovneKarta({stav, zobrazenie, kreslenie, rozbalene (Set), obnov}) → () → obsah karty, vyskaM(mm) → „+2,800“.
import {h} from '../spolocne/ui.js';
import {ikonaK} from '../spolocne/ikonyK.js';
import {prvkyUrovne} from '../model/urovne.js';
import {pridajPodlazie, zmenVyskuStien, kopirujPodlazie, presunStrechu, zmazPodlazie, pocetPrvkov} from '../model/podlazia.js';
import {zalozenie} from '../model/zaklady.js';
import {ovladac} from './ovladacRiadku.js';

export const vyskaM = mm => (mm >= 0 ? '+' : '−') + (Math.abs(mm) / 1000).toFixed(3).replace('.', ',');
const prvkov = n => n + (n === 1 ? ' prvok' : n > 1 && n < 5 ? ' prvky' : ' prvkov');

export function urovneKarta({stav: S, zobrazenie: Z, kreslenie: K, rozbalene, obnov}) {
  let naZmazanie = null;      // id podlažia s obsahom, ktorého zmazanie čaká na druhý klik
  const m = () => S.p.model, prejdi = id => Z.nastav(st => { st.uroven = id; st.skryteU.delete(id); }), akcia = (t, data, fn, trieda = 'lp-akcia') => h('button', {trieda, type: 'button', [data]: '', onclick: fn}, t);
  const pole = (nazov, hodnota, uloz, {mm = true, ...o} = {}) => { const i = h('input', {value: hodnota, spellcheck: 'false', 'aria-label': nazov, ...(mm ? {inputmode: 'numeric'} : {}), ...o, onkeydown: ev => { if (ev.key === 'Enter') i.blur(); ev.stopPropagation(); }, onchange: () => { const t = i.value.trim(), v = Math.round(+t.replace(',', '.').replace(/\s/g, '')); if (mm ? t && Number.isFinite(v) : t) uloz(mm ? v : t); obnov(); }}); return h('label', {}, nazov, i, mm ? h('i', {}, 'mm') : null); };
  const zmen = (id, fn) => S.zmen(M => fn(M.podlazia.find(x => x.id === id), M));

  const vsetko = u => { const ids = prvkyUrovne(u, m()); return ids.length ? akcia('Vybrať všetko', 'data-vyber-uroven', () => { prejdi(u.id); K.nastroj('vyber'); K.vyber(ids); }) : null; };
  function podlazie(u) {
    const p = m().podlazia.find(x => x.id === u.pd), pocet = pocetPrvkov(m(), p.id), potvrd = naZmazanie === p.id;
    return [pole('Názov', p.n, t => zmen(p.id, x => { x.n = t.slice(0, 20); }), {mm: false}), pole('Podlaha', p.z, v => zmen(p.id, x => { x.z = v; })), pole('Výška stien', p.h, v => v > 0 && S.zmen(M => zmenVyskuStien(M, p.id, v))), vsetko(u),
      akcia('Kopírovať podlažie', 'data-kopia-podlazia', () => { let id = null; S.zmen(M => { id = kopirujPodlazie(M, p.id); }); prejdi(id); }),
      m().podlazia.length > 1 ? akcia(potvrd ? 'Zmazať aj s obsahom (' + prvkov(pocet) + ')' : 'Zmazať podlažie', 'data-zmaz-podlazie', () => { if (pocet && !potvrd) { naZmazanie = p.id; return obnov(); } naZmazanie = null; K.vyber([]); S.zmen(M => zmazPodlazie(M, p.id)); }, 'lp-zmaz') : null];
  }
  const strecha = u => [h('label', {}, 'Nad podlažím', h('select', {trieda: 'rp-sel', 'aria-label': 'strecha nad podlažím', 'data-strecha-nad': '', onchange: ev => { const kam = ev.target.value; S.zmen(M => presunStrechu(M, u.pd, kam)); prejdi('S:' + kam); }}, ...m().podlazia.map(p => h('option', {value: p.id, selected: p.id === u.pd}, p.n)))), vsetko(u)];
  function zaklady(u) { const Z0 = zalozenie(m()), uloz = k => v => S.zmen(M => { M.zadanie = M.zadanie || {}; M.zadanie.stavba = {...M.zadanie.stavba, [k]: v}; }); return [pole('Terén pod podlahou', Z0.teren, uloz('teren')), pole('Nezámrzná hĺbka', Z0.mraz, uloz('mraz')), vsetko(u)]; }

  return function karta() {
    const st = Z.st, akt = Z.uroven().id, plus = (kde, title) => h('button', {trieda: 'lp-plus', type: 'button', title, 'aria-label': title, 'data-pridaj-podlazie': kde, onclick: () => { let id = null; S.zmen(M => { id = pridajPodlazie(M, kde); }); prejdi(id); }}, ikonaK('plus', 14));
    if (naZmazanie && !m().podlazia.some(p => p.id === naZmazanie)) naZmazanie = null;
    return [plus('hore', 'pridať podlažie nad najvyššie'), ...Z.urovne().flatMap(u => { const k = 'p:' + u.id, otv = rozbalene.has(k), pd = m().podlazia.find(p => p.id === u.pd), len = st.lenPodlazie && akt === u.id;
      const r = h('div', {trieda: 'lp-r lp-pod' + (u.id === akt ? ' on' : '') + (otv ? ' otv' : '') + (st.skryteU.has(u.id) ? ' vyp' : ''), 'data-uroven-riadok': u.id, onclick: () => prejdi(u.id)},
        h('button', {trieda: 'lp-roz' + (otv ? ' otv' : ''), type: 'button', title: otv ? 'zbaliť' : 'nastavenia', onclick: ev => { ev.stopPropagation(); naZmazanie = null; otv ? rozbalene.delete(k) : rozbalene.add(k); obnov(); }}, ikonaK('dalej', 12)),
        h('b', {trieda: 'lp-meno'}, u.n), u.druh === 'podlazie' ? h('span', {trieda: 'lp-z'}, vyskaM(pd.z)) : null,
        ovladac(u.id, [!st.skryteU.has(u.id), len, st.zamknuteU.has(u.id)], [zap => Z.nastav(s => { zap ? s.skryteU.delete(u.id) : s.skryteU.add(u.id); }), zap => Z.nastav(s => { s.uroven = u.id; s.skryteU.delete(u.id); s.lenPodlazie = zap; }), zap => Z.nastav(s => { zap ? s.zamknuteU.add(u.id) : s.zamknuteU.delete(u.id); })]));
      return otv ? [r, h('div', {trieda: 'lp-uprava'}, {podlazie, strecha, zaklady}[u.druh](u))] : [r]; }), plus('dole', 'pridať podlažie pod najnižšie')];
  };
}
