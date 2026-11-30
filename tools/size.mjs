// VEĽKOSŤ – stráži, aby app a jej dáta nerástli do neudržateľna. Spustenie: node tools/size.mjs
// Limity sú vo VELKOST.md (tabuľka „Rozpočet“); tu sa merajú a porovnajú.
import fs from 'fs'; import path from 'path'; import {execSync} from 'child_process';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'), sh = c => execSync(c, {cwd: ROOT}).toString().trim();
const KB = n => (n / 1024).toFixed(0) + ' kB', MB = n => (n / 1048576).toFixed(1) + ' MB';
const LIM = {bundleJs: 1.5 * 1048576, bundleCss: 160 * 1024, srcFileLines: 3000, trackedFile: 1.5 * 1048576, repoGh: 200 * 1048576};
const res = [], chk = (co, hod, lim, fmt) => res.push({co, hod: fmt(hod), lim: fmt(lim), ok: hod <= lim, pct: Math.round(hod / lim * 100)});
const st = f => { try { return fs.statSync(path.join(ROOT, f)).size; } catch (e) { return 0; } };
chk('vaznik/app.js (balík Väzníka)', st('vaznik/app.js'), LIM.bundleJs, MB);
chk('vaznik/app.css', st('vaznik/app.css'), LIM.bundleCss, KB);
const files = sh('git ls-files').split('\n');
files.filter(f => /\.(m?js)$/.test(f) && !/^(vendor|vaznik)\//.test(f)).forEach(f => { const n = fs.readFileSync(path.join(ROOT, f), 'utf8').split('\n').length; const b = st(f); if (n > LIM.srcFileLines * 0.8 || b > 200 * 1024) chk('zdroj ' + f + ' (riadky)', n, LIM.srcFileLines, x => x + ' r.'); });
files.map(f => [f, st(f)]).filter(([, b]) => b > 500 * 1024).sort((a, b) => b[1] - a[1]).forEach(([f, b]) => chk('súbor v repe ' + f, b, LIM.trackedFile, MB));
let gh = 0; try { const r = sh('git remote get-url origin').replace(/.*github.com[:/]/, '').replace(/\.git$/, ''); gh = +sh(`gh api repos/${r} -q .size`) * 1024; } catch (e) { /* bez gh */ }
if (gh) chk('repozitár na GitHube (s históriou)', gh, LIM.repoGh, MB);
const commits = +sh('git rev-list --count HEAD');
res.forEach(r => console.log(`${r.ok ? (r.pct > 80 ? '⚠' : '✓') : '✗'} ${r.co}: ${r.hod} / ${r.lim} (${r.pct} %)`));
console.log(`\nCommitov: ${commits}. Každé nasadenie pridá do histórie ~${MB(st('vaznik/app.js'))} (minifikovaný balík).`);
const bad = res.filter(r => !r.ok).length, warn = res.filter(r => r.ok && r.pct > 80).length; console.log(`Prekročené: ${bad}, blízko limitu (> 80 %): ${warn}`); process.exitCode = bad ? 1 : 0;
