// Hotové tvary na ploche: čo sa pri prestavaní modelu nezmenilo, ostane v grafickej karte, vyrobí sa len to, čo je iné – pohyb kurzora, výber ani náhľad jedného prvku nečakajú na celý dom.
//   Tvar = {plochy: geometria | null, ciary: geometria čiar | null} · objekty = [hotové objekty scény] (kresba, texty) · údaj = hocičo iné. Kľúč musí obsahovať všetko, od čoho výsledok závisí.
// Vlastník: tento súbor; zvonka sklad() → {zacni() (nové prestavanie), daj(kľúč, vyrob) → výsledok, uprac() (uvoľní, čo sa nepoužilo), zrus()}, klucDreva(drevá) → krátky kľúč, tvar({plochy, ciary: pole súradníc}) → hotový tvar.
import {tvarCiar} from './ciary.js';
import {pamat} from '../model/pamat.js';

export const tvar = ({plochy = null, ciary = []}) => ({plochy, ciary: ciary.length ? tvarCiar(ciary) : null});

const geometria = g => { if (g && !g.userData.spolocna) g.dispose(); };
function uvolni(v) {
  if (!v) return; if (Array.isArray(v)) return v.forEach(uvolni);
  if (v.isObject3D) { geometria(v.geometry); if (v.userData.vlastny) v.material.dispose(); if (v.isInstancedMesh) v.dispose(); } else { geometria(v.plochy); geometria(v.ciary); }
}
export function sklad() {
  let teraz = new Map(), pred = new Map();
  return {
    zacni() { pred = teraz; teraz = new Map(); },
    daj(k, vyrob) { let v = teraz.get(k); if (v === undefined) { v = pred.get(k); if (v === undefined) v = vyrob(); teraz.set(k, v); } return v; },
    uprac() { for (const [k, v] of pred) if (teraz.get(k) !== v) uvolni(v); pred = new Map(); },
    zrus() { teraz.forEach(uvolni); teraz = new Map(); },
  };
}

// drevá, ktoré model nemenil, sú to isté pole (pamat.js) – kľúč majú hneď; nové pole s rovnakým obsahom dostane ten istý
const PODLA_POLA = new WeakMap(), podlaObsahu = pamat(3000); let pocet = 0;
export function klucDreva(D) { let k = PODLA_POLA.get(D); if (!k) PODLA_POLA.set(D, k = podlaObsahu(JSON.stringify(D), () => ({k: 'd' + ++pocet})).k); return k; }
