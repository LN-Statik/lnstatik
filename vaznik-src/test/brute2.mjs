export default async()=>{await p.evaluate(()=>document.querySelector('[data-wk="1"]').click());await W(1500);
const r=await p.evaluate(()=>{const L=window.__vzk.spL;const out={};for(const k of ['vv:1:1:0','vv:35:1:0'])for(const L0 of [100,120,140]){const x=L.vvBrute(k,'d',[L0],90);const ok=x.res['ok'+L0]||[];
 const sd=(a,b)=>{let m=1e9;for(let i=0;i<=10;i++)for(let j=0;j<=10;j++){const p=a[0].map((v,q)=>v+(a[1][q]-v)*i/10),r=b[0].map((v,q)=>v+(b[1][q]-v)*j/10);m=Math.min(m,Math.hypot(p[0]-r[0],p[1]-r[1],p[2]-r[2]))}return m};
 let pair=false;for(let i=0;i<ok.length&&!pair;i+=3)for(let j=i+1;j<ok.length;j+=3)if(sd(ok[i],ok[j])>=30){pair=true;break}out[k+' '+L0]={vyhovujucich:ok.length,dvojica:pair};}return out});console.log(JSON.stringify(r,null,1));}
