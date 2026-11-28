// Tectum: „šablóna kancelárie“ = spoločná databáza spojov firmy na serveri (/api/vaz/kniznica, položka vaz-kniznica)
import {call} from '../tectum/api.js';
let TPL = {}, T = 0;
export async function officeLoad() { try { const r = await call('/vaz/kniznica'); if (r.ok) TPL = (await r.json()) || {}; } catch (e) { console.warn(e); } return TPL; }
export const office = () => TPL;
export function officeSave() { clearTimeout(T); T = setTimeout(async () => {
  try { const r = await call('/vaz/kniznica', {method: 'PUT', body: JSON.stringify(TPL)}); if (!r.ok) { const d = await r.json().catch(() => ({})); alert('Databáza spojov sa neuložila: ' + (d.error || r.status)); } }
  catch (e) { alert('Databáza spojov sa neuložila: ' + e.message); } }, 500); }
