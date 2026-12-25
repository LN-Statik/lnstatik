// Kreslenie krovu (22. 12. používateľ: „A má byť hlavné kreslenie“): väzník, priečna väzba aj väznica (pozdĺžna väzba) = čiara (2 body); so zapnutou voľbou Rad (o.rad) ešte rad po kurzor. Klikané body ležia na osi, ľavom alebo pravom kraji kusu (o.kraj, prvky/poKraji.js) – krajný väzník tak ide lícom na štít.
// Náhľad aj výsledok počíta tá istá funkcia. Vlastník: tento súbor; model mení až kreslenie.js.
// Zvonka typNastroja(typy, druh, moznosti, klasika?, prvky?, cislo(predpona)?) → typ pre nový kus, typTu(model, druh, moznosti, podlažie) → typ podľa strechy na podlaží, jednymKlikom(model, druh, moznosti, podlažie) → bool (panel, nárožná a úžľabná krokva klasického krovu: stačí ukázať miesto),
//   navrhKlikom(model, druh, K, moznosti, {pd, hl}) a navrhPanel(model, K, moznosti, {pd, hl}) → {id, prvky, typy, popis} | {chyba}, navrhKrovu(druh, model, body, K, moznosti, {pd, hl}) → {prvky, ids, typy, b (koniec čiary – námetková sa narovná po spáde; po kraji ostane klikaný bod), popis(krov), chyba(), platne()}, bodRadu(body, K, L) → bod v kolmej vzdialenosti L na strane K,
//   drevoPod(krov, [x, y], obr) → id prvku najviac DOSAH px od kurzora (v pôdoryse je drevo úzke), rozTu(moznosti, predpona) → rozostup radu (každý poddruh má svoj), polovicny(…) → konce kusu po nosný, PREDPONA id prvkov.
import {radVazieb, polohy} from '../model/rad.js';
import {hreben, dosadnutie} from '../model/krov.js';
import {drevaModelu, typyDruhu, predvolenyTyp, volnyTyp} from '../model/dreva.js';
import {odcitaj, jednotkovy, kolmy, plus, vektorovy, dlzka} from '../model/rovina.js';
import {PODDRUHY, POLOVICNE, RADI_SA, PO_HRANE, PO_JEDNOM, predpona, hrubkaVaznika, noveCislo} from '../model/druhy.js';
import {naOs} from '../prvky/poKraji.js';
import {podklady} from '../model/podklad.js';
import {rovnePasy, vlastnyTvar} from '../model/tvarTypu.js';
import {skrat, ukonciNa, naNosne, pozdlzSteny, naBokuNarozia, nosnyPriKonci, naNarozie, rovinaNad, poSpade, poRovine} from '../model/nadvaznost.js';
import {typKrovu} from '../model/krov.js';
import {typPlnej, tidVRade} from '../model/plneVazby.js';
import {konceNaVaznikoch} from '../model/koniecKrokvy.js';
import {navrhPanelu} from '../model/panel.js';
import {celaHrana} from './celyKus.js';
import {noveId} from '../projekt/model.js';

export const PREDPONA = {vaznik: 'v', krov: 'k', vaznica: 'w', panel: 'n'}, rozTu = (o, pred) => o.rozy && o.rozy[pred] || o.roz;
const DOSAH = 6, BLIZKO = 300, mm = n => Math.round(n).toLocaleString('sk-SK') + ' mm';

