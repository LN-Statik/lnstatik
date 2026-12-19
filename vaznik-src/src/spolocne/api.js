// LNS Väzník v Tectume – spojenie so serverom Tectumu (prihlásenie používateľa z aplikácie)
const LSg = (st, k) => { try { return st.getItem(k) || ''; } catch (e) { return ''; } };
export const API = LSg(localStorage, 'lns_api') || 'https://lnstatik-api.lnstatika.workers.dev/api';
export function headers(json = true) {
  const h = json ? {'Content-Type': 'application/json'} : {}, t = LSg(sessionStorage, 'lns_tok'), v = LSg(sessionStorage, 'lns_viewas');
  if (t) h.Authorization = 'Bearer ' + t; if (v) h['X-View-As'] = v; return h;
}
export async function call(path, opt = {}) {
  let r; try { r = await fetch(API + path, Object.assign({headers: headers(!!opt.body)}, opt)); } catch (e) { throw new Error('server je nedostupný – skontroluj pripojenie'); }
  if (r.ok && !path.startsWith('/auth/')) apiRec(path, opt, r);      /* 19. 12.: posledná odpoveď každého volania – pre úplnú diagnostiku (celok.json) */
  if (r.status === 401 && !path.startsWith('/auth/')) { try { sessionStorage.removeItem('lns_tok'); } catch (e) { /* nič */ } if (!call.re) { call.re = 1; location.reload(); } }      /* prihlásenie vypršalo → znova prihlásenie */
  return r;
}

/* 19. 12. používateľ: „stiahni si celú appku k sebe… musíš mať úplne všetko k dispozícii“ – posledná odpoveď servera pre každé volanie (bez prihlásenia),
   aby diagnostika (app/diag.js → <zákazka>-celok.json) obsahovala presne to, čo appka od servera dostala. Len v pamäti, nikam sa neposiela. */
export const API_LOG = new Map();
function apiRec(path, opt, r) { try { let k = (opt.method || 'GET') + ' ' + path; if (opt.body && typeof opt.body === 'string') { const b = JSON.parse(opt.body); if (b && b.op) { if (/save|del|put|set/.test(b.op)) return; k += ' ' + b.op + ' ' + (b.zk || '') + ' ' + (b.id || b.kind || ''); } }
    r.clone().text().then(t => { if (t.length < 8e6) API_LOG.set(k.trim(), t); }).catch(() => {}); } catch (e) { /* nič */ } }
