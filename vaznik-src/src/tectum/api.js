// LNS Väzník v Tectume – spojenie so serverom Tectumu (prihlásenie používateľa z aplikácie)
const LSg = (st, k) => { try { return st.getItem(k) || ''; } catch (e) { return ''; } };
export const API = LSg(localStorage, 'lns_api') || 'https://lnstatik-api.lnstatika.workers.dev/api';
export function headers(json = true) {
  const h = json ? {'Content-Type': 'application/json'} : {}, t = LSg(sessionStorage, 'lns_tok'), v = LSg(sessionStorage, 'lns_viewas');
  if (t) h.Authorization = 'Bearer ' + t; if (v) h['X-View-As'] = v; return h;
}
export async function call(path, opt = {}) {
  let r; try { r = await fetch(API + path, Object.assign({headers: headers(!!opt.body)}, opt)); } catch (e) { throw new Error('server Tectumu je nedostupný – skontroluj pripojenie'); }
  if (r.status === 401) { try { parent.postMessage({type: 'lnsvaz-auth'}, '*'); } catch (e) { /* nič */ } }
  return r;
}
