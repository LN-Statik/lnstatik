// Prehľad v ľavom paneli: z čoho dom je – koľko je ktorých prvkov a koľko materiálu. Len údaje, nič sa tu nenastavuje; rozpis po kusoch je v Sklade.
// Vlastník: tento súbor; zvonka prehlad({S}) → {prvok, zrus()} (obal/panely.js). Počty dáva zoznamPrvkov.js, materiál výkazy modelu.
import {h, vymen} from '../spolocne/ui.js';
import {nadpisPanela} from '../obal/panely.js';
import {cast, hodnota} from './polia.js';
import {kusyDruhu} from './zoznamPrvkov.js';
import {SKUPINY, DRUHY} from './zobrazenie.js';
import {drevaModelu} from '../model/dreva.js';
import {vykazReziva} from '../model/vykaz.js';
import {vykazDosiek} from '../model/vykazDosiek.js';
import {vykazMuriva} from '../model/vykazMuriva.js';

const cislo = (v, d = 0) => v.toLocaleString('sk-SK', {maximumFractionDigits: d}), velke = t => t[0].toUpperCase() + t.slice(1), VRSTVY = new Set(['opl', 'laty']);      // opláštenie a laty nie sú prvky, sú v materiáli
export function prehlad({S}) {
  const telo = h('div', {trieda: 'rp'});
  function kresli() {
    const m = S.p.model, casti = SKUPINY.filter(sk => sk !== 'Kresba').map(sk => [sk, DRUHY.filter(([k, , s]) => s === sk && !VRSTVY.has(k)).map(([k, n]) => [velke(n), kusyDruhu(m, k, m.prvky).length]).filter(q => q[1])]).filter(q => q[1].length), V = drevaModelu(m.prvky, m.typy, m.podlazia);
    const drevo = vykazReziva(V, m.rezivo).reduce((s, x) => s + x.a * x.b * x.bm / 1e6, 0), dosky = vykazDosiek(m, V).reduce((s, q) => s + (q.plocha || 0), 0), mur = vykazMuriva(m).map(s => [s.n, s.L.reduce((a, x) => a + (x.objem || 0), 0)]).filter(q => q[1] > 0), M = [drevo ? hodnota('Rezivo', cislo(drevo, 2) + ' m³') : null, dosky ? hodnota('Dosky', cislo(dosky, 1) + ' m²') : null, ...mur.map(([n, v]) => hodnota(n, cislo(v, 2) + ' m³'))].filter(Boolean);
    vymen(telo, casti.length ? [casti.map(([sk, L]) => [cast(sk), L.map(([n, k]) => hodnota(n, cislo(k)))]), M.length ? [cast('Materiál'), M] : null] : h('p', {}, 'Zatiaľ nič nakreslené.'));
  }
  kresli(); return {prvok: [nadpisPanela('Prehľad'), telo], zrus: S.naZmenu(kresli)};
}
