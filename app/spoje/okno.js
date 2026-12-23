// Okno Spoje – montáž celej zákazky: značka, kód, čo to je, z čoho sa jeden skladá a koľko ich je. Hore, čo ešte nie je v poriadku. Klik na riadok spoje ukáže na ploche.
// Vlastník: tento súbor; zvonka spojeKarta({stav, spoje, naUkaz(ids spojov), naBez()}) → {prvok, zrus}, tabulkaMaterialu(model, výsledok) → prvky tabuľky spojovacieho materiálu (okno Sklad) alebo [].
import {h, vymen} from '../spolocne/ui.js';
import {vypis} from './vypis.js';
import {popisObsahu} from './detaily.js';
import {rozlis} from './znacky.js';
import {ikonaZnacky} from './ikona.js';

const cislo = v => v.toLocaleString('sk-SK');
export function spojeKarta({stav: S, spoje: SP, naUkaz, naBez}) {
  const telo = h('div', {trieda: 'spj-vypis'}), stav = h('div', {trieda: 'spj-suhrn'}), prvok = h('div', {trieda: 'sk'}, h('h1', {}, 'Spoje'), stav, telo), pusti = SP.drz();
  function kresli() {
    const m = S.p.model, V = SP.V(); if (!V) return vymen(stav, SP.chyba() || 'Počítam spoje…'); const {detaily} = vypis(m, V), D = detaily.map(q => SP.detail(q.kod)), cisla = rozlis(D), spoje = m.prvky.filter(p => p.typ === 'spoj'), zle = spoje.filter(p => V.spoje[p.id] && V.spoje[p.id].preco).map(p => p.id), bez = V.miesta.filter(g => !g.tiche && !g.netreba && !g.spoje.length).length;
    const udaj = (n, pocet, data, klik) => h('button', {type: 'button', [data]: '', disabled: !pocet, onclick: klik}, h('span', {}, n), h('b', {}, cislo(pocet)));
    vymen(stav, udaj('Bez spoja', bez, 'data-okno-bez', naBez), udaj('Nesedí', zle.length, 'data-okno-nesedi', () => naUkaz(zle)));
    vymen(telo, detaily.length ? [h('div', {trieda: 'spj-hlava'}, ...['', 'Kód', 'Spoj', 'Zloženie jedného', 'Kusov'].map(t => h('b', {}, t))), detaily.map((q, i) => h('button', {type: 'button', trieda: 'spj-riadok', 'data-okno-kod': q.kod, title: 'ukázať na ploche', onclick: () => naUkaz(spoje.filter(p => p.kod === q.kod).map(p => p.id))}, ikonaZnacky(D[i], 24, cisla.get(q.kod)), h('span', {}, q.kod), h('span', {}, q.n), h('span', {trieda: 'spj-zlozenie'}, popisObsahu(D[i])), h('b', {}, cislo(q.ks))))] : h('p', {}, 'V projekte zatiaľ nie je žiadny spoj.'));
  }
  kresli(); const odhlas = [S.naZmenu(kresli), SP.naZmenu(kresli)]; return {prvok, zrus() { odhlas.forEach(f => f()); pusti(); }};
}
export function tabulkaMaterialu(m, V) { const {material} = V ? vypis(m, V) : {material: []}; return material.length ? [h('div', {trieda: 'sk-tab dva', 'data-material-spojov': ''}, ...material.flatMap(({skupina, polozky}) => [h('b', {}, skupina), h('b', {}, 'Kusov'), ...polozky.flatMap(q => [h('span', {}, q.n), h('span', {}, cislo(q.ks))])]))] : []; }
