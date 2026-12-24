const fs=require('fs'),P=__dirname
module.exports=async({open})=>{ const ids=['glass-dropdown-menu-basic','glass-select-basic','glass-multi-select-basic','glass-color-picker-basic']
 for(const from of ['dark','light']){ const to=from==='dark'?'light':'dark'; const p=await open(ids.join(','),{theme:from,width:760,height:2100,deviceScaleFactor:1}); await p.addScriptTag({path:P+'/motion.js'}); p.setDefaultTimeout(9000); const c=await p.context().newCDPSession(p)
  const turn=t=>p.evaluate(t=>{document.documentElement.dataset.theme=t},t)
  for(const [d,role] of [['glass-dropdown-menu-basic','menuitem'],['glass-select-basic','option']]){ const s=p.locator(`[data-stage="${d}"]`); await turn(from); await p.waitForTimeout(1500); await s.locator('button').first().click(); await p.waitForTimeout(5000)
   await p.evaluate(({role,to})=>{const f=e=>{if(e.target.closest(`[role=${role}]`)){document.documentElement.dataset.theme=to;removeEventListener('click',f,true)}};addEventListener('click',f,true)},{role,to})
   await p.getByRole(role).nth(1).click(); await p.waitForTimeout(6000); console.log('theme now',await p.evaluate(()=>document.documentElement.dataset.theme)); await p.mouse.move(3,3); await p.waitForTimeout(800)
   const shot=async n=>{const b=await s.boundingBox();fs.writeFileSync(`${P}/keep/pick-${process.env.T}-${to}-${d}-${n}.png`,Buffer.from((await c.send('Page.captureScreenshot',{format:'png',clip:{x:b.x,y:b.y+await p.evaluate(()=>scrollY),width:b.width,height:Math.min(b.height,420),scale:1}})).data,'base64'))}; await shot('after')
   await p.evaluate(()=>{window.__was=__grab();window.dispatchEvent(new Event('resize'))}); await p.waitForTimeout(1500); console.log(process.env.T,to,d,(await p.evaluate(()=>__diff())).join(' | ')||'nothing stale'); await shot('redrawn') }
  await p.context().close() } }
