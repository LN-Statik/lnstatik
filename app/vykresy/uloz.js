// PDF jedným kliknutím: miesto súboru si používateľ vyberie (začne sa v priečinku projektu), inak sa stiahne. Strany majú presnú veľkosť listov, nič sa nenastavuje. A malé logo z obrázka v počítači.
// Vlastník: tento súbor; zvonka ulozPdf(A, [listy]), vyberLogo() → data:image/png… | null.
import {h} from '../spolocne/ui.js';
import {okno} from '../spolocne/okno.js';
import {pdf} from '../model/vykresy/pdf.js';
import {menoListu} from '../model/vykresy/udaje.js';

const NAJ_LOGO = [600, 300], bezpecne = t => t.replace(/[\\/:*?"<>|\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120).replace(/[. ]+$/, ''), dalsiSnimok = () => new Promise(ok => setTimeout(ok, 0));
async function pixelyObrazka(url) { const o = await new Promise((ok, zle) => { const i = new Image(); i.onload = () => ok(i); i.onerror = zle; i.src = url; }), c = document.createElement('canvas'), g = c.getContext('2d'); c.width = o.naturalWidth; c.height = o.naturalHeight; g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(o, 0, 0); return bezPriehladnosti(g.getImageData(0, 0, c.width, c.height)); }
const bezPriehladnosti = ({data, width, height}) => { const rgb = new Uint8Array(width * height * 3); for (let i = 0, j = 0; i < data.length; i += 4) { rgb[j++] = data[i]; rgb[j++] = data[i + 1]; rgb[j++] = data[i + 2]; } return {s: width, v: height, rgb}; };

// označený výkres nesie svoje označenie („ST01 - Názov“), inak číslo projektu a názov listu
const menoPdf = (A, L) => L.length === 1 && L[0].oz ? menoListu(L[0]) : [A.S.p.cislo, L.length === 1 ? L[0].n : 'Výkresy'].filter(Boolean).join(' ');
async function pdfListov(A, L) {
  await A.pripravene();
  const obrazky = new Map(), strany = A.vrstvyListov(L).map(({l, vrstvy}) => ({s: l.s, v: l.v, nazov: menoListu(l), vrstvy, mierky: vrstvy.filter(w => w.typ === 'pohlad' && w.obsah).map(w => ({r: w.ram, m: l.prvky.find(p => p.id === w.id)})).filter(q => q.m.druh !== '3d').map(q => ({r: q.r, m: q.m.m}))}));
  for (const st of strany) for (const w of st.vrstvy) for (const q of [...w.T, ...(w.orezane || [])]) if (q.obraz && !obrazky.has(q.obraz)) { await dalsiSnimok(); obrazky.set(q.obraz, q.obraz === 'logo' ? await pixelyObrazka(A.V().logo) : A.pixely3d(q.obraz)); }
  return pdf({strany, obrazky, nazov: menoPdf(A, L)});
}
// pred uložením sa každý pohľad porovná s 3D (straz.js); čo nesedí, sa ukáže a uloží sa len po potvrdení
const NAJVIAC_VIET = 5;
export async function ulozPdf(A, L) {
  const zle = await A.over(L); if (!zle.length) return zapis(A, L);
  okno({nadpis: 'Výkres nesedí s 3D', polia: [h('ul', {trieda: 'vk-zle'}, zle.slice(0, NAJVIAC_VIET).map(q => h('li', {}, h('b', {}, menoListu(q.l)), ' ' + A.nazov(q.v) + ' ' + q.veta)), zle.length > NAJVIAC_VIET ? h('li', {}, 'a ďalšie: ' + (zle.length - NAJVIAC_VIET)) : null)], tlacidlo: 'Uložiť aj tak', naOdoslanie: async () => { zapis(A, L); }});
}
async function zapis(A, L) {
  const meno = bezpecne(menoPdf(A, L)) + '.pdf'; let ciel = null;
  if (typeof window.showSaveFilePicker === 'function') { const moz = {suggestedName: meno, types: [{description: 'PDF', accept: {'application/pdf': ['.pdf']}}]}; try { ciel = await window.showSaveFilePicker(A.subor ? {...moz, startIn: A.subor} : moz); } catch (e) { if (e && e.name === 'AbortError') return; } }
  try { A.oznam('Pripravujem PDF…'); await dalsiSnimok(); const b = await pdfListov(A, L); if (ciel) { const w = await ciel.createWritable(); await w.write(b); await w.close(); } else { const u = URL.createObjectURL(new Blob([b], {type: 'application/pdf'})), a = h('a', {href: u, download: meno}); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 10000); } A.oznam('PDF je uložené.'); }
  catch (e) { A.hlas('PDF sa nepodarilo uložiť – skús iné miesto alebo zavri otvorený súbor.'); }
}
// logo: obrázok sa zmenší, aby projekt ostal malý
export function vyberLogo() {
  return new Promise(ok => { const i = h('input', {type: 'file', accept: 'image/png,image/jpeg,image/webp,image/svg+xml', hidden: true, onchange: async () => { const f = i.files[0]; i.remove(); if (!f) return ok(null);
    try { const o = await createImageBitmap(f), k = Math.min(1, NAJ_LOGO[0] / o.width, NAJ_LOGO[1] / o.height), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(o.width * k)); c.height = Math.max(1, Math.round(o.height * k)); const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(o, 0, 0, c.width, c.height); ok(c.toDataURL('image/png')); } catch (e) { ok(undefined); } }, oncancel: () => { i.remove(); ok(null); }}); document.body.append(i); i.click(); });
}
