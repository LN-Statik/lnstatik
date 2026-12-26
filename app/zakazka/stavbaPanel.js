// Ľavý panel stavby – otvorí ho tlačidlo na karte podlaží (25. 12. 20:32 „tu chcem mať možnosť to rozbaliť na panel“): Podlažia (presné nastavenia – urovneKarta.js) · Prvky (čo v dome je a čo vidno – zoznamPrvkov.js) · Hladiny (hladinyKarta.js).
//   Klik na plochu ho nezavrie – pri vyberaní podľa zoznamu sa vpravo menia nastavenia (22. 12. používateľ). Naposledy otvorená karta a rozbalené riadky ostanú, kým je appka otvorená.
// Vlastník: tento súbor; zvonka stavbaPanel({stav, zobrazenie, kreslenie}) → {n (názov), daj() → {prvok, zrus()}, ukaz('podlazia' | 'prvky' | 'hladiny')} (obal/panely.js).
import {h, vymen} from '../spolocne/ui.js';
import {zoznamPrvkov} from './zoznamPrvkov.js';
import {urovneKarta} from './urovneKarta.js';
import {hladinyKarta} from './hladinyKarta.js';

const KARTY = [['podlazia', 'Podlažia'], ['prvky', 'Prvky'], ['hladiny', 'Hladiny']];
export function stavbaPanel({stav, zobrazenie, kreslenie}) {
  let karta = 'podlazia', kresli = () => {}; const o = {stav, zobrazenie, kreslenie, rozbalene: new Set(), obnov: () => kresli()}, OBSAH = {podlazia: urovneKarta(o), prvky: zoznamPrvkov(o), hladiny: hladinyKarta(o)};
  return {n: 'Podlažia, prvky a hladiny', ukaz(k) { karta = k; kresli(); },
    daj() {
      const telo = h('div', {trieda: 'lp-telo'}), taby = h('div', {trieda: 'lp-karty', role: 'tablist'}, KARTY.map(([k, n]) => h('button', {type: 'button', role: 'tab', 'data-karta': k, onclick: () => { karta = k; kresli(); }}, n))), prvok = h('div', {trieda: 'lp'}, taby, telo); let bola = null;
      kresli = () => { for (const b of taby.children) b.setAttribute('aria-selected', String(b.dataset.karta === karta)); if (bola === karta && telo.contains(document.activeElement) && document.activeElement.tagName === 'INPUT' && document.activeElement.type !== 'checkbox') return; const hore = bola === karta ? telo.scrollTop : 0; bola = karta; vymen(telo, OBSAH[karta]()); telo.scrollTop = hore; };      // nerušiť písanie
      kresli(); const odhlas = [stav, zobrazenie, kreslenie].map(x => x.naZmenu(() => kresli())); return {prvok, zrus() { odhlas.forEach(f => f()); kresli = () => {}; }};
    }};
}
