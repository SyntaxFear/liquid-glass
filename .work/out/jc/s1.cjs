const O=__dirname+'/'
module.exports=async({open,ok})=>{
 const shot=async(p,n)=>p.locator('main').screenshot({path:O+n+'.png'})
 const sample=async(p,sel,ms,fields)=>p.evaluate(async([sel,ms])=>{const out=[],t0=performance.now();while(performance.now()-t0<ms){const e=document.querySelector(sel);if(e){const c=getComputedStyle(e),r=e.getBoundingClientRect();out.push([Math.round(performance.now()-t0),+(+c.opacity).toFixed(2),c.scale,Math.round(r.width*10)/10,Math.round(r.x),Math.round(r.y)].join('/'))}else out.push([Math.round(performance.now()-t0),'-'].join('/'));await new Promise(requestAnimationFrame)}return out.join('  ')},[sel,ms])
 for(const theme of ['light','dark']){
  let p=await open('glass-message-basic',{theme})
  const m=p.locator('[data-glass-message]')
  await m.nth(0).hover(); await p.waitForTimeout(400); 
  const b=m.nth(0).locator('button'); console.log('buttons',await b.evaluateAll(x=>x.map(e=>[e.ariaLabel,e.offsetWidth,e.offsetHeight,e.title].join('|'))))
  await b.nth(2).hover(); await p.waitForTimeout(900); await shot(p,'msg-tip-'+theme)
  await b.nth(0).click(); await p.waitForTimeout(900); await shot(p,'msg-react-'+theme)
  await p.keyboard.press('Escape'); await p.waitForTimeout(400)
  await p.keyboard.press('Tab');await p.keyboard.press('Tab'); await p.waitForTimeout(500); await shot(p,'msg-focus-'+theme)
  await p.context().close()
  p=await open('glass-message-scroller-basic',{theme})
  const v=p.locator('[role=log]'); await v.hover(); await p.mouse.wheel(0,-260); 
  console.log('jump in',await sample(p,'[data-glass-skip].bottom-3 > div',800)); await shot(p,'scr-up-'+theme)
  await p.locator('[data-glass-skip].bottom-3 button').click(); console.log('jump out',await sample(p,'[data-glass-skip].bottom-3 > div',900))
  if(theme=='light'){await p.mouse.move(5,5);await v.hover(); await p.locator('textarea').fill('hello');await p.keyboard.press('Enter');await p.waitForTimeout(1500);await v.hover();await p.mouse.wheel(0,-300);await p.waitForTimeout(2500);await shot(p,'scr-new-'+theme)}
  await p.context().close()
  p=await open('glass-attachment-basic',{theme})
  await p.locator('[data-glass-attachment]').nth(1).hover();await p.waitForTimeout(900);await shot(p,'att-tip-'+theme)
  await p.locator('[data-glass-attachment]').nth(0).locator('button').last().click()
  console.log('att leave',await p.evaluate(async()=>{const o=[],t=performance.now();while(performance.now()-t<500){o.push(Math.round(performance.now()-t)+':'+[...document.querySelectorAll('[data-glass-attachment]')].map(e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return [Math.round(r.x),Math.round(r.width),(+c.opacity).toFixed(2)].join(',')}).join(' | '));await new Promise(requestAnimationFrame)}return o.join('\n')}))
  await shot(p,'att-after-'+theme); await p.context().close()
  p=await open('glass-attachment-states',{theme}); await p.locator('[data-glass-attachment=failed]').last().hover(); await p.waitForTimeout(800); await shot(p,'att-states-'+theme); await p.context().close()
  p=await open('glass-message-status',{theme}); await p.getByRole('button',{name:'Retry'}).click(); await p.waitForTimeout(300); await shot(p,'st-sending-'+theme); await p.waitForTimeout(3300); await shot(p,'st-read-'+theme); await p.context().close()
 }
 const p=await open('glass-message-basic',{phone:true}); await p.locator('[data-glass-message-bubble]').nth(0).tap(); await p.waitForTimeout(600); await shot(p,'msg-tap'); await p.context().close()
}
