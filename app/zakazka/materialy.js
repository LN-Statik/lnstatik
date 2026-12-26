// Vzhľad prvkov v 3D a 2D – hodnoty zmerané v starej appke (21. 12. používateľ: „nie takto vyzerali steny a pomúrnice… nemalo to textúru“):
//   stena = sivá priesvitná (#6B737D, 0,32) so svetlými hranami (#A9B0B8), pomúrnica = plná sivohnedá (#9C948A), strecha len naznačená, väzníky plné drevo.
// 2D (pôdorys) bez svetla, presné farby starého pôdorysu: stena = svetlá priesvitná výplň s obrysom #667480, pomúrnica = svetlosivá #A1A19F.
// Hrany prvkov vždy ostré (plochy bez zdieľaných bodov, čiary hrán nad plochou). Vlastník: tento súbor; zvonka VZHLAD['3d' | '2d' | 'papier' | 'papierFarba'] = {MAT, HRANA}, NAVRH {ciara, hore, cely} (čiary pri kreslení), ZNACKY, UCHOP, POMER, PX_NA_PAPIERI.
import * as THREE from '../vendor/three.module.min.js';
import {farbaCiary} from './ciary.js';
import {preSvetlu} from './farbyPlochy.js';

const odsad = {polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1};      // plochy kúsok dozadu – čiary hrán sa nebijú s plochou
const odsadSteny = {...odsad, polygonOffsetFactor: 2, polygonOffsetUnits: 7};      // priesvitná stena a strop ešte o kúsok ďalej: kde majú spoločné líce s plným telesom vnútri (veniec, preklad), vidno vždy to plné a nepreblikáva (23. 12. používateľ: „veniec troška preblikáva“)
const odsadTenke = {...odsad, polygonOffsetFactor: 0.5};      // doska je hrubá len 15 mm: s väčším odsadením by cez ňu presvitali hrany dreva za ňou
const beton3 = color => new THREE.MeshStandardMaterial(Object.assign({color, roughness: 0.9, metalness: 0}, odsad));
const MAT = {
  stena: new THREE.MeshStandardMaterial(Object.assign({color: 0x6B737D, transparent: true, opacity: 0.32, depthWrite: false, roughness: 0.9, metalness: 0}, odsadSteny)),
  pom: new THREE.MeshStandardMaterial(Object.assign({color: 0x9C948A, roughness: 0.8, metalness: 0}, odsad)),
  // strešná rovina len naznačená, všetky plochy rovnaké (22. 12. používateľ: „až moc výrazná… na drevené prvky pod strechou som omnoho viac zvedavý“) – bez svetla, to by každú plochu zafarbilo inak
  strecha: new THREE.MeshBasicMaterial({color: 0x9FB2CC, transparent: true, opacity: 0.08, side: THREE.DoubleSide, depthWrite: false, toneMapped: false}),
  drevo: new THREE.MeshStandardMaterial(Object.assign({color: 0xDCC8A4, roughness: 0.8, metalness: 0}, odsad)), dreveny: new THREE.MeshStandardMaterial(Object.assign({color: 0xE0C899, roughness: 0.75, metalness: 0}, odsad)),      // dreveny = nosník a stĺp z dreva (s textúrou)
  ocel: new THREE.MeshStandardMaterial(Object.assign({color: 0xB4C0CC, roughness: 0.42, metalness: 0.6}, odsad)), beton: new THREE.MeshStandardMaterial(Object.assign({color: 0x8F9294, roughness: 0.9, metalness: 0}, odsad)),      // nosník z iného materiálu
  // základy (23. 12. používateľ: „doska veľmi splýva so základmi, nevidno, kde sa to delí“): doska svetlá, múrik z debniacich tvárnic stredný, pás a pätka tmavé; hrany tmavé
  doska: beton3(0xA9ADB0), murik: beton3(0x8D8F90), zaklad: beton3(0x676B6F),
  keram: beton3(0xBE7A5E), porob: beton3(0xD8D0B8), izolacia: beton3(0xC9BE82),      // preklady: keramický, pórobetónový; izolácia pred vencom a prekladom – svetložltá, aby sa nemýlila s betónom ani s výberom
  tehla: new THREE.MeshStandardMaterial(Object.assign({color: 0x9A6351, roughness: 0.9, metalness: 0}, odsad)), sklo: new THREE.MeshStandardMaterial(Object.assign({color: 0x5F93CC, transparent: true, opacity: 0.55, depthWrite: false, roughness: 0.4, metalness: 0}, odsad)),      // komín · strešné okno
  vyberSkla: new THREE.MeshBasicMaterial(Object.assign({color: 0xC8D2E1, transparent: true, opacity: 0.5, depthWrite: false, toneMapped: false}, odsad)),      // priesvitné ostane priesvitné aj vybraté
  vyber: new THREE.MeshBasicMaterial(Object.assign({color: 0xC8D2E1, transparent: true, opacity: 0.10, depthWrite: false, toneMapped: false}, odsadSteny)),      // vybraté / upravované: jemná sivá výplň, tenká sivá hrana (21. 12. používateľ: „Sivé jemné“)
  vyberPom: new THREE.MeshStandardMaterial(Object.assign({color: 0xC8D2E1, emissive: 0x1A2230, roughness: 0.8, metalness: 0}, odsad)),      // vybratá pomúrnica aj väzník ostáva PLNÝ (výber mení farbu, nie podstatu prvku – 21. 12.)
  vyberStrechy: new THREE.MeshBasicMaterial({color: 0xC8D2E1, transparent: true, opacity: 0.12, side: THREE.DoubleSide, depthWrite: false, toneMapped: false}),
  // okno = modré sklo, dvere = zelené krídlo (24. 12. používateľ: „obe sú takmer úplne priehľadné biele.. nedá sa ich nejako jemne rozlíšiť?“, „hnedá sa mi nepáči“, z ukážky vybral D)
  okno: new THREE.MeshBasicMaterial({color: 0x6FA9DD, transparent: true, opacity: 0.36, side: THREE.DoubleSide, depthWrite: false, toneMapped: false}),
  dvere: new THREE.MeshBasicMaterial({color: 0x6E9A7C, transparent: true, opacity: 0.65, side: THREE.DoubleSide, depthWrite: false, toneMapped: false}),
  opl: new THREE.MeshStandardMaterial(Object.assign({color: 0xAE9C7C, roughness: 0.95, metalness: 0}, odsadTenke)), vyberOpl: new THREE.MeshStandardMaterial(Object.assign({color: 0xC8D2E1, emissive: 0x1A2230, roughness: 0.8, metalness: 0}, odsadTenke)),      // opláštenie a záklop
  kovanie: new THREE.MeshStandardMaterial({color: 0xA9B4C0, roughness: 0.5, metalness: 0.3, side: THREE.DoubleSide}), vyberKovania: new THREE.MeshStandardMaterial({color: 0xC8D2E1, emissive: 0x3A4A66, roughness: 0.42, metalness: 0.25, side: THREE.DoubleSide}),      // spoje: uholníky, strmene, skrutky…
  zleKovanie: new THREE.MeshStandardMaterial({color: 0xE5484D, emissive: 0x3A0D10, roughness: 0.6, metalness: 0, side: THREE.DoubleSide}), bledeKovanie: new THREE.MeshStandardMaterial({color: 0xD3DBE4, transparent: true, opacity: 0.4, depthWrite: false, roughness: 0.6, metalness: 0, side: THREE.DoubleSide}),      // nesadne · návrh
  ponuka: new THREE.MeshBasicMaterial(Object.assign({color: 0xD9C6A2, transparent: true, opacity: 0.3, depthWrite: false, toneMapped: false}, odsad)),      // bledé nové kusy vedľa vybratého (susedia.js) – v modeli ešte nie sú
  nenapadna: new THREE.MeshBasicMaterial(Object.assign({color: 0x9AA6B2, transparent: true, opacity: 0.05, depthWrite: false, toneMapped: false}, odsad)),      // pôdorys: doska alebo základ, ktorý sa dá vybrať, ale nezakryje nič pod sebou
  vyberOtvoru: new THREE.MeshBasicMaterial({color: 0xE4ECF7, transparent: true, opacity: 0.24, side: THREE.DoubleSide, depthWrite: false, toneMapped: false}), otvorStropu: new THREE.MeshBasicMaterial({color: 0xAEB8C4, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false, toneMapped: false}),
};
// stuženie: každý druh svoju farbu ako na výkrese krovu (model/stuzenie.js), stlmenú
const STUZENIE = {stuzDp: [0x5F8FCB, 0x35608F], stuzDd: [0xC46A5E, 0x8E3B32], stuzPd: [0xD29A4C, 0x9A6A22], stuzHp: [0x6FA878, 0x3F7248]};
for (const [k, [f]] of Object.entries(STUZENIE)) MAT[k] = new THREE.MeshStandardMaterial(Object.assign({color: f, roughness: 0.85, metalness: 0}, odsad));
// všetky steny sú rovnako priehľadné a sivé, nech sú z čohokoľvek (24. 12. používateľ: „tie farby stien podľa materiálov nechcem.. tú priehľadnosť nechaj pri všetkých tú všeobecnú“); materiál ukáže panel
// vybratá priesvitná stena a strop ostávajú vo svojej farbe, len o kúsok plnšie; zvýrazní ich obrys
const vybrate = (M, plnsie, ...dalsie) => { for (const k of ['stena', ...dalsie]) { const v = M['vyber-' + k] = M[k].clone(); v.opacity += plnsie; } };
vybrate(MAT, 0.2, 'okno', 'dvere');
const HRANA = {
  ...Object.fromEntries(Object.entries(STUZENIE).map(([k, [, f]]) => [k, farbaCiary({color: f, toneMapped: false})])),
  stena: farbaCiary({color: 0xA9B0B8, transparent: true, opacity: 0.55}), pom: farbaCiary({color: 0x6E675E}),
  strecha: farbaCiary({color: 0x737C87, transparent: true, opacity: 0.9, toneMapped: false}), drevo: farbaCiary({color: 0x9A8B75, toneMapped: false}), ocel: farbaCiary({color: 0x5E6F84, toneMapped: false}), beton: farbaCiary({color: 0x6E7173, toneMapped: false}), doska: farbaCiary({color: 0x383C40, toneMapped: false}), murik: farbaCiary({color: 0x383C40, toneMapped: false}), zaklad: farbaCiary({color: 0x383C40, toneMapped: false}), tehla: farbaCiary({color: 0x6B4236, toneMapped: false}), keram: farbaCiary({color: 0x6B3524, toneMapped: false}), porob: farbaCiary({color: 0x837D6B, toneMapped: false}), izolacia: farbaCiary({color: 0x8E8350, toneMapped: false}), sklo: farbaCiary({color: 0x86B2E3, toneMapped: false}), vyberDreva: farbaCiary({color: 0x5A6472}), nadDreva: farbaCiary({color: 0xF0E2CA}), vyber: farbaCiary({color: 0xC9D1DC, depthTest: false, toneMapped: false}),      // v 3D svetlejšia než bežné hrany (inak by výber zanikol)
  nad: farbaCiary({color: 0xC7DCFF}), ponuka: farbaCiary({color: 0xD9C6A2, transparent: true, opacity: 0.55, toneMapped: false}),      // nad = prvok pod kurzorom
  opl: farbaCiary({color: 0x7D6F56, toneMapped: false}), vrstva: farbaCiary({color: 0x8F7E5E, transparent: true, opacity: 0.7, toneMapped: false}),      // hrany opláštenia; čiary vrstiev v pôdoryse
  otvor: farbaCiary({color: 0xB4C0CD, toneMapped: false}), symbol: farbaCiary({color: 0x7F8B99, toneMapped: false}),      // okno, dvere; symbol = oblúk otvárania (slabší)
  zaRezom: farbaCiary({color: 0x7F8B99, vzor: [0.16, 0.1], transparent: true, toneMapped: false}),      // pôdorys: nad rezom alebo pod podlahou (veniec, preklad, základ, strop) čiarkovane
  kolizia: farbaCiary({color: 0xE5484D, depthTest: false, toneMapped: false}),      // teleso zasahuje do iného (kolizie.js) – vidno aj cez iné
};
const bez = {toneMapped: false};      // 2D: farby presne, bez úpravy tónov
const beton2 = (color, opacity) => new THREE.MeshBasicMaterial(Object.assign({color, transparent: true, opacity, depthWrite: false}, odsad, bez));
const pole2 = (color, opacity) => new THREE.MeshBasicMaterial({color, transparent: true, opacity, side: THREE.DoubleSide, depthWrite: false, toneMapped: false});
const MAT2 = Object.assign({}, MAT, {
  stena: new THREE.MeshBasicMaterial(Object.assign({color: 0xC8DCF0, transparent: true, opacity: 0.12, depthWrite: false}, odsadSteny, bez)),
  pom: new THREE.MeshBasicMaterial(Object.assign({color: 0xA1A19F}, odsad, bez)),
  vyberPom: new THREE.MeshBasicMaterial(Object.assign({color: 0xC8D2E1}, odsad, bez)),
  okno: pole2(0x9CC4E4, 0.16), dvere: pole2(0xAEB8C4, 0.22), 'vyber-okno': MAT.vyberOtvoru, 'vyber-dvere': MAT.vyberOtvoru,      // v pôdoryse ich rozlíši značka; pole v stene len naznačené, aby sa dvere nemýlili s drevom
  vypln: new THREE.MeshBasicMaterial(Object.assign({color: 0xCDB28A, transparent: true, opacity: 0.2, depthWrite: false}, odsad, bez)),      // drevená stena medzi stojkami
  vyberVyplne: new THREE.MeshBasicMaterial(Object.assign({color: 0xC8D2E1, transparent: true, opacity: 0.2, depthWrite: false}, odsad, bez)),
  drevo: new THREE.MeshBasicMaterial(Object.assign({color: 0xCDB28A}, odsad, bez)), dreveny: new THREE.MeshBasicMaterial(Object.assign({color: 0xCDB28A}, odsad, bez)), ocel: new THREE.MeshBasicMaterial(Object.assign({color: 0x7F93AB}, odsad, bez)), beton: new THREE.MeshBasicMaterial(Object.assign({color: 0x95989A}, odsad, bez)),
  doska: beton2(0xB9BDC0, 0.16), murik: beton2(0x9A9D9F, 0.85), zaklad: beton2(0x676B6F, 0.85),      // pôdorys základov: doska len naznačená, vidno cez ňu pásy a pätky
  tehla: new THREE.MeshBasicMaterial(Object.assign({color: 0xA96C58}, odsad, bez)), sklo: new THREE.MeshBasicMaterial(Object.assign({color: 0x5F93CC, transparent: true, opacity: 0.45, depthWrite: false}, odsad, bez)),
  kolizia: new THREE.MeshBasicMaterial(Object.assign({color: 0xC9584F}, odsad, bez)),      // len pôdorys: drevo v kolízii celé červené (22. 12. používateľ: „trošku to vyznač viac“)
});
vybrate(MAT2, 0.16);
for (const [k, [f]] of Object.entries(STUZENIE)) MAT2[k] = new THREE.MeshBasicMaterial(Object.assign({color: f}, odsad, bez));
const HRANA2 = Object.assign({}, HRANA, {vyber: farbaCiary({color: 0x8A94A3, depthTest: false, toneMapped: false}), stena: farbaCiary(Object.assign({color: 0x667480}, bez)), pom: farbaCiary(Object.assign({color: 0x6A6862}, bez)),
  drevo: farbaCiary(Object.assign({color: 0xB08F5A}, bez)), doska: farbaCiary(Object.assign({color: 0x7C8794}, bez)), murik: farbaCiary(Object.assign({color: 0xC3C8CD}, bez)), zaklad: farbaCiary(Object.assign({color: 0xA9B1B9}, bez))});      // teplý obrys dreva: sivý splýval so sivou pomúrnicou a väzník sa nad ňou zdal užší (22. 12. používateľ: „ako keby bola pomúrnica vtlačená do väzníka“)
      // obrys pomúrnice tmavší – v rohu vidno rozdelenie (22. 12.)
