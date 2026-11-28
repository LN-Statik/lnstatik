// LNStatik – server pre TECTUM NOVUM (Cloudflare Worker + D1)
// Prihlásenie: kód z e-mailu (pozvaní používatelia) alebo Microsoft (admin).
// Dáta: záznamy v D1 rozdelené do priestorov 'tectum' (firma) a 'private' (len admin).
// Práva podľa roly sa kontrolujú tu na serveri, nie v appke.

const ROLES = ['admin', 'zakladatel', 'obchodnik', 'projektant', 'vyroba', 'sklad'];
const ROLE_N = { admin: 'Administrátor', zakladatel: 'Zakladateľ', obchodnik: 'Obchodník', projektant: 'Projektant', vyroba: 'Šéf výroby', sklad: 'Skladník' };
const SESSION_DAYS = 30, CODE_MIN = 10, CODE_TRIES = 5;

// ---------- pomocné ----------
const now = () => Date.now();
const iso = () => new Date().toISOString();
const enc = new TextEncoder();
async function sha(s) { const b = await crypto.subtle.digest('SHA-256', enc.encode(s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); }
function rnd(n) { const a = new Uint8Array(n); crypto.getRandomValues(a); return [...a].map(x => x.toString(16).padStart(2, '0')).join(''); }
function code6() { const a = new Uint32Array(1); crypto.getRandomValues(a); return String(a[0] % 1000000).padStart(6, '0'); }
const normEmail = e => String(e || '').trim().toLowerCase();
const okEmail = e => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) && e.length < 200;
class HttpError extends Error { constructor(status, msg) { super(msg); this.status = status; } }
const fail = (s, m) => { throw new HttpError(s, m); };

function cors(req, env) {
  const o = req.headers.get('Origin') || '';
  const allow = String(env.ALLOWED_ORIGINS || '').split(',').map(x => x.trim()).filter(Boolean);
  return allow.includes(o) ? { 'Access-Control-Allow-Origin': o, 'Access-Control-Allow-Headers': 'Authorization, Content-Type', 'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS', 'Access-Control-Max-Age': '86400', 'Vary': 'Origin' } : { 'Vary': 'Origin' };
}
const json = (data, status = 200, h = {}) => new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...h } });

async function rate(env, key, max, windowSec) {
  const t = now(); const r = await env.DB.prepare('SELECT n, reset_at FROM rate WHERE k=?').bind(key).first();
  if (!r || r.reset_at < t) { await env.DB.prepare('INSERT OR REPLACE INTO rate (k,n,reset_at) VALUES (?,1,?)').bind(key, t + windowSec * 1000).run(); return; }
  if (r.n >= max) fail(429, 'Príliš veľa pokusov. Skús to o chvíľu.');
  await env.DB.prepare('UPDATE rate SET n=n+1 WHERE k=?').bind(key).run();
}
async function audit(env, email, item, action, detail) {
  await env.DB.prepare('INSERT INTO audit (at,email,item,action,detail) VALUES (?,?,?,?,?)').bind(iso(), email, item || null, action, detail ? String(detail).slice(0, 500) : null).run();
}

// ---------- Microsoft Graph (app-only) ----------
let gTok = null;
async function graphToken(env) {
  if (gTok && gTok.exp > now() + 60000) return gTok.t;
  if (!env.MS_CLIENT_SECRET) fail(500, 'Server nemá nastavený prístup k Microsoft 365');
  const r = await fetch(`https://login.microsoftonline.com/${env.MS_TENANT_ID}/oauth2/v2.0/token`, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: env.MS_CLIENT_ID, client_secret: env.MS_CLIENT_SECRET, scope: 'https://graph.microsoft.com/.default', grant_type: 'client_credentials' }) });
  const j = await r.json(); if (!r.ok) fail(500, 'Microsoft 365: ' + (j.error_description || j.error || r.status));
  gTok = { t: j.access_token, exp: now() + j.expires_in * 1000 }; return gTok.t;
}
async function graph(env, path, opt = {}) { const t = await graphToken(env); return fetch('https://graph.microsoft.com/v1.0' + path, { ...opt, headers: { Authorization: 'Bearer ' + t, ...(opt.headers || {}) } }); }
async function sendMail(env, to, subject, html) {
  if (env.DEV_MAIL_LOG === '1') { console.log('MAIL', to, subject, html); return; }
  const r = await graph(env, `/users/${encodeURIComponent(env.MAIL_FROM)}/sendMail`, { method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: { subject, body: { contentType: 'HTML', content: html }, toRecipients: [{ emailAddress: { address: to } }] }, saveToSentItems: false }) });
  if (!r.ok) fail(502, 'E-mail sa nepodarilo odoslať (' + r.status + ')');
}

