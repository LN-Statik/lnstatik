// Domov v ľavom paneli (25. 12. 20:07 „chcem naspäť ten domček“): ktorý projekt je otvorený a odkiaľ sa dá ísť inam – iný alebo nový projekt, zadanie stavby, skladby a výpis spojov (predtým názvy hore v lište).
// Vlastník: tento súbor; zvonka domov({projekt() → {cislo, nazov, klient, miesto} | null, naSpravcu(karta), naZadanie(), naSkladby(), naSpoje()}) → {prvok} (obal/panely.js).
import {h} from '../spolocne/ui.js';
import {znak} from '../obal/ikony.js';
import {nadpisPanela} from '../obal/panely.js';

export function domov({projekt, naSpravcu, naZadanie, naSkladby, naSpoje}) {
  const p = projekt(), riadok = (k, n, klik) => h('button', {type: 'button', trieda: 'rad', 'data-domov': k, onclick: klik}, h('span', {}, n), znak('dalej', 14)), udaj = (n, v) => v ? h('div', {trieda: 'rp-r'}, h('span', {}, n), h('b', {trieda: 'rp-hodn'}, v)) : null;
  return {prvok: [nadpisPanela(p ? p.cislo : 'Domov'), p ? h('div', {trieda: 'rp'}, udaj('Názov', p.nazov), udaj('Klient', p.klient), udaj('Miesto', p.miesto)) : null,
    h('div', {trieda: 'skupina'}, p ? riadok('spravca', 'Údaje projektu', () => naSpravcu('projekt')) : null, riadok('otvorit', 'Otvoriť projekt', () => naSpravcu('otvorit')), riadok('import', 'Import', () => naSpravcu('import')), riadok('umiestnenia', 'Umiestnenia', () => naSpravcu('umiestnenia'))),
    p ? h('div', {trieda: 'skupina'}, riadok('zadanie', 'Zadanie stavby', naZadanie), riadok('skladby', 'Skladby', naSkladby), riadok('spoje', 'Výpis spojov', naSpoje)) : null]};
}
