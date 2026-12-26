// Výkaz murovanej stavby z modelu: murivo, preklady, vence, stropy, základy, betónové a oceľové prvky.
//   Murivo je bez otvorov, vencov a prekladov, bez prerezu; výstuž vencov bez presahov a kotvenia; výstuž dosiek a základov určuje statika – neráta sa.
// Vlastník: tento súbor (čistý výpočet); zvonka vymeraStien(m, ids) → {m2, m3} (čistá plocha a objem vybratých murovaných stien, aj bez určeného materiálu), vykazMuriva(m, podlažie?) → [{n (skupina), L: [{n (položka), rozmer?, objem? (m³), pocet?}]}] (rozmer a pocet = [číslo, jednotka]; prázdne skupiny vynechá).
import {plocha, dlzka, odcitaj, prienik} from './rovina.js';
import {telesaStien, rozsahRamu} from './steny.js';
import {telesaMuriva, jeMurovana} from './murivo.js';
import {MURIVO, tvarnic} from './tvarnice.js';
import {DRUHY_PREKLADU, prekladySteny} from './preklady.js';
import {vahaVenca, vrchMuriva, spodokVenca} from './veniec.js';
import {profil} from './profily.js';
import {vyskaStlpa} from './stlp.js';
import {patySteny} from './stojiNa.js';
import {SDOSKA, poleNosnikov} from './stropDoska.js';

const mm = v => Math.round(v).toLocaleString('sk-SK'), zaokr = (v, d) => Math.round(v * 10 ** d) / 10 ** d, MENO_PREKLADU = Object.fromEntries(DRUHY_PREKLADU);
// sčítanie rovnakých položiek: rozmer v mm alebo mm², objem v mm³
function skupina(n) { const M = new Map(); return {n, pridaj(nazov, {bm = 0, m2 = 0, m3 = 0, ks = 0, kg = 0}) { const x = M.get(nazov) || M.set(nazov, {bm: 0, m2: 0, m3: 0, ks: 0, kg: 0}).get(nazov); x.bm += bm; x.m2 += m2; x.m3 += m3; x.ks += ks; x.kg += kg; },
  hotovo: () => ({n, L: [...M].sort((a, b) => a[0].localeCompare(b[0], 'sk', {numeric: true})).map(([n, x]) => ({n, ...(x.bm ? {rozmer: [zaokr(x.bm / 1e3, 1), 'm']} : x.m2 ? {rozmer: [zaokr(x.m2 / 1e6, 1), 'm²']} : {}), ...(x.m3 ? {objem: zaokr(x.m3 / 1e9, 2)} : {}), ...(x.kg ? {pocet: [Math.round(x.kg), 'kg']} : x.ks ? {pocet: [x.ks, 'ks']} : {})}))})}; }

// čistá plocha steny v mm²: bez otvorov, venca a prekladov; steny = všetky, aby sedeli rohy a styky
function cistaPlocha(m, steny) {
  const podlazie = id => m.podlazia.find(x => x.id === id) || m.podlazia[0], T = steny.length ? telesaStien(steny) : new Map(), Z = m.prvky.some(p => p.typ === 'zven') ? telesaMuriva(m.prvky, id => podlazie(id).z).filter(k => k.w.typ === 'zven' && k.druh !== 'izolacia') : []; return w => {
    const {stena} = T.get(w.id), [od, po] = rozsahRamu(w, stena), L = Math.abs(plocha(stena)) / w.t, vrch = vrchMuriva(w, dlzka(odcitaj(w.b, w.a))), pod = o => w.ven ? spodokVenca(w, o.s, o.s + o.w) : w.v, O = (w.otvory || []).reduce((s, o) => s + Math.max(0, Math.min(po, o.s + o.w) - Math.max(od, o.s)) * Math.max(0, Math.min(pod(o), o.p + o.h) - o.p), 0), P = prekladySteny(w).filter(p => p.d !== 'ven').reduce((s, p) => s + (p.S[1] - p.S[0]) * Math.max(0, Math.min(w.ven ? spodokVenca(w, ...p.S) : w.v, p.z1) - p.z), 0);
    const zP = podlazie(w.pd).z, V = Z.filter(k => podlazie(k.w.pd) === podlazie(w.pd)).reduce((s, k) => { const Q = prienik(k.B, stena); return s + (Q.length > 2 ? Math.abs(plocha(Q)) / w.t * Math.max(0, Math.min(k.z1, zP + w.v) - Math.max(k.z0, zP)) : 0); }, 0);      // voľný veniec v stene
    const pata = patySteny(m.prvky, w, stena).reduce((s, q) => s - q.z * Math.abs(plocha(q.B)) / w.t, 0); return Math.max(0, L * vrch - O - P - V) + pata; };      // bez dosky siaha až po základ
}
export function vymeraStien(m, ids) { const A = cistaPlocha(m, m.prvky.filter(p => p.typ === 'stena')); let m2 = 0, m3 = 0; for (const w of m.prvky) if (ids.includes(w.id) && jeMurovana(w)) { const a = A(w); m2 += a / 1e6; m3 += a * w.t / 1e9; } return {m2, m3}; }

