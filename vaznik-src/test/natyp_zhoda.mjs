import fs from 'fs';
const {readIfc} = await import('/home/claude/lnstatik/vaznik-src/src/vaznik/ifc.js');
const {buildRoofIfc} = await import('/home/claude/lnstatik/vaznik-src/src/vaznik/ifcroof.js');
const {natFromIfc, asmOfNat} = await import('../src/vaznik/natyp.js');
const D = readIfc(fs.readFileSync('' + (process.env.ZKDIR || '/tmp/vzdata/26ZK157') + '/26ZK157.ifc')); const pj = JSON.parse(fs.readFileSync('' + (process.env.ZKDIR || '/tmp/vzdata/26ZK157') + '/e.json', 'utf8'));
const N = natFromIfc(D); const js = JSON.stringify(N); console.log('typov', Object.keys(N.typy).length, 'kusov', N.inst.length, 'bajtov', js.length, 'hranolov', Object.values(N.typy).flatMap(t => t.mem.concat(t.pl)).filter(m => m.q).length, '/', Object.values(N.typy).flatMap(t => t.mem.concat(t.pl)).length);
const D2 = Object.assign({}, D, {asm: N.inst.map((i, k) => asmOfNat(N.typy[i.tid], i.M, k + 1))});
const R1 = buildRoofIfc(D, pj, {name: 'x'}), R2 = buildRoofIfc(D2, pj, {name: 'x'});
let md = 0; R1.sol.forEach((S, i) => { const S2 = R2.sol[i]; if (S.tm !== S2.tm) console.log('mark', i, S.tm, S2.tm); S.members.forEach((m, j) => { const m2 = S2.members[j]; if (!m2) { console.log('chýba prút', i, j); return; } m.V.forEach((v, q) => { const w = m2.V[q]; if (!w) return; const dd = Math.hypot(v[0] - w[0], v[1] - w[1], v[2] - w[2]); if (dd > 1) console.log("odch", i, S.tm, j, m.label, q, dd.toFixed(1), JSON.stringify(v), JSON.stringify(w)); md = Math.max(md, dd); }); }); ['mx'].forEach(k => { const a = S.mx, b = S2.mx; md = Math.max(md, ...[0, 1, 2].map(i => Math.abs(a.o[i] - b.o[i]))); }); });
const ty = R => R.types.map(t => [t.mark, t.count, Math.round(t.span), Math.round(t.height), t.F.members.length, t.F.plates.length, t.F.pitch].join(':')).join('|');
console.log('sol', R1.sol.length, R2.sol.length, 'max odchýlka mm', md.toFixed(4), 'typy rovnaké', ty(R1) === ty(R2));
if (ty(R1) !== ty(R2)) { const a = ty(R1).split('|'), b = ty(R2).split('|'); a.forEach((x, i) => { if (x !== b[i]) console.log(x, ' vs ', b[i]); }); }