// 3D pohľad na výkrese (biely papier): každý druh materiálu – aj nový – dostane svoju papierovú verziu sám: 'papier' = biele plochy s jemným tieňom, 'papierFarba' = vlastná svetlejšia farba; hrany tmavé, hrubé v mm papiera (PX_NA_PAPIERI)
export const PX_NA_PAPIERI = 300 / 25.4;      // bodov obrázka na 1 mm papiera (300 dpi)
const papier = farebny => { const plocha = m => { const c = new THREE.Color(0xFFFFFF), t = m.color.getHSL({}, THREE.SRGBColorSpace); if (farebny) c.setHSL(t.h, Math.min(0.62, t.s * 2.1), 0.86, THREE.SRGBColorSpace); return new THREE.MeshLambertMaterial(Object.assign({color: c, side: m.side}, odsad, m.polygonOffset ? {polygonOffsetFactor: m.polygonOffsetFactor, polygonOffsetUnits: m.polygonOffsetUnits} : {})); };      // ten istý odtieň, sýtejší a svetlý
  const P = Object.fromEntries(Object.entries(MAT).map(([k, m]) => [k, plocha(m)])); P.dvere = plocha(MAT2.dvere); P.strecha = new THREE.MeshBasicMaterial({color: farebny ? 0x7F9CC4 : 0x9A9A9A, transparent: true, opacity: 0.14, side: THREE.DoubleSide, depthWrite: false});
  const ciara = (color, mm) => farbaCiary({color, px: mm * PX_NA_PAPIERI, toneMapped: false}), tmava = ciara(farebny ? 0x3A3128 : 0x1A1A1A, 0.13); return {MAT: P, HRANA: Object.assign(Object.fromEntries(Object.keys(HRANA).map(k => [k, tmava])), {strecha: ciara(farebny ? 0x6F86A6 : 0x5E5E5E, 0.13)})}; };
