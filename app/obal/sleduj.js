// Časť obrazovky sa prekreslí, len keď sa zmenilo niečo, čo na nej vidno (nič neprebliká a nestratí sa klik); kliky idú vždy na najnovší stav.
// Vlastník: tento súbor; zvonka sleduj(V, daj() → údaje (funkcie v nich sa neporovnávajú), kresli(údaje)) → () → najnovšie údaje, tl(údaj {n (názov pod kurzorom, môže mať aj návod: „Stena – klikaj body“), on (zapnuté), vyp (nedá sa), data}, klik, trieda, …obsah) → tlačidlo.
import {h} from '../spolocne/ui.js';

export function sleduj(V, daj, kresli) {
  let q = null, znak; V.naZmenu(() => { q = daj(); const z = JSON.stringify(q); if (z !== znak) { znak = z; kresli(q); } }); return () => q;
}
export const tl = (q, klik, trieda, ...obsah) => h('button', {type: 'button', trieda, title: q.n, 'aria-label': q.n.split(' – ')[0], disabled: q.vyp, 'aria-current': q.on ? 'true' : null, 'aria-pressed': q.zap == null ? null : String(q.zap), ...q.data, onclick: klik}, ...obsah);
