// ================================================================== VÄZNÍK – čítanie výrobných podkladov Pamiru (PDF z 06_Výroba)
// výrobný výkres (…_vyrobni_vykres.pdf): na každý väzník list výkresu („V1 - 2ks“), výkaz materiálu (rezivo, styčníkové dosky) a pořezové schéma
// (každý prút: označenie, rozmer, celková a stredová dĺžka, ks, uhly rezov); TrussList (súhrn väzníkov: počty, rozpätia).
// Čisté funkcie nad textom PDF (pdf.js getTextContent: slová s polohou) – rovnaký kód v programe aj v teste (node).
const num = s => +String(s).replace(/\s/g, '').replace(',', '.');
const KINDS = {'HORNÍ PÁS': 'Horný pás', 'DOLNÍ PÁS': 'Dolný pás', 'DIAGONÁLA': 'Diagonála', 'VERTIKÁLA': 'Zvislica', 'KONCOVÁ VERTIKÁLA': 'Koncová zvislica', 'KLÍN': 'Klin', 'PŘÍLOŽKA': 'Príložka', 'NADSTAVEC': 'Nadstavec', 'VZPĚRA': 'Vzpera', 'VÝMĚNA': 'Výmena'};
// variant väzníka vo výrobe: „N1.1“, „N1.2“ (zrkadlový / inak orezaný kus toho istého väzníka), „PN1.1a“, „2xV5“ (viacvrstvový) → základné označenie N1, PN1, V5
export const baseMk = s => String(s || '').replace(/^\d+x/i, '').replace(/\.\d+[a-z]?$/i, '');
export const kindSk = k => { const K = String(k || '').toUpperCase().replace(/\s+/g, ' ').trim(); return KINDS[K] || (K ? K.charAt(0) + K.slice(1).toLowerCase() : ''); };

// slová strany: {x, y, w, h, s}; riadok = slová do tol pt výšky, medzera len pri skutočnej medzere (pdf.js delí slová aj pri vyrovnaní: „V“ „AZNÍKU“)
export const wordsOf = items => items.filter(it => it.str && it.str.trim()).map(it => { const t = it.transform, a = Math.round(Math.atan2(t[1], t[0]) * 180 / Math.PI); return {x: t[4], y: t[5], w: it.width || 0, h: Math.hypot(t[2], t[3]) || 6, s: it.str.trim(), a: a || undefined}; });   // a = natočenie textu (°) – popisy väzníkov vo výkrese krovu ležia v smere väzníka
function lineText(W) { let t = ''; W.forEach((it, k) => { if (k) { const p = W[k - 1], gap = it.x - (p.x + p.w); t += gap > 0.18 * Math.min(p.h, it.h) || !p.w ? ' ' : ''; } t += it.s; }); return t; }
export function pageLines(W, tol = 2.5) {
  const I = W.slice().sort((a, b) => b.y - a.y || a.x - b.x), L = [];
  I.forEach(it => { const l = L.find(q => Math.abs(q.y - it.y) <= tol); if (l) l.items.push(it); else L.push({y: it.y, items: [it]}); });
  L.forEach(l => { l.items.sort((a, b) => a.x - b.x); l.x0 = l.items[0].x; l.t = lineText(l.items); });
  return L.sort((a, b) => b.y - a.y);
}
// slová v okolí (x od–do, y od–do) zoradené zľava → text
const near = (W, x0, x1, y0, y1) => lineText(W.filter(i => i.x >= x0 && i.x <= x1 && i.y >= y0 && i.y <= y1).sort((a, b) => a.x - b.x));

