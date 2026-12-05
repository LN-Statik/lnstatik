// rám väzníka (predná stena prútov, zadná červeno): node vaznik_svg.mjs <ZK> <typ>… → /tmp/<ZK>_<typ>.svg
import {loadJob} from './job.mjs'; import fs from 'fs';
const [z,...tms]=process.argv.slice(2); const J=await loadJob(z); const R=J.R;
for(const tm of tms){ const S=R.sol.find(s=>s.tm===tm); const fc=(m,sg)=>{const f=m.F.find(f=>f.n[2]*sg>0.99); return f?f.idx.map(i=>[m.V[i][0],m.V[i][1]]):null};
 const all=S.members.flatMap(m=>m.V.map(v=>[v[0],v[1]]));
 const x0=Math.min(...all.map(p=>p[0]))-150,x1=Math.max(...all.map(p=>p[0]))+150,y0=Math.min(...all.map(p=>p[1]))-150,y1=Math.max(...all.map(p=>p[1]))+150;
 let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0} ${-y1} ${x1-x0} ${y1-y0}" width="1400"><rect x="${x0}" y="${-y1}" width="${x1-x0}" height="${y1-y0}" fill="#fff"/>`;
 S.members.forEach(m=>{const B=fc(m,-1),P=fc(m,1); const zs=[...new Set(m.V.map(v=>Math.round(v[2])))].join('/'); if(B) s+=`<polygon points="${B.map(p=>p[0]+','+(-p[1])).join(' ')}" fill="none" stroke="red" stroke-width="5"/>`; if(P) s+=`<polygon points="${P.map(p=>p[0]+','+(-p[1])).join(' ')}" fill="rgba(230,190,120,.55)" stroke="#000" stroke-width="4"/>`; const c=(P||B||[[0,0]])[0]; s+=`<text x="${c[0]}" y="${-c[1]}" font-size="70">${m.label} z${zs}</text>`;});
 fs.writeFileSync(`/tmp/${z}_${tm}.svg`,s+'</svg>'); }
