// Server novej appky LNStatik (Cloudflare Worker). Rozdelenie:
//   jadro/      – prihlásenie (vlastná databáza); jediné miesto s heslami, zariadeniami a reláciami
//   projekty.js – zoznam projektov (len čítanie env.DATA)
// Tento súbor len prijme požiadavku, skontroluje pôvod a veľkosť, pošle ju správnej časti a vráti odpoveď s bezpečnými hlavičkami.
import {jadro, overRelaciu, jeChyba, chyba} from './jadro/jadro.js';
import {projekty} from './projekty.js';

const MAX_TELO = 8192;

function hlavicky(env, origin) {
  const h = {'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', 'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'", 'Strict-Transport-Security': 'max-age=31536000'};
  if (origin && povolene(env).includes(origin)) Object.assign(h, {'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'GET, POST', 'Access-Control-Allow-Headers': 'Authorization, Content-Type', 'Access-Control-Max-Age': '600', 'Vary': 'Origin'});
  return h;
}
const povolene = env => String(env.POVOLENE_ADRESY || '').split(',').map(s => s.trim()).filter(Boolean);

async function telo(req) {
  if (req.method !== 'POST') return {};
  if (!/^application\/json\b/.test(req.headers.get('Content-Type') || '')) chyba(415, 'Očakávam JSON');
  const t = await req.text(); if (t.length > MAX_TELO) chyba(413, 'Požiadavka je príliš veľká');
  try { const o = JSON.parse(t || '{}'); if (!o || typeof o !== 'object' || Array.isArray(o)) throw 0; return o; } catch (e) { chyba(400, 'Zlý JSON'); }
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url), origin = req.headers.get('Origin') || '', H = hlavicky(env, origin);
    const odp = (o, s = 200) => new Response(JSON.stringify(o), {status: s, headers: H});
    try {
      if (origin && !povolene(env).includes(origin)) chyba(403, 'Nepovolený pôvod');   // volať smie len appka z povolenej adresy
      if (req.method === 'OPTIONS') return new Response(null, {status: 204, headers: H});
      if (!env.JADRO_TAJNE || env.JADRO_TAJNE.length < 16) chyba(503, 'Server nie je nastavený');
      const cesta = url.pathname.replace(/\/+$/, '') || '/', ip = req.headers.get('CF-Connecting-IP') || '', kraj = (req.cf && req.cf.country) || '';
      if (cesta === '/zdravie') return odp({ok: true});
      const b = await telo(req);
      if (cesta.startsWith('/jadro/')) return odp(await jadro(req, env, cesta, b, ip, kraj));
      const u = await overRelaciu(req, env); if (!u) chyba(401, 'Prihlásenie vypršalo');
      if (u.zmenaHesla) chyba(403, 'Najprv si zmeň heslo');
      const r = await projekty(req, env, cesta, u); if (r) return odp(r);
      chyba(404, 'Neznáma požiadavka');
    } catch (e) {
      if (jeChyba(e)) return odp({chyba: e.message}, e.stav);
      console.error(e && e.stack || e); return odp({chyba: 'Chyba servera'}, 500);   // podrobnosti len do záznamu servera, nie používateľovi
    }
  },
};
