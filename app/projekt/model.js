// Obsah projektu (čo je v súbore .lns). Model v mm, os Z hore. Výkresy (vykresy, len keď nejaké sú) popisuje model/vykresy/udaje.js.
//   podlazia [{id, n, z (podlaha), h (vrch pomúrnice od podlahy)}] · hladiny [{id, n, vid, zam}] · prvky [stena | strecha]
//   stena   {id, typ:'stena', pd, hl, a:[x,y], b:[x,y], t (hrúbka), v (vrch pomúrnice od podlahy), pom:{s, v} (šírka, výška pomúrnice), otvory (okná a dvere – model/otvory.js), mat, ven, pk (materiál, veniec, preklady – model/murivo.js), zak (základ – model/zaklady.js)}; s typom tid = drevená stena (model/typSteny.js, model/drevostena.js)
//   strecha {id, typ:'strecha', pd, hl, body:[[x,y]…] (obrys = vonkajší líc stien), hrany:[{d:'sklon'|'stit', u (°), p? (vlastný presah strany)}], presah (spoločný), dz (výška roviny nad obrysom stien), uloz ('sp' | 'hp' | 'krokva' – čo na stene leží, model/odkvap.js), podhlad? (spoločný tvar spodných pásov, model/podhlad.js)}
//   typy [{id:'V1', t, hp, dp, di, pole, uzly?, pruty?}] – typy väzníkov (model/vaznik.js), {id:'K1'…}, {id:'P1'…} – priečne a pozdĺžne väzby krovu (model/krov.js) · vaznik {id, typ:'vaznik', pd, hl, a:[x,y], b:[x,y], tid} – tvar sa počíta zo strechy; väzba {typ:'krov', …}, väznica {typ:'vaznica', …, z (vrch nad vrchom stien)}, panel {typ:'panel', …, w} (zavetrovací väzník W, rebrík GL – model/panel.js) · ostatné druhy (stĺp…) model/prvky.js · rezivo {dl, rez, krok, uzol, vyska, prierezy} (model/delenie.js) · detaily? [zmenené a vlastné detaily spojov] (spoje/detaily.js), netreba? [[odkaz, odkaz]…] (miesta, kde spoj nemá byť) · vykresy {listy…} (model/vykresy/udaje.js) – len keď nejaké sú · poznamky? [{t (text), kedy (ISO)}…]
// Predvolené hodnoty sú tu na jednom mieste a v appke sa dajú zmeniť (pravý panel pri nástroji).
// Vlastník: tento súbor; zvonka novyProjekt, doplnModel, PREDVOLENE, POMURNICE, noveId, platneCislo, menoPriecinka.
import {platneZnacky} from '../model/cisloPrvku.js';
import {platneZadanie} from './zadanie.js';
import {platneVykresy} from '../model/vykresy/udaje.js';
import {platneDetaily} from '../spoje/detaily.js';
import {platnaPom, POMURNICE} from '../model/pomurnica.js';
import {platneOdlozene, vratOdlozene} from '../model/odlozene.js';
import {uprat} from '../model/strecha.js';
import {platnyPodhlad} from '../model/podhlad.js';
import {jeKresba, platnaKresba} from '../model/kresba.js';
import {noveCislo, rozlisKrokvy} from '../model/druhy.js';
import {platneRezivo} from '../model/delenie.js';
import {premenVrstvy} from '../model/skladbyProjektu.js';
import {platneOplastenie} from '../model/dosky.js';
import {platneTypy, platnyKrov, JE_KROV} from '../model/dreva.js';
import {PRVKY} from '../model/prvky.js';
import {platneSteny} from '../model/drevostena.js';
import {platneMurivo} from '../model/murivo.js';
export const VERZIA_MODELU = 2;      // 2 = námetky a nárožné väzníky majú vlastné najväčšie pole horného pásu (vyplnNametku.js)
export {POMURNICE};
export const PREDVOLENE = {podlazie: {n: '1.NP', z: 0, h: 2800}, stena: {t: 300, pom: POMURNICE[0][2]}, strecha: {u: 35, presah: 500, uloz: 'sp'}, vaznik: {roz: 1000, koniec: true, zvysok: 'koniec'}, krov: {roz: 1000, koniec: true, zvysok: 'koniec'}, vaznica: {roz: null, koniec: true}, panel: {}};      // roz null = len prvá a posledná; vaznik: rozostup radu, väzník aj presne na konci radu, kam so zvyškom dĺžky (rad.js)