// Dve hrany na tom istom mieste (stena na doske, stojka na prahu…) sa nebijú: každý druh má pevné poradie, neskorší v zozname je vždy navrchu (23. 12. používateľ: „ak sú dve hrany na sebe, tak to nejako zaopatri, aby sa navzájom nekolidovali“)
const PORADIE_HRAN = [['strecha', 'vrstva', 'symbol', 'zaRezom'], ['stena'], ['zaklad', 'murik', 'doska', 'izolacia'], ['beton', 'keram', 'porob', 'tehla'], ['pom', 'opl', 'ocel', ...Object.keys(STUZENIE)], ['drevo'], ['sklo', 'otvor', 'ponuka', 'nadDreva', 'vyberDreva', 'nad']], KROK_HRAN = 6;      // najmenších krokov hĺbky medzi druhmi (zmerané: pri 4 sa ešte sem-tam bijú, od 5 nie)
const VSETKO = {'3d': {MAT, HRANA}, '2d': {MAT: MAT2, HRANA: HRANA2}, papier: papier(false), papierFarba: papier(true)};
for (const {HRANA: H} of Object.values(VSETKO)) PORADIE_HRAN.forEach((K, i) => K.forEach(k => { if (i && !H[k].polygonOffset) Object.assign(H[k], {polygonOffset: true, polygonOffsetFactor: 0, polygonOffsetUnits: -KROK_HRAN * i}); }));
export const VZHLAD = VSETKO;

