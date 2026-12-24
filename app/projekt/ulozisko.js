// Projekty na disku: vytvorenie nového projektu a otvorenie súboru projektu (.lns) v priečinku zákazky.
// Vlastník zápisu na disk používateľa: nový projekt len na jeho kliknutie a nikdy cez existujúci priečinok; uloženie prepíše len súbor otvoreného projektu.
import {ulozeny, pristup, projektyZPriecinka} from '../spolocne/priecinok.js';
import {zbal, rozbal, PRIPONA} from './subor.js';
import {novyProjekt, menoPriecinka, platneCislo, doplnModel} from './model.js';
import {platneRezivo} from '../model/delenie.js';
import {posledneRezivo, posledneSteny} from '../spolocne/skratky.js';
import {platneTypyStien} from '../model/typSteny.js';
import {platneDetaily, pouziva} from '../model/vlastneDetaily.js';

const zoSkladu = p => { const r = posledneRezivo(); if (r) p.model.rezivo = platneRezivo(r); const M = posledneSteny(), T = Object.values(M.typy || {}), D = platneDetaily(Object.entries(M.detaily || {}).map(([id, t]) => ({...t, id}))).filter(t => T.some(q => pouziva(q, t.id))); p.model.typy.push(...platneTypyStien(T.concat(D)), ...D); };      // nový projekt začne s naposledy nastaveným skladom reziva, typmi drevených stien a vlastnými detailmi, ktoré používajú

const existuje = async (d, meno, druh) => { try { await (druh === 'file' ? d.getFileHandle(meno) : d.getDirectoryHandle(meno)); return true; } catch (e) { if (e && e.name === 'NotFoundError') return false; throw e; } };
async function zapis(f, bajty) { const w = await f.createWritable(); try { await w.write(bajty); await w.close(); } catch (e) { await w.abort(); throw e; } }

// nový projekt v priečinku P (projekty LNStatik, inak zákazky; volať po kliknutí – prehliadač sa môže opýtať na povolenie úprav); L = zoznam kvôli rovnakému číslu
export async function vytvor(P, L, udaje) {
  const cislo = String(udaje.cislo || '').trim().toUpperCase();
  if (!platneCislo(cislo)) throw new Error('Číslo projektu – len písmená a číslice, napr. 26ZK168.');
  if (L.some(p => p.cislo === cislo)) throw new Error(`Projekt ${cislo} už existuje.`);
  const p = novyProjekt({cislo, nazov: String(udaje.nazov || '').trim(), klient: String(udaje.klient || '').trim(), miesto: String(udaje.miesto || '').trim()}); zoSkladu(p);
  if (await pristup(P, true, true) !== 'granted') throw new Error('Bez povolenia úprav sa projekt nedá vytvoriť.');
  const meno = menoPriecinka(p);
  if (await existuje(P, meno)) throw new Error(`Priečinok „${meno}“ už existuje.`);
  const d = await P.getDirectoryHandle(meno, {create: true});
  await zapis(await d.getFileHandle(cislo + PRIPONA, {create: true}), await zbal(p));
  return p;
}

// import zákazky (21. 12. používateľ: „to, čo sa načítava zo zákaziek, bude import – vytvorí .lns“): projekt .lns s údajmi zákazky.
// Kam: do priečinka projektov LNStatik (nový priečinok „číslo názov“), ak je zvolený; inak do priečinka tej zákazky. Nikdy neprepíše existujúci súbor.
// lns = priečinok projektov LNStatik alebo null, koren = priečinok Projekty (v ňom je zákazka z.d). Prevod stien a strechy z podkladov príde neskôr.
export async function importuj({lns, koren}, z, udaje) {
  const p = novyProjekt({cislo: z.cislo, nazov: String(udaje.nazov || '').trim(), klient: String(udaje.klient || '').trim(), miesto: String(udaje.miesto || '').trim(), zdroj: 'import'}); zoSkladu(p);
  let d;
  if (lns) { if (await pristup(lns, true, true) !== 'granted') throw new Error('Bez povolenia úprav sa projekt nedá vytvoriť.');
    const meno = menoPriecinka(p); if (await existuje(lns, meno)) throw new Error(`Priečinok „${meno}“ už existuje.`); d = await lns.getDirectoryHandle(meno, {create: true}); }
  else { if (await pristup(koren, true, true) !== 'granted') throw new Error('Bez povolenia úprav sa projekt nedá vytvoriť.'); d = z.d; }
  if (await existuje(d, z.cislo + PRIPONA, 'file')) throw new Error(`Projekt ${z.cislo} už existuje.`);
  await zapis(await d.getFileHandle(z.cislo + PRIPONA, {create: true}), await zbal(p));
  return p;
}

// otvorenie: null = zákazka nemá súbor projektu (alebo priečinok nie je dostupný); chyba = súbor je poškodený / cudzí
export async function otvor(cislo) {
  let z = null;
  for (const k of ['lns', 'projekty']) { const P = await ulozeny(k); if (P && await pristup(P) === 'granted') z = (await projektyZPriecinka(P)).find(p => p.cislo === cislo && p.subor); if (z) break; }      // najprv priečinok projektov LNStatik
  if (!z) return null;
  const subor = await z.d.getFileHandle(z.subor);
  return {projekt: doplnModel(await rozbal(await (await subor.getFile()).arrayBuffer())), subor};
}

// uloženie celého projektu do jeho súboru; 'povolenie' = prehliadač ešte nedovolil zápis (povoliť po kliknutí: povolUkladanie)
export async function uloz(subor, projekt) {
  if (await subor.queryPermission({mode: 'readwrite'}) !== 'granted') return 'povolenie';
  await zapis(subor, await zbal(projekt)); return 'ok';
}
export const povolUkladanie = async subor => await subor.requestPermission({mode: 'readwrite'}) === 'granted';
