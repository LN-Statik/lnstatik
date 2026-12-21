// Obrazovka načítavania po prihlásení (21. 12. používateľ: „plynulý priebeh načítavania, kým sa nenačítajú projekty, až potom nech sa objavia“).
// Logo LN, tenký pás priebehu a krátky popis kroku. Pás ide plynulo ku každému ďalšiemu kroku; na konci dobehne do konca a obrazovka sa jemne stratí.
// Vlastník: tento súbor; zvonka nacitanie(koren) → {krok(podiel, popis), koniec()}.
import {h, vymen, logo, pozadie} from './ui.js';

const MIN_MS = 600;   // aby obrazovka pri rýchlom načítaní len neblikla

export function nacitanie(koren) {
  const pas = h('div', {trieda: 'nc-pas'}), popis = h('p', {trieda: 'nc-popis'});
  const obr = h('main', {trieda: 'nc', 'aria-busy': 'true'}, pozadie(), h('div', {trieda: 'nc-stred'}, logo(26), h('div', {trieda: 'nc-drz', role: 'progressbar', 'aria-label': 'Načítavam'}, pas), popis));
  vymen(koren, obr);
  const t0 = performance.now(), posun = (podiel, ms) => { pas.style.transitionDuration = ms + 'ms'; pas.style.transform = `scaleX(${podiel})`; };
  requestAnimationFrame(() => posun(0.08, 300));
  return {
    // pás ide k podielu za očakávaný čas kroku (ak krok skončí skôr, ďalší krok pokračuje odtiaľ)
    krok(podiel, text, ocakavaneMs = 900) { popis.textContent = text; posun(podiel, ocakavaneMs); },
    async koniec() {
      posun(1, 220); await new Promise(r => setTimeout(r, Math.max(240, MIN_MS - (performance.now() - t0))));
      obr.classList.add('von'); await new Promise(r => setTimeout(r, 180));
    },
  };
}