// výrobný výkres: strany → väzníky
export function parseVyroba(pages) {
  const T = {}, tr = mk => { mk = baseMk(mk); return (T[mk] = T[mk] || {mark: mk, count: null, timber: [], plates: [], cut: [], pages: [], variants: []}); };
  let job = '';
  pages.forEach(({words: W, w}, pi) => {
    const lines = pageLines(W), all = lines.map(l => l.t).join('\n');
    if (!job) { const m = /Zakázka č\.:\s*(\S+)/.exec(all); if (m) job = m[1]; }
    const vm = /Výkaz materiálu:\s*(\S+)/.exec(all);
    if (vm) {      // výkaz materiálu (rezivo po druhoch, sklad styčníkových dosiek)
      const R = tr(vm[1]); R.pages.push(pi + 1); let sec = '', kind = '';
      lines.forEach(l => { const t = l.t;
        if (/^Řezivo$/.test(t)) { sec = 'r'; return; } if (/^Sklad spojovacích prostředků/.test(t)) { sec = 'p'; return; } if (/^(Souhrn|Sumář)/.test(t)) { sec = ''; return; }
        if (sec === 'r') { const m = /^(\d+)\s*x\s*(\d+)\s+(\S+)\s+(\d+)\s+(\d+)/.exec(t); if (m) R.timber.push({kind, b: +m[1], h: +m[2], grade: m[3], len: +m[4], qty: +m[5]});
          else if (!/\d/.test(t) && !/Rozměr|Čistá|Množství|Pozn/.test(t)) kind = kindSk(t); }
        if (sec === 'p') { const m = /^(\S+)\s+(\d+)\s+(\d+)\s+(\d+)\s*x\s*(\d+)/.exec(t); if (m && !/^Typ/.test(t)) R.plates.push({gauge: m[1], qty: +m[2], name: m[3], w: +m[4], l: +m[5]}); } });
      return; }
    if (/POŘEZOVÉ SCHÉMA/.test(all)) {      // pořezové schéma: bloky prútov v ľavom stĺpci, uhly rezov vpravo
      // veľký nadpis listu (označenie väzníka) môže byť rozdelený na viac kúskov („V1“ + „1“ = V11 – 25ZK076) → kúsky v jednom riadku spojiť
      const tbL = pageLines(W.filter(i => i.h > 10 && i.y < 40)).flatMap(l => l.t.split(/\s+/).map(s => ({s}))), tb = tbL.find(i => /^(\d+x)?[A-Z]{1,3}\d+[A-Z]?(\.\d+[a-z]?)?$/.test(i.s)), top = lines.find(l => l.y > 780 && /^[A-Z]{1,3}\d/.test(l.t));
      const mark = tb ? tb.s : top ? top.items[0].s : '?', R = tr(mark); R.pages.push(pi + 1);
      const L = pageLines(W.filter(i => i.x < w * 0.25)), RX = /^([A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ][A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ ]+?)\s*-\s*(\S+)$/;
      const heads = L.filter(l => RX.test(l.t) && !/STRANA|ZAKÁZKY|SCHÉMA/.test(l.t));
      heads.forEach((h, k) => { const m = RX.exec(h.t), mir = /\/$/.test(m[2]), y1 = k + 1 < heads.length ? heads[k + 1].y : 60, inB = i => i.y <= h.y + 0.5 && i.y > y1 + 0.5;
        const lab = re => W.find(i => inB(i) && re.test(i.s) && i.x < w * 0.3);
        const val = (re, rx) => { const a = lab(re); if (!a) return null; const t = near(W, a.x + 20, w * 0.56, a.y - 4, a.y + 4); const q = rx.exec(t); return q || null; };
        const sz = val(/^Rozměr/, /(\d+)\s*x\s*(\d+)\s*mm\s*(\S+)/), cel = val(/^Celková/, /(\d+)\s*mm/), str = val(/^Středová/, /(\d+)\s*mm/), pv = val(/^Ks$/, /na vrstvu:\s*(\d+)/), pc = val(/^Ks$/, /celkem:\s*(\d+)/);
        const ksL = W.filter(i => inB(i) && i.s === 'Ks' && i.x < w * 0.3).map(a => near(W, a.x - 1, w * 0.56, a.y - 4, a.y + 4));
        const ang = W.filter(i => i.y <= h.y + 4 && i.y > y1 + 0.5 && i.x > w * 0.55 && /^\d+(,\d+)?°$/.test(i.s)).map(i => num(i.s.replace('°', '')));
        const nodes = L.filter(l => l.y < h.y - 2 && l.y > y1 && /^(\d+ ks )?\S+ [0-9s]+-[0-9s]+$/.test(l.t)).map(l => l.t);
        R.cut.push({kind: kindSk(m[1]), label: m[2].replace(/\/$/, ''), mir, b: sz ? +sz[1] : null, h: sz ? +sz[2] : null, grade: sz ? sz[3] : '', len: cel ? +cel[1] : null, lenC: str ? +str[1] : null,
          perLayer: +((ksL.map(t => /na vrstvu:\s*(\d+)/.exec(t)).find(Boolean) || [])[1] || NaN) || (pv ? +pv[1] : null), total: +((ksL.map(t => /celkem:\s*(\d+)/.exec(t)).find(Boolean) || [])[1] || NaN) || (pc ? +pc[1] : null), ang, nodes}); });
      return; }
    const head = lines.find(l => /^(\S+)\s*-\s*(\d+)\s*ks(?![a-zá-ž])/.test(l.t));
    if (head) { const m = /^(\S+)\s*-\s*(\d+)\s*ks(?![a-zá-ž])/.exec(head.t), R = tr(m[1]); if (!R.variants.includes(m[1])) { R.variants.push(m[1]); R.count = (R.count || 0) + +m[2]; } R.pages.push(pi + 1); R.drawPage = pi + 1;      // list výkresu väzníka „V1 - 2ks … 1:40“
      const s = /1:(\d+)/.exec(all); if (s) R.scale = +s[1]; const hm = /Hmotnost:\s*([\d,]+)\s*kg/.exec(all); if (hm) R.mass = num(hm[1]); }
  });
  return {job, trusses: T};
}
// súhrn väzníkov (TrussList.pdf): „Vazník: V1 … Počet vaz.: 2 … Rozpětí: 7,22 m … Výška: 1,23 m … Sklon: 8,0“ (hodnoty pod nadpisom v stĺpci)
export function parseTrussList(pages) {
  const out = {};
  pages.forEach(({words: W}) => { W.forEach(h => { const m = /^Vazník:\s*(\S+)$/.exec(h.s); if (!m) return;
    const blk = W.filter(i => i.x >= h.x - 5 && i.x < h.x + 260 && i.y <= h.y + 1 && i.y > h.y - 56).map(i => i.s).join(' | ');
    const g = re => { const q = re.exec(blk); return q ? q[1] : null; }, bm = baseMk(m[1]), prev = out[bm], R = out[bm] = {mark: bm};
    const c = g(/Počet vaz\.:\s*(\d+)/), sp = g(/Rozpětí:\s*([\d,]+)\s*m/), vy = g(/Výška:\s*([\d,]+)\s*m/), sk = g(/Sklon:\s*([\d.,]+)/), ly = g(/Vrstev:\s*(\d+)/);
    if (c) R.count = +c + (prev && prev.count && prev.v !== m[1] ? prev.count : 0); R.v = m[1]; if (sp) R.span = num(sp); if (vy) R.height = num(vy); if (sk) R.pitch = num(sk); if (ly) R.ply = +ly; }); });
  return out;
}

// PDF → strany so slovami (pdf.js); lib = modul pdfjs-dist
export async function pdfPages(lib, buf) {
  const doc = await lib.getDocument({data: new Uint8Array(buf), verbosity: 0, isEvalSupported: false}).promise, out = [];
  for (let i = 1; i <= doc.numPages; i++) { const p = await doc.getPage(i), vp = p.getViewport({scale: 1}), tc = await p.getTextContent(); out.push({w: vp.width, h: vp.height, words: wordsOf(tc.items)}); p.cleanup(); }
  try { await doc.destroy(); } catch (e) { /* nič */ }
  return out;
}
