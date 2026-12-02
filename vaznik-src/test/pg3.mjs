export default async()=>{await W(2000);
await p.evaluate(()=>{const A=window.__vzk;A.ctl.target.set(4.4,8.5,0.8);A.cam.position.set(1.6,8.0,1.6);A.ctl.update();A.need()});await W(1500);await p.screenshot({path:'/tmp/wr/gl2.png'});
await p.evaluate(()=>{const A=window.__vzk;A.ctl.target.set(4.4,8.5,0.6);A.cam.position.set(4.0,8.3,-1.5);A.ctl.update();A.need()});await W(1500);await p.screenshot({path:'/tmp/wr/gl3.png'});}
