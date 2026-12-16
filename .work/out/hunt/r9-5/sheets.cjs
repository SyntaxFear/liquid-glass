const L=require('/home/user/liquid-glass/.work/tools/lib.cjs'),path=require('path')
;(async()=>{const b=await L.launch(),s=await L.serve(path.join(__dirname,process.env.LAB||'lab-main'));const t0=Date.now()
for(const th of (process.env.THEME||'dark').split(',')){const c=await b.newContext({viewport:{width:+process.env.W||1240,height:+process.env.H||1500},colorScheme:th,reducedMotion:process.env.RED?'reduce':'no-preference'}),p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message.slice(0,200)))
 await p.goto(s.url+'index.html?theme='+th);await p.waitForFunction('window.ready')
 for(const id of process.argv.slice(2)){await p.evaluate(i=>show(i),id);let last='',same=0;const t=Date.now();while(Date.now()-t<(+process.env.MAX||9000)&&same<2){await p.waitForTimeout(700);const h=require('crypto').createHash('md5').update(await p.screenshot()).digest('hex');same=h===last?same+1:0;last=h}
  const h=await p.evaluate(()=>document.querySelector('[data-stage] > *').getBoundingClientRect().height);await p.screenshot({path:`${__dirname}/${id}-${th}${process.env.LAB?'-fix':''}.png`,clip:{x:0,y:0,width:+process.env.W||1240,height:Math.min(+process.env.H||1500,h+10)}});console.log(id,th,Date.now()-t0)}
 await c.close()}
await b.close();s.close()})()
