// Stav otvoreného projektu: jediné miesto, ktoré mení model. Každá zmena = jeden krok späť (najviac 100 krokov).
//   Snímka má dve časti – model stavby a výkresy (model.vykresy): zmena na výkrese nenúti plochu prepočítať celý dom.
// Vlastník: tento súbor; zvonka stav(projekt, nadvaznost?) → {p, zmen(fn, hotove?), udaje(fn), spat(), dopredu(), mozno(), naZmenu(cb) → odhlásenie, plocha}; fn dostane model a upraví ho (popisy viazané na prvky sa potom prepíšu samy – kotvaPopisu.js, pomúrnice a vence spod zmazaného stropu sa vrátia – odlozene.js); plocha = ten istý stav, ktorý sa ozve len pri zmene stavby alebo údajov projektu (nie výkresov).
//   nadvaznost = {odtlacok(model) → reťazec, uprav(model pred zmenou, model)}: keď sa zmenou odtlačok zmení, nadväzujúce prvky sa upravia v tom istom kroku (krov so strechou); hotove = fn ich už upravila sama (náhľad pri ťahaní).
import {obnovPopisy} from './kotvaPopisu.js';
import {vratOdlozene} from './odlozene.js';

const LIMIT = 100;

export function stav(projekt, nadvaznost = null) {
  const spat = [], dopredu = [], posluchaci = [];      // posluchaci: {f, lenStavba}
  const ozvi = (stavba = true) => posluchaci.forEach(x => { if (stavba || !x.lenStavba) x.f(); });
  const snimka = () => { const {vykresy, ...m} = projekt.model; return {m: JSON.stringify(m), v: JSON.stringify(vykresy)}; };
  const vrat = (o, teraz) => { if (o.m !== teraz.m) projekt.model = JSON.parse(o.m); if (o.v) projekt.model.vykresy = JSON.parse(o.v); else delete projekt.model.vykresy; ozvi(o.m !== teraz.m); };
  const prihlas = lenStavba => f => { const x = {f, lenStavba}; posluchaci.push(x); return () => { const i = posluchaci.indexOf(x); if (i >= 0) posluchaci.splice(i, 1); }; };      // vráti odhlásenie (okná, ktoré sa zatvoria)
  const S = {
    p: projekt,
    zmen(fn, hotove = false) { const pred = snimka(), o = !hotove && nadvaznost && nadvaznost.odtlacok(projekt.model); fn(projekt.model); if (typeof o === 'string' && nadvaznost.odtlacok(projekt.model) !== o) nadvaznost.uprav(JSON.parse(pred.m), projekt.model); vratOdlozene(projekt.model.prvky); obnovPopisy(projekt.model); const po = snimka(); if (po.m === pred.m && po.v === pred.v) return; spat.push(pred); if (spat.length > LIMIT) spat.shift(); dopredu.length = 0; projekt.upraveny = new Date().toISOString(); ozvi(po.m !== pred.m); },
    spat() { if (!spat.length) return; const teraz = snimka(); dopredu.push(teraz); vrat(spat.pop(), teraz); },
    dopredu() { if (!dopredu.length) return; const teraz = snimka(); spat.push(teraz); vrat(dopredu.pop(), teraz); },
    udaje(fn) { fn(projekt); projekt.upraveny = new Date().toISOString(); ozvi(); },      // názov, klient, miesto (nie je krok späť)
    mozno: () => ({spat: spat.length > 0, dopredu: dopredu.length > 0}),
    naZmenu: prihlas(false),
  };
  return {...S, plocha: {...S, naZmenu: prihlas(true)}};
}
