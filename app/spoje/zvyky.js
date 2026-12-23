// Čo dáva používateľ na aké miesto – pamätá si to jeho počítač, aby mu to v ďalšej zákazke appka rovno ponúkla (23. 12.). Len druh miesta a obsah detailu; z projektu sa neukladá nič.
//   zvyk miesta {netreba?: true, u: {úroveň: detail}, t (kedy)} pod kľúčom kl; najviac LIMIT miest, najstaršie vypadnú.
// Vlastník: tento súbor (kľúč KZ v prehliadači); zvonka zvyky() → {kl: zvyk} (vstup pre sluzba.prepocitaj), zapamataj(kl, úroveň, detail | null (netreba), rad?) (rad = vlastný rozostup spoja), vlastneDetaily() → [detail…] (z minulých zákaziek, najnovšie prvé), zabudni().
import {STANDARD, rovnaky} from './detaily.js';

const KZ = 'lns_zvyky_spojov', LIMIT = 300;
const citaj = () => { try { const o = JSON.parse(localStorage.getItem(KZ) || '{}'); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; } catch (e) { return {}; } };
const zapis = o => { try { localStorage.setItem(KZ, JSON.stringify(o)); } catch (e) { /* nezapamätá sa */ } };
export const zvyky = citaj;
// bežný rozostup knižnice sa nepamätá (na každom mieste je iný), len ten, ktorý dal používateľ
const obsahDetailu = (d, rad) => { const o = JSON.parse(JSON.stringify(d)), s = STANDARD.find(q => q.kod === d.kod); delete o.vl; if (s && JSON.stringify(s.rad) === JSON.stringify(o.rad)) delete o.rad; if (rad && (rad.po || rad.od != null)) o.rad = {...(d.rad || {}), ...(rad.po ? {po: rad.po} : {}), ...(rad.od != null ? {od: rad.od} : {})}; return o; };
export function zapamataj(kl, uroven, detail, rad) {
  if (!kl) return; const o = citaj(), z = o[kl] || {u: {}}, u = z.u || {};
  if (!detail) o[kl] = {netreba: true, u, t: Date.now()};
  else { if (uroven === 'hd') { delete u.d; delete u.h; } else delete u.hd; u[uroven] = obsahDetailu(detail, rad); o[kl] = {u, t: Date.now()}; }
  const K = Object.keys(o); if (K.length > LIMIT) K.sort((a, b) => (o[a].t || 0) - (o[b].t || 0)).slice(0, K.length - LIMIT).forEach(k => delete o[k]); zapis(o);
}
export function vlastneDetaily() {
  const L = [], je = new Set(); for (const z of Object.values(citaj()).sort((a, b) => (b.t || 0) - (a.t || 0))) for (const d of Object.values(z.u || {})) { const k = JSON.stringify([d.kov, d.v, d.tvar]); if (je.has(k) || rovnaky(null, {...d, kod: ''}) || STANDARD.some(s => s.kod === d.kod && JSON.stringify(s.kov) === JSON.stringify(d.kov))) continue; je.add(k); L.push(d); } return L;
}
export function zabudni() { try { localStorage.removeItem(KZ); } catch (e) { /* nič */ } }
