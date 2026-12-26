// Úrovne stavby zdola nahor: Základy · podlažia · Strecha (23. 12. používateľ: „pomocou nich sa viem ľahšie orientovať po stavbe a jednoduchšie by som mal vedieť selektovať.. tak isto aj strecha by mala mať svoju úroveň“, „prečo základy nemajú svoje vlastné podlažie“).
//   Podlažie (model.podlazia) určuje výšky, od ktorých sa prvok meria; úroveň hovorí, čo sa spolu ukáže, vyberá a kam patrí nový prvok:
//     {id: 'p1', druh: 'podlazie'} steny, stĺpy, stropy… podlažia · {id: 'S:p1', druh: 'strecha'} strecha a krov nad ním (aj garáž má vlastnú) · {id: 'Z', druh: 'zaklady', pd = najnižšie podlažie} základy celej stavby. Spolu má každá {n (názov), sk (značka do lišty), pd (id podlažia)}.
//   Pomúrnica, stĺpy, nosníky, komín, stropný výlez a spoje sú na podlaží aj v streche (krov na nich leží alebo okolo nich ide). Kresba patrí úrovni, v ktorej vznikla (prvok.ur: 'p' | 's' | 'z'); staršia bez ur je na podlaží aj v streche.
//   Podklad = bledo vidno to, na čom úroveň stojí alebo čo na nej stojí: pod strechou steny jej podlažia, v základoch steny a stĺpy najnižšieho podlažia, na podlaží steny a stĺpy podlažia pod ním.
// Vlastník: tento súbor (čistý výpočet); zvonka urovne(m, ukaz (id, ktoré má byť v zozname, aj keď je zatiaľ prázdne)?) → [úroveň…] zhora nadol, vychodzia(m) → id, vUrovni(u, m, p, druh) → bool, jePodklad(u, m, p, druh) → bool, prvkyUrovne(u, m) → [id…] (aj základ steny „s1:zak“), vyskaUrovne(u, m) → mm | null (podlaha, pri streche vrch stien, pri základoch ich spodok), vyskaM(mm) → „+2,800“, UR {druh: ur kresby}.
import {jeKresba} from './kresba.js';
import {idCasti} from './liatyBeton.js';
import {spodokZakladov} from './zaklady.js';

const STRECHA = new Set(['strecha', 'vaznik', 'krov', 'vaznica', 'panel', 'stresneOkno', 'prut', 'stuz']), ZAKLADY = new Set(['patka', 'zdoska', 'zpas']), OBOJE = new Set(['komin', 'spoj', 'stlp', 'nosnik', 'pom']);
export const UR = {podlazie: 'p', strecha: 's', zaklady: 'z'};
const DRUH_UR = Object.fromEntries(Object.entries(UR).map(([d, u]) => [u, d])), pdPrvku = (m, p) => (m.podlazia.find(x => x.id === p.pd) || m.podlazia[0]).id, zostupne = m => [...m.podlazia].sort((a, b) => b.z - a.z), najnizsie = m => zostupne(m).at(-1);
// kam prvok (jeho časť druh) patrí: 'zaklady' | 'strecha' | 'podlazie' | 'oboje' (podlažie aj strecha)
function kam(p, druh) {
  if (jeKresba(p)) return DRUH_UR[p.ur] || 'oboje'; if (ZAKLADY.has(p.typ) || druh === 'zaklad') return 'zaklady'; if (STRECHA.has(p.typ)) return 'strecha'; return OBOJE.has(p.typ) || OBOJE.has(druh) || p.d === 'vylez' ? 'oboje' : 'podlazie';
}
export function urovne(m, ukaz = null) {
  const P = zostupne(m), S = new Set(m.prvky.filter(p => STRECHA.has(p.typ)).map(p => pdPrvku(m, p))), so = P.filter((p, i) => !i || S.has(p.id) || ukaz === 'S:' + p.id), skratka = n => { const x = /^(\d+)\s*\.?\s*(NP|PP)$/i.exec(n); return x ? x[2].toUpperCase() === 'NP' ? x[1] : x[1] === '1' ? 'P' : 'P' + x[1] : n.slice(0, 2); };
  return [...P.flatMap(p => [...(so.includes(p) ? [{id: 'S:' + p.id, druh: 'strecha', pd: p.id, n: so.length > 1 ? 'Strecha nad ' + p.n : 'Strecha', sk: so.length > 1 ? 'S' + skratka(p.n) : 'S'}] : []), {id: p.id, druh: 'podlazie', pd: p.id, n: p.n, sk: skratka(p.n)}]), {id: 'Z', druh: 'zaklady', pd: P.at(-1).id, n: 'Základy', sk: 'Z'}];
}
// po otvorení projektu: strecha, ak nejaká je (najvyššia), inak prvé podlažie
export function vychodzia(m) { const s = zostupne(m).find(p => m.prvky.some(q => STRECHA.has(q.typ) && pdPrvku(m, q) === p.id)); return s ? 'S:' + s.id : m.podlazia[0].id; }
export function vUrovni(u, m, p, druh = null) { const k = kam(p, druh); return k === 'zaklady' || u.druh === 'zaklady' ? k === u.druh : (k === 'oboje' || k === u.druh) && pdPrvku(m, p) === u.pd; }
export function jePodklad(u, m, p, druh = null) {
  if (p.typ !== 'stena' && p.typ !== 'stlp' || ['pom', 'veniec', 'preklad', 'zaklad', 'otvor'].includes(druh)) return false; const pd = pdPrvku(m, p), z = id => m.podlazia.find(x => x.id === id).z;
  if (u.druh === 'strecha') return p.typ === 'stena' && pd === u.pd; if (u.druh === 'zaklady') return pd === najnizsie(m).id; const pod = zostupne(m).find(x => x.z < z(u.pd)); return !!pod && pd === pod.id;
}
// čo je na podlaží aj v streche (stĺpy, nosníky, komín…), vyberie sa s podlažím, na ktorom stojí
export const prvkyUrovne = (u, m) => m.prvky.flatMap(p => p.typ === 'spoj' ? [] : vUrovni(u, m, p) && (kam(p) !== 'oboje' || u.druh === 'podlazie' || jeKresba(p)) ? [p.id] : u.druh === 'zaklady' && p.zak ? [idCasti(p, 'zak')] : []);
export const vyskaM = mm => Math.round(mm) ? (mm > 0 ? '+' : '−') + (Math.abs(mm) / 1000).toFixed(3).replace('.', ',') : '±0,000';
export function vyskaUrovne(u, m) { const p = m.podlazia.find(x => x.id === u.pd); if (u.druh !== 'zaklady') return u.druh === 'strecha' ? p.z + p.h : p.z; const h = spodokZakladov(m.prvky); return h == null ? null : p.z - h; }
