process.env.BARS='1'
const D=__dirname+'/'
const T0=Date.now(); const log=(...a)=>console.log(((Date.now()-T0)/1000).toFixed(1),...a)
const F=(p)=>p.evaluate(()=>{const e=document.activeElement;return e.tagName+' '+(e.getAttribute('aria-label')||e.textContent.slice(0,40))+' v='+(e.value||'')+' vt='+e.getAttribute('aria-valuetext')})
const S=(p)=>p.evaluate(()=>[...document.querySelectorAll('video,audio')].map(v=>({t:+v.currentTime.toFixed(1),d:+(+v.duration).toFixed(1),p:v.paused,vol:v.volume,m:v.muted,r:v.playbackRate,e:v.error&&v.error.code})))
module.exports=async({open,ok})=>{
  const o={theme:'dark',width:900,height:640}
  let p=await open('glass-video-player-basic',o)
  await p.evaluate(()=>document.querySelectorAll('video').forEach(v=>v.muted=true))
  for(let i=0;i<8;i++){await p.keyboard.press('Tab'); log('v tab',await F(p))}
  await p.screenshot({path:D+'v0.png'})
  await p.keyboard.press('Shift+Tab');await p.keyboard.press('k'); await p.waitForTimeout(1500); log('k',JSON.stringify(await S(p))); await p.keyboard.press('c'); await p.waitForTimeout(700); await p.screenshot({path:D+'v1.png'})
  await p.keyboard.press('ArrowRight'); await p.waitForTimeout(500); log('right',JSON.stringify(await S(p))); await p.screenshot({path:D+'v2.png'})
  await p.keyboard.press('ArrowUp'); await p.waitForTimeout(200); log('up',JSON.stringify(await S(p))); await p.keyboard.press('m'); 
  await p.locator('button[aria-label^="Options"]').focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(900); await p.screenshot({path:D+'v3.png'}); log('menu',await F(p)); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await p.waitForTimeout(600); log(JSON.stringify(await S(p)),await F(p))
  await p.evaluate(()=>{const v=document.querySelector('video');v.muted=true;v.currentTime=11.5;v.play()}); await p.waitForTimeout(1800); await p.screenshot({path:D+'v4.png'}); log('end',JSON.stringify(await S(p)))
  await p.context().close()
  p=await open('glass-video-player-basic',{theme:'dark',phone:true}); await p.evaluate(()=>document.querySelectorAll('video').forEach(v=>v.muted=true))
  await p.touchscreen.tap(195,200); await p.waitForTimeout(900); await p.screenshot({path:D+'v5.png'}); const b=await p.locator('button[aria-label^="Options"]').boundingBox(); await p.touchscreen.tap(b.x+b.width/2,b.y+b.height/2); await p.waitForTimeout(900); await p.screenshot({path:D+'v6.png'}); await p.context().close()
}
