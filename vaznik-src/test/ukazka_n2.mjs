// ukážka N2 → PN1: THT 6×100 vs 6×120 (zhora a zboku) + čísla záberu
export default async()=>{await p.evaluate(()=>document.querySelector('[data-wk="1"]').click());await W(1500);
await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.trim()==='Priesvitné');b&&b.click()});
const keys=['vv:1:1:0','vv:35:1:0'];
const run=async(tag,typ)=>{const info=await p.evaluate(async(keys,typ)=>{const A=window.__vzk,S=window.__sps,L=A.spL,Lb=L.lib();
  if(typ==='B03L'&&!Lb.ty.B03L){const t=JSON.parse(JSON.stringify(Lb.ty.B03));t.id='B03L';t.ht='hd';const js=JSON.stringify(t).split('THT6-100').join('THT6-120');Lb.ty.B03L=JSON.parse(js);}
  S.SP.list=S.SP.list.filter(x=>!keys.includes(x.key)).concat(keys.map((k,i)=>({id:'u'+i,t:typ,key:k})));window.__vvlog=[];L.vvReset();L.rebuild();
  const c=L.C.find(c=>c.key===keys[0]);A.openMod({P:c.at,X:c.X,Y:c.Y,key:c.key,els:[]});L.rebuild();await new Promise(r=>setTimeout(r,2500));
  return {at:c.at,X:c.X,log:window.__vvlog.filter(x=>keys.includes(x.k)).map(x=>({k:x.k,lv:x.lv,pr:x.pr,emb:x.b&&Math.round(x.b.emb),out:x.b&&Math.round(x.b.out),off:x.b&&x.b.off,ang:x.b&&x.b.ang,gap:x.b&&x.b.gap,t0:x.b&&x.b.t0,th:x.b&&x.b.th,tl:x.b&&x.b.tl,sc:x.b&&Math.round(x.b.sc)}))}},keys,typ);
 console.log(tag,JSON.stringify(info.log));
 const t=info.at.map(v=>v/1000);
 const cam=async(n,dx,dy,dz,tz)=>{await p.evaluate((t,dx,dy,dz,tz)=>{const A=window.__vzk;A.ctl.target.set(t[0],t[1],t[2]+tz);A.cam.position.set(t[0]+dx,t[1]+dy,t[2]+tz+dz);A.ctl.update();A.need()},t,dx,dy,dz,tz);await W(1800);await p.screenshot({path:'/tmp/wr/n2_'+tag+'_'+n+'.png',clip:{x:250,y:80,width:1100,height:820}});};
 await cam('zhora',0.01,0.01,0.9,0.1);await cam('zboku',-info.X[0]*0.7+0.25,-info.X[1]*0.7+0.25,0.25,0.12);};
await run('100','B03');await run('120','B03L');}
