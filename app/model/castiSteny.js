// Údaje steny, ktoré sa merajú po jej čiare od bodu a (okná a dvere, vlastné stojky, zrušené kusy, rohy, raster): čo sa s nimi stane, keď sa stena obráti, rozdelí alebo spojí s inou. Samotné body a, b mení ten, kto stenu upravuje.
//   Pri posune, otočení a kópii netreba nič – všetko je od bodu a. Pri zmene dĺžky ich drží drzOtvory (otvory.js).
// Vlastník: tento súbor (mení steny na mieste); zvonka obratCasti(w) – volá sa po výmene koncov (zrkadlenie: body sa zrkadlia a konce vymenia, takže vľavo ostane vľavo), daSaRozdelit(w, t) → bool, rozdelCasti(p, q, t) – p = prvá časť (po t), q = kópia celej steny, ktorá začína v t,
//   spojCasti(p, q, kp, kq, Lp, Lq) – stena q (dlhá Lq, koncom kq) sa pripája na koniec kp steny p (dlhej Lp); volá sa pred zmenou bodov.
import {odcitaj, dlzka} from './rovina.js';

const iny = k => k === 'a' ? 'b' : 'a', dl = w => dlzka(odcitaj(w.b, w.a));
const vymen = o => o && Object.fromEntries(Object.entries(o).map(([k, v]) => [iny(k), v]));
// kľúč kusu rámu (ram.js) po obrátení: koncové stojky, stojky pri otvore a dvojica pri styku si vymenia strany
const obratKluc = k => ({ka: 'kb', kb: 'ka'}[k] || k.replace(/^(o\d+:k?)([lp])/, (_, z, s) => z + (s === 'l' ? 'p' : 'l')).replace(/^(t.+:)([01])$/, (_, z, i) => z + (1 - i)));
const uprac = w => { for (const k of ['otvory', 'st', 'bez']) if (w[k] && !w[k].length) delete w[k]; if (w.rohy && !Object.keys(w.rohy).length) delete w.rohy; };

export function obratCasti(w, L = dl(w)) {
  for (const o of w.otvory || []) { o.s = Math.round(L - o.s - o.w); o.zav = iny(o.zav); } for (const x of w.st || []) { x.s = Math.round(L - x.s - x.b); if (x.z) x.z = obratKluc(x.z); }
  if (w.bez) w.bez = w.bez.map(obratKluc); if (w.rohy) w.rohy = vymen(w.rohy); if (w.tid) { if (w.rk === 'b') delete w.rk; else w.rk = 'b'; }
}
export const daSaRozdelit = (w, t) => !(w.otvory || []).some(o => o.s < t && o.s + o.w > t);
export function rozdelCasti(p, q, t) {
  const cast = (w, od, po) => { for (const k of ['otvory', 'st']) if (w[k]) w[k] = w[k].filter(o => o.s >= od && o.s < po).map(o => ({...o, s: Math.round(o.s - (od > 0 ? od : 0))})); }, moje = (w, kon) => (w.bez || []).filter(k => k === kon || (/^o\d+/.test(k) && (w.otvory || []).some(o => k.startsWith(o.id + ':'))) || (kon === 'ka' && /^r/.test(k)));
  cast(p, -Infinity, t); cast(q, t, Infinity); if (p.bez) p.bez = moje(p, 'ka'); if (q.bez) q.bez = moje(q, 'kb'); if (p.rohy) delete p.rohy.b; if (q.rohy) delete q.rohy.a; delete q.c; delete q.ro; uprac(p); uprac(q);      // raster druhej časti začína odznova; značku dostane novú
}
export function spojCasti(p, q, kp, kq, Lp, Lq) {
  q = JSON.parse(JSON.stringify(q)); if (kp === kq) obratCasti(q, Lq);      // idú proti sebe – druhá sa najprv obráti
  if (kp === 'a') for (const x of [...(p.otvory || []), ...(p.st || [])]) x.s += Lq; const dalsie = L => 1 + (L || []).reduce((n, x) => Math.max(n, +x.id.slice(1) || 0), 0), posun = kp === 'b' ? Lp : 0, nove = new Map();
  for (const [k, z] of [['otvory', 'o'], ['st', 'x']]) for (const x of q[k] || []) { const id = z + dalsie(p[k]); nove.set(x.id, id); p[k] = (p[k] || []).concat([{...x, id, s: Math.round(x.s + posun)}]); }
  const bez = (p.bez || []).filter(k => k !== (kp === 'a' ? 'ka' : 'kb') && !(kp === 'a' && /^r/.test(k))).concat((q.bez || []).filter(k => /^o\d+/.test(k)).map(k => k.replace(/^o\d+/, z => nove.get(z) || z))); if (bez.length) p.bez = bez; else delete p.bez;
  const r = {...p.rohy, [kp]: (q.rohy || {})[kp]}; if (!r[kp]) delete r[kp]; if (Object.keys(r).length) p.rohy = r; else delete p.rohy; uprac(p);
}
