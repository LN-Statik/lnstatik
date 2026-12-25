// Pamäť krovu na tomto počítači: rozmery a rozostupy, s ktorými sa naposledy kreslilo (23. 12.: na 20 strechách sa tie isté čísla zadávali v každom projekte znova).
//   Nič sa nezmení samo – kým v projekte nie je žiadny väzník (väzba), panel nástroja ponúkne tlačidlo „Ako naposledy“; čísla ostávajú vidno v paneli.
// Vlastník: tento súbor; zvonka zapamatajKrov(m, moznosti) (po zmene modelu; zapíše sa, len keď je niečo iné), akoNaposledy(m, moznosti, druh) → {text, typy (nové typy do modelu; typ, ktorý už majú nakreslené kusy, sa nezmení), nastav(moznosti)} | null (nie je čo ponúknuť).
import {predvolenyTyp, typyDruhu, volnyTyp} from '../model/dreva.js';
import {predpona} from '../model/druhy.js';
import {pisRozostup} from '../model/rad.js';
import {posledneKrov, ulozKrov} from '../spolocne/skratky.js';

const MALE = ['t', 'hp', 'dp', 'di'], PASY = [...MALE, 'pole'], TYPY = {V: ['vaznik', [...PASY, 'kr']], N: ['vaznik', [...MALE, 'za', 'kr']], PN: ['vaznik', [...MALE, 'za']], K: ['krov', ['ks', 'kv']], KR: ['krov', ['ks', 'kv']], NK: ['krov', ['ks', 'kv']]};
const RAD = ['rad', 'roz', 'rozy', 'koniec', 'zvysok'], NASTROJ = {vaznik: RAD, krov: RAD}, PRE = {vaznik: ['V', 'N', 'PN', 'KR', 'NK'], krov: ['K']};
const vyber = (o, K) => Object.fromEntries(K.filter(k => o[k] != null).map(k => [k, o[k]])), rovnake = (a, b) => JSON.stringify(a) === JSON.stringify(b);

export function zapamatajKrov(m, moznosti) {
  const stare = posledneKrov() || {typy: {}}, nove = {...stare, typy: {...stare.typy}}, klasika = m.prvky.some(p => p.tid && predpona(p.tid) === 'K'); let kresli = false;
  for (const [pred, [druh, K]] of Object.entries(TYPY)) { const p = m.prvky.find(p => p.typ === druh && p.tid && predpona(p.tid) === pred), t = p && m.typy.find(t => t.id === p.tid); if (!t || klasika && (pred === 'KR' || pred === 'NK')) continue; nove.typy[pred] = vyber(t, K); if (pred === 'V' || pred === 'K') { nove[druh] = vyber(moznosti[druh], NASTROJ[druh]); kresli = true; } }      // v klasickom krove sa námetková a nárožná riadia väzbou
  if (kresli && !rovnake(stare, nove)) ulozKrov(nove);
}
export function akoNaposledy(m, moznosti, druh) {
  const P = posledneKrov(); if (!P || !P[druh] || m.prvky.some(p => p.typ === druh)) return null; const T = PRE[druh].filter(pred => P.typy[pred]).map(pred => { const [d, K] = TYPY[pred], L = typyDruhu(m.typy, d, pred), je = L.find(t => !m.prvky.some(p => p.tid === t.id)), z = je || L[0] || predvolenyTyp(d, pred), n = {...z, ...vyber(P.typy[pred], K)}; return rovnake(z, n) ? null : {je, n}; }).filter(Boolean), nast = vyber(P[druh], NASTROJ[druh]);
  if (!T.length && rovnake(nast, vyber(moznosti[druh], NASTROJ[druh]))) return null; const t = P.typy[druh === 'krov' ? 'K' : 'V'] || {}, roz = (nast.rozy || {})[druh === 'krov' ? 'K' : 'V'] || nast.roz;
  return {text: [(druh === 'krov' ? [t.ks, t.kv] : [t.hp, t.dp, t.di]).filter(Boolean).join(' / '), roz ? 'po ' + pisRozostup(roz) : ''].filter(Boolean).join(' · '), typy: M => { for (const {je, n} of T) if (je) Object.assign(M.typy.find(q => q.id === je.id), n); else M.typy.push({...JSON.parse(JSON.stringify(n)), id: volnyTyp(M, predpona(n.id))}); }, nastav: M => { Object.assign(M[druh], JSON.parse(JSON.stringify(nast))); }};
}
