export default async()=>{await W(2000);
await p.evaluate(async()=>{const A=window.__vzk;A.ctl.target.set(2.5,0.1,0.0);A.cam.position.set(1.3,-4.4,3.0);A.ctl.update();A.need()});await W(800);
await p.evaluate(()=>{const L=window.__vzk.spL;window.__T=[];['move','click','key'].forEach(k=>{const f=L[k];L[k]=(...a)=>{const t=performance.now();const r=f(...a);window.__T.push(k+':'+(performance.now()-t).toFixed(0));return r}})});
const t0=Date.now();await p.evaluate(()=>{const t=performance.now();document.querySelector('[data-pomt]').click();window.__ton=performance.now()-t});await W(1200);console.log('on',await p.evaluate(()=>window.__ton.toFixed(0)));
const scr=(x)=>p.evaluate((x)=>{const A=window.__vzk,T=A.THREE;const v=new T.Vector3(x,0.15,0).project(A.cam);const r=A.renderer.domElement.getBoundingClientRect();return [r.left+(v.x+1)/2*r.width,r.top+(1-v.y)/2*r.height]},x);
const ev=async(x)=>{const P=await scr(x);await p.mouse.move(...P);await W(60);return 0};const dump=async(n)=>{console.log(n,await p.evaluate(()=>{const r=window.__T.join(' ');window.__T=[];return r}))};
let t=[];for(let i=0;i<10;i++)t.push(await ev(1.0+i*0.05));await dump('hover');
await (async()=>{const P=await scr(1.85);await p.mouse.click(...P);await W(400);await p.mouse.click(...P);await W(400);})();
t=[];for(let i=0;i<10;i++)t.push(await ev(1.0+i*0.05));await dump('hoverSel');
const P3=await scr(1.85);await p.mouse.move(...P3);await p.mouse.click(...P3);await W(300);
t=[];for(let i=0;i<10;i++)t.push(await ev(1.8-i*0.03));await dump('drag');await p.mouse.click(...(await scr(1.5)));await W(500);await dump('dragEnd');await p.keyboard.press('Delete');await W(800);await dump('delete');
const fr=await p.evaluate(()=>new Promise(r=>{let n=0;const t0=performance.now();const f=()=>{n++;if(performance.now()-t0<1000)requestAnimationFrame(f);else r(n)};requestAnimationFrame(f)}));console.log('fps idle',fr);
await p.keyboard.press('Escape');await p.evaluate(()=>window.__vzk.spL.pomt.revert(18));}
