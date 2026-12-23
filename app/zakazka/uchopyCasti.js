// Úchopy vybratej časti venca alebo základu pozdĺž steny: bodka na každej hranici so susednou časťou, ťahá sa po stene (23. 12. používateľ: „základy môžu byť aj stupňovité“). Napísané číslo = dĺžka časti pred ňou.
// Vlastník: tento súbor; zvonka uchopyCasti(prvky, vybrane, vybratelna(p, druh), T = {casti() → telesá z murivo.js}) → [úchop…], navrhCasti(prvky, u, K, dĺžka) → nové prvky, popisCasti(u, novy).
import {jeCast, rozlozCast, najdiCast, idTelesa} from '../model/liatyBeton.js';
import {casti, posunHranicu} from '../model/castiPoStene.js';
import {odcitaj, jednotkovy, plus, skalar, dlzka} from '../model/rovina.js';

const dl = w => dlzka(odcitaj(w.b, w.a)), DRUH = {ven: 'veniec', zak: 'zaklad'}, mm = v => Math.round(v).toLocaleString('sk-SK');
export function uchopyCasti(prvky, vybrane, vybratelna, T) {
  const H = new Map(); for (const id of vybrane) { const x = jeCast(id) && najdiCast(prvky, id); if (!x || !x.p.a || !vybratelna(x.p, DRUH[x.k])) continue; const n = casti(x.p[x.k]).length; for (const j of [x.i, x.i + 1]) if (j > 0 && j < n) H.set(x.p.id + ':' + x.k + '#' + j, {w: x.p, k: x.k, j, id}); }
  return [...H.values()].flatMap(({w, k, j, id}) => { const C = casti(w[k], dl(w)), u = jednotkovy(odcitaj(w.b, w.a)), B = plus(w.a, u, C[j].od), t = T.casti().filter(q => q.w.id === w.id && q.druh !== 'preklad' && idTelesa(q).startsWith(w.id + ':' + k) && (q.i === j || q.i === j - 1)); return t.length ? [{id, k: 'cast' + j, bod: B, os: B, pevny: plus(w.a, u, C[j - 1].od), z: Math.max(...t.map(q => q.z1)), smer: u, cast: true}] : []; });
}
export function navrhCasti(prvky, u, K, L) {
  const P = JSON.parse(JSON.stringify(prvky)), x = najdiCast(P, u.id); if (!x || !K) return P; const j = +u.k.slice(4), v = jednotkovy(odcitaj(x.p.b, x.p.a)), od = skalar(odcitaj(u.pevny, x.p.a), v);
  x.p[x.k] = posunHranicu(x.p[x.k], j, L != null ? od + L : skalar(odcitaj(K, x.p.a), v), dl(x.p)); return P;
}
export function popisCasti(u, novy) { const {prvok, k} = rozlozCast(u.id), w = novy.find(p => p.id === prvok), j = +u.k.slice(4), C = w && w[k] && casti(w[k], dl(w)); return C && C[j] ? mm(C[j - 1].do - C[j - 1].od) + ' | ' + mm(C[j].do - C[j].od) + ' mm' : ''; }
