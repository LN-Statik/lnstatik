// Ponuka pri kreslení krovu: bledý návrh na ploche a lišta „Celý rad: 18 väzníkov po 900 [Enter]“ na tom istom mieste ako ponuka spojov. Enter (aj klik na tlačidlo) ju uloží jedným krokom, Esc ju zahodí; klik do plochy kreslí ďalej ako vždy.
//   Čo sa ponúkne (počíta ponukyKrovu.js): kurzor voľne nad krídlom, kde v tom smere ešte nič nie je = celý rad · po nakreslení kusu alebo radu = to isté na rovnakých rohoch strechy · k hotovým väzníkom = valbové konce.
//   Číslo napísané pri ponuke = vzdialenosť prvého kusu (väzník od steny valby, námetok od rohu); po Enter sa zapíše aj do nastavení nástroja. Vypína sa v Skratkách.
// Vlastník: tento súbor; zvonka ponukaKrovu({plocha, S, moznosti, kam() → {pd, hl}, nastav(fn), potom()}) → {teraz(nástroj | null, bod voľne nad strechou | null, číslo?) → {prvky, ids, typy} | null (ten istý objekt, kým sa nič nezmení), cislo() (ponuka berie číslo), potvrd() → bool, zahod() → bool, zabudni() (koniec nástroja), nakreslene(ids), zrus()}.
import {h, vymen} from '../spolocne/ui.js';
import {podklady} from '../model/podklad.js';
import {skratky} from '../spolocne/skratky.js';
import {zapamatajKrov} from './pamatKrovu.js';
import {kridloTu, ponukaRadu, ponukaValby, ponukaRovnakych} from './ponukyKrovu.js';

const NAJMENEJ = 300;      // mm: menšie číslo je ešte len rozpísané
export function ponukaKrovu({plocha, S, moznosti, kam, nastav, potom}) {
  const text = h('span'), prvok = h('div', {trieda: 'spj-ponuka', role: 'status', hidden: true, 'data-ponuka-krovu': ''}, text, h('button', {type: 'button', 'data-ponuka-enter': '', onclick: () => { if (potvrd()) potom(); }}, 'Enter')); plocha.append(prvok); ['pointerdown', 'pointerup', 'wheel', 'dblclick'].forEach(t => prvok.addEventListener(t, ev => ev.stopPropagation(), {passive: true}));
  let Pk = null, pamat = new Map(), posledne = null, akt = null; const odmietnute = new Set();      // pamat = hotové ponuky tejto verzie modelu, posledne = práve nakreslené kusy
  const odhlas = S.naZmenu(() => { Pk = null; pamat = new Map(); zapamatajKrov(S.p.model, moznosti); }), raz = (k, f) => { if (!pamat.has(k)) pamat.set(k, f()); return pamat.get(k); };
  function najdi(druh, K, cislo) {
    const m = S.p.model, o0 = moznosti[druh], pred = o0.pred || (druh === 'vaznik' ? 'V' : druh === 'krov' ? 'K' : ''), sCislom = k => cislo >= NAJMENEJ ? {...o0, [k]: cislo} : o0, k0 = JSON.stringify([druh, pred, kam()]);
    if (K && (pred === 'V' || pred === 'K')) { Pk = Pk || podklady(m.prvky, m.podlazia); const T = kridloTu(Pk, K, kam().pd), o = sCislom('odValby'), P = T && raz('rad' + k0 + T.kluc + JSON.stringify(o), () => ponukaRadu(m, druh, T, o, kam())); if (P) return {P, pole: 'odValby', hodnota: o.odValby}; }
    if (posledne) { const P = raz('rovnake' + posledne, () => ponukaRovnakych(m, posledne)); if (P) return {P, kluc: 'rovnake' + posledne}; }
    if (druh === 'vaznik') { const o = sCislom('roh'), P = raz('valba' + k0 + JSON.stringify(o), () => ponukaValby(m, o, kam())); if (P && !odmietnute.has(P.kluc)) return {P, kluc: P.kluc, pole: 'roh', hodnota: o.roh}; }
    return null;
  }
  function teraz(druh, K = null, cislo = null) {
    akt = druh && moznosti[druh] && skratky().ponuky ? najdi(druh, K, cislo) : null; prvok.hidden = !akt; if (akt) vymen(text, akt.P.text); return akt && akt.P;
  }
  function potvrd() { if (!akt) return false; const {P, pole, hodnota} = akt; akt = null; posledne = null; prvok.hidden = true; if (pole && moznosti.vaznik[pole] !== hodnota) nastav(M => { M.vaznik[pole] = hodnota; }); S.zmen(m => { m.typy = P.typy; m.prvky = P.prvky; }); return true; }
  function zahod() { if (!akt || !akt.kluc) return false; if (posledne) posledne = null; else odmietnute.add(akt.kluc); akt = null; prvok.hidden = true; return true; }
  const zabudni = () => { akt = null; posledne = null; odmietnute.clear(); prvok.hidden = true; };
  return {teraz, zabudni, cislo: () => !!(akt && akt.pole), potvrd, zahod, nakreslene(ids) { posledne = ids && ids.length ? ids : null; }, zrus() { odhlas(); prvok.remove(); }};
}
