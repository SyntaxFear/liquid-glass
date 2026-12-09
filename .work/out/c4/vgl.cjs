process.env.BARS='1'
const fs=require('fs'),D=__dirname+'/',W=process.env.AS||'after'
const vid=c=>c.route(/m\.webm$/,r=>r.fulfill({body:fs.readFileSync(D+'m.webm'),contentType:'video/webm',headers:{'accept-ranges':'bytes'}}))
module.exports=async({open,ok})=>{
 const TH=process.env.TH||'dark',sfx=TH==='dark'?'':'-light',GL=!process.env.GL
 for(const s of (process.env.S||'att,plain,copy,video').split(',')){
  const p=await open('v-all',{theme:TH,nogl:GL,height:800,query:'s='+s});p.setDefaultTimeout(60000)
  if(s==='video'){await vid(p.context());await p.reload();await p.waitForTimeout(2500)}
  if(s==='att'){await p.locator('[data-t=a]').hover();await p.waitForTimeout(600)}
  const n={att:'R4-6.3',plain:'R4-6.4',copy:'R4-6.5',video:'R4-6.6'}[s]
  await p.locator('[data-stage]').screenshot({path:D+'gl/'+n+'-'+W+sfx+'.png'})
  if(s==='plain')console.log(await p.evaluate(()=>{const m=[...document.querySelectorAll('[data-glass-message]')];return m.map((e,i)=>i?Math.round(e.getBoundingClientRect().top-m[i-1].getBoundingClientRect().bottom):'').join(' ')}))
  await p.context().close()}
}
