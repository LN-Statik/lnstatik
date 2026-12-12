// ================================================================== LNS Väzník (LNholz) – vstup
// Samostatná appka (12. 12. 2026): koreňová adresa → vaznik/index.html; voliteľne ?zk=25ZK046.
// Zdrojový kód je v repozitári (vaznik-src/), build: npm run build → vaznik/app.js
import './vaznik.css';
import './dark.css';
import './ws.css';
document.documentElement.classList.add('dk');      /* tmavý vzhľad je hlavný */
import {officeLoad, skladLoad} from './rozhranie/zadanie.js';

const pg = document.getElementById('pg');
const st = document.getElementById('vzst');
window.addEventListener('lnsvz-status', e => { if (!st) return; const t = e.detail.t || ''; st.textContent = /^Ulož(ené|ujem)/.test(t) && !e.detail.bad ? '' : t; st.className = e.detail.bad ? 'bad' : '';      /* „Uložené“ sa neukazuje (3. 12. používateľ: zbytočné, zakrýva súradnice) – len chyby a dôležité správy */ });
// SAMOSTATNÝ VÄZNÍK (používateľ 30. 11.: „musí fungovať zvlášť bez appky“): otvorený priamo (nie v okne Tectumu) a bez prihlásenia → vlastné prihlásenie
// tým istým účtom (meno + heslo), potom sa zákazka načíta zadaním čísla v hlavičke
import {API} from './tectum/api.js';
function hasTok() { try { return !!sessionStorage.getItem('lns_tok'); } catch (e) { return false; } }
function gate() { return new Promise(done => { const g = document.createElement('div'); g.id = 'vzgate';
  g.innerHTML = `<form class="vzg"><div class="vzg-h"><b>LNholz</b><span>väzníky · spoje · výpisy · výkresy</span></div><label>Meno<input name="u" autocomplete="username" required autofocus></label><label>Heslo<input name="p" type="password" autocomplete="current-password" required></label><p class="vzg-e"></p><button class="pri">Prihlásiť</button></form>`;
  document.body.appendChild(g); const f = g.querySelector('form'), e = g.querySelector('.vzg-e');
  f.onsubmit = async ev => { ev.preventDefault(); e.textContent = ''; const b = f.querySelector('button'); b.disabled = true; b.textContent = 'Prihlasujem…';
    try { const r = await fetch(API + '/auth/login', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({login: f.u.value.trim(), pin: f.p.value})}); const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || 'Prihlásenie zlyhalo'); if (j.needConfirm) throw new Error('Účet ešte nemá nastavené heslo – obráť sa na administrátora.');
      try { sessionStorage.setItem('lns_tok', j.token); localStorage.setItem('lns_srv', '1'); } catch (x) { /* nič */ } g.remove(); done(); }
    catch (x) { e.textContent = x.message; b.disabled = false; b.textContent = 'Prihlásiť'; } }; }); }
import {hostLoad, HOST} from './tectum/host.js';
/* inštalácia appky LNholz (predtým zabezpečoval Tectum): tlačidlo pri výbere zákazky – nainštalovaná = nič sa neukáže */
{ let ev = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); ev = e; });
  window.INST = {state: () => (matchMedia('(display-mode: standalone)').matches || navigator.standalone) ? 'installed' : ev ? 'ready' : 'installed', click: async () => { if (!ev) return; ev.prompt(); try { await ev.userChoice; } catch (e) { /* nič */ } ev = null; }}; }
(async () => {
  if (!hasTok()) await gate();      /* 12. 12.: Väzník je samostatná appka – vždy vlastné prihlásenie */
  await Promise.all([officeLoad(), skladLoad(), hostLoad()]); window.VZHOST = HOST;
  const {vzkOpen, vzkLoad} = await import('./vaznik/vaznik.js');      /* až po načítaní zákaziek a roly zo servera */
  vzkOpen(pg);
  { const bt = document.getElementById('vzboot'); if (bt) { bt.classList.add('out'); setTimeout(() => bt.remove(), 300); } }      /* 12. 12.: načítavanie od kliknutia na Prihlásiť po otvorenie appky (predtým prázdna obrazovka) */
  const zk = new URLSearchParams(location.search).get('zk');
  if (zk) vzkLoad(zk);
})();