export function vykazMuriva(m, pd = null) {
  const podlazie = id => m.podlazia.find(x => x.id === id) || m.podlazia[0], je = p => pd == null || podlazie(p.pd) === podlazie(pd), K = telesaMuriva(m.prvky, id => podlazie(id).z).filter(k => k.druh !== 'izolacia' && je(k.w)), steny = m.prvky.filter(p => p.typ === 'stena' && je(p)), S = Object.fromEntries(['Murivo', 'Preklady', 'Vence', 'Stropy', 'Základy', 'Betón a oceľ'].map(n => [n, skupina(n)]));
  // murivo: plocha steny bez otvorov, venca a prekladov; z nej kusy
  const M = new Map(), cista = cistaPlocha(m, steny); for (const w of steny) if (jeMurovana(w) && w.mat) { const kl = w.mat + '|' + w.t; M.set(kl, (M.get(kl) || 0) + cista(w)); }
  for (const [kl, a] of M) { const [mat, t] = kl.split('|'); S.Murivo.pridaj(MURIVO[mat].n + ' ' + t, {m2: a, m3: a * +t, ks: tvarnic(mat, a) || 0}); }
  const hotove = new Set(); for (const k of K) { const a = Math.abs(plocha(k.B)), v = k.z1 - k.z0;
    if (k.druh === 'preklad') { const p = k.pr; if (hotove.has(p)) continue; hotove.add(p); if (p.d === 'ven') continue; if (p.d === 'zb') S.Preklady.pridaj('Železobetónový ' + mm(p.b) + ' × ' + mm(p.h), {bm: p.L, m3: p.L * p.b * p.h}); else S.Preklady.pridaj(MENO_PREKLADU[p.d] + ' ' + (p.d === 'kp' ? '' : mm(p.b) + ' × ') + mm(p.h) + ', dĺžka ' + mm(p.L), {ks: p.n}); }
    else if (k.druh === 'veniec') { const b = k.sirka, L = a / b; S.Vence.pridaj(mm(b) + ' × ' + mm(v) + ', ' + (k.q.c || k.w.c), {bm: L, m3: a * v, kg: vahaVenca(k.q, L, b, v).kg}); }
    else if (k.druh === 'zaklad') S.Základy.pridaj('Pás ' + mm(k.q.s) + ' × ' + mm(v) + ', ' + k.q.c, {bm: a / k.q.s, m3: a * v}); else S.Základy.pridaj('Debniace tvárnice ' + mm(k.q.dt[0]), {m2: a / k.q.dt[0] * v, ks: tvarnic('dt', a / k.q.dt[0] * v)}); }
  for (const p of m.prvky.filter(je)) {
    if (p.typ === 'patka') S.Základy.pridaj('Pätka ' + p.s.map(mm).join(' × ') + ' × ' + mm(p.v) + ', ' + p.c, {m3: p.s[0] * p.s[1] * p.v, ks: 1});
    else if (p.typ === 'zdoska') { const a = Math.abs(plocha(p.body)); S.Základy.pridaj('Doska ' + mm(p.v) + ', ' + p.c, {m2: a, m3: a * p.v}); }
    else if (p.typ === 'sdoska') { const [k] = SDOSKA.telesa(m.prvky.filter(q => q === p || q.typ === 'stena' || q.typ === 'otvorStropu'), () => 0), a = Math.abs(plocha(p.body)) - k.diery.reduce((s, B) => s + Math.abs(plocha(B)), 0), N = poleNosnikov(p, m.prvky);
      if (p.d === 'zb') S.Stropy.pridaj('Železobetónová doska ' + mm(p.v) + ', ' + p.c, {m2: a, m3: a * p.v}); else { S.Stropy.pridaj('Keramický strop ' + mm(p.v), {m2: a}); N.nosniky.forEach(n => S.Stropy.pridaj('Nosník, dĺžka ' + mm(n.L), {ks: 1})); if (N.vlozky) S.Stropy.pridaj('Vložky', {ks: N.vlozky}); } }
    else if ((p.typ === 'nosnik' || p.typ === 'stlp') && p.mat && p.mat !== 'drevo') { const L = p.typ === 'nosnik' ? dlzka(odcitaj(p.b, p.a)) : vyskaStlpa(p, podlazie(p.pd), m.prvky), x = p.mat === 'ocel' && profil(p.pf), n = p.typ === 'nosnik' ? 'nosník ' : 'stĺp '; if (x) S['Betón a oceľ'].pridaj('Oceľ ' + x.n, {bm: L, kg: L / 1000 * x.kg}); else S['Betón a oceľ'].pridaj((p.mat === 'ocel' ? 'Oceľový ' : 'Železobetónový ') + n + mm(p.s[0]) + ' × ' + mm(p.s[1]), {bm: L, ...(p.mat === 'beton' ? {m3: L * p.s[0] * p.s[1]} : {ks: 1})}); }
  }
  return Object.values(S).map(x => x.hotovo()).filter(x => x.L.length);
}
