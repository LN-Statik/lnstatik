// Kontrola: krov leží na murive bez pomúrnice (23. 12. používateľ: „vo výkrese krovu mi nechýba pomúrnica?“). Upozorní len vtedy, keď na stene naozaj niečo z krovu leží; doplní ju na celý obvod pod tou strechou.
// Vlastník: tento súbor (čistý výpočet); zvonka kontrolaPomurnic(m, V) → [{ids, text, oprava: {n, fn(model)}}]; volá ju kontrola.js.
import {cisloPrvku} from './cisloPrvku.js';
import {odcitaj, plus, dlzka, vObryse, jednotkovy} from './rovina.js';
import {telesaStien} from './steny.js';
import {rozsah} from './podklad.js';
import {jeMurovana, stranaVonku} from './murivo.js';
import {obrysyDomu} from './obrysDomu.js';
import {stenyPodDoskou} from './stropDoska.js';
import {pomPodStrechu} from './pomurnica.js';
import {drzOdkvap} from './odkvap.js';

const NA_STENE = 60;      // mm: spodok väzníka alebo päta krokvy najviac tak vysoko nad vrchom steny = leží na nej (pomúrnica pri klasike má 140, tam je krokva nižšie)
const Z = cisloPrvku;
export function kontrolaPomurnic(m, V) {
  return m.podlazia.flatMap(pd => { const mojePd = p => (m.podlazia.find(x => x.id === p.pd) || m.podlazia[0]) === pd, steny = m.prvky.filter(p => p.typ === 'stena' && mojePd(p)), dosky = m.prvky.filter(p => p.typ === 'sdoska' && mojePd(p)), bez = steny.filter(w => jeMurovana(w) && !w.pom && !dosky.some(d => stenyPodDoskou(d, [w]).length)); if (!bez.length) return [];
    const T = telesaStien(steny), K = V.filter(x => (x.p.typ === 'vaznik' || x.p.typ === 'krov') && x.tvar && x.p.a), nesie = w => K.some(x => { const L = dlzka(odcitaj(x.p.b, x.p.a)), [s0, s1] = x.tvar.S || [0, L], r = rozsah(x.p.a, x.u || jednotkovy(odcitaj(x.p.b, x.p.a)), s0, s1, T.get(w.id).stena); if (!r || r[1] - r[0] < 1) return false; const zS = pd.z + w.v, z = x.p.typ === 'vaznik' ? x.tvar.z0 : pd.z + pd.h; return Math.abs(z - zS) <= NA_STENE; });
    const lezi = bez.filter(nesie); if (!lezi.length) return []; const D = obrysyDomu(steny), S = m.prvky.filter(p => p.typ === 'strecha' && mojePd(p)), pod = w => S.some(r => vObryse(r.body, plus(w.a, odcitaj(w.b, w.a), 0.5))), W = bez.filter(w => lezi.includes(w) || pod(w) && stranaVonku(w, D)), r = S.find(r => r.uloz === 'krokva') || S[0];
    return [{ids: W.map(w => w.id), text: 'Krov leží na murive bez pomúrnice – ' + (W.length > 1 ? 'steny ' : 'stena ') + W.slice(0, 3).map(Z).join(', ') + (W.length > 3 ? ' a ďalšie (' + W.length + ')' : ''), oprava: {n: 'Doplniť pomúrnicu', fn: M => { const ids = new Set(W.map(w => w.id)), vzor = steny.find(w => w.pom && !w.pom.kusy), p = vzor ? {s: vzor.pom.s, v: vzor.pom.v} : pomPodStrechu(r && r.uloz); drzOdkvap(M, () => M.prvky.forEach(w => { if (ids.has(w.id) && !w.pom) w.pom = {...p}; })); }}}]; });
}