// ---------- overenie Microsoft prihlásenia (admin) ----------
let jwks = null;
const b64u = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(s.length / 4) * 4, '=')), c => c.charCodeAt(0));
async function verifyMs(env, token) {
  const [h, p, sig] = String(token).split('.'); if (!sig) fail(401, 'Neplatné prihlásenie');
  const head = JSON.parse(new TextDecoder().decode(b64u(h))), pay = JSON.parse(new TextDecoder().decode(b64u(p)));
  if (!jwks || jwks.exp < now()) { const r = await fetch(`https://login.microsoftonline.com/${env.MS_TENANT_ID}/discovery/v2.0/keys`); jwks = { keys: (await r.json()).keys, exp: now() + 6 * 3600e3 }; }
  const jwk = jwks.keys.find(k => k.kid === head.kid); if (!jwk) fail(401, 'Neznámy kľúč prihlásenia');
  const key = await crypto.subtle.importKey('jwk', { kty: jwk.kty, n: jwk.n, e: jwk.e, alg: 'RS256', ext: true }, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64u(sig), enc.encode(h + '.' + p)); if (!ok) fail(401, 'Neplatný podpis prihlásenia');
  if (pay.aud !== env.MS_CLIENT_ID || pay.tid !== env.MS_TENANT_ID || pay.iss !== `https://login.microsoftonline.com/${env.MS_TENANT_ID}/v2.0` || pay.exp * 1000 < now()) fail(401, 'Prihlásenie vypršalo');
  return normEmail(pay.preferred_username || pay.email || pay.upn);
}

// ---------- relácie ----------
async function newSession(env, email, ua) {
  const t = rnd(32); await env.DB.prepare('INSERT INTO sessions (token_hash,email,expires_at,created_at,ua) VALUES (?,?,?,?,?)').bind(await sha(t), email, now() + SESSION_DAYS * 864e5, now(), String(ua || '').slice(0, 200)).run();
  await env.DB.prepare('UPDATE users SET last_login=? WHERE email=?').bind(iso(), email).run(); return t;
}
async function auth(req, env) {
  const t = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, ''); if (!t) fail(401, 'Prihlás sa');
  const s = await env.DB.prepare('SELECT s.email, s.expires_at, u.role, u.name, u.active FROM sessions s JOIN users u ON u.email=s.email WHERE s.token_hash=?').bind(await sha(t)).first();
  if (!s || s.expires_at < now() || !s.active) fail(401, 'Prihlásenie vypršalo');
  return { email: s.email, role: s.role, name: s.name, th: await sha(t) };
}

// ---------- práva ----------
const canSeeWs = (u, ws) => ws === 'tectum' || (ws === 'private' && u.role === 'admin');
// ktoré kľúče projektu smie rola meniť (null = všetky)
const PROJ_KEYS = {
  admin: null, projektant: null,
  obchodnik: { cp: null, zk: ['log', 'rep', 'cpIds', 'cards'] },
  vyroba: { cp: ['log'], zk: ['log', 'done'] },
  sklad: { cp: ['log'], zk: ['log', 'done'] },
  zakladatel: { cp: ['log'], zk: ['log'] },
};
const CREATE = { proj: { admin: ['cp', 'zk'], projektant: ['cp', 'zk'], obchodnik: ['cp', 'zk'] }, client: ['admin', 'projektant', 'obchodnik'], settings: ['admin'] };
function checkWrite(u, ws, kind, before, after, isDelete) {
  if (!canSeeWs(u, ws)) fail(403, 'Do tohto priestoru nemáš prístup');
  if (ws === 'private') return;                       // súkromný priestor = len admin
  if (u.role === 'admin') return;
  if (isDelete) fail(403, 'Mazať môže len administrátor');
  if (kind === 'proj') {
    const typ = (after || before).typ === 'cp' ? 'cp' : 'zk';
    if (!before) { if (!(CREATE.proj[u.role] || []).includes(typ)) fail(403, 'Na založenie nemáš oprávnenie'); return; }
    const allowed = PROJ_KEYS[u.role] === null ? null : (PROJ_KEYS[u.role] || {})[typ];
    if (allowed === undefined) fail(403, 'Na úpravu nemáš oprávnenie');
    if (allowed) {
      const keys = new Set([...Object.keys(before), ...Object.keys(after)]);
      for (const k of keys) if (JSON.stringify(before[k]) !== JSON.stringify(after[k]) && !allowed.includes(k)) fail(403, `Údaj „${k}“ nemôžeš meniť`);
    }
    // časová os: ostatní môžu len pridávať, nie meniť ani mazať cudzie záznamy
    const bl = before.log || [], al = after.log || [];
    if (!['admin', 'projektant'].includes(u.role)) { if (al.length < bl.length || bl.some((l, i) => JSON.stringify(noBy(l)) !== JSON.stringify(noBy(al[i])))) fail(403, 'Záznamy na časovej osi sa dajú len pridávať'); }
    return;
  }
  if (kind === 'settings') fail(403, 'Šablóny mení len administrátor');
  if ((CREATE[kind] || []).includes?.(u.role)) return;
  fail(403, 'Na úpravu nemáš oprávnenie');
}
const noBy = l => { if (!l || typeof l !== 'object') return l; const { by, byn, ...r } = l; return r; };
// nové záznamy časovej osi dostanú autora od servera; existujúce si ponechajú pôvodného autora
function stampLog(u, before, after) {
  if (!after || !Array.isArray(after.log)) return after;
  const old = new Map(((before && before.log) || []).map(l => [l.id, l]));
  after.log = after.log.map(l => old.has(l.id) ? { ...noBy(l), ...(old.get(l.id).by ? { by: old.get(l.id).by, byn: old.get(l.id).byn } : {}) } : { ...noBy(l), by: u.email, byn: u.name || u.email });
  return after;
}

