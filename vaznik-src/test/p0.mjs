export default async()=>{await W(4000);await p.screenshot({path:'/tmp/wr/p0.png'});console.log('T',await p.evaluate(()=>document.body.innerText.slice(0,400)));}
