// Zariadenie = kľúčový pár v prehliadači (ECDSA P-256). Súkromný kľúč sa nedá z prehliadača vytiahnuť; server pozná len verejný.
// Pri každom prihlásení zariadenie podpíše jednorazovú výzvu servera – tým sa preukáže, že ide o to isté zariadenie.
import {sha256, zB64u} from './krypto.js';

// prijme len presne tvar verejného kľúča P-256 (nič navyše)
export function kluc(jwk) {
  if (!jwk || typeof jwk !== 'object' || jwk.kty !== 'EC' || jwk.crv !== 'P-256') return null;
  if (typeof jwk.x !== 'string' || typeof jwk.y !== 'string' || !/^[A-Za-z0-9_-]{43}$/.test(jwk.x) || !/^[A-Za-z0-9_-]{43}$/.test(jwk.y)) return null;
  return {kty: 'EC', crv: 'P-256', x: jwk.x, y: jwk.y};
}
// odtlačok kľúča (RFC 7638) = id zariadenia
export const odtlacok = k => sha256(JSON.stringify({crv: k.crv, kty: k.kty, x: k.x, y: k.y}));

export async function podpisSedi(k, sprava, podpis) {
  if (typeof podpis !== 'string' || !/^[A-Za-z0-9_-]{80,90}$/.test(podpis)) return false;
  try { const pk = await crypto.subtle.importKey('jwk', k, {name: 'ECDSA', namedCurve: 'P-256'}, false, ['verify']); return await crypto.subtle.verify({name: 'ECDSA', hash: 'SHA-256'}, pk, zB64u(podpis), new TextEncoder().encode(sprava)); }
  catch (e) { return false; }
}

// čitateľný popis zariadenia pre správcu (prehliadač a systém z hlavičky)
export function popis(ua) {
  const u = String(ua || '').slice(0, 300), sys = /Windows/.test(u) ? 'Windows' : /Mac OS X|Macintosh/.test(u) ? 'Mac' : /Android/.test(u) ? 'Android' : /iPhone|iPad/.test(u) ? 'iPhone / iPad' : /Linux/.test(u) ? 'Linux' : 'iný systém';
  const pr = /Edg\//.test(u) ? 'Edge' : /OPR\//.test(u) ? 'Opera' : /Firefox\//.test(u) ? 'Firefox' : /Chrome\//.test(u) ? 'Chrome' : /Safari\//.test(u) ? 'Safari' : 'prehliadač';
  return pr + ' · ' + sys;
}
