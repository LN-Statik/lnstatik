// Koliesko s klávesou na ploche: Shift = ďalšia poloha (líce steny, bod vloženia stĺpa, parapet okna), Ctrl = ďalší rozmer (hrúbka steny, profil stĺpa) toho, čo sa kreslí (23. 12. používateľ: „ak držím Shift a točím kolieskom… pri stĺpe nech sa vymieňajú body vloženia“, „ak stlačím Ctrl… šírku steny alebo že 300 (IPE)“).
//   Vo Výbere to isté pre vybraté: Shift líce stien, Ctrl ďalší rozmer (hrúbka steny, prierez stĺpa a nosníka, hrúbka dosky…) – všetkých naraz. Čo sa nedá, nechá koliesko približovať ako vždy.
// Vlastník: tento súbor; zvonka kolieskoVolieb({SC, S, K (kreslenie), oznam(text pri kurzore), volne() → bool (nič nie je v ruke)}).
import {krokVolby, krokPrvku} from './druhyNastrojov.js';
import {zmenLic} from '../model/upravy.js';

const LICE = ['os', 'l', 'p'];
export function kolieskoVolieb({SC, S, K, oznam, volne}) {
  const zmenVybrate = (P, fn) => { const ids = new Set(P.map(p => p.id)); S.zmen(M => M.prvky.filter(p => ids.has(p.id)).forEach(p => fn(M, p))); };
  SC.naKoliesko((klaves, z) => {
    const n = K.aktivny(); if (n !== 'vyber') { const k = krokVolby(n, K.moznosti, S.p.model, klaves === 'shift' ? 'poloha' : 'rozmer', z); if (k && z) { K.nastav(k.zmen); oznam(k.popis); } return !!k; }
    if (!volne()) return false; const ids = new Set(K.vybrane()), V = S.p.model.prvky.filter(p => ids.has(p.id)), P = klaves === 'shift' ? V.filter(p => p.typ === 'stena') : V.filter(p => p.typ === (V[0] || {}).typ); if (!P.length) return false;
    if (klaves === 'shift') { if (z) { const r = P[0].ref || 'os', novy = P.every(w => (w.ref || 'os') === r) ? LICE[(LICE.indexOf(r) + z + 3) % 3] : 'os'; zmenVybrate(P, (M, p) => zmenLic(M.prvky, p, novy)); } return true; }
    const k = krokPrvku(P[0], S.p.model, z); if (!k) return false; if (z) { zmenVybrate(P, (M, p) => k.zapis(M, p)); oznam(k.popis); } return true;
  });
}
