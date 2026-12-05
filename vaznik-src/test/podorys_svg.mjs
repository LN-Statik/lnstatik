// pôdorys strechy z 3D modelu + osi a pomúrnice z Podlaží: node podorys_svg.mjs <ZK> <x> <y> <polomer> → /tmp/plan.svg
// pôdorys celej strechy z 3D modelu + vyznačené miesto (x,y)
import {loadJob} from './job.mjs'; import fs from 'fs'; import {toWorld} from '../src/apps/vazniky/geom3d.js'; import {dxfDecode, parseDxf} from '../src/vaznik/dxf2d.js';
const [z,cx,cy,rad]=process.argv.slice(2); const J=await loadJob(z); const R=J.R; const r=+rad||2500;
let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${cx-r} ${-cy-r} ${2*r} ${2*r}" width="1300"><rect x="${cx-r}" y="${-cy-r}" width="${2*r}" height="${2*r}" fill="#fff"/>`;
const hull=P=>{P=P.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const c=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);const L=[],U=[];for(const p of P){while(L.length>1&&c(L[L.length-2],L[L.length-1],p)<=0)L.pop();L.push(p)}for(const p of P.reverse()){while(U.length>1&&c(U[U.length-2],U[U.length-1],p)<=0)U.pop();U.push(p)}return L.slice(0,-1).concat(U.slice(0,-1))};
(R.pmr.layout.walls||[]).forEach(w=>s+=`<polygon points="${w.poly.map(p=>p[0]+','+(-p[1])).join(' ')}" fill="#ddd" stroke="#999" stroke-width="6"/>`);
const col=['#c33','#36c','#393','#c7c','#e80','#088','#555'];
R.sol.forEach((S,k)=>{ (S.members||[]).forEach(m=>{const W=m.V.map(v=>toWorld(S,v)); const H=hull(W.map(p=>[p[0],p[1]])); s+=`<polygon points="${H.map(p=>p[0]+','+(-p[1])).join(' ')}" fill="${col[k%7]}" fill-opacity=".25" stroke="${col[k%7]}" stroke-width="4"/>`;});
 const W=S.members.flatMap(m=>m.V.map(v=>toWorld(S,v))); const c=[W.reduce((t,p)=>t+p[0],0)/W.length,W.reduce((t,p)=>t+p[1],0)/W.length]; s+=`<text x="${c[0]}" y="${-c[1]}" font-size="${r/30}" fill="${col[k%7]}">${S.tm}</text>`; });
const D=parseDxf(dxfDecode(fs.readFileSync(`/tmp/vzdata/${z}/Podlazi1.dxf`))); D.hatch.filter(h=>h.c===9).forEach(h=>{const P=[];for(let i=0;i<h.pts.length;i+=2)P.push([h.pts[i],h.pts[i+1]]); s+=`<polygon points="${P.map(p=>p[0]+','+(-p[1])).join(' ')}" fill="#bbb" fill-opacity=".5"/>`;}); D.ents.filter(e=>/^V.zn/i.test(e.ly)).forEach(e=>{ if(e.t==='LINE') s+=`<line x1="${e.p[0]}" y1="${-e.p[1]}" x2="${e.p[2]}" y2="${-e.p[3]}" stroke="#000" stroke-width="${r/400}" stroke-dasharray="${r/60} ${r/120}"/>`; if(e.t==='TEXT') s+=`<text x="${e.x}" y="${-e.y}" font-size="${r/35}" fill="#000" font-weight="bold">${e.s}</text>`;});
s+=`<circle cx="${cx}" cy="${-cy}" r="${r/40}" fill="none" stroke="red" stroke-width="${r/200}"/>`;
fs.writeFileSync('/tmp/plan.svg',s+'</svg>');
