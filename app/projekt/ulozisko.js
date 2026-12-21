// Projekty na disku: vytvorenie nového projektu a otvorenie súboru projektu (.lns) v priečinku zákazky.
// Vlastník zápisu na disk používateľa – zapisuje len na jeho kliknutie a nikdy neprepíše existujúci priečinok ani súbor.
import {ulozeny, pristup, projektyZPriecinka} from '../spolocne/priecinok.js';
import {zbal, rozbal, PRIPONA} from './subor.js';
import {novyProjekt, menoPriecinka, platneCislo} from './model.js';

const existuje = async (d, meno, druh) => { try { await (druh === 'file' ? d.getFileHandle(meno) : d.getDirectoryHandle(meno)); return true; } catch (e) { if (e && e.name === 'NotFoundError') return false; throw e; } };
async function zapis(d, meno, bajty) { const f = await d.getFileHandle(meno, {create: true}), w = await f.createWritable(); try { await w.write(bajty); await w.close(); } catch (e) { await w.abort(); throw e; } }

// nový projekt v priečinku projektov P (volať po kliknutí – prehliadač sa môže opýtať na povolenie úprav); L = zoznam kvôli rovnakému číslu
export async function vytvor(P, L, udaje) {
  const cislo = String(udaje.cislo || '').trim().toUpperCase();
  if (!platneCislo(cislo)) throw new Error('Číslo projektu – len písmená a číslice, napr. 26ZK168.');
  if (L.some(p => p.cislo === cislo)) throw new Error(`Projekt ${cislo} už existuje.`);
  const p = novyProjekt({cislo, nazov: String(udaje.nazov || '').trim(), klient: String(udaje.klient || '').trim(), miesto: String(udaje.miesto || '').trim()});
  if (await pristup(P, true, true) !== 'granted') throw new Error('Bez povolenia úprav sa projekt nedá vytvoriť.');
  const meno = menoPriecinka(p);
  if (await existuje(P, meno)) throw new Error(`Priečinok „${meno}“ už existuje.`);
  const d = await P.getDirectoryHandle(meno, {create: true});
  await zapis(d, cislo + PRIPONA, await zbal(p));
  return p;
}

// otvorenie: null = zákazka nemá súbor projektu (alebo priečinok nie je dostupný); chyba = súbor je poškodený / cudzí
export async function otvor(cislo) {
  const P = await ulozeny(); if (!P || await pristup(P) !== 'granted') return null;
  const z = (await projektyZPriecinka(P)).find(p => p.cislo === cislo); if (!z || !z.subor) return null;
  const f = await z.d.getFileHandle(z.subor);
  return rozbal(await (await f.getFile()).arrayBuffer());
}