// poddruh podľa vybratého typu alebo predpony v nastaveniach nástroja (o.pred); typ, ktorý ešte nie je v modeli, sa pridá
//   bez výberu sa berie posledný typ s pásmi podľa strechy; pás zlomený v reze sa na nový väzník sám neprenesie (22. 12. používateľ: „nakreslilo to väzník nie s rovným pásom, neviem prečo“)
//   ani vlastná výplň a posunuté konce pásov z typu, ktorý už na výkrese nikto nemá; na námetky a nárožné nikdy – každý má inú dĺžku (23. 12. používateľ: „námetky sa vygenerovali prečo takto divne?“ – zostal im tvar zo staršieho skúšania)
const naNove = (t, prvky) => rovnePasy(t) && !(/^(V|N|PN)\d/.test(t.id) && vlastnyTvar(t) && (POLOVICNE.has(predpona(t.id)) || !(prvky || []).some(p => p.tid === t.id))), ZAKLAD = ['t', 'hp', 'dp', 'di', 'pole', 'kr', 'za'];
// klasický krov = strechu na podlaží nesú krokvy (odkvap.js): nová námetková má rozmer krokvy väzby, nárožná a úžľabná sú o NAROZNA väčšie, aby námetkové dosadli celou plochou; zarezávajú sa na podperách
const NAROZNA = 40, jeKlasika = (m, pd) => { const R = m.prvky.filter(p => p.typ === 'strecha' && p.pd === pd); return R.length ? R.some(r => r.uloz === 'krokva') : m.prvky.some(p => p.typ === 'krov' && predpona(p.tid) === 'K'); };
const rozmerKlasiky = (typy, pred) => { const {ks, kv} = typKrovu(typy), v = PO_HRANE.has(pred) ? NAROZNA : 0; return {ks: ks + v, kv: kv + v, zarez: 30}; };
export const typTu = (m, druh, o, pd) => typNastroja(m.typy, druh, o, jeKlasika(m, pd), m.prvky, pred => volnyTyp(m, pred));
export const typNastroja = (typy, druh, o, klas = false, prvky = null, cislo = pred => noveCislo(typy, pred)) => { const pred = o.pred || PODDRUHY[druh][0][0], klasika = klas && druh === 'krov' && pred !== 'K', L = typyDruhu(typy, druh, pred).filter(t => !klasika || t.zarez > 0); const vyb = L.find(t => t.id === o.tid) || L.filter(t => naNove(t, prvky)).pop(); if (vyb) return vyb;
  const P = predvolenyTyp(druh, pred), z = L[L.length - 1]; if (klasika) return {...P, ...rozmerKlasiky(typy, pred), id: cislo(pred)}; return z ? {...P, ...Object.fromEntries(ZAKLAD.filter(k => z[k] != null).map(k => [k, z[k]])), id: cislo(pred)} : {...P, id: cislo(pred)}; };
// námetok, nárožný väzník a krokva: a je vždy dolu (hotovy = kus už nakreslený, smer sa nehľadá), nárožný prvok leží presne na nároží a koniec b sa skráti po nosný prvok alebo nárožie (nadvaznost.js)
export function polovicny(m, typy, typ, a, b, pd, zlom, Pk = podklady(m.prvky, m.podlazia), hotovy = false) {
  const pred = predpona(typ.id); if (!RADI_SA.has(pred)) return {a, b}; const u = jednotkovy(odcitaj(b, a)), nad = Pk.strechaNad(pd, a, u, 0, dlzka(odcitaj(b, a))); if (!nad) return {a, b}; if (pred === 'KR' && typ.zarez > 0) return poRovine(nad.plochy, a, b, zlom);
  const S = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], r = hotovy ? null : rovinaNad(nad.plochy, S); if (r && r[0] * u[0] + r[1] * u[1] < -1e-6) [a, b] = [b, a]; if (pred === 'PN' || PO_HRANE.has(pred)) [a, b] = naNarozie(nad.plochy, a, b);
  const {nosny, ...k} = skrat({prvky: m.prvky, typy, nad, pd}, a, b, typ.t ? hrubkaVaznika(typ) : typ.ks, pred);
  return nosny && (pred === 'N' || pred === 'PN') ? {...k, za: Math.round(dlzka(odcitaj(b, a)) - dlzka(odcitaj(k.b, a)))} : k;
}
// panel v rovine strechy (zavetrovací väzník, rebrík): stačí jeden klik, miesto si nájde medzi väzníkmi
export function navrhPanel(m, K, o, {pd, hl}) {
  const typ = typNastroja(m.typy, 'panel', o), N = navrhPanelu({prvky: m.prvky, podlazia: m.podlazia, V: drevaModelu(m.prvky, m.typy, m.podlazia)}, K, pd, predpona(typ.id)); return N.chyba ? N : novyPrvok(m, typ, {typ: 'panel', pd, hl, ...N, tid: typ.id}, typ.id + ' · ' + mm(dlzka(odcitaj(N.b, N.a))));
}
// nárožná a úžľabná krokva klasického krovu: celá hrana strechy najbližšie ku kurzoru, od rohu stien po jej vrch
function navrhNarozia(m, K, o, {pd, hl}) {
  const typ = typTu(m, 'krov', o, pd), narozie = predpona(typ.id) === 'NK', nad = podklady(m.prvky, m.podlazia).strechaNad(pd, K, [1, 0], -1, 1); if (!nad) return {chyba: 'Ukáž na ' + (narozie ? 'nárožie' : 'úžľabie') + ' strechy.'};
  const [a, b] = celaHrana(nad, K, narozie) || []; if (!a) return {chyba: narozie ? 'Strecha tu nemá nárožie.' : 'Strecha tu nemá úžľabie.'};
  if (m.prvky.some(p => p.typ === 'krov' && p.pd === pd && PO_HRANE.has(predpona(p.tid)) && dlzka(odcitaj(p.a, a)) < BLIZKO && dlzka(odcitaj(p.b, b)) < BLIZKO)) return {chyba: 'Krokva tu už je.'};
  return novyPrvok(m, typ, {typ: 'krov', pd, hl, a, b, tid: typ.id}, typ.id + ' · ' + mm(dlzka(odcitaj(b, a))));
}
const novyPrvok = (m, typ, p, popis) => { const id = noveId(m.prvky, PREDPONA[p.typ]); return {id, typy: m.typy.some(t => t.id === typ.id) ? m.typy : m.typy.concat([typ]), prvky: m.prvky.concat([{id, ...p}]), popis}; };
export const jednymKlikom = (m, druh, o, pd) => druh === 'panel' || druh === 'krov' && PO_HRANE.has(o.pred) && typTu(m, druh, o, pd).zarez > 0;
export const navrhKlikom = (m, druh, K, o, kam) => druh === 'panel' ? navrhPanel(m, K, o, kam) : navrhNarozia(m, K, o, kam);

