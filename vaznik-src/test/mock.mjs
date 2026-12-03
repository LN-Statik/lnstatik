import http from 'http';import fs from 'fs';
const ROOT0=process.env.VZDATA||'/tmp/vzdata';const NAMES=(()=>{try{return JSON.parse(fs.readFileSync(ROOT0+'/names.json','utf8'))}catch(e){const o={};for(const d of fs.readdirSync(ROOT0))if(/^\d\d[A-Z]{2}\d+$/.test(d))o[d]=d;return o}})();let CUR=Object.keys(NAMES)[0];const Fz=z=>[['05_Statika/01_Pamir/'+z+'.pmr',z+'.pmr'],['06_Výroba/'+z+'.mxf',z+'.mxf'],['06_Výroba/'+z+'_vyrobni_vykres.pdf',z+'_vyrobni_vykres.pdf'],['06_Výroba/'+z+'-TrussList.Pdf',z+'-TrussList.Pdf'],['06_Výroba/Výkres krovu 1.NP.pdf','vk.pdf'],['06_Výroba/MaterialVazniky--R1.xlsx','mat.xlsx'],['06_Výroba/PLR výkres.pdf','plr.pdf'],['06_Výroba/'+z+'.dxf',z+'.dxf']];const UP='http://localhost:8787';

http.createServer(async(req,res)=>{const h={'Access-Control-Allow-Origin':req.headers.origin||'*','Access-Control-Allow-Headers':'*','Access-Control-Allow-Methods':'*','Access-Control-Allow-Credentials':'true'};
 if(req.method==='OPTIONS'){res.writeHead(204,h);return res.end()}
 const chunks=[];for await(const c of req)chunks.push(c);const body=Buffer.concat(chunks);
 if(req.url==='/api/vaz'&&req.method==='POST'){const b=JSON.parse(body.toString()||'{}');
  if(b.op==='find'){CUR=String(b.zk||CUR).toUpperCase();if(!NAMES[CUR])CUR=Object.keys(NAMES)[0];const ROOT=ROOT0+'/'+CUR,F=Fz(CUR),DIR='1_Projekty/'+NAMES[CUR];res.writeHead(200,{...h,'Content-Type':'application/json'});return res.end(JSON.stringify({ok:true,zk:CUR,dir:DIR,name:DIR.split('/').pop(),other:[],files:F.filter(([rel,f])=>fs.existsSync(ROOT+'/'+f)).map(([rel,f])=>({p:DIR+'/'+rel,rel,s:fs.statSync(ROOT+'/'+f).size,t:1748950000}))}))}
  if(b.op==='file'){const ROOT=ROOT0+'/'+CUR,F=Fz(CUR);const f=F.find(x=>b.p.endsWith(x[0]));res.writeHead(f?200:404,{...h,'Content-Type':'application/octet-stream'});return res.end(f?fs.readFileSync(ROOT+'/'+f[1]):'')}
  if(b.op==='model_get'){res.writeHead(200,{...h,'Content-Type':'application/json'});return res.end('{"ok":true,"none":true}')}
  if(b.op==='model_put'){res.writeHead(200,{...h,'Content-Type':'application/json'});return res.end('{"ok":true}')}}
 const r=await fetch(UP+req.url,{method:req.method,headers:Object.fromEntries(Object.entries(req.headers).filter(([k])=>!['host','origin','content-length'].includes(k))),body:['GET','HEAD'].includes(req.method)?undefined:body});
 const out={...h};r.headers.forEach((v,k)=>{if(!/access-control|content-encoding|content-length|transfer-encoding/.test(k))out[k]=v});res.writeHead(r.status,out);res.end(Buffer.from(await r.arrayBuffer()))}).listen(8790,()=>console.log('mock 8790'));