// svetlý vzhľad: obrysy, ktoré by na svetlej ploche zanikli, sú tmavšie
for (const [m, f] of [[HRANA.stena, 0x5E6871], [HRANA.otvor, 0x5E6A78], [HRANA.vyber, 0x46525F], [HRANA.nad, 0x2B62C4], [HRANA.nadDreva, 0x6B4A1E], [HRANA.ponuka, 0x8A6A35], [HRANA2.murik, 0x7A8086], [HRANA2.zaklad, 0x6B737B], [MAT.ponuka, 0xB08F5A], [MAT.vyberOtvoru, 0x5B87C4], [MAT.otvorStropu, 0x7F8B99], [MAT2.stena, 0x6F87A3]]) preSvetlu(m, f);

// čiary pri kreslení: návrh, návrh cez ostatné prvky (prút pod krokvami v pôdoryse) a celý kus krovu pod kurzorom ešte pred klikom
export const NAVRH = {ciara: farbaCiary({color: 0xE6E8EB}), hore: farbaCiary({color: 0xE6E8EB, depthTest: false, transparent: true}), cely: farbaCiary({color: 0xE6E8EB, transparent: true, opacity: 0.5, depthTest: false})}; for (const m of Object.values(NAVRH)) preSvetlu(m, 0x17191C);

