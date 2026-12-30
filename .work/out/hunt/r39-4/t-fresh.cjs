const fs=require('fs')
module.exports=async({open,ok,settle,K,V})=>{const n=process.env.N,o=JSON.parse(fs.readFileSync(__dirname+'/'+n+'.json')),phone=V==='phone'
 const p=await open('s/'+process.env.S,{width:o.vp.width,height:o.vp.height,touch:phone,theme:o.dark,wait:0,lang:'en#'+encodeURIComponent(o.st)})
 await K.count(p);await settle(p,5000)
 for(let i=0;i<4;i++){const d=await p.evaluate(async()=>{draws=0;await new Promise(r=>setTimeout(r,2000));return draws});console.log('draws/2s',d);if(!d)break}
 await p.mouse.move(1,1);await p.screenshot({path:__dirname+'/'+n+'-b.png',fullPage:true,timeout:60000})
 K.compare(n,__dirname+'/'+n+'-b.png',await K.boxes(p),await p.evaluate(()=>document.querySelector('#root').innerText.replace(/^(.+)\n+\1$/gm,'$1')),ok);await p.done()}
