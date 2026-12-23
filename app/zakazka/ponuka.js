// Ponuka pri kreslení krovu: bledý návrh na ploche a pás „Valbový koniec: 18 kusov [Enter]“ (pasPonuky.js). Enter (aj klik na tlačidlo) ju uloží jedným krokom, Esc ju zahodí; klik do plochy kreslí ďalej ako vždy.
//   Čo sa ponúkne (počíta ponukyKrovu.js): po nakreslení kusu to isté na rovnakých rohoch strechy · k hotovým väzníkom valbové konce. Kým nič nie je nakreslené, neponúka sa nič. Vypína sa v Skratkách.
// Vlastník: tento súbor; zvonka ponukaKrovu({pas, S, moznosti, kam() → {pd, hl}, potom()}) → {teraz(nástroj | null) → {prvky, ids, typy} | null (ten istý objekt, kým sa nič nezmení), potvrd() → bool, zahod() → bool, zabudni() (koniec nástroja), nakreslene(ids), zrus()}.
import {h} from '../spolocne/ui.js';
import {skratky} from '../spolocne/skratky.js';
import {zapamatajKrov} from './pamatKrovu.js';
import {ponukaValby, ponukaRovnakych} from './ponukyKrovu.js';

export function ponukaKrovu({pas, S, moznosti, kam, potom}) {
  const daj = x => { akt = x; pas.ukaz('krov', x && x.P.text, () => [h('span', {}, x.P.text)], () => { if (potvrd()) potom(); }); };
  let pamat = new Map(), posledne = null, akt = null; const odmietnute = new Set();      // pamat = hotové ponuky tejto verzie modelu, posledne = práve nakreslené kusy
  const odhlas = S.naZmenu(() => { pamat = new Map(); zapamatajKrov(S.p.model, moznosti); }), raz = (k, f) => { if (!pamat.has(k)) pamat.set(k, f()); return pamat.get(k); };
  function najdi(druh) {
    const m = S.p.model, o = moznosti[druh];
    if (posledne) { const P = raz('rovnake' + posledne, () => ponukaRovnakych(m, posledne)); if (P) return {P, kluc: 'rovnake' + posledne}; }
    if (druh === 'vaznik') { const P = raz('valba' + JSON.stringify([kam(), o]), () => ponukaValby(m, o, kam())); if (P && !odmietnute.has(P.kluc)) return {P, kluc: P.kluc}; }
    return null;
  }
  function teraz(druh) { daj(druh && moznosti[druh] && skratky().ponuky ? najdi(druh) : null); return akt && akt.P; }
  function potvrd() { if (!akt) return false; const {P} = akt; daj(null); posledne = null; S.zmen(m => { m.typy = P.typy; m.prvky = P.prvky; }); return true; }
  function zahod() { if (!akt) return false; if (posledne) posledne = null; else odmietnute.add(akt.kluc); daj(null); return true; }
  const zabudni = () => { daj(null); posledne = null; odmietnute.clear(); };
  return {teraz, zabudni, potvrd, zahod, nakreslene(ids) { posledne = ids && ids.length ? ids : null; }, zrus() { odhlas(); daj(null); }};
}
