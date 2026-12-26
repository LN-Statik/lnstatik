// PDF z reportu v testoch: zachytí ho v prehliadači namiesto uloženia na disk, rozoberie a odmeria.
// Vlastník: tento súbor; zvonka bezNb(text), zachytPdf(p) → uloz(klik) → {meno (navrhnutý názov súboru), D}; rozober(bajty) → D = {obj, xrefOk (tabuľka objektov sedí), strany: [{box (body), text (príkazy kreslenia), sl}], texty(strana) → [text], usecky(strana) → [dĺžka v mm], obrazky: [{s, v, dl}]}.
import zlibN from 'zlib';

export const bezNb = t => t.replace(/\s/g, ' ');      // tvrdé medzery v číslach
export async function zachytPdf(p) {
  await p.evaluate(() => { window.showSaveFilePicker = async o => ({createWritable: async () => ({write: async b => { let t = ''; for (let i = 0; i < b.length; i += 32768) t += String.fromCharCode(...b.subarray(i, i + 32768)); window.__pdf = {meno: o.suggestedName, b: btoa(t)}; }, close: async () => {}})}); });
  return async klik => { await p.evaluate(() => { window.__pdf = null; }); await klik(); await p.waitForFunction(() => window.__pdf, {timeout: 60000}); const {meno, b} = await p.evaluate(() => window.__pdf); return {meno, D: rozober(Buffer.from(b, 'base64'))}; };
}
export function rozober(b) {
  const T = Buffer.from(b).toString('latin1'), obj = new Map(); for (const m of T.matchAll(/(\d+) 0 obj\n<< ([\s\S]*?) >>\n(stream\n)?/g)) { let data = null; if (m[3]) { const od = m.index + m[0].length, dl = +/\/Length (\d+)$/.exec(m[2])[1]; data = Buffer.from(b).subarray(od, od + dl); } obj.set(+m[1], {i: m.index, sl: m[2], data}); }
  const xref = [...T.slice(T.lastIndexOf('xref\n0 ')).matchAll(/^(\d{10}) 00000 n/gm)].map(m => +m[1]), rozbal = o => /FlateDecode/.test(o.sl) ? zlibN.inflateSync(o.data) : o.data, strany = [...obj.values()].filter(o => /\/Type \/Page /.test(o.sl)).map(o => ({box: /\/MediaBox \[([^\]]+)\]/.exec(o.sl)[1].split(' ').map(Number), text: rozbal(obj.get(+/\/Contents (\d+)/.exec(o.sl)[1])).toString('latin1'), sl: o.sl}));
  const mapa = new Map(), cm = [...obj.values()].filter(o => /FlateDecode/.test(o.sl) && !/Image|Length1/.test(o.sl)).map(o => rozbal(o).toString('latin1')).find(t => t.includes('beginbfchar')); for (const m of cm.matchAll(/<([0-9A-F]{4})> <([0-9A-F]+)>/g)) mapa.set(m[1], m[2].match(/.{4}/g).map(h => String.fromCharCode(parseInt(h, 16))).join(''));
  const texty = s => [...s.text.matchAll(/<([0-9A-F]+)> Tj/g)].map(m => bezNb(m[1].match(/.{4}/g).map(h => mapa.get(h) || '?').join(''))), usecky = s => { const U = []; for (const r of s.text.split('\n')) for (const c of r.matchAll(/(-?[\d.]+) (-?[\d.]+) m((?: -?[\d.]+ -?[\d.]+ l)+)( h)?/g)) { const B = [[+c[1], +c[2]], ...[...c[3].matchAll(/(-?[\d.]+) (-?[\d.]+) l/g)].map(q => [+q[1], +q[2]])]; if (c[4]) B.push(B[0]); B.slice(1).forEach((q, i) => U.push(Math.hypot(q[0] - B[i][0], q[1] - B[i][1]))); } return U; };
  return {obj, xrefOk: xref.length === obj.size && [...obj].every(([n, o]) => xref[n - 1] === o.i), strany, texty, usecky, obrazky: [...obj.values()].filter(o => /Subtype \/Image/.test(o.sl)).map(o => ({s: +/Width (\d+)/.exec(o.sl)[1], v: +/Height (\d+)/.exec(o.sl)[1], dl: zlibN.inflateSync(o.data).length}))};
}
