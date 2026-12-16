const wait=ms=>new Promise(r=>setTimeout(r,ms)),T=process.env.TAG
module.exports=async({open,browser})=>{ const p=await open('glass-multi-select-basic',{theme:'dark',dir:'rtl',width:700,height:360}); const b=p.getByRole('button',{name:/^Remove/}); while(await b.count()>1){await b.first().click();await wait(400)}
 await p.clock.install(); await p.clock.pauseAt(Date.now()+400); await wait(200); await b.first().dispatchEvent('click'); const fs=[]; let t=0
 for(let i=0;i<16;i++){ const ms=i<8?17:34; t+=ms; await p.evaluate(t=>document.getAnimations().forEach(a=>{a.pause();a.currentTime=t}),t); await p.clock.runFor(ms); await wait(120); const f=`sq-${T}-${i}.png`; await p.screenshot({path:f,clip:{x:170,y:120,width:360,height:70}}); fs.push([T+' '+t,f]) }
 await require('/home/user/liquid-glass/.work/tools/lib.cjs').montage(browser,`seq-${T}.png`,4,360,fs) }
