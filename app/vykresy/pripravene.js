// Čo má výkres pripravené, aj keď práve nie je otvorený: spočítané pohľady a hotové 3D obrázky (23. 12. používateľ: „pri prepnutí z rezu na výkres bolo nejaké oneskorenie“). Prepnutie potom nečaká; po zmene modelu sa počíta znova a kým nie je nový 3D obrázok hotový, ukazuje sa predošlý.
// Vlastník: tento súbor; zvonka novySkladac() → skladač listu s kótami krovu (model/vykresy/list.js), pripravene(S) → {SK, O3} otvoreného projektu, sModelom(X, model, spoje) → zdroj (nastaví model; keď sa zmenil, 3D obrázky sa nakreslia znova), priprav(S, SP, id listu) – v pokoji spočíta list, ktorý sa otvorí.
import {skladac} from '../model/vykresy/list.js';
import {JE_KROV} from '../model/dreva.js';
import {DRUHY as REZ} from '../rez/druhy.js';
import {obrazky3d} from './obraz3d.js';

const retaze = x => JE_KROV(x.p.typ) && REZ[x.p.typ] ? REZ[x.p.typ].retaze(x, {}) : [[], []];
export const novySkladac = () => skladac({retaze});
let P = null;      // {S, SK, O3, zdroj}: len pre otvorený projekt
export function pripravene(S) { if (!P || P.S !== S) P = {S, SK: novySkladac(), O3: obrazky3d({model: () => S.p.model}), zdroj: null}; return P; }
export function sModelom(X, model, spoje) { const Z = X.SK.model(model, spoje); if (Z !== X.zdroj) { if (X.zdroj) X.O3.zabudni(); X.zdroj = Z; } return Z; }
export function priprav(S, SP, idListu) {
  const V = S.p.model.vykresy; if (!V || !V.listy.length) return; const X = pripravene(S), l = V.listy.find(q => q.id === idListu) || V.listy[0]; sModelom(X, S.p.model, SP.V());
  for (const w of X.SK.list({V, l, projekt: S.p})) for (const q of [...w.T, ...(w.orezane || [])]) if (q.obraz && q.obraz !== 'logo') X.O3.url(q.obraz);
}
