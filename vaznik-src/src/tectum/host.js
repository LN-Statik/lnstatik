// SAMOSTATNÝ VÄZNÍK (12. 12. 2026 používateľ: „toto má byť niečo samostatné… tú druhú appku daj do archívu“).
// Väzník už nebeží v okne Tectumu – to, čo si od Tectumu bral, berie priamo zo servera:
//   zoznam zákaziek (položky „proj“ v priestore tectum), rola (projektant / prehliadač), predpony prvkov (položka „vazpfx“).
// Rozhranie je rovnaké ako predtým window.parent.SKLD, takže zvyšok programu sa nemení.
import {call} from './api.js';

let ITEMS = {}, ME = null, PFX = null, PFXV = null;
const projs = () => Object.entries(ITEMS).filter(([, v]) => v && v.kind === 'proj' && v.typ !== 'cp' && v.no && v.ws !== 'private').map(([id, v]) => Object.assign({}, v, {id})).sort((a, b) => String(b.no).localeCompare(String(a.no)));

export async function hostLoad() {
  try { const r = await call('/me'); if (r.ok) ME = await r.json(); } catch (e) { ME = null; }
  try { const r = await call('/items?ws=tectum'); if (r.ok) { const j = await r.json(); ITEMS = {};
    (j.items || []).forEach(it => { if (it.deleted || !it.data) return; if (it.kind === 'proj') ITEMS[it.id] = Object.assign({}, it.data, {kind: 'proj', ws: 'tectum'}); if (it.id === 'vazpfx') { PFX = it.data; PFXV = it.v; } }); } } catch (e) { /* bez zoznamu – zákazka sa dá zadať číslom */ }
}

export const HOST = {
  vazList: () => projs().map(p => ({id: p.id, no: String(p.no), t: p.title || '', c: p.client || '', pl: p.place || '', st: p.status || '', d: String(p.created || '').slice(0, 10)})),
  vazRole: () => { const A = ME; if (!A) return 'pro'; return A.admin || (A.perms || []).includes('vaz.edit') || String(A.role || '').includes('proj') ? 'pro' : 'view'; },
  vazPick: no => { try { localStorage.setItem('lnsm_vzk', String(no).toUpperCase()); } catch (e) { /* nič */ } },
  vazSolo: () => null,
  vazPfxGet: () => PFX,
  vazPfxSave: async d => { PFX = Object.assign({}, d, {kind: 'vazlib'});
    try { let r = await call('/items/vazpfx', {method: 'PUT', body: JSON.stringify({ws: 'tectum', kind: 'vazlib', data: PFX, v: PFXV != null ? PFXV : undefined})});
      if (r.status === 409) { const j = await r.json(); PFXV = j.item && j.item.v; r = await call('/items/vazpfx', {method: 'PUT', body: JSON.stringify({ws: 'tectum', kind: 'vazlib', data: PFX, v: PFXV})}); }
      if (r.ok) { const j = await r.json(); PFXV = j.v; } } catch (e) { console.warn(e); } },
  vazReload: () => location.reload(),
  logout: () => { call('/auth/logout', {method: 'POST'}).catch(() => {}); try { sessionStorage.removeItem('lns_tok'); } catch (e) { /* nič */ } location.reload(); },
};
