// Model projektu na ploche (jedna scéna pre 2D aj 3D): čo a v akej farbe sa ukáže. Model v mm, scéna v m. Jednotlivé druhy kreslia murivo3d, beton3d, krov3d, stena3d, strop3d, oplastenie3d, strecha3d, kresba3d a spoje/plocha, popisy prvkov popisy3d; vzhľad (materiály, hrany) je v materialy.js.
// Po každej zmene modelu, výberu alebo zobrazenia sa scéna poskladá znova; hotové tvary, ktoré sa nezmenili, sa berú zo skladu (tvary.js).
// Vlastník: tento súbor; zvonka model3d(scena, stav, zobrazenie, spoje?) → {objekty() (dajú sa vybrať), vyber(ids), nad(id | [id…], náhľad spoja?), docasne(prvky, zvyrazni, typy?, bledo?), krov() (drevá na ploche aj s náhľadom), dreva() (drevá modelu bez náhľadu), telesa() (telesá stien modelu), uprav(úprava steny | null, prvky?), pohlad(k), obal(ids?) (celý model alebo len tieto prvky), zrus()}.
//   docasne = náhľad počas úpravy / kreslenia: plocha ukáže tieto prvky namiesto modelu (zvýraznené ako vybraté, alebo bledo = ponuka, ktorá v modeli ešte nie je); null = späť na model.
import * as THREE from '../vendor/three.module.min.js';
import {telesaModelu, kolizieTelies} from '../model/kolizie.js';
import {drevaModelu} from '../model/dreva.js';
import {rozsahRamu} from '../model/steny.js';
import {VZHLAD} from './materialy.js';
import {useckyNaPloche} from './ciary.js';
import {sklad} from './tvary.js';
import {telesaMuriva} from '../model/murivo.js';
import {kresliMurivo} from './murivo3d.js';
import {kresliBeton} from './beton3d.js';
import {kresliKrov, miestaZnaciek} from './krov3d.js';
import {kresliSteny} from './stena3d.js';
import {kresliStropy} from './strop3d.js';
import {kresliStrechy} from './strecha3d.js';
import {kresliOplastenie} from './oplastenie3d.js';
import {kresliKresbu} from './kresba3d.js';
import {kresliPopisy} from './popisy3d.js';
import {kresliSpoje, znackyNaPloche, POLOMER} from '../spoje/plocha.js';