// klik za nosným väzníkom určí, pokiaľ má ísť horný pás; na nosnom, pri predvolenom konci a pri celom námetku naraz (o.cely – celyKus.js) ostane presah typu (kusy z viacerých klikov sú tak rovnaké)
const ZA_NOSNYM = 150, ineho = (za, zTypu) => za > zTypu || za > ZA_NOSNYM && za < zTypu - BLIZKO;
const doKraja = (a, b, K, t) => { const u = jednotkovy(odcitaj(b, a)), d = vektorovy(u, odcitaj(K, a)); return Math.abs(d) > t ? plus(K, kolmy(u), -Math.sign(d) * t / 2) : K; };
export function navrhKrovu(druh, m, body, K, o, {pd, hl}) {
  const typ = typTu(m, druh, o, pd), typy = m.typy.some(t => t.id === typ.id) ? m.typy : m.typy.concat([typ]), plna = druh === 'krov' && o.rad && o.kazda && predpona(typ.id) === 'K' ? typPlnej(typy, o.tidP, typ) : null;
  let prvky = m.prvky.slice(); const ids = [], hrubka = typ.t ? hrubkaVaznika(typ) : typ.ks || typ.s, roz = rozTu(o, predpona(typ.id)), kraj = PO_JEDNOM.has(predpona(typ.id)) ? null : o.kraj, koniecB = body[1] || K; let [a, b] = naOs([body[0], koniecB], hrubka, kraj);
  if (kraj && body[1]) K = doKraja(a, b, K, hrubka);      // rad kreslený po kraji: aj posledný kus má v bode K svoj vonkajší kraj
  if (['KR', 'N'].includes(predpona(typ.id)) && dlzka(odcitaj(b, a)) >= 1) { const nad = podklady(m.prvky, m.podlazia).strechaNad(pd, a, jednotkovy(odcitaj(b, a)), 0, dlzka(odcitaj(b, a))); if (nad) b = poSpade(nad.plochy, a, b, typ.zarez > 0 ? undefined : hrubka); }      // námetok a krokva na väzníkoch: koniec chytený na nárožie môže spád minúť najviac o svoju hrúbku, inak je šikmo naschvál
  let za = null, zlom = null;      // klik za nosným väzníkom = pokiaľ má ísť horný pás námetku a nárožného; celý rad ho má podľa prvého kusu
  if (dlzka(odcitaj(b, a)) >= 1) for (const [i, [A, B]] of (body[1] ? radVazieb(a, b, K, roz, o.koniec, hrubka, o.zvysok) : [[a, b]]).entries()) { const id = noveId(prvky, PREDPONA[druh]), p = {id, typ: druh, pd, hl, ...polovicny(m, typy, typ, A, B, pd, zlom), tid: plna ? tidVRade(i, o.kazda, plna.id, typ.id) : typ.id}; if (p.zlom) { zlom = zlom || p.zlom; delete p.zlom; } if (dlzka(odcitaj(p.b, p.a)) < 1) continue;
    if (druh === 'vaznik' && predpona(typ.id) === 'V') { const n = naNosne(m.prvky, typy, p), nad = !n && podklady(m.prvky, m.podlazia).strechaNad(pd, p.a, jednotkovy(odcitaj(p.b, p.a)), 0, dlzka(odcitaj(p.b, p.a))); Object.assign(p, n || nad && naBokuNarozia(m.prvky, typy, p, nad)); }      // koniec na inom väzníku alebo na nároží skončí na jeho boku
    if (POLOVICNE.has(predpona(typ.id))) { const n = naNosne(m.prvky, typy, p, m.prvky.filter(v => predpona(v.tid) === 'V'), ['a']), nad = n && podklady(m.prvky, m.podlazia).strechaNad(pd, p.a, jednotkovy(odcitaj(p.b, p.a)), 0, dlzka(odcitaj(p.b, p.a))); if (nad && !pozdlzSteny(m.prvky.find(v => v.id === nosnyPriKonci(m.prvky, typy, p, 'a').id), nad.r.body)) Object.assign(p, n); }      // námetok, ktorý začína na väzníku, začne na jeho boku
    if (druh === 'vaznica') { const z = dosadnutie(m.prvky, typy, m.podlazia, p); p.z = z == null ? typ.v : z; }      // návrh výšky pri kreslení (pod krokvy, bez strechy na stenu); ďalej ju mení len používateľ
    const priamo = p.rb == null || predpona(typ.id) === 'PN'; if (za == null) za = priamo && p.za || 0; delete p.za; if (priamo && ineho(za, typ.za || 0) && !(o.cely && predpona(typ.id) === 'N')) p.za = za;
    ids.push(id); prvky.push(p); }
  if (druh === 'krov') prvky = konceNaVaznikoch({prvky, typy, podlazia: m.podlazia}, ids);
  let ukoncene = 0; if (druh === 'vaznik') for (const q of ukonciNa(prvky, typy, prvky.filter(p => ids.includes(p.id)))) { prvky[prvky.findIndex(p => p.id === q.id)] = q; ukoncene++; }      // nezáleží, čo sa nakreslilo skôr; vidno to už v náhľade
  const nove = V => V.filter(x => ids.includes(x.p.id)), spocitaj = () => nove(drevaModelu(prvky, typy, m.podlazia));
  return {prvky, ids, typy, b: kraj ? koniecB : b, chyba: () => (spocitaj()[0] || {}).chyba || null,
    platne() { const zle = new Set(spocitaj().filter(x => x.chyba).map(x => x.p.id)); return prvky.filter(p => !zle.has(p.id)); },      // miesta radu mimo strechy sa vynechajú
    popis(V) { const N = nove(V); if (!N.length) return ''; if (N[0].chyba && !body[1]) return N[0].chyba;
      const nosne = druh === 'vaznik' && predpona(typ.id) === 'V' ? [...new Set(['a', 'b'].map(k => nosnyPriKonci(m.prvky, typy, N[0].p, k)).filter(Boolean).map(q => (V.find(x => x.p.id === q.id) || {}).znacka))].filter(Boolean) : [], sk = (nosne.length ? ' · na ' + nosne.join(', ') : '') + (ukoncene ? ' · ukončí na sebe ' + ukoncene + ' ks' : ''), za = ids.length === 1 && prvky.find(p => p.id === ids[0]).za; if (!body[1]) { const h = druh === 'vaznica' ? hreben(m.prvky, typy, m.podlazia, N[0].p) : null; return mm(o.cely ? dlzka(odcitaj(N[0].p.b, N[0].p.a)) : dlzka(odcitaj(b, a))) + (h != null ? ' · od hrebeňa ' + mm(Math.abs(h)) : '') + (za ? ' · horný pás ' + mm(za) + ' za väzník' : '') + sk; }
      const d = Math.abs(vektorovy(jednotkovy(odcitaj(b, a)), odcitaj(K, a))), P = polohy(d, {roz, koniec: o.koniec, zvysok: o.zvysok}, hrubka), zv = P.length > 2 && !Array.isArray(roz) ? Math.round(P[P.length - 1] - P[P.length - 2]) : 0;
      return N.filter(x => x.tvar).length + ' ks · ' + mm(d) + (o.zvysok === 'rovno' && zv ? ' po ' + mm(zv).slice(0, -3) : o.zvysok !== 'stred' && o.koniec && zv && zv < roz - 1 ? ' · posledné pole ' + mm(zv).slice(0, -3) : '') + sk; }};
}
export function bodRadu([a, b], K, L) { const u = jednotkovy(odcitaj(b, a)); return plus(a, kolmy(u), (Math.sign(vektorovy(u, odcitaj(K, a))) || 1) * L).map(Math.round); }

export function drevoPod(V, [mx, my], obr) {
  let naj = DOSAH, id = null;
  for (const x of V) { if (!x.p.a) continue; const [A, B] = x.tvar.S.map(s => obr(plus(x.p.a, x.u, s), x.tvar.z0)), e = odcitaj(B, A), L2 = e[0] * e[0] + e[1] * e[1] || 1, t = Math.max(0, Math.min(1, ((mx - A[0]) * e[0] + (my - A[1]) * e[1]) / L2)), d = Math.hypot(mx - A[0] - e[0] * t, my - A[1] - e[1] * t); if (d < naj) { naj = d; id = x.p.id; } }
  return id;
}
