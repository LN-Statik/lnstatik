export default async()=>{const E=[];p.on('pageerror',e=>E.push(e.message));await W(2500);
await p.evaluate(()=>document.querySelector('[data-zavt]').click());await W(1200);
await p.evaluate(async()=>{const A=window.__vzk;A.ctl.target.set(4.9,5.6,1.2);A.cam.position.set(9.8,1.0,6.0);A.ctl.update();A.need()});await W(800);
const stage=async(mode)=>p.evaluate((mode)=>{const A=window.__vzk,T=A.THREE,sc=A.scene,R=A.R,BR=R.pmr.layout.braces;
 (window.__demo||[]).forEach(o=>o.parent&&o.parent.remove(o));document.querySelectorAll('.demo-l').forEach(e=>e.remove());window.__demo=[];
 const V=a=>new T.Vector3(a[0]/1000,a[1]/1000,a[2]/1000);const add=o=>{o.renderOrder=60;sc.add(o);window.__demo.push(o);return o};
 const line=(pts,col,w)=>add(new T.LineSegments(new T.BufferGeometry().setFromPoints(pts.map(V)),new T.LineBasicMaterial({color:col,depthTest:false,transparent:true})));
 const box=(a,b,col,op)=>{const d=new T.Vector3().subVectors(V(b),V(a)),L=d.length(),g=new T.BoxGeometry(L,0.03,0.08),m=new T.Mesh(g,new T.MeshBasicMaterial({color:col,transparent:true,opacity:op,depthWrite:false,depthTest:false}));m.position.copy(V(a).add(V(b)).multiplyScalar(0.5));m.quaternion.setFromUnitVectors(new T.Vector3(1,0,0),d.normalize());return add(m)};
 const host=document.querySelector('.vzk-3dov')||A.renderer.domElement.parentElement;const r=A.renderer.domElement.getBoundingClientRect(),hr=host.getBoundingClientRect();
 const lab=(P,html,cls)=>{const v=V(P).project(A.cam);const d=document.createElement('div');d.className='vzk-ov-l pom demo-l '+cls;d.innerHTML=html;d.style.position='absolute';d.style.left=(r.left-hr.left+(v.x+1)/2*r.width)+'px';d.style.top=(r.top-hr.top+(1-v.y)/2*r.height)+'px';d.style.transform='translate(-50%,-50%)';host.appendChild(d);return d};
 const cross=(P,col,s=60)=>line([[P[0]-s,P[1],P[2]],[P[0]+s,P[1],P[2]],[P[0],P[1]-s,P[2]],[P[0],P[1]+s,P[2]],[P[0],P[1],P[2]-s],[P[0],P[1],P[2]+s]],col);
 const lerp=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);const len=(a,b)=>Math.round(Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]));
 const brMesh=q=>{let f=null;const M=V(q.a).add(V(q.b)).multiplyScalar(0.5);sc.traverse(o=>{if(o.isMesh&&o.userData.br){o.geometry.computeBoundingBox();const c=o.geometry.boundingBox.getCenter(new T.Vector3());if(c.distanceTo(M)<0.01)f=o}});return f};
 sc.traverse(o=>{if(o.isMesh&&o.userData.br)o.visible=true});
 if(mode==='draw'){const q=BR[7],m=brMesh(q);if(m)m.visible=false;const a=q.a,b=q.b;
  box(a,b,0x7FD1FF,0.45);line([a,b],0xFFFFFF);cross(a,0x9BE89B,70);cross(b,0x9BE89B,70);
  lab(a,'V9 · horný pás','hint');lab(lerp(a,b,0.5),`<b>${len(a,b)}</b> · 52°`,'ovl');lab(lerp(b,[b[0],b[1],b[2]+400],1),'V7 · horný pás · klik = koniec','hint');
  lab(lerp(a,[a[0]+500,a[1]-200,a[2]-300],1),'Esc = zrušiť · Shift = voľne','ovs');}
 if(mode==='edit'){const q=BR[6],m=brMesh(q);const a=q.a,b=q.b;if(m){m.material.emissive&&m.material.emissive.set(0x0A3A55)}
  box(a,b,0x7FD1FF,0.25);const n=[0,0,0];line([a,b],0x7FD1FF);cross(b,0xFFFFFF,80);
  const c=lerp(a,b,0.82);line([b,c],0x7FD1FF);lab(lerp(b,c,0.5),'230','dim');lab(lerp(b,[b[0],b[1],b[2]+350],1),'koniec – ťahaj po páse · Delete = zmazať','hint');
  lab(lerp(a,b,0.45),`<b>${len(a,b)}</b>`,'ovl');lab(lerp(a,[a[0]-400,a[1],a[2]+200],1),'<span class="on">30×80</span><span>40×100</span><span>pás</span>','wch');}
 if(mode==='rep'){const q=BR[6],a=q.a,b=q.b;line([a,b],0x7FD1FF);[1,2,3].forEach(k=>{const dy=-962*k;const a2=[a[0],a[1]+dy,a[2]],b2=[b[0],b[1]+dy,b[2]];box(a2,b2,0x7FD1FF,0.22);line([a2,b2],0x5A8FB0)});
  lab(lerp(a,b,0.5),'<b>'+len(a,b)+'</b>','ovl');lab([b[0],b[1]-962*3,b[2]+400],'↻ opakovať · 3 polia ďalej · Enter = vložiť','act');}
 A.need();},mode);
for(const m of ['draw','edit','rep']){await stage(m);await W(700);await p.screenshot({path:`/tmp/wr/zd_${m}.png`});}
console.log('ERR',E.join('|'));}
