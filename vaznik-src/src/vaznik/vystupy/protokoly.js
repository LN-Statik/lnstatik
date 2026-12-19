// ================================================================== PROTOKOLY – tabuľa nad modelom (tlačidlo Protokoly v hlavičke)
// 12. 12. 2026 používateľ: poslal vzory (Dodací list, CMR, CE certifikát, PoP, Výdajka, Výstupná kontrola, Súhrn väzníkov, Súhrn pre montáž, výkres prvkov PLR):
// „nie priamo PDF, len potrebné nastavenia pre tieto protokoly“. Tu sa len nastavuje – samotné dokumenty prídu neskôr.
// Firemné údaje (dodávateľ, certifikát, norma…) = office().spj.prot (server, nie repo). Údaje zákazky (expedícia, odberateľ) = v prehliadači pre zákazku.
import {office, officeSave} from '../../spolocne/zadanie.js';

const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const LANGS = ['SK', 'HU', 'CZ', 'DE'];
/* [kľúč, názov, skupina, predvolený jazyk, polia dokumentu: [pole, názov, f = firemné (platí pre všetky zákazky) / z = zákazka]] */
const DOCS = [
  ['dl', 'Dodací list', 'Expedícia', 'HU', [['cis', 'Číslo dodacieho listu', 'z'], ['pon', 'Číslo ponuky', 'z'], ['dop', 'Spôsob dopravy', 'f']]],
  ['cmr', 'CMR', 'Expedícia', 'SK', [['cis', 'Číslo CMR', 'z'], ['nak', 'Miesto nakládky', 'f'], ['dpr', 'Dopravca', 'f']]],
  ['pop', 'Potvrdenie o prijatí tovaru', 'Expedícia', 'HU', []],
  ['vyd', 'Výdajka', 'Expedícia', 'SK', [['cis', 'Číslo výdajky', 'z']]],
  ['ce', 'CE certifikát', 'Kvalita', 'HU', [['no', 'Notifikovaná osoba', 'f'], ['crt', 'Certifikát', 'f'], ['nor', 'Norma', 'f'], ['tr', 'Trieda dreva', 'f'], ['ohn', 'Reakcia na oheň', 'f'], ['och', 'Ochrana dreva', 'f'], ['poz', 'Pozícia', 'z']]],
  ['vk', 'Výstupná kontrola', 'Kvalita', 'SK', [['pr', 'Predpis', 'f'], ['kto', 'Kontroloval', 'f'], ['ev', 'Evidenčné číslo', 'z'], ['vz', 'Kontrolovaný väzník', 'z'], ['dl', 'Dĺžka skutočná [mm]', 'z'], ['vy', 'Výška skutočná [mm]', 'z']]],
  ['sv', 'Súhrn väzníkov', 'export', 'CZ', []],
  ['svm', 'Súhrn väzníkov pre montáž', 'export', 'CZ', []],
  ['plr', 'Výkres prvkov', 'export', 'HU', []]];
const FIRM = [['nm', 'Dodávateľ'], ['adr', 'Adresa'], ['ico', 'IČO'], ['dic', 'IČ DPH']];
const ZAK = [['odb', 'Odberateľ'], ['oadr', 'Adresa odberateľa'], ['oico', 'IČO odberateľa'], ['odic', 'DIČ odberateľa'], ['ms', 'Miesto stavby'], ['par', 'Parcelné číslo'], ['dat', 'Dátum expedície'], ['spz', 'EČV vozidla'], ['vod', 'Vodič']];
const ST = {open: null};

const firm = () => { const O = office() || {}; O.spj = O.spj || {pr: {}, ty: {}}; O.spj.prot = O.spj.prot || {f: {}, d: {}}; return O.spj.prot; };
const zkKey = zk => 'lnsm_prot_' + zk;
const zkGet = zk => { try { return JSON.parse(localStorage.getItem(zkKey(zk)) || '{}'); } catch (e) { return {}; } };
const zkPut = (zk, v) => { try { localStorage.setItem(zkKey(zk), JSON.stringify(v)); } catch (e) { /* plný prehliadač */ } };

