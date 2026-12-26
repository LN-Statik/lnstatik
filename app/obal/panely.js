// Vysúvacie panely vľavo a vpravo (25. 12. 18:13 „panely fixná výška a šírka“, 20:17 „toto daj na väčšiu výšku“): vždy rovnako veľké, od hornej lišty po spodné. Ľavý je hneď vedľa podlaží a stĺpca nástrojov, aby ich nezakryl; pravý vedľa pravého okraja.
//   Čo v paneli je, dá ten, kto ho otvoril; panel sa vymení, len keď sa otvorí iný (písanie ani posunutie zoznamu sa nestratí). Keď ten istý panel začne patriť inému prvku, ukáže sa od začiatku.
// Vlastník: tento súbor; zvonka panely(V) → [ľavý, pravý], nadpisPanela(text, …vpravo) → prvok, odZaciatku(prvok) → (kľúč) – iný kľúč ako naposledy = obsah patrí niečomu inému. V.panel('vlavo' | 'vpravo') → {k, n (názov), daj() → {prvok, zrus?()}} | null.
import {h, vymen} from '../spolocne/ui.js';

export const nadpisPanela = (t, ...x) => h('h2', {}, h('span', {}, t), ...x);
export function odZaciatku(prvok) { let bol = null; return k => { if (k === bol) return; bol = k; const e = prvok.closest('.panel'); if (e) e.scrollTop = 0; }; }
export function panely(V) {
  return ['vlavo', 'vpravo'].map(strana => {
    const e = h('aside', {trieda: 'sklo panel ' + strana, hidden: true}); let k = null, o = null;
    V.naZmenu(() => { const q = V.panel(strana), n = q ? q.k : null; if (n === k) return; if (o && o.zrus) o.zrus(); k = n; o = q ? q.daj() : null; e.hidden = !q; e.dataset.panel = k || ''; e.setAttribute('aria-label', q ? q.n : ''); vymen(e, o ? o.prvok : null); e.scrollTop = 0; });
    return e;
  });
}