export function novyProjekt({cislo, nazov = '', klient = '', miesto = '', zdroj = 'novy'}) {
  const teraz = new Date().toISOString();
  return doplnModel({typ: 'lnstatik-projekt', verzia: VERZIA_MODELU, cislo, nazov, klient, miesto, zdroj, vytvoreny: teraz, upraveny: teraz, model: {prvky: []}});
}

// typy námetkov z verzie 1 dostali pole celého väzníka (2 500), hoci ho nikto nezadal
const zoStarsej = (p, m) => { if (!(p.verzia >= 2) && Array.isArray(m.typy)) for (const t of m.typy) if (t && /^P?N\d/.test(t.id) && t.pole === 2500) delete t.pole; p.verzia = VERZIA_MODELU; };
// doplní chýbajúce časti modelu (aj v projektoch vytvorených skôr) – nič existujúce neprepíše
export function doplnModel(p) {
  const m = p.model = p.model || {};
  if (!Array.isArray(m.prvky)) m.prvky = [];
  if (!Array.isArray(m.podlazia) || !m.podlazia.length) m.podlazia = [Object.assign({id: 'p1'}, PREDVOLENE.podlazie)];
  m.prvky.filter(x => x && x.typ === 'stena').forEach(platnaPom); m.prvky.filter(x => x && x.typ === 'strecha' && Array.isArray(x.body) && Array.isArray(x.hrany)).forEach(x => { uprat(x); platnyPodhlad(x); });
  m.prvky = m.prvky.filter(x => !jeKresba(x) || platnaKresba(x));      // kresba s nezmyselným tvarom sa zahodí, štýl sa doplní
  zoStarsej(p, m); premenVrstvy(m); m.typy = platneTypy(m.typy); rozlisKrokvy(m); platneSteny(m); m.prvky.forEach(platneMurivo); m.prvky = m.prvky.filter(x => !JE_KROV(x.typ) || platnyKrov(x)).filter(x => !PRVKY.has(x.typ) || PRVKY.get(x.typ).platny(x));
  for (const w of m.prvky) if (w.typ === 'stena') platneOdlozene(w, q => { platnaPom(q); platneMurivo(q); }); vratOdlozene(m.prvky);
  platneZnacky(m.prvky); m.rezivo = platneRezivo(m.rezivo);      // sklad reziva a prepravná výška (provizórne v projekte)
  m.zadanie = platneZadanie(m.zadanie);      // údaje karty Projekt (stavba, sneh, vietor, zaťaženia, skladby)
  m.prvky.forEach(platneOplastenie); for (const x of [...m.typy, ...m.prvky]) if (x.skl !== undefined && !m.zadanie.skladby.some(s => s.id === x.skl)) delete x.skl;
  if (m.detaily) m.detaily = platneDetaily(m.detaily); if (m.netreba) m.netreba = (Array.isArray(m.netreba) ? m.netreba : []).filter(k => Array.isArray(k) && k.length > 1 && k.every(r => typeof r === 'string'));      // spoje: zmenené a vlastné detaily, miesta bez spoja
  if (m.vykresy) m.vykresy = platneVykresy(m.vykresy);
  if (m.poznamky) m.poznamky = (Array.isArray(m.poznamky) ? m.poznamky : []).filter(x => x && typeof x.t === 'string' && x.t.trim()).map(x => ({t: x.t.slice(0, 500), kedy: typeof x.kedy === 'string' ? x.kedy.slice(0, 30) : ''}));      // poznámky k projektu (ľavý panel)
  if (!Array.isArray(m.hladiny) || !m.hladiny.length) m.hladiny = [{id: 'h1', n: 'Hladina 1', vid: true, zam: false}];
  m.hladiny.forEach(x => { x.tlac = x.tlac !== false; x.prieh = Number.isFinite(x.prieh) ? Math.max(0, Math.min(90, Math.round(x.prieh))) : 0; });      // vlastnosti hladiny: tlač, priehľadnosť (%)
  return p;
}

// nové id v zozname (p1, p2…; s1, s2…) – nikdy sa neopakuje ani po zmazaní, lebo berie najvyššie existujúce
export {noveCislo as noveId};

// číslo projektu: písmená a číslice (napr. 26ZK168); automatické číslovanie príde v nastaveniach
export const platneCislo = t => /^[0-9A-Z]{2,20}$/.test(t);
// meno priečinka „26ZK168 Názov“ bez znakov, ktoré Windows v menách nedovolí
export const menoPriecinka = p => (p.cislo + (p.nazov ? ' ' + p.nazov : '')).replace(/[\\/:*?"<>|\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 100).replace(/[. ]+$/, '');
