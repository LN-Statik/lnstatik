// Overovacia appka (TOTP, RFC 6238): 6 číslic, 30 s, SHA-1 – to, čo vedia Google / Microsoft Authenticator.
const A32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
export function base32(bytes) { let bits = 0, v = 0, o = ''; for (const b of bytes) { v = (v << 8) | b; bits += 8; while (bits >= 5) { o += A32[(v >>> (bits - 5)) & 31]; bits -= 5; } } if (bits > 0) o += A32[(v << (5 - bits)) & 31]; return o; }
export function zBase32(s) { const o = []; let bits = 0, v = 0; for (const ch of s.replace(/=+$/, '').toUpperCase()) { const i = A32.indexOf(ch); if (i < 0) throw new Error('base32'); v = (v << 5) | i; bits += 5; if (bits >= 8) { o.push((v >>> (bits - 8)) & 255); bits -= 8; } } return new Uint8Array(o); }

export async function kodPre(tajne32, krok) {
  const k = await crypto.subtle.importKey('raw', zBase32(tajne32), {name: 'HMAC', hash: 'SHA-1'}, false, ['sign']), m = new Uint8Array(8);
  let c = krok; for (let i = 7; i >= 0; i--) { m[i] = c & 255; c = Math.floor(c / 256); }
  const h = new Uint8Array(await crypto.subtle.sign('HMAC', k, m)), o = h[19] & 15, n = ((h[o] & 127) << 24) | (h[o + 1] << 16) | (h[o + 2] << 8) | h[o + 3];
  return String(n % 1e6).padStart(6, '0');
}
export const krokTeraz = (ms = Date.now()) => Math.floor(ms / 30000);

// overí kód v okne ±1 krok (rozdiel hodín); vráti použitý krok alebo 0. Krok ≤ posledný použitý sa neprijme (kód sa nedá použiť dvakrát).
export async function over(tajne32, kod, posledny, ms = Date.now()) {
  if (!/^\d{6}$/.test(kod || '')) return 0; const t = krokTeraz(ms);
  for (const k of [t - 1, t, t + 1]) { if (k <= posledny) continue; if (await kodPre(tajne32, k) === kod) return k; }
  return 0;
}
export const uri = (tajne32, login) => `otpauth://totp/LNStatik:${encodeURIComponent(login)}?secret=${tajne32}&issuer=LNStatik&algorithm=SHA1&digits=6&period=30`;

// pri nesprávnom kóde: zistí, či nie je z posunutého času (mobil má zlé hodiny) – vráti posun v minútach alebo null. Kód sa tým NEPRIJME.
export async function posun(tajne32, kod, ms = Date.now()) { if (!/^\d{6}$/.test(kod || '')) return null; const t = krokTeraz(ms); for (let d = 2; d <= 20; d++) for (const k of [t - d, t + d]) if (await kodPre(tajne32, k) === kod) return Math.round((k - t) / 2); return null; }