export function protView(el, cx, redo) {
  const F = firm(), Z = zkGet(cx.zk), m = (cx.R && cx.R.meta) || {};
  const d0 = k => F.d[k] = F.d[k] || {}, on = k => d0(k).on !== false, lang = (k, def) => d0(k).lang || def;
  const zv = (k, f) => (Z.d || {})[k] && Z.d[k][f] != null ? Z.d[k][f] : '';
  const fld = (src, key, n, v, ph) => `<label class="pt-f"><span>${esc(n)}</span><input data-${src}="${esc(key)}" value="${esc(v)}" placeholder="${esc(ph || '')}"></label>`;
  const filled = k => { const D = DOCS.find(x => x[0] === k)[4]; return D.filter(([f, , w]) => (w === 'f' ? d0(k)[f] : zv(k, f)) !== '' && (w === 'f' ? d0(k)[f] : zv(k, f)) != null).length + '/' + D.length; };
  const grp = [...new Set(DOCS.map(d => d[2]))];
  el.innerHTML = `<div class="ap-scr pt"><div class="pt-top">
      <section class="pt-blk"><h3>Zákazka ${esc(cx.zk)}</h3><div class="pt-g">${ZAK.map(([k, n]) => fld('pz', k, n, Z[k] != null ? Z[k] : (k === 'ms' ? m.TextValue1 || '' : ''), k === 'dat' ? 'dd.mm.rrrr' : '')).join('')}</div></section>
      <section class="pt-blk pt-fi"><h3>Dodávateľ</h3><div class="pt-g">${FIRM.map(([k, n]) => fld('pf', k, n, F.f[k] || '')).join('')}</div></section></div>
    ${grp.map(g => `<h4 class="pt-gh">${esc(g)}</h4><div class="pt-l">${DOCS.filter(d => d[2] === g).map(([k, n, , def, D]) => `<div class="pt-r${on(k) ? '' : ' off'}${ST.open === k ? ' open' : ''}">
      <div class="pt-rh"><button class="pf-tg${on(k) ? ' on' : ''}" data-pon="${k}">${on(k) ? 'Áno' : 'Nie'}</button><b>${esc(n)}</b>
        <span class="pt-lg">${LANGS.map(l => `<button data-pl="${k}:${l}" class="${lang(k, def) === l ? 'on' : ''}">${l}</button>`).join('')}</span>
        ${D.length ? `<button class="pt-ex" data-pex="${k}"><span>${filled(k)}</span>${ST.open === k ? '▴' : '▾'}</button>` : '<span class="pt-ex pt-pm">z exportu</span>'}</div>
      ${ST.open === k && D.length ? `<div class="pt-g pt-d">${D.map(([f, fn, w]) => w === 'f' ? fld('pdf', k + ':' + f, fn, d0(k)[f] || '') : fld('pdz', k + ':' + f, fn, zv(k, f))).join('')}</div>` : ''}</div>`).join('')}</div>`).join('')}</div>`;
  const saveF = () => officeSave(), saveZ = () => zkPut(cx.zk, Z);
  const inp = (sel, f) => el.querySelectorAll(sel).forEach(i => { i.onkeydown = e => e.stopPropagation(); i.onchange = () => f(i); });
  inp('[data-pz]', i => { Z[i.dataset.pz] = i.value.trim(); saveZ(); });
  inp('[data-pf]', i => { F.f[i.dataset.pf] = i.value.trim(); saveF(); });
  inp('[data-pdf]', i => { const [k, f] = i.dataset.pdf.split(':'); d0(k)[f] = i.value.trim(); saveF(); redo(); });
  inp('[data-pdz]', i => { const [k, f] = i.dataset.pdz.split(':'); Z.d = Z.d || {}; Z.d[k] = Z.d[k] || {}; Z.d[k][f] = i.value.trim(); saveZ(); redo(); });
  el.querySelectorAll('[data-pon]').forEach(b => b.onclick = () => { const k = b.dataset.pon; d0(k).on = !on(k); saveF(); redo(); });
  el.querySelectorAll('[data-pl]').forEach(b => b.onclick = () => { const [k, l] = b.dataset.pl.split(':'); d0(k).lang = l; saveF(); redo(); });
  el.querySelectorAll('[data-pex]').forEach(b => b.onclick = () => { ST.open = ST.open === b.dataset.pex ? null : b.dataset.pex; redo(); });
}
