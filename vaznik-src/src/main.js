// ================================================================== LNS Väzník (LNholz) – vstup
// Samostatná appka (12. 12. 2026): koreňová adresa → vaznik/index.html; voliteľne ?zk=25ZK046.
// Zdrojový kód je v repozitári (vaznik-src/), build: npm run build → vaznik/app.js
import './vaznik.css';
import './dark.css';
import './ws.css';
document.documentElement.classList.add('dk');      /* tmavý vzhľad je hlavný */
import {officeLoad, skladLoad} from './spolocne/zadanie.js';
import './vaznik/app/tip.js';      /* vlastná bublina s rozpisom pri symboloch knižnice */

const pg = document.getElementById('pg');
const st = document.getElementById('vzst');
window.addEventListener('lnsvz-status', e => { if (!st) return; const t = e.detail.t || ''; st.textContent = /^Ulož(ené|ujem)/.test(t) && !e.detail.bad ? '' : t; st.className = e.detail.bad ? 'bad' : '';      /* „Uložené“ sa neukazuje (3. 12. používateľ: zbytočné, zakrýva súradnice) – len chyby a dôležité správy */ });
// SAMOSTATNÝ VÄZNÍK (používateľ 30. 11.: „musí fungovať zvlášť bez appky“): otvorený priamo (nie v okne Tectumu) a bez prihlásenia → vlastné prihlásenie
// tým istým účtom (meno + heslo), potom sa zákazka načíta zadaním čísla v hlavičke
import {API} from './spolocne/api.js';
function hasTok() { try { return !!sessionStorage.getItem('lns_tok'); } catch (e) { return false; } }
/* prihlasovacia obrazovka ako v pôvodnej appke (používateľ 2. 12. / 12. 12.: „prihlasovanie mi nevyzeralo takto“): vrstevnice, Sign in so zámkom, oko, Remember me, malé LN */
function lnBg() { let o = ''; [[260, 220], [1200, 700]].forEach(([cx, cy]) => { for (let k = 0; k < 16; k++) { const p = []; for (let i = 0; i <= 360; i += 4) { const a = i * Math.PI / 180, r = 40 + k * 34 + 18 * Math.sin(a * 3 + k * .45) + 10 * Math.sin(a * 5 - k * .8); p.push((cx + r * Math.cos(a) * 1.3).toFixed(0) + ',' + (cy + r * Math.sin(a) * .85).toFixed(0)); } o += `<polygon points="${p.join(' ')}" stroke-opacity="${k % 5 ? .028 : .05}"/>`; } });
  return `<div class="lnbg" aria-hidden="true"><svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="#fff">${o}</g></svg></div>`; }