// Úchopy (21. 12. používateľ: variant 2 – malý dutý krúžok, tenký obrys (21. 12. o kúsok menší); pod kurzorom väčší s bielym obrysom; farba „Sivé jemné“) a čiara líca vybratej steny (bordová)
export const POMER = Math.min(devicePixelRatio || 1, 2);      // hustota pixelov plátna (scena.js) aj bodov
const BOD = 14;      // bod úchopu v px obrazovky
function kruh(r, vypln, obrys, plus = false) {
  const n = BOD * POMER * 4, c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'), k = n / BOD;
  g.beginPath(); g.arc(n / 2, n / 2, r * k, 0, 2 * Math.PI); g.fillStyle = vypln; g.fill(); g.lineWidth = k; g.strokeStyle = obrys; g.stroke(); if (plus) { const s = n / 2, d = r * k * 0.55; g.beginPath(); g.moveTo(s - d, s); g.lineTo(s + d, s); g.moveTo(s, s - d); g.lineTo(s, s + d); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return new THREE.PointsMaterial({map: t, size: BOD * POMER, sizeAttenuation: false, transparent: true, depthTest: false, depthWrite: false, toneMapped: false});
}
// značky prichytenia pri kurzore (21. 12. používateľ: „ak chytám koncový bod tak štvorec, stredový trojuholník…“): obrys, jemná žltá
function znacka(kresli) {
  const n = BOD * POMER * 4, c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'), k = n / BOD;
  g.strokeStyle = '#F2D46B'; g.lineWidth = 1.4 * k; g.lineJoin = 'round'; g.beginPath(); kresli(g, n / 2, 5 * k); g.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return preSvetlu(new THREE.PointsMaterial({map: t, size: BOD * POMER, sizeAttenuation: false, transparent: true, depthTest: false, depthWrite: false, toneMapped: false}), 0xA88A50);
}
export const ZNACKY = {
  koncove: znacka((g, s, r) => g.rect(s - r, s - r, 2 * r, 2 * r)),      // koncový bod / roh = štvorec
  stredy: znacka((g, s, r) => { g.moveTo(s, s - r); g.lineTo(s + r, s + r * 0.8); g.lineTo(s - r, s + r * 0.8); g.closePath(); }),      // stred = trojuholník
  kolmo: znacka((g, s, r) => { g.moveTo(s - r, s + r); g.lineTo(s + r, s + r); g.moveTo(s, s + r); g.lineTo(s, s - r); }),      // kolmo = ⊥
  hrany: znacka((g, s, r) => { g.moveTo(s - r, s - r); g.lineTo(s + r, s - r); g.lineTo(s - r, s + r); g.lineTo(s + r, s + r); g.closePath(); }),      // na čiare = presýpacie hodiny
  vodiace: znacka((g, s, r) => { r *= 0.7; g.moveTo(s - r, s); g.lineTo(s + r, s); g.moveTo(s, s - r); g.lineTo(s, s + r); }),      // na vodiacej čiare = plus
  priesecnik: znacka((g, s, r) => { g.moveTo(s - r, s - r); g.lineTo(s + r, s + r); g.moveTo(s + r, s - r); g.lineTo(s - r, s + r); }),      // priesečník = X
  stred: znacka((g, s, r) => g.arc(s, s, r, 0, 2 * Math.PI)),      // stred kruhu = krúžok
  kvadrant: znacka((g, s, r) => { g.moveTo(s, s - r); g.lineTo(s + r, s); g.lineTo(s, s + r); g.lineTo(s - r, s); g.closePath(); }),      // kvadrant = kosoštvorec
  dotycnica: znacka((g, s, r) => { g.arc(s, s + r * 0.25, r * 0.75, 0, 2 * Math.PI); g.moveTo(s - r, s - r * 0.5); g.lineTo(s + r, s - r * 0.5); }),      // dotyčnica = krúžok s čiarou
  predlzenie: znacka((g, s, r) => { for (const x of [-r, -r / 3, r / 3]) { g.moveTo(s + x, s + r * 0.4 - (x + r) * 0.4); g.lineTo(s + x + r / 3.5, s + r * 0.4 - (x + r / 3.5 + r) * 0.4); } }),      // predĺženie = prerušovaná čiarka
  rovnobezne: znacka((g, s, r) => { g.moveTo(s - r, s + r * 0.6); g.lineTo(s + r * 0.2, s - r); g.moveTo(s - r * 0.2, s + r); g.lineTo(s + r, s - r * 0.6); }),      // rovnobežne = //
};
export const UCHOP = {bod: kruh(2.5, '#16181B', '#C9D1DC'), stred: kruh(2, '#16181B', 'rgba(201,209,220,0.55)'),      // stred hrany: o kúsok menší a tlmenejší ako roh (21. 12. používateľ: „jemne rozlíšiť bodky v rohoch“)
  nad: kruh(4, 'rgba(201,209,220,0.45)', '#FFFFFF'), novy: kruh(5, '#16181B', '#FFFFFF', true),      // novy = tu sa dá pridať roh
  miesto: farbaCiary({color: 0x7FA6F5, px: 1.6, transparent: true, depthTest: false, depthWrite: false, toneMapped: false}),      // rovnomerné miesta (rovnaká farba ako v reze)
  lic: farbaCiary({color: 0xB03A48, transparent: true, depthTest: false, depthWrite: false, toneMapped: false}),
  sipka: new THREE.MeshBasicMaterial({color: 0xE5484D, transparent: true, opacity: 0.9, depthTest: false, toneMapped: false, side: THREE.DoubleSide})};      // plná šípka v rohu stien (22. 12. používateľ: „krajšie“)
