process.env.BARS='1'
const D=__dirname+'/'
const T0=Date.now(); const log=(...a)=>console.log(((Date.now()-T0)/1000).toFixed(1),...a)
module.exports=async({open,ok})=>{
  for (const [n,o] of [['ph',{theme:'dark',phone:true}],['phnogl',{theme:'dark',phone:true,nogl:true}],['short',{theme:'dark',width:900,height:640,nogl:true}]]){
  const p=await open('glass-video-player-basic',o); await p.evaluate(()=>document.querySelectorAll('video').forEach(v=>v.muted=true))
  const b=await p.locator('button[aria-label^="Options"]').boundingBox(); if(o.phone) await p.touchscreen.tap(b.x+b.width/2,b.y+b.height/2); else await p.mouse.click(b.x+b.width/2,b.y+b.height/2)
  for (const t of [500,1500,3000]) { await p.waitForTimeout(t); log(n,t,JSON.stringify(await p.evaluate(()=>{const m=document.querySelector('[role=menu]');const r=e=>{const q=e.getBoundingClientRect();return [q.left,q.top,q.width,q.height].map(Math.round).join()};const out=[r(m)+' mh='+getComputedStyle(m).maxHeight];m.querySelectorAll('*').forEach(e=>{if(e.scrollHeight>e.clientHeight+1&&/auto|scroll/.test(getComputedStyle(e).overflowY))out.push(e.className.slice(0,60)+' '+r(e)+' st='+e.scrollTop+' sh='+e.scrollHeight+' ch='+e.clientHeight)});if(m.scrollHeight>m.clientHeight)out.push('self st='+m.scrollTop+' sh='+m.scrollHeight+' ch='+m.clientHeight);return out}))) }
  await p.screenshot({path:D+'vm-'+(process.env.TR||'main')+'-'+n+'.png'}); await p.context().close() }
}