// ---------- API ----------
async function route(req, env, url) {
  const p = url.pathname, m = req.method;
  const body = async () => { try { return await req.json(); } catch { fail(400, 'Neplatné údaje'); } };
  const ip = req.headers.get('CF-Connecting-IP') || 'x';

  // --- prihlásenie kódom z e-mailu
  if (p === '/api/auth/code' && m === 'POST') {
    const { email: e0 } = await body(); const email = normEmail(e0); if (!okEmail(email)) fail(400, 'Zadaj platný e-mail');
    await rate(env, 'ip:' + ip, 20, 3600); await rate(env, 'em:' + email, 5, 3600);
    const u = await env.DB.prepare('SELECT email,name,active FROM users WHERE email=?').bind(email).first();
    const res = { ok: true };
    if (u && u.active) {
      const c = code6(); await env.DB.prepare('INSERT OR REPLACE INTO login_codes (email,code_hash,expires_at,attempts,sent_at) VALUES (?,?,?,0,?)').bind(email, await sha(email + ':' + c + ':' + (env.CODE_PEPPER || '')), now() + CODE_MIN * 60e3, now()).run();
      await sendMail(env, email, `Prihlasovací kód: ${c}`, `<div style="font-family:Segoe UI,Arial,sans-serif;font-size:15px;color:#222"><p>Dobrý deň${u.name ? ' ' + u.name : ''},</p><p>váš kód na prihlásenie do aplikácie TECTUM NOVUM:</p><p style="font-size:28px;font-weight:700;letter-spacing:4px">${c}</p><p>Kód platí ${CODE_MIN} minút. Ak ste sa neprihlasovali, správu ignorujte.</p></div>`);
      if (env.DEV_MAIL_LOG === '1') res.dev = c;
      await audit(env, email, null, 'code_sent');
    }
    return json(res);   // rovnaká odpoveď aj pre neznámy e-mail
  }
  if (p === '/api/auth/verify' && m === 'POST') {
    const b = await body(); const email = normEmail(b.email), c = String(b.code || '').replace(/\D/g, '');
    await rate(env, 'vip:' + ip, 30, 3600);
    const r = await env.DB.prepare('SELECT * FROM login_codes WHERE email=?').bind(email).first();
    if (!r || r.expires_at < now()) fail(401, 'Kód vypršal. Vyžiadaj si nový.');
    if (r.attempts >= CODE_TRIES) fail(429, 'Príliš veľa nesprávnych pokusov. Vyžiadaj si nový kód.');
    if (r.code_hash !== await sha(email + ':' + c + ':' + (env.CODE_PEPPER || ''))) { await env.DB.prepare('UPDATE login_codes SET attempts=attempts+1 WHERE email=?').bind(email).run(); fail(401, 'Nesprávny kód'); }
    await env.DB.prepare('DELETE FROM login_codes WHERE email=?').bind(email).run();
    const u = await env.DB.prepare('SELECT active FROM users WHERE email=?').bind(email).first(); if (!u || !u.active) fail(403, 'Účet nie je aktívny');
    await audit(env, email, null, 'login', 'code');
    return json({ token: await newSession(env, email, req.headers.get('User-Agent')) });
  }
  // --- prihlásenie Microsoftom (admin a ďalší s kontom v LN-Statika)
  if (p === '/api/auth/ms' && m === 'POST') {
    const { idToken } = await body(); const email = await verifyMs(env, idToken);
    let u = await env.DB.prepare('SELECT active FROM users WHERE email=?').bind(email).first();
    if (!u && env.ADMIN_EMAIL && email === normEmail(env.ADMIN_EMAIL)) { await env.DB.prepare('INSERT INTO users (email,name,role,active,created_at) VALUES (?,?,?,1,?)').bind(email, 'Administrátor', 'admin', iso()).run(); u = { active: 1 }; }
    if (!u || !u.active) fail(403, 'Tento účet nemá prístup');
    await audit(env, email, null, 'login', 'microsoft');
    return json({ token: await newSession(env, email, req.headers.get('User-Agent')) });
  }

  const u = await auth(req, env);
  if (p === '/api/auth/logout' && m === 'POST') { await env.DB.prepare('DELETE FROM sessions WHERE token_hash=?').bind(u.th).run(); return json({ ok: true }); }
  if (p === '/api/me') return json({ email: u.email, name: u.name, role: u.role, roleName: ROLE_N[u.role], ws: u.role === 'admin' ? ['tectum', 'private'] : ['tectum'] });

  // --- záznamy
  if (p === '/api/items' && m === 'GET') {
    const ws = url.searchParams.get('ws') || 'tectum', since = url.searchParams.get('since') || '';
    if (!canSeeWs(u, ws)) fail(403, 'Do tohto priestoru nemáš prístup');
    const rs = since ? await env.DB.prepare('SELECT id,kind,data,version,updated_at,updated_by,deleted FROM items WHERE ws=? AND updated_at>? ORDER BY updated_at').bind(ws, since).all()
      : await env.DB.prepare('SELECT id,kind,data,version,updated_at,updated_by,deleted FROM items WHERE ws=? AND deleted=0').bind(ws).all();
    return json({ now: iso(), items: rs.results.map(r => ({ id: r.id, kind: r.kind, v: r.version, at: r.updated_at, by: r.updated_by, deleted: !!r.deleted, data: r.deleted ? null : JSON.parse(r.data) })) });
  }
  const mi = p.match(/^\/api\/items\/([\w-]{1,64})$/);
  if (mi && (m === 'PUT' || m === 'DELETE')) {
    const id = mi[1]; const cur = await env.DB.prepare('SELECT * FROM items WHERE id=?').bind(id).first();
    if (m === 'DELETE') {
      if (!cur || cur.deleted) return json({ ok: true });
      checkWrite(u, cur.ws, cur.kind, JSON.parse(cur.data), null, true);
      await env.DB.prepare('UPDATE items SET deleted=1, version=version+1, updated_at=?, updated_by=? WHERE id=?').bind(iso(), u.email, id).run();
      await audit(env, u.email, id, 'delete', cur.kind); return json({ ok: true });
    }
    const b = await body(); const ws = cur ? cur.ws : (b.ws || 'tectum'), kind = cur ? cur.kind : String(b.kind || (b.data && b.data.kind) || '');
    if (!kind || typeof b.data !== 'object' || !b.data) fail(400, 'Chýbajú údaje');
    if (JSON.stringify(b.data).length > 900000) fail(413, 'Záznam je príliš veľký');
    const before = cur && !cur.deleted ? JSON.parse(cur.data) : null;
    if (cur && b.v != null && Number(b.v) !== cur.version) return json({ conflict: true, item: { id, v: cur.version, at: cur.updated_at, by: cur.updated_by, data: before } }, 409);
    checkWrite(u, ws, kind, before, b.data, false);
    const data = stampLog(u, before, b.data), at = iso();
    if (cur) await env.DB.prepare('UPDATE items SET data=?, version=version+1, updated_at=?, updated_by=?, deleted=0 WHERE id=?').bind(JSON.stringify(data), at, u.email, id).run();
    else await env.DB.prepare('INSERT INTO items (id,ws,kind,data,version,updated_at,updated_by) VALUES (?,?,?,?,1,?,?)').bind(id, ws, kind, JSON.stringify(data), at, u.email).run();
    await audit(env, u.email, id, cur ? 'update' : 'create', kind);
    return json({ ok: true, v: cur ? cur.version + 1 : 1, at, data });
  }

  // --- používatelia (len admin)
  if (p.startsWith('/api/users')) {
    if (u.role !== 'admin') fail(403, 'Len pre administrátora');
    if (p === '/api/users' && m === 'GET') { const rs = await env.DB.prepare('SELECT email,name,role,active,created_at,last_login FROM users ORDER BY role,name').all(); return json({ users: rs.results, roles: ROLES.map(r => ({ id: r, n: ROLE_N[r] })) }); }
    const mu = p.match(/^\/api\/users\/(.+)$/); if (!mu) fail(404, 'Neznáma adresa');
    const email = normEmail(decodeURIComponent(mu[1])); if (!okEmail(email)) fail(400, 'Neplatný e-mail');
    if (m === 'PUT') {
      const b = await body(); if (!ROLES.includes(b.role)) fail(400, 'Neznáma rola');
      if (email === u.email && b.role !== 'admin') fail(400, 'Sám sebe rolu administrátora neodoberieš');
      await env.DB.prepare('INSERT INTO users (email,name,role,active,created_at) VALUES (?,?,?,?,?) ON CONFLICT(email) DO UPDATE SET name=excluded.name, role=excluded.role, active=excluded.active').bind(email, String(b.name || '').slice(0, 100), b.role, b.active === false ? 0 : 1, iso()).run();
      if (b.active === false) await env.DB.prepare('DELETE FROM sessions WHERE email=?').bind(email).run();
      if (b.invite) await sendMail(env, email, 'Pozvánka do aplikácie TECTUM NOVUM', `<div style="font-family:Segoe UI,Arial,sans-serif;font-size:15px;color:#222"><p>Dobrý deň${b.name ? ' ' + b.name : ''},</p><p>boli ste pridaný do aplikácie TECTUM NOVUM ako <b>${ROLE_N[b.role]}</b>.</p><p>Prihlásite sa na <a href="${env.APP_URL || 'https://app.lnstatik.sk'}">${env.APP_URL || 'app.lnstatik.sk'}</a> – zadajte svoj e-mail a kód, ktorý vám príde.</p></div>`);
      await audit(env, u.email, null, 'user_set', email + ' ' + b.role); return json({ ok: true });
    }
    if (m === 'DELETE') { if (email === u.email) fail(400, 'Sám seba nezmažeš'); await env.DB.prepare('DELETE FROM users WHERE email=?').bind(email).run(); await env.DB.prepare('DELETE FROM sessions WHERE email=?').bind(email).run(); await audit(env, u.email, null, 'user_del', email); return json({ ok: true }); }
  }
  if (p === '/api/audit' && u.role === 'admin') { const rs = await env.DB.prepare('SELECT * FROM audit ORDER BY id DESC LIMIT 300').all(); return json({ audit: rs.results }); }
  fail(404, 'Neznáma adresa');
}

