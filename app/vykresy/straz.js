// Stráž „výkres = 3D“ (23. 12. používateľ: „ak už niečo nakreslím v 3D, tak nech to potom je dobre a rovnako aj na výkresoch.. na toto treba nejaká dobrá kontrola, ktorá bude veľmi prísna“).
//   Každý pohľad na otvorenom liste sa po chvíli pokoja sám porovná s 3D (model/vykresy/overenie.js), pred PDF všetky pohľady ukladaných listov. Keď niečo nesedí, svieti to na liste a PDF sa uloží len po potvrdení; potichu sa nič neopravuje ani nezatají.
// Vlastník: tento súbor; zvonka straz(A, {koren, krok(co, údaje) (diagnostika)}) → {naskor() (po prekreslení listu), over(listy) → sľub [{l, v, veta}…] (len to, čo nesedí), zrus()}.
import {cisloId} from '../model/cisloPrvku.js';
import {h} from '../spolocne/ui.js';
import {overPohlad, vetaOverenia} from '../model/vykresy/overenie.js';

const POKOJ = 600, CAKAJ = 1500;      // ms bez prekreslenia, kým sa začne; najdlhšie čakanie na voľnú chvíľu prehliadača
const chvila = () => new Promise(ok => window.requestIdleCallback ? window.requestIdleCallback(ok, {timeout: CAKAJ}) : setTimeout(ok, 0));
export function straz(A, {koren, krok}) {
  const hotove = new WeakMap(), ohlasene = new Set(); let casovac = 0, beh = 0, hlas = null;      // hotove: geometria pohľadu (mení sa len s modelom) → {skryté druhy: veta | null}
  const meno = id => { const x = A.Z().telesa().krov.find(q => q.p.id === id); return x && x.znacka || cisloId(A.S.p.model.prvky, id); };
  function posud(v) {      // veta | null; už porovnané sa nepočíta znova
    if (v.typ !== 'pohlad') return null; const G = A.G(v), k = (v.skry || []).join(); if (G.chyba) return null; if (!hotove.has(G)) hotove.set(G, {}); const H = hotove.get(G);
    if (!(k in H)) H[k] = vetaOverenia(overPohlad(A.Z(), G, v).zle, meno); return H[k];
  }
  function ukaz(q) {
    if (hlas) { hlas.remove(); hlas = null; } if (!q) return; const veta = A.nazov(q.v) + ' ' + q.veta;
    hlas = h('p', {trieda: 'zp-chyba vk-nesedi', role: 'alert'}, h('span', {}, veta), h('button', {type: 'button', trieda: 'tl', onclick: () => A.vyber([q.v.id])}, 'Ukázať')); koren.append(hlas); if (!ohlasene.has(veta)) { ohlasene.add(veta); krok('nesedi', {veta}); }
  }
  async function skontroluj() { const moj = ++beh, l = A.l(); for (const v of l.prvky.slice()) { if (v.typ !== 'pohlad') continue; await chvila(); if (moj !== beh) return; const veta = posud(v); if (veta) return ukaz({v, veta}); } ukaz(null); }
  return {
    naskor() { beh++; clearTimeout(casovac); casovac = setTimeout(skontroluj, POKOJ); },
    async over(listy) { const zle = []; for (const l of listy) for (const v of l.prvky) { const veta = posud(v); if (veta) zle.push({l, v, veta}); await new Promise(ok => setTimeout(ok, 0)); } return zle; },
    zrus() { beh++; clearTimeout(casovac); ukaz(null); },
  };
}
