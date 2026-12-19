// LNStatik – server pre TECTUM NOVUM (Cloudflare Worker + D1)
// Prihlásenie: kód z e-mailu (pozvaní používatelia) alebo Microsoft (admin).
// Dáta: záznamy v D1 rozdelené do priestorov 'tectum' (firma) a 'private' (len admin).
// Práva podľa roly sa kontrolujú tu na serveri, nie v appke.

// práva jednotlivých kont – admin ich nastavuje každému zvlášť; predvoľby len vyplnia zaškrtávacie polia
const PERMS = [
  ['cp.view', 'Cenové ponuky – vidieť'], ['cp.create', 'Cenové ponuky – zakladať'], ['cp.edit', 'Cenové ponuky – upravovať údaje'], ['cp.status', 'Cenové ponuky – meniť stav'],
  ['zk.view', 'Projekty – vidieť'], ['zk.create', 'Projekty – zakladať (z prijatej CP)'], ['zk.edit', 'Projekty – upravovať údaje, karty, zástupcu'],
  ['zk.phase', 'Projekty – posúvať fázy'], ['zk.done', 'Projekty – odškrtávať výstupy fáz'], ['log.write', 'Časová os – pridávať záznamy'],
  ['calc.view', 'Výpočty – vidieť PDF'], ['calc.edit', 'Výpočty – zakladať a upravovať'], ['files.view', 'Súbory – vidieť a sťahovať'], ['files.upload', 'Súbory – nahrávať'],
  ['wf.design', 'Návrh a odsúhlasenie – preberať a odovzdávať (projektant)'], ['del', 'Mazať CP a projekty'],
  ['vyr.view', 'Výroba – vidieť plán výroby'], ['vyr.edit', 'Výroba – plánovať (presúvať, pridávať, odškrtávať)'],
  ['skl.view', 'Sklad – vidieť materiál, zásoby a výpisy projektov'], ['skl.edit', 'Sklad – príjem, výdaj, odpis, inventúra, výpisy'], ['skl.cat', 'Sklad – upravovať katalóg materiálu'],
  ['news.write', 'Úvod – písať aktuality na výveske'], ['abs.mng', 'Tím – schvaľovať dovolenky a spravovať neprítomnosti'], ['kh.edit', 'Pomôcky a Wiki – upravovať'],
];
const PRESET = {
  admin: PERMS.map(p => p[0]),
  zakladatel: ['cp.view', 'zk.view', 'log.write', 'calc.view', 'files.view', 'news.write'],
  obchodnik: ['cp.view', 'cp.create', 'cp.edit', 'cp.status', 'zk.view', 'zk.create', 'log.write', 'calc.view', 'files.view', 'files.upload'],
  hlavny: PERMS.map(p => p[0]).filter(k => k !== 'del'),
  projektant: ['cp.view', 'cp.create', 'cp.edit', 'cp.status', 'zk.view', 'zk.create', 'zk.edit', 'zk.phase', 'zk.done', 'log.write', 'calc.view', 'calc.edit', 'files.view', 'files.upload', 'kh.edit', 'wf.design'],
  vyroba: ['zk.view', 'zk.done', 'log.write', 'calc.view', 'files.view', 'files.upload', 'vyr.view', 'vyr.edit', 'skl.view', 'skl.edit'],
  sklad: ['zk.view', 'zk.done', 'log.write', 'files.view', 'vyr.view', 'skl.view', 'skl.edit', 'skl.cat'],
};
const ROLE_N = { admin: 'Administrátor', zakladatel: 'Zakladateľ', hlavny: 'Hlavný projektant', projektant: 'Projektant', obchodnik: 'Obchodník', vyroba: 'Šéf výroby', sklad: 'Skladník', vlastne: 'Vlastné práva' };
// roly sú v databáze (admin si ich upravuje); prvé spustenie ich naplní z predvolieb vyššie
async function roles(env) {
  if (roles.c && roles.at > Date.now() - 5000) return roles.c;
  let rs = (await env.DB.prepare('SELECT key,name,perms,sort FROM roles ORDER BY sort, name').all()).results;
  if (!rs.some(r => r.key !== 'majitel')) { let k = 0; for (const [key, n] of Object.entries(ROLE_N)) { if (key === 'admin' || key === 'vlastne') continue; await env.DB.prepare('INSERT OR IGNORE INTO roles (key,name,perms,sort) VALUES (?,?,?,?)').bind(key, n, JSON.stringify(PRESET[key] || []), ++k).run(); }
    rs = (await env.DB.prepare('SELECT key,name,perms,sort FROM roles ORDER BY sort, name').all()).results; }
  const names = { admin: ROLE_N.admin }, presets = { admin: PRESET.admin }; rs.forEach(r => { names[r.key] = r.name; presets[r.key] = JSON.parse(r.perms || '[]'); }); names.vlastne = ROLE_N.vlastne;
  roles.c = { names, presets, list: rs }; roles.at = Date.now(); return roles.c;
}
const roleName = (R, k) => R.names[k] || ROLE_N[k] || k;
const SESSION_DAYS = 30, MAX_FAIL = 5, LOCK_MIN = 15;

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
  return allow.includes(o) ? { 'Access-Control-Allow-Origin': o, 'Access-Control-Allow-Headers': 'Authorization, Content-Type, X-View-As, X-Up, X-Sig, X-Size, X-Off', 'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS', 'Access-Control-Max-Age': '86400', 'Vary': 'Origin' } : { 'Vary': 'Origin' };
}
const json = (data, status = 200, h = {}) => new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...h } });

async function rate(env, key, max, windowSec) {
  const t = now(); const r = await env.DB.prepare('SELECT n, reset_at FROM rate WHERE k=?').bind(key).first();
  if (!r || r.reset_at < t) { await env.DB.prepare('INSERT OR REPLACE INTO rate (k,n,reset_at) VALUES (?,1,?)').bind(key, t + windowSec * 1000).run(); return; }
  if (r.n >= max) fail(429, 'Príliš veľa pokusov. Skús to o chvíľu.');
  await env.DB.prepare('UPDATE rate SET n=n+1 WHERE k=?').bind(key).run();
}
async function audit(env, email, item, action, detail) {
  await env.DB.prepare('INSERT INTO audit (at,login,item,action,detail) VALUES (?,?,?,?,?)').bind(iso(), email, item || null, action, detail ? String(detail).slice(0, 500) : null).run();
}

// ---------- Microsoft Graph (app-only) – len úložisko súborov a záloha ----------
let gTok = null;
async function graphToken(env) {
  if (gTok && gTok.exp > now() + 60000) return gTok.t;
  if (!env.MS_CLIENT_SECRET) fail(500, 'Server nemá nastavený prístup k OneDrive');
  const r = await fetch(`https://login.microsoftonline.com/${env.MS_TENANT_ID}/oauth2/v2.0/token`, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: env.MS_CLIENT_ID, client_secret: env.MS_CLIENT_SECRET, scope: 'https://graph.microsoft.com/.default', grant_type: 'client_credentials' }) });
  const j = await r.json(); if (!r.ok) fail(500, 'OneDrive: ' + (j.error_description || j.error || r.status));
  gTok = { t: j.access_token, exp: now() + j.expires_in * 1000 }; return gTok.t;
}
async function graph(env, path, opt = {}) { const t = await graphToken(env); return fetch('https://graph.microsoft.com/v1.0' + path, { ...opt, headers: { Authorization: 'Bearer ' + t, ...(opt.headers || {}) } }); }

// ---------- PIN: PBKDF2 na overenie, AES-GCM aby ho admin mohol zobraziť ----------
async function pinHash(pin, salt) {
  const k = await crypto.subtle.importKey('raw', enc.encode(pin), 'PBKDF2', false, ['deriveBits']);
  const b = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(salt), iterations: 100000 }, k, 256);
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}
async function aesKey(env) { if (!env.PIN_KEY) return null; const raw = await crypto.subtle.digest('SHA-256', enc.encode(env.PIN_KEY)); return crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt', 'decrypt']); }
async function pinEnc(env, pin) { const k = await aesKey(env); if (!k) return null; const iv = crypto.getRandomValues(new Uint8Array(12)); const c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, enc.encode(pin))); return btoa(String.fromCharCode(...iv, ...c)); }
async function pinDec(env, s) { try { const k = await aesKey(env); if (!k || !s) return null; const b = Uint8Array.from(atob(s), c => c.charCodeAt(0)); return new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, k, b.slice(12))); } catch { return null; } }
async function setPin(env, login, pin, mustChange) {
  const salt = rnd(16); await env.DB.prepare('UPDATE users SET pin_hash=?, pin_salt=?, pin_enc=?, must_change=?, failed=0, locked_until=0 WHERE login=?').bind(await pinHash(pin, salt), salt, await pinEnc(env, pin), mustChange ? 1 : 0, login).run();
}
const okPin = p => typeof p === 'string' && p.length >= 4 && p.length <= 64;
const okPw = p => typeof p === 'string' && p.length >= 6 && p.length <= 64 && /[a-z]/.test(p) && /[A-Z]/.test(p) && /\d/.test(p);
const PW_MSG = 'Heslo musí mať aspoň 6 znakov a obsahovať malé písmeno, veľké písmeno a číslo';
const cleanContact = b => ({ about: String(b.about || '').trim().slice(0, 600) || null, phone: String(b.phone || '').replace(/[^\d+ ()\/-]/g, '').trim().slice(0, 30) || null, email: (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(b.email || '').trim()) ? String(b.email).trim().slice(0, 120) : null) });
const okLogin = l => /^[a-z]{1,6}$/.test(l);
const deacc = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const okUser = n => /^[a-z]\.[a-z][a-z-]{0,40}\d?$/.test(n);
const mkUser = name => { const w = deacc(name).replace(/[^a-z\s-]/g, ' ').split(/\s+/).filter(x => x && !/^(bc|ing|mgr|phd|ing\.)$/.test(x)); if (w.length < 2) return null; return w[0][0] + '.' + w[w.length - 1]; };

// ---------- relácie ----------
async function newSession(env, login, ua) {
  const t = rnd(32); await env.DB.prepare('INSERT INTO sessions (token_hash,login,expires_at,created_at,ua) VALUES (?,?,?,?,?)').bind(await sha(t), login, now() + SESSION_DAYS * 864e5, now(), String(ua || '').slice(0, 200)).run();
  await env.DB.prepare('UPDATE users SET last_login=? WHERE login=?').bind(iso(), login).run(); return t;
}
async function auth(req, env) {
  const t = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, ''); if (!t) fail(401, 'Prihlás sa');
  const s = await env.DB.prepare('SELECT s.login, s.expires_at, u.role, u.name, u.perms, u.active, u.must_change, u.photo, u.username, u.lang, u.market, u.phone, u.email, u.about FROM sessions s JOIN users u ON u.login=s.login WHERE s.token_hash=?').bind(await sha(t)).first();
  if (!s || s.expires_at < now() || !s.active) fail(401, 'Prihlásenie vypršalo');
  const th = await sha(t);
  // náhľad profilu: administrátor vidí aplikáciu presne ako iný používateľ – len na čítanie
  const va = String(req.headers.get('X-View-As') || '').toLowerCase();
  if (va && s.role === 'admin' && va !== s.login) {
    const v = await env.DB.prepare('SELECT login, role, name, perms, active, must_change, photo, username, lang, market, phone, email, about FROM users WHERE login=?').bind(va).first();
    if (!v) fail(404, 'Používateľ neexistuje');
    return { ...mkU(v, th), view: true, viewer: s.login };
  }
  return mkU(s, th);
}
function mkU(s, th) {
  const perms = new Set(s.role === 'admin' ? PRESET.admin : JSON.parse(s.perms || '[]'));
  return { login: s.login, role: s.role, name: s.name, photo: s.photo || null, username: s.username || null, phone: s.phone || '', email: s.email || '', about: s.about || '', lang: s.lang === 'hu' ? 'hu' : 'sk', market: s.role === 'admin' ? 'all' : (['sk', 'hu', 'all'].includes(s.market) ? s.market : 'sk'), perms, admin: s.role === 'admin', mustChange: !!s.must_change, th, can: k => s.role === 'admin' || perms.has(k) };
}

