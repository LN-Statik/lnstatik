// Zmeny podlaží (23. 12. používateľ: „tie nastavenia podlaží sú zatiaľ slabé“): pridať hore alebo dole, zmeniť výšku, skopírovať celé podlažie, presunúť strechu, zmazať aj s obsahom.
//   Výška stien: steny, ktoré mali výšku podlažia, dostanú novú; podlažia nad ním sa posunú o ten istý rozdiel (strecha a krov idú s podlažím samy).
//   Kópia: steny aj s oknami a vencami, stĺpy, nosníky, stropy a otvory v nich idú na nové podlažie hneď nad pôvodným; strecha, krov, komín, základy a kresba ostanú. Podlaha nového je na strope pod ním.
// Vlastník: tento súbor (mení model na mieste); zvonka pridajPodlazie(m, 'hore' | 'dole') → id, zmenVyskuStien(m, id, h), kopirujPodlazie(m, id) → id nového, presunStrechu(m, id, kam), zmazPodlazie(m, id) → bool (posledné podlažie sa zmazať nedá), pocetPrvkov(m, id).
import {noveCislo} from './druhy.js';
import {kopirujPrvky} from './kopia.js';
import {vyskyDosky} from './stropDoska.js';
import {vrchStien, typStropu} from './strop.js';
import {vUrovni} from './urovne.js';

const KOPIA = new Set(['stena', 'stlp', 'nosnik', 'strop', 'sdoska', 'otvorStropu']), naPd = (m, p) => (m.podlazia.find(x => x.id === p.pd) || m.podlazia[0]).id, podla = (m, id) => m.podlazia.find(x => x.id === id);
const cislo = (n, k) => { const x = new RegExp('^(\\d+)\\s*\\.?\\s*' + k + '$', 'i').exec(n); return x ? +x[1] : null; }, najvacsie = (m, k) => Math.max(0, ...m.podlazia.map(p => cislo(p.n, k) || 0));
const posunNad = (m, z, d, okrem = null) => m.podlazia.forEach(p => { if (p !== okrem && p.z > z) p.z = Math.round(p.z + d); });

export function pridajPodlazie(m, kde) {
  const P = [...m.podlazia].sort((a, b) => a.z - b.z), p = kde === 'dole' ? P[0] : P.at(-1), id = noveCislo(m.podlazia, 'p');
  m.podlazia.push(kde === 'dole' ? {id, n: najvacsie(m, 'PP') + 1 + '.PP', z: p.z - p.h, h: p.h} : {id, n: Math.max(najvacsie(m, 'NP'), 1) + 1 + '.NP', z: stropNad(m, p), h: p.h}); return id;
}
// kde bude podlaha ďalšieho podlažia: na strope, inak na vrchu stien
function stropNad(m, p) {
  const V = m.prvky.filter(q => naPd(m, q) === p.id).map(q => { if (q.typ === 'sdoska') return p.z + vyskyDosky(q, m.prvky)[1]; if (q.typ === 'strop') { const t = typStropu(m.typy, q.tid); return vrchStien(p, q) + t.h + (t.zaklop || 0); } return 0; }); return Math.round(Math.max(p.z + p.h, ...V));
}
export function zmenVyskuStien(m, id, h) {
  const p = podla(m, id); if (!p || !(h > 0) || h === p.h) return; const d = h - p.h; for (const w of m.prvky) if (w.typ === 'stena' && naPd(m, w) === id && w.v === p.h) w.v = h; posunNad(m, p.z, d); p.h = h;
}
export function kopirujPodlazie(m, id) {
  const p = podla(m, id), z = stropNad(m, p), nove = noveCislo(m.podlazia, 'p'), n = cislo(p.n, 'NP'); posunNad(m, p.z, z - p.z);
  if (n) for (const x of m.podlazia) { const k = cislo(x.n, 'NP'); if (k > n) x.n = k + 1 + '.NP'; }
  m.podlazia.push({id: nove, n: n ? n + 1 + '.NP' : (p.n + ' – kópia').slice(0, 20), z, h: p.h}); const pred = new Set(m.prvky.map(q => q.id)); kopirujPrvky(m.prvky, m.prvky.filter(q => KOPIA.has(q.typ) && naPd(m, q) === id).map(q => q.id), {f: q => q, uhol: 0}, m.typy);
  for (const q of m.prvky) if (!pred.has(q.id)) { q.pd = nove; delete q.zak; } return nove;
}
export function presunStrechu(m, id, kam) { const u = {druh: 'strecha', pd: id}; for (const q of m.prvky.filter(q => q.typ !== 'komin' && q.typ !== 'spoj' && vUrovni(u, m, q) && (q.ur === 's' || !vUrovni({druh: 'podlazie', pd: id}, m, q)))) q.pd = kam; }
export const pocetPrvkov = (m, id) => m.prvky.filter(q => q.typ !== 'spoj' && naPd(m, q) === id).length;
export function zmazPodlazie(m, id) { if (m.podlazia.length < 2) return false; m.prvky = m.prvky.filter(q => naPd(m, q) !== id); m.podlazia = m.podlazia.filter(x => x.id !== id); return true; }