const LNM = `<svg viewBox="15.7 0 59.8 40" height="14" width="21" style="display:block;overflow:visible" aria-hidden="true"><clipPath id="lgmc"><path d="M-10 -10 H200 V50 H-10 Z M53 44 L40.8 25 L200 25 L200 50 Z" clip-rule="evenodd"/></clipPath><path clip-path="url(#lgmc)" d="M19.7 0 V28 Q19.7 36 27.7 36 H60" fill="none" stroke="#5E646B" stroke-width="8"/><path d="M35.5 28 V11 Q35.5 4 42 4 Q45 4 47 7 L64.5 32.5 Q67 36 70 36 Q71.5 36 71.5 33 V0" fill="none" stroke="#AA4256" stroke-width="8" stroke-linejoin="round"/></svg>`;
{ const bt = document.getElementById('vzboot'); if (bt) bt.insertAdjacentHTML('afterbegin', lnBg()); }
function gate() { return new Promise(done => { let LAST = ''; try { LAST = localStorage.getItem('lns_last') || ''; } catch (e) { /* nič */ }
  const g = document.createElement('div'); g.id = 'vzgate';
  g.innerHTML = `${lnBg()}<div class="lgcard"><div class="lghd"><h2>Sign in</h2><svg class="lglock" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10V7a5 5 0 0110 0v3h1a1 1 0 011 1v9a1 1 0 01-1 1H6a1 1 0 01-1-1v-9a1 1 0 011-1h1zm2 0h6V7a3 3 0 00-6 0v3z"/></svg></div><p class="lgsub">Welcome back. Please enter your details.</p>
    <form><label class="lgf">Username<input name="u" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="Username (e.g. j.novak)" value="${LAST.replace(/"/g, '')}" ${LAST ? '' : 'autofocus'} required></label>
    <label class="lgf">Password<div class="lgpw"><input name="p" type="password" autocomplete="current-password" placeholder="Password" required ${LAST ? 'autofocus' : ''}><button type="button" class="lgeye" aria-label="Show password" title="Show password"><svg viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></button></div></label>
    <label class="lgrm"><input type="checkbox" name="rm" ${LAST ? 'checked' : ''}> Remember me</label><button class="lgok">Sign in</button></form><p class="lge"></p><div class="lglogo">${LNM}</div></div>`;
  document.body.appendChild(g); const f = g.querySelector('form'), e = g.querySelector('.lge');
  g.querySelector('.lgeye').onclick = ev => { const b = ev.currentTarget, i = f.p, on = i.type === 'password'; i.type = on ? 'text' : 'password'; b.classList.toggle('on', on); b.title = on ? 'Hide password' : 'Show password'; i.focus(); };
  const EN = {'Nesprávne prihlasovacie údaje': 'Wrong username or password', 'Príliš veľa pokusov. Skús to o chvíľu.': 'Too many attempts. Try again in a moment.'};
  f.onsubmit = async ev => { ev.preventDefault(); e.textContent = ''; const b = f.querySelector('.lgok'); b.disabled = true; b.textContent = 'Signing in…'; g.classList.add('out');      /* 12. 12. používateľ: načítavanie hneď po kliknutí (ako predtým), nie až po odpovedi servera */
    try { const r = await fetch(API + '/auth/login', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({login: f.u.value.trim(), pin: f.p.value})}); const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(EN[j.error] || j.error || 'Sign in failed'); if (j.needConfirm) throw new Error('Účet ešte nemá nastavené heslo – obráť sa na administrátora.');
      try { sessionStorage.setItem('lns_tok', j.token); localStorage.setItem('lns_srv', '1'); if (f.rm.checked && f.u.value.trim()) localStorage.setItem('lns_last', f.u.value.trim().toLowerCase()); else localStorage.removeItem('lns_last'); } catch (x) { /* nič */ }
      setTimeout(() => g.remove(), 300); done(); }
    catch (x) { g.classList.remove('out'); e.textContent = x.message; b.disabled = false; b.textContent = 'Sign in'; } }; }); }
import {hostLoad, HOST} from './spolocne/host.js';
/* inštalácia appky LNholz (predtým zabezpečoval Tectum): tlačidlo pri výbere zákazky – nainštalovaná = nič sa neukáže */
{ let ev = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); ev = e; });
  window.INST = {state: () => (matchMedia('(display-mode: standalone)').matches || navigator.standalone) ? 'installed' : ev ? 'ready' : 'installed', click: async () => { if (!ev) return; ev.prompt(); try { await ev.userChoice; } catch (e) { /* nič */ } ev = null; }}; }
(async () => {
  if (!hasTok()) await gate();      /* 12. 12.: Väzník je samostatná appka – vždy vlastné prihlásenie */
  await Promise.all([officeLoad(), skladLoad(), hostLoad()]); window.VZHOST = HOST;
  const [{vzkOpen}, {vzkLoad}] = await Promise.all([import('./vaznik/app/vaznik.js'), import('./vaznik/app/nacitanie.js')]);      /* až po načítaní zákaziek a roly zo servera */
  vzkOpen(pg);
  { const bt = document.getElementById('vzboot'); if (bt) { bt.classList.add('out'); setTimeout(() => bt.remove(), 300); } }      /* 12. 12.: načítavanie od kliknutia na Prihlásiť po otvorenie appky (predtým prázdna obrazovka) */
  const zk = new URLSearchParams(location.search).get('zk');
  if (zk) vzkLoad(zk);
})();
