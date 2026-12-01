export default async()=>{await p.evaluate(()=>{window.__sps.libOpen=true;window.__sps.tab='ty';window.__sps.onlyUsed=true;document.querySelector('[data-wk="0"]').click();});await W(1500);await p.evaluate(()=>document.querySelector('[data-wk="1"]').click());await W(2500);
await p.evaluate(()=>{document.querySelector('[data-sela="D02"]').click()});await W(3000);
await p.evaluate(()=>{const A=window.__vzk;A.ctl.target.set(4.5,0.3,0.0);A.cam.position.set(1.2,-3.6,3.6);A.ctl.update();A.need()});await W(2000);
const V=['1','2','3','4','5','6','7','8','9'];
for(const id of V){await p.evaluate(id=>{const A=window.__vzk,T=A.THREE;const D=window.__dd=window.__dd||{X:[]};D.X.forEach(o=>o.parent&&o.parent.remove(o));D.X=[];
 const S=[];A.scene.traverse(o=>{if(o.isSprite&&o.userData.tyDot)S.push(o)});if(!D.s0)D.s0=S.map(o=>[o,o.material.map,o.scale.x]);D.s0.forEach(([o,m,k])=>{o.material.map=m;o.scale.set(k,k,1);o.visible=true;o.material.needsUpdate=true});
 const tex=f=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');f(g);return new T.CanvasTexture(c)};
 const setT=(t,k)=>S.forEach(o=>{o.material.map=t;o.scale.set(k,k,1);o.material.needsUpdate=true});
 const add=o=>{A.scene.add(o);D.X.push(o)};
 const base=S.map(o=>o.position.clone().add(new T.Vector3(0,0,-0.03)));
 if(id==='2')setT(D.s0[0][1],0.0042);
 if(id==='3')setT(tex(g=>{g.beginPath();g.arc(32,32,24,0,7);g.lineWidth=8;g.strokeStyle='#4FA3FF';g.stroke()}),0.011);
 if(id==='4'){S.forEach(o=>o.scale.set(0.00001,0.00001,1));base.forEach(P=>{const l=new T.Line(new T.BufferGeometry().setFromPoints([P,P.clone().add(new T.Vector3(0,0,0.35))]),new T.LineBasicMaterial({color:0x4FA3FF}));add(l);const s=new T.Sprite(new T.SpriteMaterial({map:D.s0[0][1],depthTest:false,sizeAttenuation:false}));s.scale.set(.005,.005,1);s.position.copy(P).add(new T.Vector3(0,0,0.35));add(s)})}
 if(id==='5'){S.forEach(o=>o.scale.set(0.00001,0.00001,1));base.forEach(P=>{const r=new T.Mesh(new T.RingGeometry(0.09,0.12,40),new T.MeshBasicMaterial({color:0x4FA3FF,transparent:true,opacity:.85,side:T.DoubleSide,depthTest:false}));r.position.copy(P).add(new T.Vector3(0,0,-0.02));add(r)})}
 if(id==='6')setT(tex(g=>{const gr=g.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(120,190,255,1)');gr.addColorStop(.35,'rgba(79,163,255,.55)');gr.addColorStop(1,'rgba(79,163,255,0)');g.fillStyle=gr;g.fillRect(0,0,64,64)}),0.03);
 if(id==='7')setT(tex(g=>{g.beginPath();g.moveTo(32,60);g.lineTo(10,14);g.lineTo(54,14);g.closePath();g.fillStyle='#4FA3FF';g.fill();g.lineWidth=3;g.strokeStyle='#0C2A4A';g.stroke()}),0.012);
 if(id==='8'){S.forEach(o=>o.scale.set(0.00001,0.00001,1));A.scene.traverse(o=>{if(o.isMesh&&o.userData.spid&&o.material.color&&o.material.color.getHex()===0x4fa3ff){o.material.emissive.set(0x4FA3FF);}})}
 if(id==='9')setT(tex(g=>{g.fillStyle='#4FA3FF';g.fillRect(14,14,36,36);g.lineWidth=4;g.strokeStyle='#0C2A4A';g.strokeRect(14,14,36,36)}),0.007);
 A.need();},id);await W(1100);await p.screenshot({path:`/tmp/wr/dt_${id}.png`,clip:{x:100,y:120,width:1000,height:720}});
 await p.evaluate(()=>{const A=window.__vzk;A.scene.traverse(o=>{if(o.isMesh&&o.userData.spid&&o.material.emissive&&o.material.emissive.getHex()===0x4fa3ff)o.material.emissive.set(0x185FA5)})});}
}
