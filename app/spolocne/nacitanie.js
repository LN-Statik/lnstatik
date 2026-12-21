// Obrazovka načítavania po prihlásení (21. 12. používateľ: „plynulý priebeh… aby som videl, že to pracuje; Správca nech sa otvorí, až bude všetko pripravené“).
// Logo LN, tenký pás priebehu a popis kroku. Pás sa hýbe stále: plynulo ide k hotovému kroku a medzi krokmi pomaly pokračuje (nezastane),
// kým nepríde ďalší krok; na konci dobehne do konca a obrazovka sa jemne stratí. Animuje sa len kým je obrazovka na displeji.
// Vlastník: tento súbor; zvonka nacitanie(koren) → {krok(podiel, popis), koniec()}.
import {h, vymen, logo, pozadie} from './ui.js';

const MIN_MS = 600;      // aby obrazovka pri rýchlom načítaní len neblikla
const DOBEH = 0.12;      // medzi krokmi pás pomaly pokračuje najviac o toľko za posledným hotovým krokom

export function nacitanie(koren) {
  const pas = h('div', {trieda: 'nc-pas'}), popis = h('p', {trieda: 'nc-popis'});
  const obr = h('main', {trieda: 'nc', 'aria-busy': 'true'}, pozadie(), h('div', {trieda: 'nc-stred'}, logo(26), h('div', {trieda: 'nc-drz', role: 'progressbar', 'aria-label': 'Načítavam'}, pas), popis));
  vymen(koren, obr);
  const t0 = performance.now(); let hotovo = 0.05, v = 0, koniecSlub = null, raf = 0;
  const snimok = () => {
    const strop = koniecSlub ? 1 : Math.min(0.97, hotovo + DOBEH);
    v = Math.min(strop, v + Math.max((hotovo - v) * 0.07, koniecSlub ? 0.035 : 0.0007));      // k hotovému kroku rýchlo, potom pomaly ďalej
    pas.style.transform = `scaleX(${v.toFixed(4)})`;
    if (koniecSlub && v >= 1) { raf = 0; koniecSlub(); return; }
    raf = obr.isConnected ? requestAnimationFrame(snimok) : 0;
  };
  raf = requestAnimationFrame(snimok);
  return {
    krok(podiel, text) { popis.textContent = text; hotovo = Math.max(hotovo, podiel); },      // podiel = koľko je hotové (0 – 1)
    async koniec() {
      hotovo = 1; await new Promise(r => setTimeout(r, Math.max(0, MIN_MS - (performance.now() - t0))));
      await new Promise(r => { koniecSlub = r; if (!raf) r(); });
      obr.classList.add('von'); await new Promise(r => setTimeout(r, 180));
    },
  };
}
