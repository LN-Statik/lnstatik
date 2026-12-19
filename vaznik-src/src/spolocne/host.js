// SAMOSTATNÝ VÄZNÍK (12. 12. 2026 používateľ: „toto má byť niečo samostatné… tú druhú appku daj do archívu“).
// Väzník už nebeží v okne Tectumu – to, čo si od Tectumu bral, berie priamo zo servera:
//   zoznam zákaziek (položky „proj“ v priestore tectum), rola (projektant / prehliadač), predpony prvkov (položka „vazpfx“).
// Rozhranie je rovnaké ako predtým window.parent.SKLD, takže zvyšok programu sa nemení.
import {call} from './api.js';

let ME = null, PFX = null, PFXV = null;

let LIST = null;
export async function hostLoad() {      /* 12. 12. („po prihlásení sa to seká“): už nie celý priestor Tectumu (/items) – len zoznam zákaziek a predpony */
  const me = call('/me').then(r => r.ok ? r.json() : null).catch(() => null);
  try { const r = await call('/vaz/zakazky'); if (r.ok) { const j = await r.json(); LIST = (j.list || []).sort((a, b) => b.no.localeCompare(a.no)); { const RC = (j.recent || []).map(String), by = new Map(LIST.map(x => [String(x.no).toUpperCase(), x])), top = RC.map(no => Object.assign({}, by.get(no.toUpperCase()) || {no, t: '', c: '', pl: ''}, {rec: 1})); LIST = [...top, ...LIST.filter(x => !RC.includes(String(x.no).toUpperCase()))]; }      /* 14. 12.: naposledy otvorené navrchu – aj zákazky mimo Tectumu (z OneDrive) */ PFX = j.pfx || null; PFXV = j.pfxv != null ? j.pfxv : null; }
    else if (r.status === 404) { const q = await call('/items?ws=tectum'); if (q.ok) { const j = await q.json(); LIST = [];      /* starší server (kým sa nenasadí) */
      (j.items || []).forEach(it => { const d = it.data; if (it.deleted || !d) return; if (it.id === 'vazpfx') { PFX = d; PFXV = it.v; } else if (it.kind === 'proj' && d.typ !== 'cp' && d.no) LIST.push({id: it.id, no: String(d.no), t: d.title || '', c: d.client || '', pl: d.place || '', st: d.status || '', d: String(d.created || '').slice(0, 10)}); });
      LIST.sort((x, y) => y.no.localeCompare(x.no)); } } } catch (e) { /* bez zoznamu – zákazka sa dá zadať číslom */ }
  ME = await me;
  try { if (ME) window.AUTH = Object.assign({}, ME, {me: ME}); } catch (e) { /* nič */ }      /* 14. 12.: „Vystavil“ v reportoch (admin = LN, inak iniciály mena) */
}

export const HOST = {
  vazList: () => (LIST || []).slice(),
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
