// Obsah projektu (čo je v súbore .lns). Verzia 1: údaje projektu + prázdny model – kreslenie a prevod zo Pamiru ho budú plniť.
// Vlastník: tento súbor; zvonka novyProjekt({…}) → projekt, platneCislo(t), menoPriecinka(projekt).
export const VERZIA_MODELU = 1;

export function novyProjekt({cislo, nazov = '', klient = '', miesto = '', zdroj = 'novy'}) {
  const teraz = new Date().toISOString();
  return {typ: 'lnstatik-projekt', verzia: VERZIA_MODELU, cislo, nazov, klient, miesto, zdroj, vytvoreny: teraz, upraveny: teraz, model: {prvky: []}};
}

// číslo projektu: písmená a číslice (napr. 26ZK168); automatické číslovanie príde v nastaveniach
export const platneCislo = t => /^[0-9A-Z]{2,20}$/.test(t);
// meno priečinka „26ZK168 Názov“ bez znakov, ktoré Windows v menách nedovolí
export const menoPriecinka = p => (p.cislo + (p.nazov ? ' ' + p.nazov : '')).replace(/[\\/:*?"<>|\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 100).replace(/[. ]+$/, '');
