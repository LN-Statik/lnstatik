// Údaje steny, ktoré sa merajú po jej čiare od bodu a (okná a dvere, vlastné stojky a kusy, zrušené kusy, rohy, raster, časti venca a základu): čo sa s nimi stane, keď sa stena obráti, rozdelí alebo spojí s inou. Samotné body a, b mení ten, kto stenu upravuje.
//   Pri posune, otočení a kópii netreba nič – všetko je od bodu a. Pri zmene dĺžky ich drží drzOtvory (otvory.js).
// Vlastník: tento súbor (mení steny na mieste); zvonka obratCasti(w) – volá sa po výmene koncov (zrkadlenie: body sa zrkadlia a konce vymenia, takže vľavo ostane vľavo), daSaRozdelit(w, t) → bool, rozdelCasti(p, q, t) – p = prvá časť (po t), q = kópia celej steny, ktorá začína v t,
//   spojCasti(p, q, kp, kq, Lp, Lq) – stena q (dlhá Lq, koncom kq) sa pripája na koniec kp steny p (dlhej Lp); volá sa pred zmenou bodov.
import {odcitaj, dlzka} from './rovina.js';
import {obratKluc} from './ram.js';
import {posunKusy, pridajKus} from './kusySteny.js';
import {obratene, odrezane, spojene} from './castiPoStene.js';

const iny = k => k === 'a' ? 'b' : 'a', dl = w => dlzka(odcitaj(w.b, w.a));
const vymen = o => o && Object.fromEntries(Object.entries(o).map(([k, v]) => [iny(k), v]));
const uprac = w => { for (const k of ['otvory', 'st', 'bez', 'k']) if (w[k] && !w[k].length) delete w[k]; for (const k of ['rohy', 'rt']) if (w[k] && !Object.keys(w[k]).length) delete w[k]; };

export function obratCasti(w, L = dl(w)) {
  for (const o of w.otvory || []) { o.s = Math.round(L - o.s - o.w); o.zav = iny(o.zav); } for (const x of w.st || []) { x.s = Math.round(L - x.s - x.b); if (x.z) x.z = obratKluc(x.z); } posunKusy(w, s => L - s);
  for (const k of ['ven', 'zak']) if (w[k]) w[k] = obratene(w[k], L); if (w.bez) w.bez = w.bez.map(obratKluc); for (const k of ['rohy', 'rt']) if (w[k]) w[k] = vymen(w[k]); if (w.tid) { if (w.rk === 'b') delete w.rk; else w.rk = 'b'; }
}
export const daSaRozdelit = (w, t) => !(w.otvory || []).some(o => o.s < t && o.s + o.w > t);
const zacRastra = w => w.rk === 'b' ? 'b' : 'a';
// posun rastra a zrušené stojky rastra ostanú časti, v ktorej raster začína; druhá ho začína odznova. Druhá časť dostane novú značku
export function rozdelCasti(p, q, t) {
  const cast = (w, od, po) => { for (const k of ['otvory', 'st']) if (w[k]) w[k] = w[k].filter(o => o.s >= od && o.s < po).map(o => ({...o, s: Math.round(o.s - (od > 0 ? od : 0))})); if (w.k) w.k = w.k.filter(x => [].concat(x.d === 'pr' ? x.s : [x.a[0], x.b[0]]).every(s => s >= od && s < po)); if (od > 0) posunKusy(w, s => s - od); }, prva = zacRastra(p) === 'a' ? p : q;
  cast(p, -Infinity, t); cast(q, t, Infinity); for (const [w, kon] of [[p, 'ka'], [q, 'kb']]) { if (w.bez) w.bez = w.bez.filter(k => k.startsWith(kon) || /^t/.test(k) || (w === prva && /^r/.test(k)) || (w.otvory || []).some(o => k.startsWith(o.id + ':'))); if (w !== prva) delete w.ro; }
  for (const k of ['ven', 'zak']) { if (p[k]) p[k] = odrezane(p[k], 0, t); if (q[k]) q[k] = odrezane(q[k], t, Infinity); }
  for (const k of ['rohy', 'rt']) { if (p[k]) delete p[k].b; if (q[k]) delete q[k].a; } delete q.c; uprac(p); uprac(q);
}
export function spojCasti(p, q, kp, kq, Lp, Lq) {
  q = JSON.parse(JSON.stringify(q)); if (kp === kq) obratCasti(q, Lq);      // idú proti sebe – druhá sa najprv obráti
  if (kp === 'a') for (const x of [...(p.otvory || []), ...(p.st || [])]) x.s += Lq; if (kp === 'a') posunKusy(p, s => s + Lq); const dalsie = L => 1 + (L || []).reduce((n, x) => Math.max(n, +x.id.slice(1) || 0), 0), posun = kp === 'b' ? Lp : 0, nove = new Map(), novyKluc = k => k.replace(/^o\d+/, z => nove.get(z) || z);
  for (const [k, z] of [['otvory', 'o'], ['st', 'x']]) for (const x of q[k] || []) { const id = z + dalsie(p[k]); nove.set(x.id, id); p[k] = (p[k] || []).concat([{...x, id, s: Math.round(x.s + posun), ...(x.z ? {z: novyKluc(x.z)} : {})}]); }
  posunKusy(q, s => s + posun); for (const {id, ...x} of q.k || []) pridajKus(p, x);
  for (const k of ['ven', 'zak']) if (p[k] && q[k]) p[k] = kp === 'b' ? spojene(p[k], Lp, q[k]) : spojene(q[k], Lq, p[k]);
  // raster začína na konci, ktorý priniesla stena q: berie sa aj s jej posunom a zrušenými stojkami (keď tam naozaj začínal)
  const zQ = kp === zacRastra(p), jeho = zQ && zacRastra(q) === kp; if (zQ) { if (jeho && q.ro) p.ro = q.ro; else delete p.ro; }
  p.bez = (p.bez || []).filter(k => !k.startsWith('k' + kp) && !(zQ && /^r/.test(k))).concat((q.bez || []).filter(k => k.startsWith('k' + kp) || /^[ot]/.test(k) || (jeho && /^r/.test(k))).map(novyKluc));
  for (const k of ['rohy', 'rt']) { const r = {...p[k], [kp]: (q[k] || {})[kp]}; if (!r[kp]) delete r[kp]; if (Object.keys(r).length) p[k] = r; else delete p[k]; } uprac(p);
}