export function model3d(SC, S, Z, SP = null) {
  S = S.plocha || S;      // zmena výkresov sa plochy netýka
  const skupina = new THREE.Group(), tvary = sklad(); SC.vrstva.add(skupina);
  let vybrane = new Set(), vybratelne = [], obal = new THREE.Box3(), {MAT, HRANA} = VZHLAD[Z.st.vzhlad || '3d'], docasneP = null, docasneT = null, bledo = false, zvyrazni = new Set(), uprava = null, nad = new Set(), nahlad = null, klucNad = '[[],null]';
  const podlazie = id => S.p.model.podlazia.find(x => x.id === id) || S.p.model.podlazia[0];
  // priehľadnosť hladiny (vlastnosť hladiny v ľavej lište): materiál sa skopíruje s menšou nepriehľadnosťou (kópie sa opakovane používajú)
  const KOPIE = new Map();
  const priesvitny = (mat, pr) => { if (!pr) return mat; const k = mat.uuid + '|' + pr; let c = KOPIE.get(k);
    if (!c) { c = mat.clone(); c.transparent = true; c.opacity = (mat.opacity == null ? 1 : mat.opacity) * (1 - pr / 100); c.depthWrite = false; KOPIE.set(k, c); } return c; };
  // telesá, drevá, prieniky a miesta značiek sa počítajú len pri zmene modelu alebo náhľadu, nie pri každom pohybe kurzora
  let vypocet = null, zaklad = null;      // zaklad = výpočet samotného modelu (návrat z náhľadu ho nepočíta znova)
  const spocitaj = (prvky, typy) => { const zPod = id => podlazie(id).z, telesa = telesaModelu(prvky, zPod), murivo = telesaMuriva(prvky, zPod), V = drevaModelu(prvky, typy, S.p.model.podlazia); let znacky = null, kluc = ''; return {telesa, murivo, V, kol: new Set(Z.st.kolizie && !uprava ? kolizieTelies(telesa, V).flatMap(k => [k.a, k.b]) : []), znacky: spoje => { const k = spoje.body.join(); if (!znacky || k !== kluc) { kluc = k; znacky = miestaZnaciek(V, spoje); } return znacky; }}; };
  const vypocetModelu = () => zaklad || (zaklad = spocitaj(S.p.model.prvky, S.p.model.typy)), pocitaj = () => vypocet || (vypocet = docasneP ? spocitaj(docasneP, docasneT || S.p.model.typy) : vypocetModelu());
  function prestav() {
    skupina.clear(); vybratelne = []; tvary.zacni(); const m = S.p.model, {telesa, murivo, V, kol, znacky} = pocitaj(), prieh = p => (m.hladiny.find(y => y.id === p.hl) || m.hladiny[0] || {}).prieh || 0;
    const L = SP ? znackyNaPloche(SP, Z) : [], spojeNa = {body: L.filter(q => q.id && q.stav !== 'bledy').map(q => [q.x, q.y]), r: POLOMER};      // položené značky spojov (cez ne sa popisy nepíšu)
    const c = {prvky: docasneP || m.prvky, V, telesa, murivo, spojeNa, znacky: () => znacky(spojeNa), podlazia: m.podlazia, rezivo: m.rezivo, skladby: m.zadanie && m.zadanie.skladby, pohlad: Z.st.pohlad, viditelny: Z.viditelny, vyber: id => vybrane.has(id) || !bledo && zvyrazni.has(id), bledy: id => bledo && zvyrazni.has(id), zle: id => kol.has(id), nad: id => nad.has(id), uprava, spoje: SP && {SP, L, nahlad}, MAT, HRANA, daj: tvary.daj, popisy: [],
      pd: podlazie, z: w => podlazie(w.pd).z, rozsah: w => rozsahRamu(w, telesa.find(k => k.id === w.id).B), prieh, priesvitny, objekt: o => skupina.add(o),
      // tvar prvku p (druh = čo sa dá skryť alebo zamknúť): plocha, ktorá sa dá vybrať, a jej hrany; pod = v pôdoryse klik prepadne na to pod ním, strecha = plocha, na ktorú sa dá kresliť
      pridaj(T, mat, hrana, id, p, druh, {pod = false, strecha = false, cast = null} = {}) { const pr = prieh(p), vr = uprava && p.id === uprava.id ? 1 : 0; if (T.plochy) { const ms = new THREE.Mesh(T.plochy, priesvitny(mat, pr)); ms.layers.set(vr); Object.assign(ms.userData, {id, pod, strecha, druh, cast}); skupina.add(ms); if (Z.vybratelny(p, druh)) vybratelne.push(ms); }
        if (T.ciary && hrana) { const o = useckyNaPloche(T.ciary, priesvitny(hrana, pr)); o.layers.set(vr); skupina.add(o); } }};
    for (const kresli of [kresliMurivo, kresliBeton, kresliKrov, kresliSteny, kresliStropy, kresliOplastenie, kresliStrechy, kresliKresbu, kresliSpoje]) kresli(c); if (c.popisy.length) kresliPopisy(c, Z.podlazie());
    tvary.uprac(); obal.makeEmpty(); for (const o of skupina.children) if (!o.userData.nekonecna) obal.expandByObject(o);      // pomocná priamka (±500 m) nemení celý pohľad
    SC.kresli();
  }
  S.naZmenu(() => { vypocet = zaklad = null; prestav(); }); let ukKol = Z.st.kolizie; Z.naZmenu(() => { if (ukKol !== Z.st.kolizie) { ukKol = Z.st.kolizie; vypocet = zaklad = null; } prestav(); }); if (SP) SP.naZmenu(prestav); prestav();
  return {
    objekty: () => vybratelne,
    krov: () => (vypocet ? vypocet.V : []),      // väzníky, väzby a väznice tak, ako sú práve na ploche (aj náhľad)
    dreva: () => vypocetModelu().V, telesa: () => vypocetModelu().telesa,      // drevá a telesá stien modelu bez náhľadu
    vyber(ids) { vybrane = new Set(ids); prestav(); },
    nad(id, spoj = null) { const L = id == null ? [] : [].concat(id), k = JSON.stringify([L, spoj]); if (k === klucNad) return; klucNad = k; nad = new Set(L); nahlad = spoj; prestav(); },      // prvky pod kurzorom (svetlejší obrys); spoj = značka, ktorá by sa položila
    docasne(prvky, ids = [], typy = null, ponuka = false) { if (!prvky && !docasneP || ponuka && bledo && prvky === docasneP) return; vypocet = null; docasneP = prvky; bledo = ponuka; docasneT = prvky && typy; zvyrazni = new Set(prvky ? ids : []); prestav(); },
    // úprava jednej steny po kusoch: u = {id, stav(drevo) → 'vyber' | 'nad' | null} | null; prvky = náhľad zmeny
    uprav(u, prvky = null) { if (!!u !== !!uprava || prvky !== docasneP) vypocet = null; if (!!u !== !!uprava) zaklad = null; uprava = u; docasneP = prvky; docasneT = null; bledo = false; zvyrazni = new Set(); prestav(); },
    pohlad(k) { ({MAT, HRANA} = VZHLAD[k]); prestav(); },      // 2D a 3D majú iný vzhľad (ako v starej appke)
    obal: ids => { if (!ids) return obal.clone(); const o = new THREE.Box3(), je = new Set(ids); skupina.children.forEach(q => { if (q.isMesh && je.has(q.userData.id)) o.expandByObject(q); }); return o.isEmpty() ? obal.clone() : o; },
    zrus() { tvary.zrus(); skupina.removeFromParent(); },
  };
}
