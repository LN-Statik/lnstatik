// Súbor projektu LNStatik (.lns) – vlastný tvar, ktorý otvorí len táto appka (21. 12. používateľ: „ako Pamir .pmr, my si vytvoríme vlastný“).
//   hlavička 8 B: „LNS“ 0x1A · verzia · 3 B rezerva
//   32 B: SHA-256 zbaleného obsahu (kontrola poškodenia)
//   zvyšok: obsah (JSON) zbalený gzipom a premiešaný – v Poznámkovom bloku ani v archivátore nie je čitateľný.
// Pozn.: premiešanie chráni pred bežným čítaním, nie pred programátorom s kódom appky – know-how patrí na server (pravidlo OBAL vs. KNOW-HOW).
// Vlastník: tento súbor; zvonka zbal(projekt) → Uint8Array, rozbal(bajty) → projekt.
export const PRIPONA = '.lns';
const ZNAK = [0x4C, 0x4E, 0x53, 0x1A], VERZIA = 1, HLAVICKA = 8, ODTLACOK = 32;

export class ChybaSuboru extends Error {}

async function prud(bajty, prevod) { return new Uint8Array(await new Response(new Blob([bajty]).stream().pipeThrough(prevod)).arrayBuffer()); }
// premiešanie: XOR s pseudonáhodným prúdom (xorshift32) zo stálej hodnoty – rovnaké tam aj späť
function premiesaj(b) { const o = new Uint8Array(b.length); let x = 0x9E3779B9; for (let i = 0; i < b.length; i++) { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; o[i] = b[i] ^ (x & 0xFF); } return o; }

export async function zbal(projekt) {
  const zbalene = await prud(new TextEncoder().encode(JSON.stringify(projekt)), new CompressionStream('gzip'));
  const odtlacok = new Uint8Array(await crypto.subtle.digest('SHA-256', zbalene)), o = new Uint8Array(HLAVICKA + ODTLACOK + zbalene.length);
  o.set(ZNAK, 0); o[4] = VERZIA; o.set(odtlacok, HLAVICKA); o.set(premiesaj(zbalene), HLAVICKA + ODTLACOK);
  return o;
}

export async function rozbal(bajty) {
  const b = new Uint8Array(bajty);
  if (b.length < HLAVICKA + ODTLACOK || ZNAK.some((z, i) => b[i] !== z)) throw new ChybaSuboru('Toto nie je súbor projektu LNStatik');
  if (b[4] > VERZIA) throw new ChybaSuboru('Súbor je z novšej verzie appky – obnov appku');
  const zbalene = premiesaj(b.subarray(HLAVICKA + ODTLACOK)), odtlacok = new Uint8Array(await crypto.subtle.digest('SHA-256', zbalene));
  if (odtlacok.some((v, i) => v !== b[HLAVICKA + i])) throw new ChybaSuboru('Súbor projektu je poškodený');
  let p; try { p = JSON.parse(new TextDecoder().decode(await prud(zbalene, new DecompressionStream('gzip')))); } catch (e) { throw new ChybaSuboru('Súbor projektu je poškodený'); }
  if (!p || p.typ !== 'lnstatik-projekt' || typeof p.cislo !== 'string') throw new ChybaSuboru('Súbor projektu je poškodený');
  return p;
}
