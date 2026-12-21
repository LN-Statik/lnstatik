// Telesá stien a pomúrnic v pôdoryse (mm): obdĺžnik okolo osi a→b, konce upravené v styku s inou stenou toho istého podlažia.
// Styk: v rohu L pokos (21. 12. používateľ: „C pokos… v 2D či 3D bez označenia nech tam nie je šikmá hrana“ – tú skryje spoločný obrys, obrys.js);
// koniec steny na inej stene (T) končí na jej bližšom líci.
// Steny v jednej priamke (pokračovanie) ostanú bez úpravy. Pomúrnica (os = os steny) sa spája rovnako, len so šírkami pomúrnic.
// Vlastník: tento súbor; zvonka telesaStien(steny) → Map(id → {stena:[4 body], pom:[4 body] | null}).
import {odcitaj, jednotkovy, kolmy, plus, skalar, vektorovy, priesecnik, rovnake} from './rovina.js';

const TOL = 5;      // mm – koniec steny sa „dotýka“ inej steny (zhoda bodov pri kreslení s prichytením je presná)
const sirka = (w, cast) => cast === 'pom' ? w.pom.s : w.t;

export function telesaStien(steny) {
  const out = new Map();
  for (const w of steny) {
    const u = jednotkovy(odcitaj(w.b, w.a)), n = kolmy(u), sA = styk(w, 'a', u, steny), sB = styk(w, 'b', u, steny);
    const teleso = cast => { const h = sirka(w, cast) / 2;
      const bod = (P, S, zn) => { const F = plus(P, n, zn * h); return (S && priesecnik(F, u, ...S(cast))) || F; };
      return [bod(w.a, sA, -1), bod(w.a, sA, 1), bod(w.b, sB, 1), bod(w.b, sB, -1)]; };
    out.set(w.id, {stena: teleso('stena'), pom: w.pom ? teleso('pom') : null});
  }
  return out;
}

// koniec k ('a' | 'b') steny w: null = rovný koniec, inak funkcia (časť) → [Q, v] = priamka líca druhej steny, na ktorej koniec leží
function styk(w, k, u, steny) {
  const P = w[k], von = k === 'b' ? u : [-u[0], -u[1]];      // smer von zo steny cez tento koniec
  for (const o of steny) {
    if (o === w || o.pd !== w.pd) continue;
    const uo = jednotkovy(odcitaj(o.b, o.a)), no = kolmy(uo);
    if (Math.abs(vektorovy(u, uo)) < 0.02) continue;      // rovnobežné: pokračovanie alebo súbežné steny
    const strana = Math.sign(skalar(no, von)) || 1;      // líc druhej steny na strane, kam w smeruje von
    const lic = zn => cast => [plus(o.a, no, zn * (cast === 'pom' && o.pom ? o.pom.s : o.t) / 2), uo];      // pomúrnica bez pomúrnice na druhej stene končí na jej líci
    const kO = rovnake(o.a, P, TOL) ? 'a' : rovnake(o.b, P, TOL) ? 'b' : null;
    if (kO) {      // roh L: pokos – obe steny končia na uhlopriečke z vnútorného do vonkajšieho rohu lícov (21. 12. používateľ)
      const dO = odcitaj(o[kO === 'a' ? 'b' : 'a'], P), dW = odcitaj(w[k === 'a' ? 'b' : 'a'], P), sw = Math.sign(skalar(kolmy(u), dO)) || 1, so = Math.sign(skalar(no, dW)) || 1;
      return cast => { const hw = sirka(w, cast) / 2, ho = (cast === 'pom' && o.pom ? o.pom.s : o.t) / 2;
        const roh = zn => priesecnik(plus(w.a, kolmy(u), zn * sw * hw), u, plus(o.a, no, zn * so * ho), uo);      // +1 vnútorný, −1 vonkajší roh
        const I = roh(1), V = roh(-1); return I && V ? [I, jednotkovy(odcitaj(V, I))] : lic(strana)(cast); };
    }
    const t = skalar(odcitaj(P, o.a), uo), L = skalar(odcitaj(o.b, o.a), uo), d = vektorovy(uo, odcitaj(P, o.a));
    if (t > TOL && t < L - TOL && Math.abs(d) <= TOL) return lic(-strana);      // T: koniec na stene o → bližší líc
  }
  return null;
}
