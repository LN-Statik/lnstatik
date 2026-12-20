// Lokálny server jadra na skúšanie (wrangler dev --local, čistá databáza, skúšobné tajné údaje len v pamäti tohto počítača).
import {spawn} from 'child_process'; import {writeFileSync, rmSync} from 'fs';
export const PORT = 8799, API = `http://127.0.0.1:${PORT}`, ORIG = 'http://localhost:8788';
export const HESLO0 = 'kratke-ln', HESLO1 = 'nove-dlhe-heslo-2026';
export async function spustiServer() {
  writeFileSync('.dev.vars', `JADRO_TAJNE=test-tajne-iba-lokalne-0123456789\nADMIN_PASSWORD=${HESLO0}\nPOVOLENE_ADRESY=${ORIG}\n`);
  rmSync('.wrangler/state', {recursive: true, force: true});
  const sh = c => new Promise((ok, no) => { const p = spawn('sh', ['-c', c], {stdio: 'inherit'}); p.on('exit', k => k ? no(new Error(c)) : ok()); });
  await sh('npx wrangler d1 migrations apply lnstatik-jadro --local >/dev/null 2>&1');
  await sh(`npx wrangler d1 execute lnstatik --local --command "CREATE TABLE IF NOT EXISTS items (id TEXT PRIMARY KEY, ws TEXT, kind TEXT, data TEXT, deleted INTEGER DEFAULT 0); INSERT OR REPLACE INTO items VALUES ('p1','tectum','proj','{\\"no\\":\\"26ZK001\\",\\"title\\":\\"Skúšobný projekt\\",\\"client\\":\\"Klient s.r.o.\\",\\"place\\":\\"Nitra\\"}',0), ('p2','tectum','proj','{\\"no\\":\\"26ZK002\\",\\"title\\":\\"<img src=x onerror=alert(1)>\\"}',0)" >/dev/null 2>&1`);
  const srv = spawn('npx', ['wrangler', 'dev', '--local', '--port', String(PORT)], {stdio: 'pipe', detached: true}); if (process.env.LOG) { srv.stdout.pipe(process.stdout); srv.stderr.pipe(process.stderr); }
  for (let i = 0; i < 60; i++) { try { const r = await fetch(API + '/zdravie'); if (r.ok) break; } catch (e) { /* čakám */ } await new Promise(r => setTimeout(r, 500)); }
  return () => { try { process.kill(-srv.pid); } catch (e) { /* nič */ } rmSync('.dev.vars', {force: true}); };
}
