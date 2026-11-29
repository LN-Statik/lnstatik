// Tectum: „šablóna kancelárie“ = spoločná databáza spojov firmy na serveri (/api/vaz/kniznica, položka vaz-kniznica)
import {call} from '../tectum/api.js';
let TPL = {}, T = 0;
export async function officeLoad() { try { const r = await call('/vaz/kniznica'); if (r.ok) TPL = (await r.json()) || {}; } catch (e) { console.warn(e); } return TPL; }
export const office = () => TPL;
export function officeSave() { clearTimeout(T); T = setTimeout(async () => {
  try { const r = await call('/vaz/kniznica', {method: 'PUT', body: JSON.stringify(TPL)}); if (!r.ok) { const d = await r.json().catch(() => ({})); alert('Databáza spojov sa neuložila: ' + (d.error || r.status)); } }
  catch (e) { alert('Databáza spojov sa neuložila: ' + e.message); } }, 500); }

// Tectum: skladový katalóg a zásoby – prostriedky Väzníka sa párujú s položkami skladu (výpis ide rovno na kódy skladu)
let SKL = {items: [], stock: {}};
export async function skladLoad() { try { const r = await call('/vaz/sklad'); if (r.ok) { const d = await r.json(); SKL = {items: d.items || [], stock: d.stock || {}}; } } catch (e) { console.warn(e); } return SKL; }
export const sklad = () => SKL;
export async function skladAdd(item) { const r = await call('/vaz/sklad', {method: 'POST', body: JSON.stringify({item})}); const d = await r.json().catch(() => ({})); if (!r.ok) throw new Error(d.error || ('server ' + r.status)); await skladLoad(); return d.c; }
