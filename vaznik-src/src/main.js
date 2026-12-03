// ================================================================== LNS Väzník v Tectume – vstup
// Otvára sa zo zákazky (Projekty → karta zákazky, Sklad → výpis) ako vaznik/index.html?zk=25ZK046.
// Zdrojový kód je v repozitári (vaznik-src/), build: npm run build → vaznik/app.js
import './vaznik.css';
import './dark.css';
import './ws.css';
// tmavý vzhľad podľa režimu Tectumu (otvára sa v okne appky)
try { const pd = parent && parent !== window && parent.document.documentElement; if (!pd || pd.classList.contains('dark') || (localStorage.getItem('lns_theme') || 'dark') === 'dark') document.documentElement.classList.add('dk'); } catch (e) { document.documentElement.classList.add('dk'); }
import {officeLoad, skladLoad} from './rozhranie/zadanie.js';
import {vzkOpen, vzkLoad} from './vaznik/vaznik.js';

const pg = document.getElementById('pg');
const st = document.getElementById('vzst');
window.addEventListener('lnsvz-status', e => { if (!st) return; const t = e.detail.t || ''; st.textContent = /^Ulož(ené|ujem)/.test(t) && !e.detail.bad ? '' : t; st.className = e.detail.bad ? 'bad' : '';      /* „Uložené“ sa neukazuje (3. 12. používateľ: zbytočné, zakrýva súradnice) – len chyby a dôležité správy */ });
// SAMOSTATNÝ VÄZNÍK (používateľ 30. 11.: „musí fungovať zvlášť bez appky“): otvorený priamo (nie v okne Tectumu) a bez prihlásenia → vlastné prihlásenie
// tým istým účtom (meno + heslo), potom sa zákazka načíta zadaním čísla v hlavičke
import {API} from './tectum/api.js';
const inFrame = (() => { try { return window.parent !== window; } catch (e) { return true; } })();
function hasTok() { try { return !!sessionStorage.getItem('lns_tok'); } catch (e) { return false; } }
function gate() { return new Promise(done => { const g = document.createElement('div'); g.id = 'vzgate';
  g.innerHTML = `<form class="vzg"><div class="vzg-h"><b>LNholz</b><span>väzníky · spoje · výpisy · výkresy</span></div><label>Meno<input name="u" autocomplete="username" required autofocus></label><label>Heslo<input name="p" type="password" autocomplete="current-password" required></label><p class="vzg-e"></p><button class="pri">Prihlásiť</button></form>`;
  document.body.appendChild(g); const f = g.querySelector('form'), e = g.querySelector('.vzg-e');
  f.onsubmit = async ev => { ev.preventDefault(); e.textContent = ''; const b = f.querySelector('button'); b.disabled = true;
    try { const r = await fetch(API + '/auth/login', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({login: f.u.value.trim(), pin: f.p.value})}); const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || 'Prihlásenie zlyhalo'); if (j.needConfirm) throw new Error('Prvé prihlásenie sprav v Tectume (nastavenie hesla).');
      try { sessionStorage.setItem('lns_tok', j.token); localStorage.setItem('lns_srv', '1'); } catch (x) { /* nič */ } g.remove(); done(); }
    catch (x) { e.textContent = x.message; b.disabled = false; } }; }); }
(async () => {
  if (!inFrame && !hasTok()) await gate();
  await Promise.all([officeLoad(), skladLoad()]);
  vzkOpen(pg);
  const zk = new URLSearchParams(location.search).get('zk');
  if (zk) vzkLoad(zk);
})();