// ---------- práva na zápis ----------
const canSeeWs = (u, ws) => ws === 'tectum' || (ws === 'private' && u.admin);
const noBy = l => { if (!l || typeof l !== 'object') return l; const { by, byn, ...r } = l; return r; };
// ktorý údaj projektu vyžaduje ktoré právo
function needFor(typ, key) {
  if (key === 'log') return 'log.write';
  if (key === 'calcs') return 'calc.edit';
  if (typ === 'cp') return key === 'status' ? 'cp.status' : 'cp.edit';
  if (key === 'phase' || key === 'status') return 'zk.phase';
  if (key === 'done') return 'zk.done';
  return 'zk.edit';
}
function checkWrite(u, ws, kind, before, after, isDelete) {
  if (!canSeeWs(u, ws)) fail(403, 'Do tohto priestoru nemáš prístup');
  if (kind === 'pnote' || kind === 'pref') { if ((before && before.owner !== u.login) || (after && after.owner !== u.login)) fail(403, 'Osobné poznámky patria len autorovi'); return; }
  if (kind === 'newsc') { if (before && before.by !== u.login && !u.admin) fail(403, 'Komentár môže meniť len autor'); return; }
  if (kind === 'room') {   // konzultačná miestnosť – len členovia
    const mem = d => Array.isArray(d && d.mem) ? d.mem : [];
    if (before && !mem(before).includes(u.login)) fail(403, 'Nie si členom miestnosti');
    if (after && !mem(after).includes(u.login)) fail(403, 'Miestnosť musí mať teba medzi členmi');
    if (isDelete && before.by !== u.login) fail(403, 'Miestnosť môže zmazať len ten, kto ju založil');
    return;
  }
  if (kind === 'rmsg' || kind === 'rstk') {
    if (!checkWrite.mem || !checkWrite.mem.includes(u.login)) fail(403, 'Nie si členom miestnosti');
    if (kind === 'rmsg' && before && before.by !== u.login && !(isDelete && checkWrite.owner === u.login)) fail(403, 'Správu môže meniť len autor');
    return;
  }
  if (kind === 'abs') {   // tímový kalendár: každý svoje, správca všetko; dovolenku schvaľuje správca
    if (u.admin || u.can('abs.mng')) return;
    const own = d => d && (d.who === u.login || (!d.who && d.by === u.login));
    if (before && !own(before)) fail(403, 'Môžeš meniť len svoje záznamy');
    if (after && !own(after)) fail(403, 'Záznam môžeš zadať len za seba');
    if (after && after.st && after.st !== 'req') {
      const same = before && before.st === after.st && ['type', 'from', 'to', 'half', 'who'].every(k => JSON.stringify(before[k]) === JSON.stringify(after[k]));
      if (!same) fail(403, 'Dovolenku schvaľuje vedúci');
    }
    return;
  }
  if (u.admin) return;
  if (kind === 'news') { const own = before && before.by === u.login; if (!u.can('news.write') || (before && !own)) fail(403, 'Na úpravu nemáš oprávnenie'); return; }
  if (kind === 'vyr' || kind === 'vyrev') { if (!u.can('vyr.edit')) fail(403, 'Na plánovanie výroby nemáš oprávnenie'); return; }
  // sklad: katalóg (skat), pohyby (smov – len pridávať), výpisy projektov (pbom)
  if (kind === 'skat') { if (!u.can('skl.cat')) fail(403, 'Katalóg materiálu môže meniť len správca skladu'); return; }
  if (kind === 'smov') { if (!(u.can('skl.edit') || u.can('vyr.edit'))) fail(403, 'Na pohyby v sklade nemáš oprávnenie'); if (before || isDelete) fail(403, 'Pohyb v sklade sa nedá meniť ani mazať – urob opravný pohyb'); return; }
  if (kind === 'pbom') { if (!(u.can('skl.edit') || u.can('vyr.edit') || u.can('zk.edit') || u.can('wf.design'))) fail(403, 'Na výpis materiálu projektu nemáš oprávnenie'); return; }
  if (kind === 'objed') { if (!(u.can('cp.create') || u.can('cp.edit') || u.can('zk.edit'))) fail(403, 'Na úpravu nemáš oprávnenie'); if (before && !mkOk(u, before)) fail(403, 'Na túto časť nemáš prístup'); return; }
  if (kind === 'wiki' || kind === 'tahak') { if (!u.can('kh.edit')) fail(403, 'Na úpravu nemáš oprávnenie'); return; }
  if (isDelete) { if (!u.can('del')) fail(403, 'Na mazanie nemáš oprávnenie'); return; }
  if (kind === 'proj') {
    const typ = (after || before).typ === 'cp' ? 'cp' : 'zk';
    if (before && !mkOk(u, before)) fail(403, 'Na túto časť nemáš prístup');
    if (!u.can(typ + '.view')) fail(403, 'Na túto časť nemáš prístup');
    if (!before) { if (!u.can(typ + '.create')) fail(403, typ === 'cp' ? 'Na zakladanie CP nemáš oprávnenie' : 'Na zakladanie projektov nemáš oprávnenie'); return; }
    const keys = new Set([...Object.keys(before), ...Object.keys(after)]);
    for (const k of keys) {
      const a = k === 'log' ? (after.log || []).map(noBy) : after[k], b = k === 'log' ? (before.log || []).map(noBy) : before[k];
      if (JSON.stringify(a) === JSON.stringify(b)) continue;
      if (k === 'wf') { if (!u.can('wf.design') && !u.can('cp.status')) fail(403, 'Na túto zmenu nemáš oprávnenie'); continue; }
      const need = needFor(typ, k); if (!u.can(need)) fail(403, `Na túto zmenu nemáš oprávnenie (${(PERMS.find(p => p[0] === need) || [0, need])[1]})`);
    }
    // časová os: bez práva na úpravu projektu sa záznamy dajú len pridávať
    const bl = before.log || [], al = after.log || [];
    if (!u.can(typ + '.edit') && (al.length < bl.length || bl.some((l, i) => JSON.stringify(noBy(l)) !== JSON.stringify(noBy(al[i]))))) fail(403, 'Záznamy na časovej osi sa dajú len pridávať');
    return;
  }
  if (kind === 'settings' || kind === 'tsettings') fail(403, 'Šablóny môže meniť len administrátor');
  if (kind === 'client') { if (!u.can('cp.edit') && !u.can('zk.edit')) fail(403, 'Na úpravu nemáš oprávnenie'); return; }
  if (kind === 'cpstd') { if (!u.can('cp.edit') && !u.can('cp.create')) fail(403, 'Štandardné položky môže meniť obchodník alebo správca'); if (isDelete) fail(403, 'Zoznam štandardných položiek sa nedá zmazať'); return; }
  fail(403, 'Na úpravu nemáš oprávnenie');
}
async function roomMem(env, kind, d) { checkWrite.owner = ''; if (kind !== 'rmsg' && kind !== 'rstk') return null; const r = d && d.room ? await env.DB.prepare("SELECT data FROM items WHERE id=? AND kind='room' AND deleted=0").bind(String(d.room)).first() : null; try { const x = r ? JSON.parse(r.data) : {}; checkWrite.owner = x.by || ''; return x.mem || []; } catch (e) { return []; } }
function stampLog(u, before, after) {
  if (after && after.kind === 'newsc') { if (before) { after.by = before.by; after.byn = before.byn; after.at = before.at; after.nid = before.nid; if (before.pid) after.pid = before.pid; } else { after.by = u.login; after.byn = u.name || u.login; after.at = iso(); } return after; }
  if (after && ['room', 'rmsg', 'rstk'].includes(after.kind)) { if (before) { after.by = before.by; after.at = before.at; if (before.room) after.room = before.room; } else { after.by = u.login; after.at = iso(); } return after; }
  if (after && after.kind === 'abs') { if (before) { after.by = before.by; after.byn = before.byn; after.at = before.at; } else { after.by = u.login; after.byn = u.name || u.login; after.at = iso(); } if (after.st === 'ok' && (!before || before.st !== 'ok')) { after.okBy = u.name || u.login; after.okAt = iso(); } return after; }
  if (after && after.kind === 'news') { if (before) { after.by = before.by; after.byn = before.byn; after.at = before.at; after.upd = iso(); } else { after.by = u.login; after.byn = u.name || u.login; after.at = iso(); } return after; }
  if (!after || !Array.isArray(after.log)) return after;
  const old = new Map(((before && before.log) || []).map(l => [l.id, l]));
  after.log = after.log.map(l => old.has(l.id) ? { ...noBy(l), ...(old.get(l.id).by ? { by: old.get(l.id).by, byn: old.get(l.id).byn } : {}) } : { ...noBy(l), by: u.login, byn: u.name || u.login });
  return after;
}
// čo smie používateľ vidieť
const mkOf = d => (d && d.mk === 'hu') ? 'hu' : 'sk';
const mkOk = (u, d) => u.admin || u.market === 'all' || mkOf(d) === u.market;
function visible(u, kind, data, rooms) {
  if (kind === 'room') return !u.view && Array.isArray(data && data.mem) && data.mem.includes(u.login);
  if (kind === 'rmsg' || kind === 'rstk') { const m = rooms && rooms[data && data.room]; return !u.view && !!m && m.includes(u.login); }
  if (kind === 'pnote' || kind === 'pref') return !u.view && !!data && data.owner === u.login;   // osobný blog – nevidí ani admin
  if (u.admin || !data) return true;
  if (kind === 'objed') return mkOk(u, data);
  if (kind === 'skat' || kind === 'smov' || kind === 'pbom') return u.can('skl.view') || u.can('vyr.view') || u.can('zk.view');
  if (kind === 'vyr' || kind === 'vyrev') return u.can('vyr.view') && (kind === 'vyrev' || mkOk(u, data));
  if (kind !== 'proj') return true;
  return mkOk(u, data) && u.can(data.typ === 'cp' ? 'cp.view' : 'zk.view');
}
function strip(u, kind, data) {   // bez práva na výpočty nevidí výpočty
  if (u.admin || kind !== 'proj' || !data || u.can('calc.view')) return data;
  const { calcs, ...r } = data; return r;
}

