// Presné miesto prvku, ktorý sa kladie jedným klikom (stĺp, pätka, komín, otvor v strope): pri kurzore sú vidno vzdialenosti k okoliu a číslo ich určí (24. 12. používateľ: „málo flexibilné a variabilné“).
//   Číslo = vodorovná vzdialenosť od bližšej strany, Tab = zvislá (strešné okno: po odkvape a výška spodku nad podlahou), Enter alebo klik = vložené; Esc čísla zahodí. Od prvej číslice sa drží tých istých susedov, aj keď sa kurzor pohne.
// Vlastník: tento súbor; zvonka mieryKladenia(okolo(prvok) → vzdialenosti (vzdialenosti.js)) → {pise(), zacni(prvok, bod kurzora) → bool (je od čoho merať), zaciatok() → {k (bod kurzora), a (stred prvku)} vtedy, miesto(stred, písané číslo) → stred, ktorý mu zodpovedá, dalej(číslo) (Tab), pevne(smer, písané) → bool (v tom smere platí číslo – prvok sa tam nesmie sám posunúť inam), riadky(stred, písané, poznámka?) → tabuľka ku kurzoru, zabudni()}, riadokMiery(názov, text, {akt, pevny, tab}) → riadok tabuľky, riadkyMier([{meno, d, akt, poradie}…], písané, poznámka) → tabuľka dvoch protiľahlých vzdialeností (okno a dvere v stene).
import {h} from '../spolocne/ui.js';
import {odcitaj, plus, skalar} from '../model/rovina.js';

const mm = v => Math.round(v).toLocaleString('sk-SK'), vodorovne = q => Math.abs(q.v[0]) >= Math.abs(q.v[1]), najblizsia = L => L.length ? L.reduce((a, b) => b.d < a.d ? b : a) : null, meno = q => q.meno || (vodorovne(q) ? q.v[0] < 0 ? 'Vľavo' : 'Vpravo' : q.v[1] < 0 ? 'Dole' : 'Hore');
const poznamka = t => t ? [h('i', {}, t)] : [];
export const riadokMiery = (nazov, text, {akt = false, pevny = false, tab = false} = {}) => h('div', {trieda: (akt ? 'on' : '') + (pevny ? ' pevny' : '')}, h('span', {}, nazov), h('b', {}, text), h('kbd', {}, tab ? 'Tab' : ''));
export const riadkyMier = (L, pisane, pri) => [...L.slice().sort((a, b) => a.poradie - b.poradie).map(q => riadokMiery(q.meno, q.akt && pisane ? pisane : mm(q.d), {akt: q.akt, tab: !q.akt})), ...poznamka(pri)];
export function mieryKladenia(okolo) {
  let L = null, S0 = null, K0 = null, akt = 0, drzi = [null, null];      // L = [vodorovná, zvislá] miera, S0 = stred prvku, pri ktorom platili, K0 = kurzor vtedy; drzi = potvrdené čísla
  const f = q => q.f || 1, teraz = (q, stred) => q.d - skalar(odcitaj(stred, S0), q.v) * f(q), cislo = t => { const v = parseFloat(String(t).replace(',', '.')); return v >= 0 ? v : null; }, zelane = (i, pisane) => i === akt && pisane ? cislo(pisane) : drzi[i];
  const miesto = (stred, pisane) => L ? L.reduce((S, q, i) => { const v = q && zelane(i, pisane); return v == null || !q ? S : plus(S, q.v, (teraz(q, S) - v) / f(q)); }, stred) : stred;
  return {
    pise: () => !!L, miesto, zaciatok: () => ({k: K0, a: S0}),
    zacni(p, K) { if (L) return true; const O = okolo(p), D = [najblizsia(O.filter(vodorovne)), najblizsia(O.filter(q => !vodorovne(q)))]; if (!D[0] && !D[1]) return false; if (D[0] && D[1] && D[0].druha) D.reverse(); L = D; S0 = p.a.slice(); K0 = K.slice(0, 2); akt = D[0] ? 0 : 1; drzi = [null, null]; return true; },
    dalej(pisane) { if (pisane) drzi[akt] = cislo(pisane); if (L[1 - akt]) akt = 1 - akt; },
    pevne: (v, pisane) => !!L && L.some((q, i) => q && zelane(i, pisane) != null && Math.abs(skalar(q.v, v)) > 0.5),
    riadky: (stred, pisane, pri) => L.map((q, i) => q && riadokMiery(meno(q), i === akt && pisane ? pisane : mm(teraz(q, miesto(stred, pisane))), {akt: i === akt, pevny: drzi[i] != null, tab: i !== akt})).filter(Boolean).concat(poznamka(pri)),
    zabudni() { L = null; drzi = [null, null]; },
  };
}
