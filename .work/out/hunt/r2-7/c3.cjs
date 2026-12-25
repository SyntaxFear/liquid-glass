const D=__dirname+'/'
const T0=Date.now(); const log=(...a)=>console.log(((Date.now()-T0)/1000).toFixed(1),...a)
module.exports=async({open,ok})=>{
  const p=await open('glass-video-player-basic',{theme:'dark',phone:true}); await p.evaluate(()=>document.querySelectorAll('video').forEach(v=>v.muted=true))
  await p.touchscreen.tap(195,130); await p.waitForTimeout(900)
  const b=await p.locator('button[aria-label^="Options"]').boundingBox(); await p.touchscreen.tap(b.x+b.width/2,b.y+b.height/2)
  for (const t of [300,600,1100,2000]) { await p.waitForTimeout(t); await p.screenshot({path:D+'vp-'+t+'.png'}); log(t,JSON.stringify(await p.evaluate(()=>{const m=document.querySelector('[role=menu]');const r=e=>{const q=e.getBoundingClientRect();return [q.left,q.top,q.width,q.height].map(Math.round).join()};return [r(m),m.scrollTop,[...m.querySelectorAll('[role^=menuitem]')].map(r).slice(0,3).join(' | '),document.scrollingElement.scrollTop, m.closest('[data-glass-popup]')&&r(m.closest('[data-glass-popup]'))]}))) }
  await p.context().close()
}
