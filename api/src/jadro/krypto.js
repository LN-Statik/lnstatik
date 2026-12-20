// Kryptografické pomôcky jadra. Len štandardné WebCrypto, žiadne knižnice tretích strán.
const enc = new TextEncoder();

export const b64u = bytes => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
export const zB64u = s => { const t = s.replace(/-/g, '+').replace(/_/g, '/'); const b = atob(t + '='.repeat((4 - t.length % 4) % 4)); return Uint8Array.from(b, c => c.charCodeAt(0)); };
export const nahodne = n => crypto.getRandomValues(new Uint8Array(n));
export const token = () => b64u(nahodne(32));
export const sha256 = async s => b64u(await crypto.subtle.digest('SHA-256', typeof s === 'string' ? enc.encode(s) : s));

// porovnanie v konštantnom čase (dĺžka sa neprezradí obsahom)
export function rovnake(a, b) { if (typeof a !== 'string' || typeof b !== 'string') return false; let r = a.length ^ b.length; for (let i = 0; i < Math.max(a.length, b.length); i++) r |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0); return r === 0; }

async function hmacKluc(tajne, pouzitie) { return crypto.subtle.importKey('raw', enc.encode(tajne + '|' + pouzitie), {name: 'HMAC', hash: 'SHA-256'}, false, ['sign']); }
export async function hmac(tajne, pouzitie, data) { return b64u(await crypto.subtle.sign('HMAC', await hmacKluc(tajne, pouzitie), enc.encode(data))); }

// heslo: najprv HMAC s tajným kľúčom servera (pri úniku databázy heslá nejdú lámať bez neho), potom PBKDF2 100 000× (maximum Cloudflare)
export const ITERACIE = 100000;
export async function hesloHash(tajne, heslo, sol) {
  const pred = await hmac(tajne, 'heslo', heslo), k = await crypto.subtle.importKey('raw', enc.encode(pred), 'PBKDF2', false, ['deriveBits']);
  return b64u(await crypto.subtle.deriveBits({name: 'PBKDF2', hash: 'SHA-256', salt: zB64u(sol), iterations: ITERACIE}, k, 256));
}

// šifrovanie tajomstva overovacej appky (AES-GCM, kľúč odvodený z tajného kľúča servera)
async function aesKluc(tajne) { const raw = await crypto.subtle.digest('SHA-256', enc.encode(tajne + '|totp-aes')); return crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt', 'decrypt']); }
export async function zasifruj(tajne, text) { const iv = nahodne(12), c = await crypto.subtle.encrypt({name: 'AES-GCM', iv}, await aesKluc(tajne), enc.encode(text)); return b64u(iv) + '.' + b64u(c); }
export async function desifruj(tajne, s) { const [iv, c] = s.split('.'); return new TextDecoder().decode(await crypto.subtle.decrypt({name: 'AES-GCM', iv: zB64u(iv)}, await aesKluc(tajne), zB64u(c))); }
