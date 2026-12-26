// Ponuka skladieb (skladba.js) s obrázkami rezu: v paneli steny, stropu a strechy tlačidlo s priradenou skladbou, na karte Projekt pridanie novej. Pripravené skladby sa pri výbere skopírujú do projektu, tam sa dajú upraviť.
//   Knižnica = skladby uložené v tomto počítači (IndexedDB „skladby“), dajú sa použiť v inom projekte.
// Vlastník: tento súbor; zvonka riadokSkladby({S, druh, id (undefined = rôzne), jadro, vyber(M, id | null), uprav(id)?}) → [prvok], obsahPonuky({skladby, druh?, akt?, jadro?, bez?, vyber(vzor | {id} | null)}) → [prvky], doKniznice(skladba).
import {h} from '../spolocne/ui.js';
import {idb} from '../spolocne/idb.js';
import {PREDVOLENE, DRUHY_SKLADIEB, sJadrom, hrubka, platneSkladby} from '../model/skladba.js';
import {najdiSkladbu, pridajSkladbu} from '../model/skladbyProjektu.js';
import {obrazokSkladby} from './obrazokSkladby.js';
import {oknoVedla} from './oknoVedla.js';

const kniznica = idb('skladby'), W = 148, V = 92, STLPCOV = 3, RIADOK = 138, PROJEKT = 'V projekte', POCITAC = 'V počítači';      // px obrázka a riadku ponuky (styl.css .sk-mr)
export const doKniznice = s => kniznica.put(s.id + '-' + Date.now().toString(36), {n: s.n, d: s.d, vrstvy: s.vrstvy}).catch(() => null);
const zKniznice = () => kniznica.vsetky().then(L => platneSkladby((L || []).map((k, i) => ({...k, id: 's' + (i + 1)})))).catch(() => []);
const meno = s => s.n || 'bez názvu', mm = v => Math.round(v).toLocaleString('sk-SK');

export function obsahPonuky({skladby, druh = null, akt = null, jadro = null, bez = false, vyber}) {
  const zoz = h('div', {trieda: 'sk-mr'}), sk = h('div', {trieda: 'vz-sk sk-sk'}), sedi = s => !druh || !s.d || s.d === druh, moje = skladby.filter(sedi);
  const dlazdica = (s, hodnota, on) => h('button', {type: 'button', trieda: on ? 'on' : '', 'data-ponuka-skladby': s.n, title: meno(s), onclick: () => vyber(hodnota)}, obrazokSkladby(sJadrom(s, jadro), s.d || druh || 'stena', W, V), h('span', {}, meno(s)), h('small', {}, mm(hrubka(s, jadro))));
  const skupiny = [...(moje.length && druh ? [[PROJEKT, () => moje.map(s => dlazdica(s, {id: s.id}, s.id === akt))]] : []), ...DRUHY_SKLADIEB.filter(([k]) => !druh || k === druh).map(([k, n]) => [druh ? 'Pripravené' : n, () => PREDVOLENE.filter(s => s.d === k).map(s => dlazdica(s, s, false))])];
  const ukaz = n => { for (const b of sk.children) b.classList.toggle('on', b.dataset.skupina === n); const q = skupiny.find(x => x[0] === n); zoz.replaceChildren(...q[1]()); }, tl = n => h('button', {type: 'button', 'data-skupina': n, onclick: () => ukaz(n)}, n);
  const miesto = () => { zoz.style.height = Math.max(...skupiny.map(q => Math.ceil(q[1]().length / STLPCOV))) * RIADOK + 'px'; };      // okno má v každej skupine rovnakú výšku; na nízkej obrazovke sa zmenší a posúva sa len zoznam
  sk.append(...skupiny.map(([n]) => tl(n))); miesto(); ukaz(akt ? PROJEKT : skupiny[0][0]); zKniznice().then(L => { const K = L.filter(sedi); if (K.length) { skupiny.push([POCITAC, () => K.map(s => dlazdica(s, s, false))]); sk.append(tl(POCITAC)); miesto(); } });
  return [sk, zoz, bez ? h('button', {type: 'button', trieda: 'pk-odkaz sk-bez', 'data-bez-skladby': '', onclick: () => vyber(null)}, 'Bez skladby') : null].filter(Boolean);
}

export function riadokSkladby({S, druh, id, jadro = null, vyber, uprav = null}) {
  const s = id ? najdiSkladbu(S.p.model, id) : null, tl = h('button', {type: 'button', trieda: 'sk-tl' + (s ? '' : ' sk-prazdna'), 'data-skladba-prvku': id || '', title: 'vybrať skladbu'}, ...(s ? [obrazokSkladby(sJadrom(s, jadro), druh, 220, 84), h('span', {}, meno(s)), h('small', {}, mm(hrubka(s, jadro)))] : [h('span', {}, id === undefined ? 'Rôzne skladby' : '+ Skladba')]));
  oknoVedla(tl, 'sk-okno', zavri => obsahPonuky({skladby: S.p.model.zadanie.skladby, druh, akt: id || null, jadro, bez: id !== null, vyber: q => { zavri(); S.zmen(M => vyber(M, !q ? null : q.id && !q.vrstvy ? q.id : pridajSkladbu(M, q))); }}));
  return [tl, s && uprav ? h('button', {type: 'button', trieda: 'pk-odkaz sk-upravit', 'data-uprav-skladbu': s.id, onclick: () => uprav(s.id)}, 'Upraviť vrstvy') : null].filter(Boolean);
}
