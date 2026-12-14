// theme change, with and without a fade: what is stale, and how many pictures (fillRect with the page fill is one per paint; drawDom counted by getComputedStyle bursts)
const fs=require('fs'),H=__dirname+'/../hunt/r2-9',T=process.env.T
module.exports=async({open})=>{
 const ids=(process.env.IDS||'glass-input-basic,glass-button-clear,glass-accordion-basic,switch').split(',')
 for(const way of (process.env.WAYS||'once,fade,late').split(',')) for(const to of (process.env.TO||'light').split(',')){
  const p=await open(ids.join(','),{theme:to==='light'?'dark':'light',width:760,height:+process.env.H||1500,deviceScaleFactor:1})
  await p.addScriptTag({path:H+'/motion.js'})
  await p.evaluate(way=>{ const s=document.createElement('style');s.textContent=way==='fade'?'body,[data-stage]{transition:background-color .2s,color .2s}':way==='all'?'*{transition:background-color .3s,color .3s}':'';document.head.append(s)
   // A picture of the page clears its own sheet, which stands in no document, over its whole size first.
   window.__n=0;window.__t=[];const c=CanvasRenderingContext2D.prototype,o=c.clearRect;c.clearRect=function(x,y,w,h){if(!this.canvas.isConnected&&x===0&&y===0&&w===this.canvas.width&&h===this.canvas.height&&/again|glass-layer|paint/.test(new Error().stack)){window.__n++;__t.push(Math.round(performance.now()))}return o.call(this,x,y,w,h)} },way)
  if(process.env.OPEN){await p.locator(process.env.OPEN).first().click();await p.waitForTimeout(2500)}
  await p.waitForTimeout(1500)
  if(way==='late'){await p.emulateMedia({colorScheme:to});await p.waitForTimeout(40)}
  // The theme turns right after a glass has taken a picture (somebody typed, a list opened, the page scrolled): the picture is younger than 120 ms.
  if(way==='soon') await p.evaluate(()=>new Promise(ok=>{__n=0;dispatchEvent(new Event('resize'));const t=setInterval(()=>{if(__n){clearInterval(t);const o=performance.now.bind(performance),f=o();/* this machine draws in software: a frame here is ten of the owner's */performance.now=()=>f+(o()-f)*(o()-f<3500?0.02:1);requestAnimationFrame(()=>ok())}},1)}))
  await p.evaluate(to=>{__n=0;__t=[];window.__at=performance.now();document.documentElement.dataset.theme=to},to);await p.waitForTimeout(+process.env.MID||3000)
  const n=await p.evaluate(()=>[__n,[...new Set(__t.map(t=>Math.round((t-__at)/20)*20))].join()])
  if(process.env.SHOT) await p.screenshot({path:process.env.SHOT.replace('%',way)})
  await p.evaluate(()=>{window.__was=__grab();window.dispatchEvent(new Event('resize'))});await p.waitForTimeout(1200)
  console.log(T,way,'to',to,'pictures',n[0],'at',n[1],'|',(await p.evaluate(()=>__diff())).join(' | ')||'nothing stale');await p.context().close() } }