// denná záloha databázy do OneDrive admina
async function backup(env) {
  if (!env.ADMIN_EMAIL || !env.MS_CLIENT_SECRET) return;
  const items = (await env.DB.prepare('SELECT * FROM items').all()).results, users = (await env.DB.prepare('SELECT email,name,role,active FROM users').all()).results;
  const path = `${env.BACKUP_DIR || 'Dokumenty/1-- LNStatik/4_LNStatik/Zaloha_TECTUM'}/tectum-${iso().slice(0, 10)}.json`;
  const r = await graph(env, `/users/${encodeURIComponent(env.ADMIN_EMAIL)}/drive/root:/${path.split('/').map(encodeURIComponent).join('/')}:/content`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ at: iso(), users, items }) });
  if (!r.ok) console.log('záloha zlyhala', r.status, await r.text());
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url), h = cors(req, env);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: h });
    try {
      if (url.pathname === '/api/health') return json({ ok: true, at: iso() }, 200, h);
      const r = await route(req, env, url); for (const [k, v] of Object.entries(h)) r.headers.set(k, v); return r;
    } catch (e) {
      const s = e instanceof HttpError ? e.status : 500; if (s === 500) console.log(e && e.stack || e);
      return json({ error: e instanceof HttpError ? e.message : 'Chyba servera' }, s, h);
    }
  },
  async scheduled(ev, env, ctx) { ctx.waitUntil(backup(env)); },
};
export { checkWrite, stampLog };