// ---------- API ----------
async function route(req, env, url) {
  const p = url.pathname, m = req.method;
  const body = async () => { try { return await req.json(); } catch { fail(400, 'Neplatné údaje'); } };
  const ip = req.headers.get('CF-Connecting-IP') || 'x';

  // --- prihlásenie: iniciály + 4-miestny PIN, napr. ln1746
  if (p === '/api/auth/login' && m === 'POST') {
    const b = await body(); const typed = String(b.login || '').trim(); if (!typed) fail(400, 'Zadaj prihlasovacie heslo');
    await rate(env, 'ip:' + ip, 40, 3600);
    // 1) celé heslo (administrátor)
    // 12. 12. (pomalé prihlásenie): keď je heslo v poli Heslo (b.pin), meno sa ako celé heslo neskúša – každý pokus je PBKDF2 100 000× pre každý účet
    const pws = b.pin ? [] : (await env.DB.prepare('SELECT * FROM users WHERE pw_hash IS NOT NULL AND active=1').all()).results;
    for (const a of pws) {
      if (a.locked_until > now()) continue;
      if (await pinHash(typed, a.pw_salt) === a.pw_hash) { await env.DB.prepare('UPDATE users SET failed=0, locked_until=0 WHERE login=?').bind(a.login).run(); await audit(env, a.login, null, 'login', 'heslo');
        return json({ token: await newSession(env, a.login, req.headers.get('User-Agent')), mustChange: false }); }
    }
    // 2) iniciály + 4-miestny PIN
    let login, pin;
    if (b.pin) { const nm = deacc(typed).replace(/\s+/g, ''); pin = String(b.pin);
      const f = await env.DB.prepare('SELECT login FROM users WHERE username=? OR login=?').bind(nm, nm).first(); login = f ? f.login : (okLogin(nm) ? nm : 'x'); }
    else { const mm = typed.toLowerCase().replace(/\s+/g, '').match(/^([a-z]+)(\d+)$/); if (!mm) fail(401, 'Nesprávne prihlasovacie údaje'); login = mm[1]; pin = mm[2]; }
    if (!/^[a-z]{1,6}$/.test(login)) fail(401, 'Nesprávne prihlasovacie údaje');
    const u = await env.DB.prepare('SELECT * FROM users WHERE login=?').bind(login).first();
    if (!u || !u.active) { await sha(rnd(8)); fail(401, 'Nesprávne prihlasovacie údaje'); }
    if (u.locked_until > now()) fail(429, `Príliš veľa nesprávnych pokusov. Skús to o ${Math.ceil((u.locked_until - now()) / 60000)} min.`);
    // prvé prihlásenie (alebo po resete): čo zadá, bude jeho heslo – po potvrdení druhým zadaním
    if (b.pin && !u.pin_hash && !u.pw_hash) {
      if (!okPw(pin)) fail(400, PW_MSG);
      if (b.confirm === undefined) return json({ needConfirm: true });
      if (String(b.confirm) !== pin) fail(400, 'Heslá sa nezhodujú');
      await setPin(env, login, pin, false); await audit(env, login, null, 'pw_first');
      return json({ token: await newSession(env, login, req.headers.get('User-Agent')), mustChange: false });
    }
    const pwOk = u.pw_hash && b.pin && await pinHash(pin, u.pw_salt) === u.pw_hash;
    if (!pwOk && (!okPin(pin) || !u.pin_hash || await pinHash(pin, u.pin_salt) !== u.pin_hash)) {
      const f = u.failed + 1; await env.DB.prepare('UPDATE users SET failed=?, locked_until=? WHERE login=?').bind(f >= MAX_FAIL ? 0 : f, f >= MAX_FAIL ? now() + LOCK_MIN * 60e3 : 0, login).run();
      await audit(env, login, null, 'login_fail'); fail(401, f >= MAX_FAIL ? `Účet je na ${LOCK_MIN} minút zablokovaný` : 'Nesprávne prihlasovacie údaje');
    }
    await env.DB.prepare('UPDATE users SET failed=0, locked_until=0 WHERE login=?').bind(login).run();
    await audit(env, login, null, 'login');
    return json({ token: await newSession(env, login, req.headers.get('User-Agent')), mustChange: !!u.must_change });
  }

  const u = await auth(req, env);
  if (u.view && m !== 'GET') fail(403, 'Režim náhľadu – len na prezeranie, nič sa neuloží');
  if (u.view && p.startsWith('/api/chat')) return json(p === '/api/chat' ? { convs: [] } : { messages: [] });   // súkromné správy sa v náhľade nezobrazujú
  if (p === '/api/auth/logout' && m === 'POST') { await env.DB.prepare('DELETE FROM sessions WHERE token_hash=?').bind(u.th).run(); return json({ ok: true }); }
  // vlastný PIN (pri prvom prihlásení povinne)
  if (p === '/api/auth/pin' && m === 'POST') {
    const b = await body(); const pin = String(b.pin || ''); if (!okPw(pin)) fail(400, PW_MSG);
    await setPin(env, u.login, pin, false); await env.DB.prepare('DELETE FROM sessions WHERE login=? AND token_hash<>?').bind(u.login, u.th).run();
    await audit(env, u.login, null, 'pin_set'); return json({ ok: true });
  }
  // vlastné celé heslo (administrátor)
  if (p === '/api/auth/password' && m === 'POST') {
    if (!u.admin) fail(403, 'Len pre administrátora');
    const b = await body(); const pw = String(b.password || ''); if (pw.length < 8) fail(400, 'Heslo musí mať aspoň 8 znakov');
    const salt = rnd(16); await env.DB.prepare('UPDATE users SET pw_hash=?, pw_salt=? WHERE login=?').bind(await pinHash(pw, salt), salt, u.login).run();
    await env.DB.prepare('DELETE FROM sessions WHERE login=? AND token_hash<>?').bind(u.login, u.th).run(); await audit(env, u.login, null, 'password_set'); return json({ ok: true });
  }
  if (p === '/api/me') { const RL = await roles(env); return json({ login: u.login, username: u.username, lang: u.lang, market: u.market, phone: u.phone, email: u.email, about: u.about, name: u.name, photo: u.photo, role: u.role, roleName: roleName(RL, u.role), admin: u.admin, perms: [...u.perms], mustChange: u.mustChange, view: !!u.view, viewer: u.viewer || null, ws: u.admin ? ['tectum', 'private'] : ['tectum'], permList: PERMS }); }
  if (p === '/api/me/lang' && m === 'POST') { const b = await body(); await env.DB.prepare('UPDATE users SET lang=? WHERE login=?').bind(b.lang === 'hu' ? 'hu' : 'sk', u.login).run(); return json({ ok: true }); }
  if (u.mustChange) fail(403, 'Najprv si nastav vlastné heslo');
  if (p === '/api/me/contact' && m === 'POST') { const b = await body(); const c = cleanContact(b); await env.DB.prepare('UPDATE users SET phone=?, email=?, about=? WHERE login=?').bind(c.phone, c.email, c.about, u.login).run(); return json({ ok: true }); }
  // --- správy medzi kolegami (len v aplikácii; admin nečíta cudzie konverzácie)
  if (p === '/api/chat' && m === 'GET') {
    const rs = await env.DB.prepare(`SELECT CASE WHEN from_login=?1 THEN to_login ELSE from_login END AS other, MAX(id) AS last_id, SUM(CASE WHEN to_login=?1 AND read_at IS NULL THEN 1 ELSE 0 END) AS unread FROM messages WHERE from_login=?1 OR to_login=?1 GROUP BY other`).bind(u.login).all();
    const ids = rs.results.map(r => r.last_id); let last = {};
    if (ids.length) { const q = await env.DB.prepare(`SELECT id, at, from_login, text FROM messages WHERE id IN (${ids.map(() => '?').join(',')})`).bind(...ids).all(); q.results.forEach(x => last[x.id] = x); }
    return json({ convs: rs.results.map(r => ({ login: r.other, unread: r.unread || 0, last: last[r.last_id] ? { at: last[r.last_id].at, mine: last[r.last_id].from_login === u.login, text: String(last[r.last_id].text).slice(0, 120) } : null })) });
  }
  const mc = p.match(/^\/api\/chat\/([a-z]{1,6})(\/read)?$/);
  if (mc) {
    const other = mc[1]; const ou = await env.DB.prepare('SELECT login FROM users WHERE login=?').bind(other).first(); if (!ou) fail(404, 'Neznámy používateľ');
    if (mc[2] && m === 'POST') { await env.DB.prepare('UPDATE messages SET read_at=? WHERE to_login=? AND from_login=? AND read_at IS NULL').bind(iso(), u.login, other).run(); return json({ ok: true }); }
    if (!mc[2] && m === 'GET') { const after = Number(url.searchParams.get('after') || 0);
      const rs = await env.DB.prepare('SELECT id, at, from_login, to_login, text, read_at FROM messages WHERE ((from_login=?1 AND to_login=?2) OR (from_login=?2 AND to_login=?1)) AND id>?3 ORDER BY id DESC LIMIT 300').bind(u.login, other, after).all();
      return json({ messages: rs.results.reverse().map(x => ({ id: x.id, at: x.at, mine: x.from_login === u.login, text: x.text, read: !!x.read_at })) }); }
    if (!mc[2] && m === 'POST') { if (other === u.login) fail(400, 'Sám sebe správu nepošleš'); const b = await body(); const text = String(b.text || '').trim(); if (!text) fail(400, 'Prázdna správa'); await rate(env, 'chat:' + u.login, 300, 3600);
      const r = await env.DB.prepare('INSERT INTO messages (at, from_login, to_login, text) VALUES (?,?,?,?)').bind(iso(), u.login, other, text.slice(0, 4000)).run(); return json({ ok: true, id: r.meta.last_row_id }); }
  }
  if (p === '/api/people') { const rs = await env.DB.prepare('SELECT login,name,role,photo,phone,email,about,dept,team,lead,active,title,owner,since,sex,created_at FROM users WHERE active=1 OR listed=1 ORDER BY name').all(); const RL = await roles(env); return json({ people: rs.results.map(r => ({ ...r, roleName: roleName(RL, r.role) })) }); }
  // vlastná fotka
  if (p === '/api/me/photo' && m === 'POST') { const b = await body(); const ph = b.photo ? String(b.photo) : null; if (ph && (!/^data:image\/(jpeg|png|webp);base64,/.test(ph) || ph.length > 80000)) fail(400, 'Fotka musí byť malý obrázok'); await env.DB.prepare('UPDATE users SET photo=? WHERE login=?').bind(ph, u.login).run(); return json({ ok: true }); }

  // --- záznamy
  if (p === '/api/items' && m === 'GET') {
    const ws = url.searchParams.get('ws') || 'tectum', since = url.searchParams.get('since') || '';
    if (!canSeeWs(u, ws)) fail(403, 'Do tohto priestoru nemáš prístup');
    const rs = since ? await env.DB.prepare('SELECT id,kind,data,version,updated_at,updated_by,deleted FROM items WHERE ws=? AND updated_at>? ORDER BY updated_at').bind(ws, since).all()
      : await env.DB.prepare('SELECT id,kind,data,version,updated_at,updated_by,deleted FROM items WHERE ws=? AND deleted=0').bind(ws).all();
    const out = []; let rooms = null;
    if (rs.results.some(r => r.kind === 'rmsg' || r.kind === 'rstk')) { rooms = {}; (await env.DB.prepare("SELECT id,data FROM items WHERE kind='room' AND deleted=0").all()).results.forEach(x => { try { rooms[x.id] = JSON.parse(x.data).mem || []; } catch (e) {} }); }
    for (const r of rs.results) { const d = r.deleted ? null : JSON.parse(r.data); if (d && !visible(u, r.kind, d, rooms)) continue; out.push({ id: r.id, kind: r.kind, v: r.version, at: r.updated_at, by: r.updated_by, deleted: !!r.deleted, data: strip(u, r.kind, d) }); }
    return json({ now: iso(), items: out });
  }
  const mi = p.match(/^\/api\/items\/([\w-]{1,64})$/);
  if (mi && (m === 'PUT' || m === 'DELETE')) {
    const id = mi[1]; const cur = await env.DB.prepare('SELECT * FROM items WHERE id=?').bind(id).first();
    if (m === 'DELETE') {
      if (!cur || cur.deleted) return json({ ok: true });
      { const bd = JSON.parse(cur.data); if (cur.kind === 'proj' && !mkOk(u, bd)) fail(403, 'Na túto časť nemáš prístup'); checkWrite.mem = await roomMem(env, cur.kind, bd); checkWrite(u, cur.ws, cur.kind, bd, null, true); }
      await env.DB.prepare('UPDATE items SET deleted=1, version=version+1, updated_at=?, updated_by=? WHERE id=?').bind(iso(), u.login, id).run();
      await audit(env, u.login, id, 'delete', cur.kind); return json({ ok: true });
    }
    const b = await body(); let mv = null; if (cur && u.admin && ['tectum', 'private'].includes(b.ws) && b.ws !== cur.ws) mv = b.ws;
    const ws = mv || (cur ? cur.ws : (b.ws || 'tectum')), kind = cur ? cur.kind : String(b.kind || (b.data && b.data.kind) || '');
    if (!kind || typeof b.data !== 'object' || !b.data) fail(400, 'Chýbajú údaje');
    if (JSON.stringify(b.data).length > 900000) fail(413, 'Záznam je príliš veľký');
    const before = cur && !cur.deleted ? JSON.parse(cur.data) : null;
    if ((kind === 'pnote' || kind === 'pref') && cur && JSON.parse(cur.data).owner !== u.login) fail(403, 'Osobné poznámky patria len autorovi');
    if (cur && b.v != null && Number(b.v) !== cur.version) return json({ conflict: true, item: { id, v: cur.version, at: cur.updated_at, by: cur.updated_by, data: strip(u, cur.kind, before) } }, 409);
    // kto nevidí výpočty, nemôže ich ani prepísať – doplníme ich zo servera
    let next = b.data; if (before && kind === 'proj' && !u.admin && !u.can('calc.view') && before.calcs) next = { ...next, calcs: before.calcs };
    if ((kind === 'proj' || kind === 'objed') && !u.admin && u.market !== 'all') { next = { ...next }; if (!before) next.mk = u.market; else if ('mk' in before) next.mk = before.mk; else delete next.mk; }
    checkWrite.mem = await roomMem(env, kind, before || next); if (before && next && (kind === 'rmsg' || kind === 'rstk')) next = { ...next, room: before.room };
    checkWrite(u, ws, kind, before, next, false);
    const data = stampLog(u, before, next), at = iso();
    if (cur) await env.DB.prepare('UPDATE items SET data=?, ws=?, version=version+1, updated_at=?, updated_by=?, deleted=0 WHERE id=?').bind(JSON.stringify(data), ws, at, u.login, id).run();
    else await env.DB.prepare('INSERT INTO items (id,ws,kind,data,version,updated_at,updated_by) VALUES (?,?,?,?,1,?,?)').bind(id, ws, kind, JSON.stringify(data), at, u.login).run();
    await audit(env, u.login, id, cur ? 'update' : 'create', kind);
    return json({ ok: true, v: cur ? cur.version + 1 : 1, at, data: strip(u, kind, data) });
  }

  // --- súbory v OneDrive (cez server – používatelia nemusia mať konto Microsoft)
  if (p.startsWith('/api/fs/')) return fsRoute(req, env, url, u, body);
  if (p === '/api/vaz' || p.startsWith('/api/vaz/')) return vazRoute(req, env, url, u, body);
  // --- priamy prístup administrátora k jeho OneDrive (Excel výpočty, PDF, šablóny)
  if (p === '/api/graph' && m === 'POST') {
    if (!u.admin) fail(403, 'Len pre administrátora');
    const b = await body(); let path = String(b.path || ''); const me = `/users/${encodeURIComponent(env.BACKUP_USER)}`;
    if (!/^\/(me\/drive|\$batch)/.test(path)) fail(400, 'Nepovolená adresa');
    path = path.replace(/^\/me\//, me + '/');
    let bodyOut = b.body == null ? undefined : (typeof b.body === 'string' ? b.body : JSON.stringify(b.body));
    if (path === '/$batch' && bodyOut) bodyOut = bodyOut.replace(/"url":"\/me\//g, `"url":"${me}/`);
    const r = await graph(env, path, { method: b.method || 'GET', headers: { ...(b.headers || {}), ...(bodyOut ? { 'Content-Type': (b.headers && b.headers['Content-Type']) || 'application/json' } : {}) }, body: bodyOut });
    const h = { 'Content-Type': r.headers.get('Content-Type') || 'application/octet-stream', 'Cache-Control': 'no-store', 'X-Status': String(r.status) };
    return new Response(r.status === 204 || r.status === 202 && !r.body ? null : r.body, { status: r.status, headers: h });
  }
  // --- hlásenia (problémy, nápady) – píše každý, číta a vybavuje admin
  if (p === '/api/reports' && m === 'POST') {
    const b = await body(); const text = String(b.text || '').trim(); if (text.length < 3) fail(400, 'Napíš, čo sa stalo');
    await rate(env, 'rep:' + u.login, 30, 3600);
    const type = ['problem', 'napad', 'otazka'].includes(b.type) ? b.type : 'problem';
    const at = u.admin && b.at && !isNaN(Date.parse(b.at)) ? new Date(b.at).toISOString() : iso();
    const st = u.admin && ['nove', 'riesi_sa', 'hotove', 'zamietnute'].includes(b.status) ? b.status : 'nove';
    await env.DB.prepare('INSERT INTO reports (at,login,type,text,page,status) VALUES (?,?,?,?,?,?)').bind(at, u.login, type, text.slice(0, 5000), String(b.page || '').slice(0, 200), st).run();
    return json({ ok: true });
  }
  if (p === '/api/reports' && m === 'GET') {
    // pracovník vidí len svoje hlásenia, administrátor všetky
    const rs = u.admin ? await env.DB.prepare('SELECT r.*, u.name FROM reports r LEFT JOIN users u ON u.login=r.login ORDER BY r.at DESC, r.id DESC LIMIT 1000').all()
      : await env.DB.prepare('SELECT r.*, u.name FROM reports r LEFT JOIN users u ON u.login=r.login WHERE r.login=? ORDER BY r.at DESC, r.id DESC LIMIT 500').bind(u.login).all();
    return json({ reports: u.admin ? rs.results : rs.results.map(({ page, ...r }) => r) });
  }
  const mr = p.match(/^\/api\/reports\/(\d+)$/);
  if (mr && m === 'PUT') {
    if (!u.admin) fail(403, 'Len pre administrátora');
    const b = await body(); if (!['nove', 'riesi_sa', 'hotove', 'zamietnute'].includes(b.status)) fail(400, 'Neznámy stav');
    await env.DB.prepare('UPDATE reports SET status=?, note=?, updated_at=? WHERE id=?').bind(b.status, String(b.note || '').slice(0, 2000), iso(), Number(mr[1])).run(); return json({ ok: true });
  }

  // --- roly (len admin)
  if (p === '/api/roles' && m === 'GET') { if (!u.admin) fail(403, 'Len pre administrátora'); roles.c = null; const RL = await roles(env);
    const cnt = (await env.DB.prepare('SELECT role, COUNT(*) n FROM users GROUP BY role').all()).results.reduce((o, r) => (o[r.role] = r.n, o), {});
    return json({ perms: PERMS, roles: RL.list.map(r => ({ key: r.key, name: r.name, perms: JSON.parse(r.perms || '[]'), users: cnt[r.key] || 0 })), custom: cnt.vlastne || 0 }); }
  const mro = p.match(/^\/api\/roles\/([a-z0-9_]{1,30})$/);
  if (mro) { if (!u.admin) fail(403, 'Len pre administrátora'); const key = mro[1]; if (key === 'admin' || key === 'vlastne') fail(400, 'Túto rolu nemožno meniť');
    if (m === 'PUT') { const b = await body(); const name = String(b.name || '').trim().slice(0, 60); if (!name) fail(400, 'Zadaj názov roly');
      const perms = (Array.isArray(b.perms) ? b.perms : []).filter(k => PERMS.some(x => x[0] === k));
      const ex = await env.DB.prepare('SELECT key FROM roles WHERE key=?').bind(key).first();
      if (ex) await env.DB.prepare('UPDATE roles SET name=?, perms=? WHERE key=?').bind(name, JSON.stringify(perms), key).run();
      else { const mx = await env.DB.prepare('SELECT MAX(sort) m FROM roles').first(); await env.DB.prepare('INSERT INTO roles (key,name,perms,sort) VALUES (?,?,?,?)').bind(key, name, JSON.stringify(perms), (mx.m || 0) + 1).run(); }
      let n = 0; if (b.apply !== false) { const r = await env.DB.prepare('UPDATE users SET perms=? WHERE role=?').bind(JSON.stringify(perms), key).run(); n = r.meta.changes || 0; }
      roles.c = null; await audit(env, u.login, null, 'role_set', key + ' ' + perms.length); return json({ ok: true, updated: n }); }
    if (m === 'DELETE') { const b = await body().catch(() => ({})); const n = (await env.DB.prepare('SELECT COUNT(*) n FROM users WHERE role=?').bind(key).first()).n;
      if (n) { roles.c = null; const RL = await roles(env); const to = b && RL.names[b.to] && b.to !== key ? b.to : null; if (!to) fail(400, `Rolu má ${n} kont – vyber, akú rolu im dať`);
        await env.DB.prepare('UPDATE users SET role=?, perms=? WHERE role=?').bind(to, JSON.stringify(RL.presets[to] || []), key).run(); }
      await env.DB.prepare('DELETE FROM roles WHERE key=?').bind(key).run(); roles.c = null; await audit(env, u.login, null, 'role_del', key); return json({ ok: true }); }
  }
  // --- kontá (len admin)
  if (p.startsWith('/api/users')) {
    if (!u.admin) fail(403, 'Len pre administrátora');
    if (p === '/api/users' && m === 'GET') {
      const rs = await env.DB.prepare('SELECT login,username,lang,market,phone,email,about,dept,team,lead,listed,title,owner,since,sex,name,role,perms,pin_enc,pin_hash,pw_hash,must_change,active,locked_until,created_at,last_login,photo FROM users ORDER BY name').all();
      const users = []; for (const r of rs.results) users.push({ login: r.login, username: r.username || null, lang: r.lang === 'hu' ? 'hu' : 'sk', market: ['sk', 'hu', 'all'].includes(r.market) ? r.market : 'sk', phone: r.phone || '', email: r.email || '', about: r.about || '', dept: r.dept || '', team: r.team || '', lead: r.lead ? String(r.lead) : '', listed: !!r.listed, title: r.title || '', owner: !!r.owner, since: r.since || '', sex: r.sex || '', name: r.name, role: r.role, perms: JSON.parse(r.perms || '[]'), pin: await pinDec(env, r.pin_enc), nopw: !r.pin_hash && !r.pw_hash, mustChange: !!r.must_change, active: !!r.active, locked: r.locked_until > now(), created: r.created_at, lastLogin: r.last_login, photo: r.photo || null });
      const RL = await roles(env); return json({ users, perms: PERMS, presets: RL.presets, roles: RL.names });
    }
    const mu = p.match(/^\/api\/users\/([a-z]{1,6})$/); if (!mu) fail(404, 'Neznáma adresa');
    const login = mu[1];
    if (m === 'PUT') {
      const b = await body(); const RL = await roles(env); const role = RL.names[b.role] ? b.role : 'vlastne';
      if (login === u.login && role !== 'admin') fail(400, 'Sám sebe rolu administrátora neodoberieš');
      const perms = (Array.isArray(b.perms) ? b.perms : []).filter(k => PERMS.some(p => p[0] === k));
      // jedna kontrola + všetky zmeny naraz (D1 batch = jedna cesta na server)
      let un = null; if (b.username !== undefined) un = deacc(b.username || mkUser(b.name) || '').trim();
      const chk = (await env.DB.prepare('SELECT login, username FROM users WHERE login=? OR (username=? AND username IS NOT NULL)').bind(login, un || mkUser(b.name) || '-').all()).results;
      const ex = chk.find(r => r.login === login);
      if (!ex && un === null) un = deacc(mkUser(b.name) || '').trim();
      if (un !== null) { if (!okUser(un)) fail(400, 'Prihlasovacie meno: prvé písmeno mena, bodka a priezvisko, napr. j.novak'); if (chk.some(r => r.login !== login && r.username === un)) fail(400, `Prihlasovacie meno ${un} už má iné konto`); }
      let ph; if (b.photo !== undefined) { ph = b.photo ? String(b.photo) : null; if (ph && (!/^data:image\/(jpeg|png|webp);base64,/.test(ph) || ph.length > 80000)) fail(400, 'Fotka musí byť malý obrázok'); }
      if (b.pin && !okPin(String(b.pin))) fail(400, ex ? 'Heslo musí mať aspoň 4 znaky' : 'Zadaj dočasné heslo (aspoň 4 znaky)');
      const st = [], P = (q, ...a) => st.push(env.DB.prepare(q).bind(...a));
      if (!ex) { if (!okLogin(login)) fail(400, 'Iniciály: 1–6 písmen bez diakritiky'); if (!b.pin && b.listed) b.pin = rnd(8);
        P('INSERT INTO users (login,name,role,perms,active,created_at,since) VALUES (?,?,?,?,?,?,?)', login, String(b.name || '').slice(0, 100), role, JSON.stringify(perms), b.active === false ? 0 : 1, iso(), iso().slice(0, 10)); }
      else { P('UPDATE users SET name=?, role=?, perms=?, active=? WHERE login=?', String(b.name || '').slice(0, 100), role, JSON.stringify(perms), b.active === false ? 0 : 1, login);
        if (b.unlock) P('UPDATE users SET failed=0, locked_until=0 WHERE login=?', login);
        if (b.active === false || b.pin) P('DELETE FROM sessions WHERE login=? AND token_hash<>?', login, u.th); }
      if (un) P('UPDATE users SET username=? WHERE login=?', un, login);
      if (b.phone !== undefined || b.email !== undefined || b.about !== undefined) { const c = cleanContact(b); P('UPDATE users SET phone=?, email=?, about=? WHERE login=?', c.phone, c.email, c.about, login); }
      if (b.dept !== undefined) { const DK = ['vedenie', 'ekonomika', 'obchod', 'projekcia', 'it', 'vyroba', 'montaz']; const ls = v => (Array.isArray(v) ? v : String(v || '').split(',')).map(x => String(x).trim()).filter(x => DK.includes(x)); const d = ls(b.dept), ld = ls(b.lead).filter(x => d.includes(x));
        P('UPDATE users SET owner=? WHERE login=?', b.owner ? 1 : 0, login);
        P('UPDATE users SET dept=?, team=?, lead=?, listed=?, title=? WHERE login=?', d.join(',') || null, d.includes('montaz') ? (String(b.team || '').trim().slice(0, 60) || null) : null, ld.join(',') || null, b.listed ? 1 : 0, String(b.title || '').trim().slice(0, 80) || null, login); }
      if (b.since !== undefined || b.sex !== undefined) P('UPDATE users SET since=?, sex=? WHERE login=?', /^\d{4}-\d{2}-\d{2}$/.test(String(b.since || '')) ? b.since : null, ['m', 'f'].includes(b.sex) ? b.sex : null, login);
      if (b.market !== undefined) P('UPDATE users SET market=? WHERE login=?', ['sk', 'hu', 'all'].includes(b.market) ? b.market : 'sk', login);
      if (b.lang !== undefined) P('UPDATE users SET lang=? WHERE login=?', b.lang === 'hu' ? 'hu' : 'sk', login);
      if (b.photo !== undefined) P('UPDATE users SET photo=? WHERE login=?', ph, login);
      P('INSERT INTO audit (at, login, item, action, detail) VALUES (?,?,?,?,?)', iso(), u.login, null, ex ? 'user_set' : 'user_new', login + ' ' + role);
      await env.DB.batch(st);
      if (b.resetPw && ex && login !== u.login) { await env.DB.prepare('UPDATE users SET pin_hash=NULL, pin_salt=NULL, pin_enc=NULL, must_change=0, failed=0, locked_until=0 WHERE login=?').bind(login).run(); await env.DB.prepare('DELETE FROM sessions WHERE login=?').bind(login).run(); await audit(env, u.login, null, 'pw_reset', login); }
      else if (b.pin) await setPin(env, login, String(b.pin), !ex || (login !== u.login && b.mustChange !== false));
      return json({ ok: true });
    }
    if (m === 'DELETE') { if (login === u.login) fail(400, 'Sám seba nezmažeš'); await env.DB.prepare('DELETE FROM users WHERE login=?').bind(login).run(); await env.DB.prepare('DELETE FROM sessions WHERE login=?').bind(login).run(); await audit(env, u.login, null, 'user_del', login); return json({ ok: true }); }
  }
  if (p === '/api/audit' && u.admin) { const rs = await env.DB.prepare('SELECT * FROM audit ORDER BY id DESC LIMIT 300').all(); return json({ audit: rs.results }); }
  fail(404, 'Neznáma adresa');
}

// ---------- súbory ----------
const ROOT_DIR = env => env.DRIVE_ROOT || 'Dokumenty/1-- LNStatik';
const cleanPath = p => { const s = String(p || '').replace(/\\/g, '/').split('/').filter(x => x && x !== '.' ); if (s.some(x => x === '..')) fail(400, 'Neplatná cesta'); return s.join('/'); };
// ostatní smú len do priečinkov firemných projektov a CP, ktoré vidia; Excel súbory (vzorce) nikdy
const XL = /\.(xlsx|xlsm|xltx|xltm|xls|xlsb)$/i;
const LIT = '2_Design/TECTUM';
async function fsAllowed(env, u, path, write) {
  if (u.admin) return;
  if (!write && (path === LIT || path.startsWith(LIT + '/'))) return;
  if (!u.can(write ? 'files.upload' : 'files.view')) fail(403, write ? 'Na nahrávanie súborov nemáš oprávnenie' : 'Na prezeranie súborov nemáš oprávnenie');
  if (XL.test(path)) fail(403, 'Súbory Excel sú len pre administrátora – otvor PDF');
  const rs = (await env.DB.prepare("SELECT data FROM items WHERE ws='tectum' AND kind='proj' AND deleted=0").all()).results;
  const ok = rs.some(r => { const d = JSON.parse(r.data); if (!visible(u, 'proj', d)) return false; const f = cleanPath(d.folder || ''); return f && (path === f || path.startsWith(f + '/')); });
  if (!ok) fail(403, 'K tomuto priečinku nemáš prístup');
}
const encP = p => p.split('/').map(encodeURIComponent).join('/');
async function fsRoute(req, env, url, u, body) {
  const p = url.pathname, m = req.method, me = `/users/${encodeURIComponent(env.BACKUP_USER)}/drive`;
  const full = path => encP(ROOT_DIR(env) + (path ? '/' + path : ''));
  const path = cleanPath(url.searchParams.get('path'));
  const pick = it => ({ id: it.id, name: it.name, size: it.size, lastModifiedDateTime: it.lastModifiedDateTime, folder: it.folder ? {} : undefined, file: it.file ? { mimeType: it.file.mimeType } : undefined, ...(u.admin ? { webUrl: it.webUrl, webDavUrl: it.webDavUrl } : {}) });
  if (p === '/api/fs/list' && m === 'GET') { await fsAllowed(env, u, path, false);
    const r = await graph(env, `${me}/root:/${full(path)}:/children?$select=id,name,size,lastModifiedDateTime,folder,file,webUrl&$top=500`); if (r.status === 404) return json({ items: null }); if (!r.ok) fail(502, 'OneDrive ' + r.status);
    return json({ items: (await r.json()).value.filter(it => u.admin || !(it.file && XL.test(it.name))).map(pick) }); }
  // správca: hľadanie priečinkov v OneDrive (napr. 25ZK) – vracia cesty voči koreňu Tectumu
  if (p === '/api/fs/search' && m === 'GET') { if (!u.admin) fail(403, 'Len pre správcu');
    const q = String(url.searchParams.get('q') || '').replace(/'/g, "''").slice(0, 60); if (q.length < 2) fail(400, 'Zadaj hľadaný text');
    const out = []; let next = `${me}/root:/${full(path)}:/search(q='${encodeURIComponent(q)}')?$select=id,name,folder,parentReference,createdDateTime,lastModifiedDateTime&$top=200`; const R = ROOT_DIR(env);
    for (let k = 0; k < 8 && next; k++) { const r = await graph(env, next.replace('https://graph.microsoft.com/v1.0', '')); if (!r.ok) fail(502, 'OneDrive ' + r.status); const j = await r.json();
      for (const it of j.value || []) { if (!it.folder) continue; let pp = decodeURIComponent(String((it.parentReference || {}).path || '')); const i = pp.indexOf(':/'); pp = i >= 0 ? pp.slice(i + 2) : '';
        const rel = pp === R ? '' : pp.startsWith(R + '/') ? pp.slice(R.length + 1) : null; if (rel === null) continue; out.push({ name: it.name, path: (rel ? rel + '/' : '') + it.name, created: it.createdDateTime, modified: it.lastModifiedDateTime }); }
      next = j['@odata.nextLink'] || ''; }
    return json({ items: out }); }
  // správca: kópia súboru / priečinka do iného priečinka (OneDrive kopíruje na pozadí, originál ostáva)
  if (p === '/api/fs/copy' && m === 'POST') { if (!u.admin) fail(403, 'Len pre správcu'); const b = await body(); const from = cleanPath(b.from), to = cleanPath(b.toDir);
    const [a, d] = await Promise.all([graph(env, `${me}/root:/${full(from)}?$select=id,name`), graph(env, `${me}/root:/${full(to)}?$select=id,parentReference`)]); if (!a.ok || !d.ok) fail(404, 'Priečinok sa nenašiel');
    const A = await a.json(), D = await d.json();
    const r = await graph(env, `${me}/items/${A.id}/copy?@microsoft.graph.conflictBehavior=rename`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ parentReference: { driveId: (D.parentReference || {}).driveId, id: D.id }, name: b.name || A.name }) });
    if (!r.ok && r.status !== 202) fail(502, 'Kopírovanie zlyhalo (' + r.status + ')'); return json({ ok: true }); }
  if (p === '/api/fs/item' && m === 'GET') { await fsAllowed(env, u, path, false);
    const r = await graph(env, `${me}/root:/${full(path)}?$select=id,name,size,lastModifiedDateTime,folder,file,webUrl,webDavUrl`); if (r.status === 404) return json({ item: null }); if (!r.ok) fail(502, 'OneDrive ' + r.status);
    return json({ item: pick(await r.json()) }); }
  if (p === '/api/fs/mkdir' && m === 'POST') { await fsAllowed(env, u, path, true);
    let cur = ROOT_DIR(env); for (const nm of path.split('/')) { const r = await graph(env, `${me}/root:/${encP(cur)}:/children`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: nm, folder: {}, '@microsoft.graph.conflictBehavior': 'fail' }) }); if (!r.ok && r.status !== 409) fail(502, 'OneDrive ' + r.status); cur += '/' + nm; }
    const it = await graph(env, `${me}/root:/${encP(cur)}?$select=id,name,webUrl,webDavUrl`); return json({ item: it.ok ? pick(await it.json()) : null }); }
  if (p === '/api/fs/file' && m === 'GET') { await fsAllowed(env, u, path, false);
    const fmt = url.searchParams.get('format') === 'pdf' ? '?format=pdf' : '';
    const r = await graph(env, `${me}/root:/${full(path)}:/content${fmt}`); if (!r.ok) fail(r.status === 404 ? 404 : 502, r.status === 404 ? 'Súbor sa nenašiel' : 'OneDrive ' + r.status);
    const name = path.split('/').pop(); return new Response(r.body, { headers: { 'Content-Type': fmt ? 'application/pdf' : (r.headers.get('Content-Type') || 'application/octet-stream'), 'Content-Disposition': `inline; filename*=UTF-8''${encodeURIComponent(fmt ? name.replace(/\.[^.]+$/, '.pdf') : name)}`, 'Cache-Control': 'no-store' } }); }
  if (p === '/api/fs/file' && m === 'PUT') { await fsAllowed(env, u, path, true);
    const conflict = url.searchParams.get('conflict') === 'rename' ? 'rename' : 'replace'; const len = Number(req.headers.get('Content-Length') || 0);
    if (len <= 4 * 1024 * 1024) { const r = await graph(env, `${me}/root:/${full(path)}:/content?@microsoft.graph.conflictBehavior=${conflict}`, { method: 'PUT', headers: { 'Content-Type': req.headers.get('Content-Type') || 'application/octet-stream' }, body: await req.arrayBuffer() }); if (!r.ok) fail(502, 'Nahrávanie zlyhalo (' + r.status + ')'); await audit(env, u.login, null, 'upload', path); return json({ item: pick(await r.json()) }); }
    const s = await graph(env, `${me}/root:/${full(path)}:/createUploadSession`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ item: { '@microsoft.graph.conflictBehavior': conflict } }) }); if (!s.ok) fail(502, 'Nahrávanie zlyhalo (' + s.status + ')');
    const { uploadUrl } = await s.json(); let item = null;
    if (len && req.body) item = await streamUp(req.body, len, uploadUrl, fetch);   // po kúskoch – aj veľká kniha nezaberie pamäť
    else { const buf = new Uint8Array(await req.arrayBuffer()); const CH = 10 * 327680;
      for (let o = 0; o < buf.length; o += CH) { const part = buf.slice(o, o + CH); const r = await fetch(uploadUrl, { method: 'PUT', headers: { 'Content-Range': `bytes ${o}-${o + part.length - 1}/${buf.length}` }, body: part }); if (!r.ok) fail(502, 'Nahrávanie zlyhalo (' + r.status + ')'); if (r.status === 200 || r.status === 201) item = await r.json(); } }
    await audit(env, u.login, null, 'upload', path); return json({ item: item ? pick(item) : null }); }
  // veľký súbor (aj nad 100 MB): prehliadač ho pošle po ~10 MB kúskoch, server ich len podá do OneDrive
  if (p === '/api/fs/upload' && m === 'POST') { await fsAllowed(env, u, path, true); const b = await body(); const size = Number(b.size || 0); if (!(size > 0) || size > 4 * 1024 ** 3) fail(400, 'Neplatná veľkosť súboru');
    const conflict = url.searchParams.get('conflict') === 'rename' ? 'rename' : 'replace';
    const s = await graph(env, `${me}/root:/${full(path)}:/createUploadSession`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ item: { '@microsoft.graph.conflictBehavior': conflict } }) }); if (!s.ok) fail(502, 'Nahrávanie zlyhalo (' + s.status + ')');
    const { uploadUrl } = await s.json(); return json({ up: uploadUrl, sig: await upSig(env, uploadUrl, size, u.login) }); }
  if (p === '/api/fs/chunk' && m === 'PUT') { const up = req.headers.get('X-Up') || '', size = Number(req.headers.get('X-Size') || 0), off = Number(req.headers.get('X-Off') || 0);
    if (!up || req.headers.get('X-Sig') !== await upSig(env, up, size, u.login)) fail(403, 'Neplatné nahrávanie');
    const part = new Uint8Array(await req.arrayBuffer()); if (!part.length || part.length > 16 * 1024 * 1024 || off < 0 || off + part.length > size || (off + part.length < size && part.length % 327680)) fail(400, 'Neplatný kúsok súboru');
    const r = await fetch(up, { method: 'PUT', headers: { 'Content-Range': `bytes ${off}-${off + part.length - 1}/${size}` }, body: part });
    if (!r.ok) fail(502, 'Nahrávanie zlyhalo (' + r.status + ')');
    if (r.status === 200 || r.status === 201) { const it = await r.json(); await audit(env, u.login, null, 'upload', it.name || ''); return json({ done: true, item: pick(it) }); }
    return json({ done: false }); }
  if (p === '/api/fs/move' && m === 'POST') { const b = await body(); const from = cleanPath(b.from), to = cleanPath(b.toDir); await fsAllowed(env, u, from, true); await fsAllowed(env, u, to, true);
    const [a, d] = await Promise.all([graph(env, `${me}/root:/${full(from)}?$select=id`), graph(env, `${me}/root:/${full(to)}?$select=id`)]); if (!a.ok || !d.ok) fail(404, 'Priečinok sa nenašiel');
    const r = await graph(env, `${me}/items/${(await a.json()).id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ parentReference: { id: (await d.json()).id } }) }); if (!r.ok) fail(502, 'Presun zlyhal (' + r.status + ')'); return json({ ok: true }); }
  if (p === '/api/fs/rename' && m === 'POST') { const b = await body(); await fsAllowed(env, u, path, true); const r = await graph(env, `${me}/root:/${full(path)}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: String(b.name || '') }) }); if (!r.ok) fail(502, 'Premenovanie zlyhalo (' + r.status + ')'); return json({ item: pick(await r.json()) }); }
  if (p === '/api/fs/item' && m === 'DELETE') { if (!u.admin && !u.can('del')) fail(403, 'Na mazanie nemáš oprávnenie'); await fsAllowed(env, u, path, true); const it = await graph(env, `${me}/root:/${full(path)}?$select=id`); if (it.status === 404) return json({ ok: true });
    const r = await graph(env, `${me}/items/${(await it.json()).id}`, { method: 'DELETE' }); if (!r.ok && r.status !== 204) fail(502, 'Mazanie zlyhalo (' + r.status + ')'); await audit(env, u.login, null, 'fs_delete', path); return json({ ok: true }); }
  fail(404, 'Neznáma adresa');
}

export async function upSig(env, url, size, login) { const k = await crypto.subtle.importKey('raw', enc.encode('up|' + (env.PIN_KEY || env.MS_CLIENT_SECRET || 'x')), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', k, enc.encode(url + '|' + size + '|' + login)); return [...new Uint8Array(sig)].map(b => b.toString(16).padStart(2, '0')).join(''); }
// nahrávanie veľkého súboru do OneDrive po 3,2 MB kúskoch priamo z prichádzajúceho prúdu
export async function streamUp(body, len, uploadUrl, fetchFn) {
  const CH = 10 * 327680, rd = body.getReader(); const pend = []; let plen = 0, off = 0, item = null;
  const send = async final => {
    while (plen >= CH || (final && plen > 0)) {
      const n = Math.min(CH, plen), part = new Uint8Array(n); let k = 0;
      while (k < n) { const c = pend[0], take = Math.min(c.length, n - k); part.set(c.subarray(0, take), k); k += take; if (take === c.length) pend.shift(); else pend[0] = c.subarray(take); }
      plen -= n;
      const r = await fetchFn(uploadUrl, { method: 'PUT', headers: { 'Content-Range': `bytes ${off}-${off + n - 1}/${len}` }, body: part });
      if (!r.ok) { try { await fetchFn(uploadUrl, { method: 'DELETE' }); } catch (e) {} fail(502, 'Nahrávanie zlyhalo (' + r.status + ')'); }
      if (r.status === 200 || r.status === 201) item = await r.json();
      off += n;
    }
  };
  for (;;) { const { done, value } = await rd.read(); if (done) break; if (!value || !value.length) continue; pend.push(value); plen += value.length; if (off + plen > len) fail(400, 'Súbor je väčší, ako bolo ohlásené'); if (plen >= CH) await send(false); }
  await send(true);
  if (off !== len) { try { await fetchFn(uploadUrl, { method: 'DELETE' }); } catch (e) {} fail(400, 'Súbor neprišiel celý – skús ho nahrať znova'); }
  return item;
}

// ---------- LNS Väzník v Tectume: strecha z Pamiru zo zákazky v OneDrive + spoje v 3D ----------
// Rovnaké požiadavky ako lokálny server LNS Väzníka (start.py): find, file, sp_load, sp_save, kniznica, nastavenia, ping.
const VEXT = /\.(pmr|mxf|pdf|xlsx|dxf|dwg|json|ifc)$/i;
async function vazRoute(req, env, url, u, body) {
  const p = url.pathname, m = req.method, me = `/users/${encodeURIComponent(env.BACKUP_USER)}/drive`, ROOT = ROOT_DIR(env);
  const full = path => encP(ROOT + (path ? '/' + path : ''));
  const wide = u.admin || u.can('wf.design') || u.can('zk.edit') || u.can('skl.edit');   // smie hľadať aj v archíve zákaziek
  const item = async id => { const r = await env.DB.prepare('SELECT data FROM items WHERE id=? AND deleted=0').bind(id).first(); return r ? JSON.parse(r.data) : null; };
  const put = async (id, kind, data) => { const at = iso(); const ex = await env.DB.prepare('SELECT id FROM items WHERE id=?').bind(id).first();
    if (ex) await env.DB.prepare('UPDATE items SET data=?, version=version+1, updated_at=?, updated_by=?, deleted=0 WHERE id=?').bind(JSON.stringify(data), at, u.login, id).run();
    else await env.DB.prepare("INSERT INTO items (id,ws,kind,data,version,updated_at,updated_by) VALUES (?,'tectum',?,?,1,?,?)").bind(id, kind, JSON.stringify(data), at, u.login).run(); };
  if (p === '/api/vaz/ping') return json({ ok: true, app: 'LNSVAZNIK', started: 0 });
  if (p === '/api/vaz/nastavenia') return json({ roots: [{ path: 'OneDrive – projekty a archív Tectum', name: 'Tectum' }], tectum: true });
  // zoznam zákaziek + predpony pre samostatný Väzník (12. 12.): len to, čo potrebuje – nie celý priestor Tectumu
  if (p === '/api/vaz/zakazky' && m === 'GET') {
    if (!canSeeWs(u, 'tectum')) fail(403, 'Do tohto priestoru nemáš prístup');
    const rs = await env.DB.prepare("SELECT id,kind,data,version FROM items WHERE ws='tectum' AND deleted=0 AND (kind='proj' OR id='vazpfx')").all(); const L = []; let pfx = null, pfxv = null;
    for (const r of rs.results) { let d; try { d = JSON.parse(r.data); } catch (e) { continue; } if (r.id === 'vazpfx') { pfx = d; pfxv = r.version; continue; }
      if (!d || d.typ === 'cp' || !d.no || !visible(u, r.kind, d, null)) continue; L.push({ id: r.id, no: String(d.no), t: d.title || '', c: d.client || '', pl: d.place || '', st: d.status || '', d: String(d.created || '').slice(0, 10) }); }
    let recent = []; try { recent = (((await item('vazrecent')) || {}).list || []).map(x => String(x.no)); } catch (e) { /* nič */ }
    return json({ list: L, pfx, pfxv, recent });
  }
  if (p === '/api/vaz/kniznica') {
    if (m === 'GET') return json((await item('vaz-kniznica')) || {});
    if (!(u.admin || u.can('wf.design'))) fail(403, 'Databázu spojov môže meniť len projektant');
    const b = await body(); await put('vaz-kniznica', 'vazlib', b && typeof b === 'object' ? b : {}); return json({ ok: true });
  }
  // skladový katalóg a zásoby pre Väzník – prostriedky sa párujú s položkami skladu
  if (p === '/api/vaz/sklad') {
    if (m === 'GET') { const cat = (await item('skl-katalog')) || {}; const st = {};
      (await env.DB.prepare("SELECT data FROM items WHERE kind='smov' AND deleted=0").all()).results.forEach(r => { try { const x = JSON.parse(r.data), q = +x.q || 0; st[x.c] = (st[x.c] || 0) + (x.t === 'in' || x.t === 'ret' || x.t === 'inv' ? q : -q); } catch (e) {} });
      return json({ items: (cat.items || []).filter(x => x && x.cat !== 'rez').map(x => ({ c: x.c, n: x.n, xl: x.xl, hu: x.hu, cat: x.cat, u: x.u, sh: x.sh, d: x.d, ok: x.ok, k: x.k, sn: x.sn })), stock: st }); }
    if (m === 'POST') { if (!(u.admin || u.can('skl.cat') || u.can('wf.design'))) fail(403, 'Do katalógu skladu môže pridávať projektant alebo správca skladu');
      const b = await body(); const it = b && b.item; if (!it || !it.n || !['kov', 'spoj', 'kot', 'pod', 'dop'].includes(it.cat)) fail(400, 'Neúplná položka');
      const cat = (await item('skl-katalog')) || { kind: 'skat', items: [], sv: 2 }; const L = Array.isArray(cat.items) ? cat.items : []; const key = x => String(x || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
      const ex = L.find(x => key(x.n) === key(it.n) || key(x.xl) === key(it.n)); if (ex) return json({ ok: true, c: ex.c, existed: true });
      const pre = { kov: 'KV', spoj: 'SP', kot: 'KT', pod: 'PD', dop: 'DP' }[it.cat]; let n = 0; L.forEach(x => { const mm = String(x.c).match(new RegExp('^' + pre + '-(\\d+)$')); if (mm) n = Math.max(n, +mm[1]); });
      const c = pre + '-' + String(n + 1).padStart(3, '0'); L.push({ c, cat: it.cat, u: it.u || 'ks', n: String(it.n).slice(0, 120), hu: String(it.hu || '').slice(0, 120), sh: it.sh || '', d: it.d && typeof it.d === 'object' ? it.d : {}, min: 0, by: 'vaznik' });
      await put('skl-katalog', 'skat', { ...cat, kind: 'skat', items: L, upd: iso() }); return json({ ok: true, c }); }
  }
  if (p !== '/api/vaz' || m !== 'POST') fail(404, 'Neznáma požiadavka');
  if (!u.can('zk.view') && !u.can('skl.view') && !u.admin) fail(403, 'K zákazkám nemáš prístup');
  const b = await body(), op = b.op;
  if (op === 'sp_load' || op === 'sp_save') {
    const zk = String(b.zk || '').replace(/[^0-9A-Za-z_-]/g, '').toUpperCase(); if (zk.length < 4) fail(400, 'chýba zákazkové číslo');
    const id = 'vazsp-' + zk, cur = await env.DB.prepare('SELECT data, version, updated_by FROM items WHERE id=? AND deleted=0').bind(id).first();
    if (op === 'sp_load') { try { const rc = (await item('vazrecent')) || { list: [] }, L = (rc.list || []).filter(x => x && x.no !== zk); L.unshift({ no: zk, at: iso(), by: u.login }); await put('vazrecent', 'vazrec', { list: L.slice(0, 15) }); } catch (e) { /* zoznam naposledy otvorených nesmie zhodiť otvorenie */ }      /* 14. 12.: naposledy otvorené zákazky – aby ich videl aj telefón */
      return json({ ok: true, data: cur ? JSON.parse(cur.data) : null, rev: cur ? cur.version : 0 }); }
    if (!wide) fail(403, 'Na úpravu spojov nemáš oprávnenie');
    // ochrana údajov: uloženie len nad verziou, ktorú klient načítal; predchádzajúca verzia ide do histórie (posledných 60)
    if (b.rev != null && cur && +b.rev !== cur.version) fail(409, 'Spoje tejto zákazky medzitým zmenil ' + (cur.updated_by || 'iný používateľ') + ' – otvor zákazku znova, tvoje zmeny sa neprepíšu.');
    const d = b.data && typeof b.data === 'object' ? b.data : {}; if (!Array.isArray(d.list)) fail(400, 'Neplatné údaje spojov');
    if (cur) { const old = JSON.parse(cur.data); if ((old.list || []).length > 5 && d.list.length === 0 && !b.force) fail(409, 'Uloženie by zmazalo všetky spoje zákazky – preto som ho zastavil.'); }
    d.kind = 'vazsp'; d.zk = zk; d.at = iso(); d.by = u.login;
    if (JSON.stringify(d).length > 900000) fail(413, 'Spoje zákazky sú príliš veľké');
    if (cur) { const at = iso(), hid = 'vazsph-' + zk + '-' + String(cur.version).padStart(6, '0');
      await env.DB.prepare("INSERT OR REPLACE INTO items (id,ws,kind,data,version,updated_at,updated_by,deleted) VALUES (?,'vazhist','vazsph',?,1,?,?,0)").bind(hid, cur.data, at, cur.updated_by || u.login).run();
      await env.DB.prepare("DELETE FROM items WHERE kind='vazsph' AND id LIKE ? AND id NOT IN (SELECT id FROM items WHERE kind='vazsph' AND id LIKE ? ORDER BY id DESC LIMIT 60)").bind('vazsph-' + zk + '-%', 'vazsph-' + zk + '-%').run(); }
    await put(id, 'vazsp', d); return json({ ok: true, rev: cur ? cur.version + 1 : 1 });
  }
  // 19. 12.: typy prvkov appky premenených z importu (väzníky – tvar ako z Pamiru), gzip v base64; ukladá sa pri premene, bez histórie
  if (op === 'vt_load' || op === 'vt_save') {
    const zk = String(b.zk || '').replace(/[^0-9A-Za-z_-]/g, '').toUpperCase(); if (zk.length < 4) fail(400, 'chýba zákazkové číslo');
    const id = 'vazvt-' + zk; if (op === 'vt_load') { const cur = await item(id); return json({ ok: true, data: cur ? cur.z || null : null }); }
    if (!wide) fail(403, 'Na úpravu prvkov nemáš oprávnenie');
    const z = String(b.z || ''); if (z.length < 20 || z.length > 1800000) fail(413, 'Typy prvkov sú príliš veľké');
    await put(id, 'vazvt', { kind: 'vazvt', zk, z, at: iso(), by: u.login }); return json({ ok: true });
  }
  if (op === 'sp_hist') {
    const zk = String(b.zk || '').replace(/[^0-9A-Za-z_-]/g, '').toUpperCase();
    const rs = (await env.DB.prepare("SELECT id, data, updated_at, updated_by FROM items WHERE kind='vazsph' AND id LIKE ? ORDER BY id DESC LIMIT 60").bind('vazsph-' + zk + '-%').all()).results;
    if (b.id) { const r = rs.find(x => x.id === b.id); if (!r) fail(404, 'Verzia sa nenašla'); return json({ ok: true, data: JSON.parse(r.data) }); }
    return json({ ok: true, list: rs.map(r => { const d = JSON.parse(r.data); return { id: r.id, at: d.at || r.updated_at, by: d.by || r.updated_by, n: (d.list || []).length }; }) });
  }
  // uložená kópia modelu strechy (JSON, gzip) v priečinku zákazky: 05_Statika/Tectum/model.json.gz + história
  if (op === 'model_get' || op === 'model_put') {
    const dir = cleanPath(b.dir); if (!dir) fail(400, 'chýba priečinok zákazky'); const base = dir + '/05_Statika/Tectum';
    if (!wide) await fsAllowed(env, u, dir, op === 'model_put');
    if (op === 'model_get') { const r = await graph(env, `${me}/root:/${full(base + '/model.json.gz')}:/content`); if (r.status === 404) return json({ ok: true, none: true }); if (!r.ok) fail(502, 'Kópiu modelu sa nepodarilo načítať');
      return new Response(r.body, { headers: { 'Content-Type': 'application/octet-stream', 'Cache-Control': 'no-store' } }); }
    if (!wide) fail(403, 'Na uloženie modelu nemáš oprávnenie');
    const bin = Uint8Array.from(atob(String(b.data || '')), c => c.charCodeAt(0)); if (bin.length < 20 || bin.length > 30 * 1024 * 1024) fail(400, 'Neplatná kópia modelu');
    const put = async name => { const r = await graph(env, `${me}/root:/${full(base + '/' + name)}:/content`, { method: 'PUT', headers: { 'Content-Type': 'application/octet-stream' }, body: bin }); if (!r.ok) fail(502, 'Kópiu modelu sa nepodarilo uložiť (' + r.status + ')'); };
    // história s LIMITOM (VELKOST.md, používateľ 30. 11.: „nech to nezaberie celý disk“) – OneDrive sa synchronizuje na disk:
    // nová kópia do histórie len keď sa podklady zmenili (b.same = rovnaký odtlačok), drží sa max. HIST_MAX najnovších, staršie sa zmažú
    const HIST_MAX = 10; await put('model.json.gz');
    if (!b.same) { await put('historia/model-' + iso().replace(/[:.]/g, '-') + '.json.gz');
      try { const lr = await graph(env, `${me}/root:/${full(base + '/historia')}:/children?$select=id,name&$top=500`); if (lr.ok) { const items = ((await lr.json()).value || []).filter(x => /^model-.*\.json\.gz$/.test(x.name)).sort((x, y) => y.name.localeCompare(x.name));
        for (const x of items.slice(HIST_MAX, HIST_MAX + 20)) await graph(env, `${me}/items/${x.id}`, { method: 'DELETE' });      /* max. 20 na jedno uloženie (limit požiadaviek Workera, rýchle načítanie) – zvyšok pri ďalších */ } } catch (e) { /* upratanie histórie nesmie zhodiť uloženie */ } }
    return json({ ok: true });
  }
  // 14. 12. používateľ („na telefóne nenašlo tie isté zákazky ako na PC“): zákazky otvárané na PC z vlastného priečinka – kópia podkladov (.ifc, .dxf, .json) do OneDrive 1_Projekty/Vyvoj/<zákazka>, aby ich otvoril aj telefón
  if (op === 'dev_put') {
    if (!wide) fail(403, 'Podklady môže nahrať len projektant');
    const zk = String(b.zk || '').replace(/[^0-9A-Za-z_-]/g, '').toUpperCase(), rel = cleanPath(b.rel); if (zk.length < 4 || !rel || !VEXT.test(rel) || rel.split('/').some(x => x === '..')) fail(400, 'Neplatný súbor');
    const bin = Uint8Array.from(atob(String(b.data || '')), c => c.charCodeAt(0)); if (bin.length < 10 || bin.length > 40 * 1024 * 1024) fail(400, 'Neplatná veľkosť súboru');
    const r = await graph(env, `${me}/root:/${full('1_Projekty/Vyvoj/' + zk + '/' + rel)}:/content`, { method: 'PUT', headers: { 'Content-Type': 'application/octet-stream' }, body: bin }); if (!r.ok) fail(502, 'Súbor sa nepodarilo uložiť (' + r.status + ')');
    return json({ ok: true });
  }
  if (op === 'file') {
    const path = cleanPath(b.p); if (!VEXT.test(path)) fail(400, 'Nepodporovaný súbor');
    if (!wide) await fsAllowed(env, u, path, false);
    const iid = String(b.id || '').replace(/[^0-9A-Za-z!_-]/g, '');      /* súbor podľa ID zo zoznamu „find“ (cesta ostáva na kontrolu oprávnenia) */
    let r = iid ? await graph(env, `${me}/items/${iid}/content`) : null; if (!r || !r.ok) r = await graph(env, `${me}/root:/${full(path)}:/content`); if (!r.ok) fail(r.status === 404 ? 404 : 502, 'Súbor sa nepodarilo načítať');
    return new Response(r.body, { headers: { 'Content-Type': 'application/octet-stream', 'Cache-Control': 'no-store' } });
  }
  if (op !== 'find') fail(400, 'neznáma požiadavka');
  const zk = String(b.zk || '').replace(/\s+/g, '').toUpperCase(); if (zk.length < 4) fail(400, 'zadaj zákazkové číslo (napr. 25ZK004)');
  // 1) zákazka v Tectume a jej priečinok
  let dir = '', dirId = '';      /* dirId: priečinok podľa ID (4. 12.: cesty s nezvyčajnými znakmi v mene – napr. z Macu – sa podľa cesty nenačítali) */
  const rs = (await env.DB.prepare("SELECT data FROM items WHERE kind='proj' AND deleted=0").all()).results;
  for (const r of rs) { const d = JSON.parse(r.data); if (String(d.no || '').toUpperCase() === zk && d.folder && visible(u, 'proj', d)) { dir = cleanPath(d.folder); break; } }
  // 2) inak hľadanie v OneDrive (aj archív starších zákaziek)
  if (!dir) {
    if (!wide) return json({ ok: false, why: 'none', msg: 'Zákazka ' + zk + ' nemá v Tectume priradený priečinok.' });
    // 2a) priamo v priečinku zákaziek (4. 12.: vyhľadávanie OneDrive často nenašlo nové zákazky – index sa aktualizuje oneskorene)
    const rxz = new RegExp('^' + zk.replace(/[^0-9A-Z]/g, '') + '([^0-9]|$)', 'i');
    for (const kd of ['1_Projekty/Vyvoj', '1_Projekty/Zákazky']) {      /* Vyvoj = kópie podkladov zo PC (14. 12.) – majú prednosť */ let next = `${me}/root:/${full(kd)}:/children?$select=id,name,folder&$top=999`;
      while (next && !dir) { const r = await graph(env, next.replace('https://graph.microsoft.com/v1.0', '')); if (!r.ok) break; const j = await r.json();
        const hit = (j.value || []).find(x => x.folder && rxz.test(x.name)); if (hit) { dir = kd + '/' + hit.name; dirId = hit.id; } next = j['@odata.nextLink'] || ''; }
      if (dir) break; }
  }
  // 2b) inak hľadanie v celom OneDrive (aj archív starších zákaziek)
  if (!dir) {
    const sr = await graph(env, `${me}/root:/${full('')}:/search(q='${encodeURIComponent(zk)}')?$select=id,name,folder,parentReference&$top=200`);
    if (sr.ok) { const j = await sr.json(); const rx = new RegExp('(^|[^0-9])' + zk.replace(/[^0-9A-Z]/g, '') + '([^0-9]|$)', 'i');
      const pre = '/drive/root:/' + ROOT + '/';
      const C = (j.value || []).filter(x => x.folder && rx.test(x.name)).map(x => { let pp = decodeURIComponent(String((x.parentReference || {}).path || '')); const i = pp.indexOf(':/'); pp = i >= 0 ? pp.slice(i + 2) : pp; const rel = pp.startsWith(ROOT) ? pp.slice(ROOT.length).replace(/^\/+/, '') : null; return rel == null ? null : { path: (rel ? rel + '/' : '') + x.name, n: x.name, id: x.id }; }).filter(Boolean);
      C.sort((a, c) => (c.n.toUpperCase().startsWith(zk) - a.n.toUpperCase().startsWith(zk)) || a.path.length - c.path.length);
      if (C.length) { dir = C[0].path; dirId = C[0].id || ''; } void pre; }
  }
  if (!dir) return json({ ok: false, why: 'none', msg: 'Zákazka ' + zk + ' sa v OneDrive nenašla.' });
  // 3) súbory do hĺbky 4
  const files = [], Q = [[dir, '', 0, dirId]]; let calls = 0;
  while (Q.length && calls < 80 && files.length < 600) {
    const [path, rel, dep, qid] = Q.shift(); calls++;
    let next = (qid ? `${me}/items/${qid}` : `${me}/root:/${full(path)}:`) + '/children?$select=id,name,size,lastModifiedDateTime,folder,file&$top=999';
    while (next) { const r = await graph(env, next.replace('https://graph.microsoft.com/v1.0', '')); if (!r.ok) break; const j = await r.json();
      for (const x of j.value || []) { if (x.name.startsWith('.') || x.name.startsWith('~')) continue; const xr = rel ? rel + '/' + x.name : x.name;
        if (x.folder) { if (dep < 3) Q.push([path + '/' + x.name, xr, dep + 1, x.id]); }
        else if (VEXT.test(x.name)) files.push({ p: path + '/' + x.name, id: x.id, rel: xr, s: x.size || 0, t: Math.floor(Date.parse(x.lastModifiedDateTime || 0) / 1000) }); }
      next = j['@odata.nextLink'] || null; }
  }
  // 4) export Pamiru (JSON) zo spoločného priečinka 1_Projekty/JSON – 4. 12.: hrúbky prvkov P a G (prierez z TIMBER_TABLE)
  if (wide) { try { const rxj = new RegExp('^' + zk.replace(/[^0-9A-Z]/g, '') + '([^0-9][^/]*)?\\.json$', 'i'); let next = `${me}/root:/${full('1_Projekty/JSON')}:/children?$select=id,name,size,lastModifiedDateTime,file&$top=999`;
    while (next) { const r = await graph(env, next.replace('https://graph.microsoft.com/v1.0', '')); if (!r.ok) break; const j = await r.json();
      for (const x of j.value || []) if (x.file && rxj.test(x.name)) files.push({ p: '1_Projekty/JSON/' + x.name, id: x.id, rel: 'JSON/' + x.name, s: x.size || 0, t: Math.floor(Date.parse(x.lastModifiedDateTime || 0) / 1000) });
      next = j['@odata.nextLink'] || null; } } catch (e) { /* JSON je len doplnok */ } }
  return json({ ok: true, zk, dir, name: dir.split('/').pop(), other: [], files });
}

// prvý administrátor: pri prázdnej databáze sa vytvorí z ADMIN_LOGIN a ADMIN_PASSWORD (tajný údaj)
async function fillUsers(env) {
  try { const nu = (await env.DB.prepare('SELECT login,name FROM users WHERE username IS NULL').all()).results;
    for (const r of nu) { const un = mkUser(r.name); if (un && okUser(un)) await env.DB.prepare('UPDATE users SET username=? WHERE login=? AND NOT EXISTS (SELECT 1 FROM users WHERE username=?)').bind(un, r.login, un).run(); } } catch (e) {}
}
async function bootstrap(env) {
  if (!env.ADMIN_LOGIN || !env.ADMIN_PASSWORD) return;
  await env.DB.prepare("UPDATE users SET name=TRIM(SUBSTR(name,4)) WHERE login=? AND name LIKE 'Bc.%'").bind(env.ADMIN_LOGIN).run();
  await fillUsers(env);
  const c = await env.DB.prepare('SELECT COUNT(*) n FROM users').first(); if (c.n > 0) return;
  const salt = rnd(16);
  await env.DB.prepare('INSERT INTO users (login,name,role,perms,pw_hash,pw_salt,must_change,active,created_at) VALUES (?,?,?,?,?,?,0,1,?)').bind(env.ADMIN_LOGIN, env.ADMIN_NAME || 'Administrátor', 'admin', '[]', await pinHash(env.ADMIN_PASSWORD, salt), salt, iso()).run();
  await fillUsers(env);
}

// denná záloha databázy do OneDrive admina
async function backup(env) {
  if (!env.BACKUP_USER || !env.MS_CLIENT_SECRET) return;
  const items = (await env.DB.prepare('SELECT * FROM items').all()).results, users = (await env.DB.prepare('SELECT login,name,role,perms,active FROM users').all()).results, reports = (await env.DB.prepare('SELECT * FROM reports').all()).results;
  const path = `${env.BACKUP_DIR || 'Dokumenty/1-- LNStatik/4_LNStatik/Zaloha_TECTUM'}/tectum-${iso().slice(0, 10)}.json`;
  const r = await graph(env, `/users/${encodeURIComponent(env.BACKUP_USER)}/drive/root:/${path.split('/').map(encodeURIComponent).join('/')}:/content`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ at: iso(), users, items, reports }) });
  if (!r.ok) console.log('záloha zlyhala', r.status, await r.text());
}

let booted = false;
export default {
  async fetch(req, env) {
    const url = new URL(req.url), h = cors(req, env);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: h });
    try {
      if (!booted) { await bootstrap(env); booted = true; }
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
