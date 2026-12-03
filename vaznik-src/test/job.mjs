// načíta zákazku ako program (bez prehliadača): /tmp/vzdata/<ZK>/ <ZK>.pmr, <ZK>.mxf, <ZK>_vyrobni_vykres.pdf, <ZK>-TrussList.Pdf, vk.pdf (výkres krovu), mat.xlsx (výkaz materiálu), plr.pdf → buildRoof
import fs from 'fs';
const S=new URL('../src/', import.meta.url).pathname;
const P=await import(new URL('../node_modules/', import.meta.url).pathname+'pdfjs-dist/legacy/build/pdf.mjs');
const {readPamir,compactPamir}=await import(S+'apps/vazniky/pamir.js');
const {parseMxf}=await import(S+'vaznik/mxf.js');
const {parseVyroba,parseTrussList,pdfPages}=await import(S+'vaznik/vyroba.js');
const {buildRoof}=await import(S+'vaznik/model.js');
const {parseVk,vkPages,parsePlr}=await import(S+'vaznik/vkrov.js');
const buf=f=>{const b=fs.readFileSync(f);return b.buffer.slice(b.byteOffset,b.byteOffset+b.length)};
export async function loadJob(zk){
  const D='/tmp/vzdata/'+zk+'/', ex=f=>fs.existsSync(D+f)?D+f:null;
  const pmr=compactPamir(await readPamir(buf(D+zk+'.pmr')));
  const mxf=ex(zk+'.mxf')?parseMxf(fs.readFileSync(D+zk+'.mxf','utf8')):null;
  const vyr=ex(zk+'_vyrobni_vykres.pdf')?parseVyroba(await pdfPages(P,buf(D+zk+'_vyrobni_vykres.pdf'))):null;
  const tl=ex(zk+'-TrussList.Pdf')?parseTrussList(await pdfPages(P,buf(D+zk+'-TrussList.Pdf'))):null;
  const vkf=(fs.existsSync(D+'vk.pdf')?D+'vk.pdf':null);const vk=vkf&&fs.existsSync(vkf)?parseVk(await vkPages(P,buf(vkf))):null;
  const matf=(fs.existsSync(D+'mat.xlsx')?D+'mat.xlsx':null);let mat=null; if(matf&&fs.existsSync(matf)){try{const {parseMat}=await import(S+'vaznik/matxl.js');mat=await parseMat(buf(matf));}catch(e){console.log('mat',e.message)}}
  const plf=(fs.existsSync(D+'plr.pdf')?D+'plr.pdf':null);const plr=plf?parsePlr(await pdfPages(P,buf(plf))):null;
  const R=buildRoof({pmr,mxf,vyr,tl,vk,mat,plr});
  return {pmr,mxf,vyr,tl,vk,mat,R};
}
