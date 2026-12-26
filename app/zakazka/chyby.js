// Zber chýb modelu pre okno kontroly aj hlásenie hneď pri kreslení: kontrola kresby (model/kontrola.js) s hranicami používateľa + kolízie (model/kolizie.js). Dvojica, ktorá je v oboch, je raz – pri kolíziách, aj s opravou.
// Vlastník: tento súbor; zvonka najdiChyby(m) → nálezy kontroly, chybyModelu(m) → {kolizie: [{ids, kto, text, oprava?}], ostatne: [{sekcia, ids, text, oprava?}]}.
import {cisloId} from '../model/cisloPrvku.js';
import {kontrola} from '../model/kontrola.js';
import {kolizieTelies, telesaModelu} from '../model/kolizie.js';
import {drevaModelu} from '../model/dreva.js';
import {jePom, rozlozId} from '../model/pomurnica.js';
import {jeKresba} from '../model/kresba.js';
import {PRVKY} from '../model/prvky.js';
import {prichytenie} from './prichytenie.js';
import {volbyKontroly} from '../spolocne/skratky.js';

const KTO = {vaznik: 'Väzník', krov: 'Priečna väzba', vaznica: 'Pozdĺžna väzba', panel: 'Panel', stena: 'Stena'}, velke = t => t[0].toUpperCase() + t.slice(1), dvojica = ids => ids.slice().sort().join();
function menoPrvku(m, V) {
  const T = new Map(m.prvky.map(p => [p.id, p.typ])), Z = new Map(V.map(x => [x.p.id, x.znacka])); return id => { if (jePom(id)) return 'Pomúrnica ' + cisloId(m.prvky, id); const typ = T.get(id); return (KTO[typ] || velke(PRVKY.has(typ) ? PRVKY.get(typ).meno : typ || '')) + ' ' + (Z.get(id) || cisloId(m.prvky, id)); };
}
function telesa(m) { const pod = id => m.podlazia.find(x => x.id === id) || m.podlazia[0]; return {pod, V: drevaModelu(m.prvky, m.typy, m.podlazia), T: telesaModelu(m.prvky, id => pod(id).z)}; }
function nalezy(m, {pod, V, T}) {
  const C = m.prvky.some(p => p.typ === 'kota') ? prichytenie(m.prvky.filter(p => !jeKresba(p)), {viditelny: () => true, podlazie: pod}) : {body: [], hrany: []};      // body modelu treba len pre kóty
  return kontrola(m, {...volbyKontroly(), body: C.body, hrany: C.hrany}, V, T);
}
export const najdiChyby = m => nalezy(m, telesa(m));
export function chybyModelu(m) {
  const t = telesa(m), L = nalezy(m, t), kto = menoPrvku(m, t.V), pary = new Map(L.filter(x => x.ids.length === 2).map(x => [dvojica(x.ids), x])), K = kolizieTelies(t.T, t.V), steny = new Set(K.map(k => dvojica([k.a, k.b])));
  const stenaPom = id => jePom(id) ? rozlozId(id).stena : id, navyse = k => jePom(k.a) && jePom(k.b) && steny.has(dvojica([stenaPom(k.a), stenaPom(k.b)]));      // pomúrnice stien, ktoré sa samy krížia
  const kolizie = K.filter(k => !navyse(k)).map(k => { const x = pary.get(dvojica([k.a, k.b])); return x ? {ids: x.ids, text: x.text, oprava: x.oprava} : {ids: [k.a, k.b], kto: kto(k.a) + ' × ' + kto(k.b), text: k.preco}; }), maju = new Set(kolizie.map(k => dvojica(k.ids)));
  return {kolizie, ostatne: L.filter(x => x.ids.length !== 2 || !maju.has(dvojica(x.ids)))};
}
