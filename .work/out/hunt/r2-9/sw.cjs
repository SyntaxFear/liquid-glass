const fs=require('fs'),P=__dirname
module.exports=async({open})=>{ const ids=(process.env.IDS||'glass-popover-basic,glass-input-basic,glass-button-clear,glass-accordion-basic').split(','); 
 for(const way of (process.env.WAYS||'once,late,fade').split(',')){ const p=await open(ids.join(','),{theme:'dark',width:760,height:1500,deviceScaleFactor:1}); await p.addScriptTag({path:P+'/motion.js'})
  await p.evaluate(way=>{const s=document.createElement('style');s.textContent=way==='fade'?'body,[data-stage]{transition:background-color .2s,color .2s}':'';document.head.append(s)},way)
  if(process.env.OPEN) {await p.locator(process.env.OPEN).first().click(); await p.waitForTimeout(+process.env.REST||9000)}
  if(way==='late') await p.emulateMedia({colorScheme:'light'})
  if(way==='late') await p.waitForTimeout(40)
  await p.evaluate(()=>{document.documentElement.dataset.theme='light'}); await p.waitForTimeout(3000)
  const c=await p.context().newCDPSession(p); const shot=async n=>fs.writeFileSync(`${P}/keep/${process.env.T||'main'}-${process.env.K||'x'}-${way}-${n}.png`,Buffer.from((await c.send('Page.captureScreenshot',{format:'png',captureBeyondViewport:false,clip:{x:0,y:0,width:760,height:1500,scale:1}})).data,'base64')); await shot('switched')
  await p.evaluate(()=>{window.__was=__grab();window.dispatchEvent(new Event('resize'))}); await p.waitForTimeout(1200); console.log(way,(await p.evaluate(()=>__diff())).join(' | ')||'nothing stale'); await shot('redrawn'); await p.context().close() } }
