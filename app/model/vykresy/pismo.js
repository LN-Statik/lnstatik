// Písmo výkresov: Geist z app/vendor/pismo – tie isté šírky znakov platia na obrazovke, v PDF aj vo výpočtoch, preto sa vytlačí presne to, čo vidno.
//   Výška písma na výkrese = výška veľkého písmena v mm (STN EN ISO 3098); veľkosť písma em je z nej prepočítaná.
// Vlastník: tento súbor; zvonka em(výška mm) → mm, sirka(text, em, rez) → mm, cisty(text) → text len zo znakov, ktoré písmo má, glyfy(text) → [čísla glyfov], doSirky(text, em, najviac, rez) → {t, em} (zmenší, potom skráti).
import {CAP, ZNAKY, SIRKY} from '../../vendor/pismo/miery.js';

const GLYF = new Map([...ZNAKY].map((z, i) => [z, i + 1])), PREVOD = {'\u202f': '\u00a0', '\u2009': '\u00a0', '\u2007': '\u00a0', '\t': ' ', '\n': ' ', '\r': '', '\u2010': '-', '\u2011': '-', '\u2015': '—', '\u2205': '⌀', '\u2219': '·', '\u00ad': ''}, NAJMENSIE = 0.7;
export const em = vyska => vyska * 1000 / CAP;
export const cisty = t => [...String(t).normalize('NFC')].map(z => z in PREVOD ? PREVOD[z] : z).join('');
export const glyfy = t => [...cisty(t)].map(z => GLYF.get(z) || 0);
export const sirka = (t, vel, rez = 400) => glyfy(t).reduce((s, g) => s + SIRKY[rez][g], 0) * vel / 1000;
// text, ktorý sa má zmestiť do šírky: najprv menšie písmo (najviac o 30 %), potom skrátenie s …
export function doSirky(t, vel, najviac, rez = 400) {
  t = cisty(t); const s = sirka(t, vel, rez); if (s <= najviac) return {t, em: vel}; const k = Math.max(NAJMENSIE, najviac / s); vel *= k; if (sirka(t, vel, rez) <= najviac + 1e-6) return {t, em: vel};
  let Z = [...t]; while (Z.length && sirka(Z.join('').trimEnd() + '…', vel, rez) > najviac) Z = Z.slice(0, -1); return {t: Z.join('').trimEnd() + '…', em: vel};
}
