const b=(p,n)=>p.getByRole('button',{name:n,exact:true}), S=process.env.PATCH==='1'?'after':'before'
const vis = (p)=>p.evaluate(()=>[...document.querySelectorAll('[role=dialog],[role=alertdialog],[data-slot$=-content][popover]')].filter(e=>e.checkVisibility()&&!e.hasAttribute('data-ending-style')&&getComputedStyle(e).opacity>.9).map(e=>(e.dataset.slot||'window')+':'+(e.innerText||e.getAttribute('aria-label')||'').slice(0,18).replace(/\n/g,' ')))
module.exports = async ({ open, ok }) => {
  const h = await open('head',{theme:'dark',nogl:true,height:700}); await b(h,'Search').dblclick({delay:60}); await h.waitForTimeout(900); ok('Command stays open', (await vis(h)).length===1)
  await h.mouse.click(20,600); await h.waitForTimeout(600); ok('dim shuts Command',(await vis(h)).length===0)
  const p = await open('nest',{theme:'dark',nogl:true,height:760}); p.setDefaultTimeout(8000)
  const words=async(press,sel)=>{ await p.evaluate((sel)=>{window.__w=[];const t=performance.now();const f=()=>{const e=document.querySelector(sel);const s=e&&(e.innerText||'').replace(/\s+/g,' ').slice(0,60);if(__w.at(-1)!==s)__w.push(s);if(performance.now()-t<900)requestAnimationFrame(f)};f()},sel); await press(); await p.waitForTimeout(950); return p.evaluate(()=>__w) }
  await b(p,'Win Guide').click(); await p.waitForTimeout(700); console.log('window', await words(()=>p.getByRole('dialog').getByRole('button',{name:'Close'}).click(),'[role=dialog]'))
  await b(p,'Win Driver').click(); await p.waitForTimeout(700); console.log('window again', await vis(p)); await p.getByRole('dialog').getByRole('button',{name:'Close'}).click(); await p.waitForTimeout(400)
  await b(p,'Tour').click(); await p.waitForTimeout(700); await b(p,'Next').click(); await p.waitForTimeout(700); console.log('tour', await words(()=>b(p,'Done').click(),'[role=dialog]')); await b(p,'Tour').click(); await p.waitForTimeout(700); console.log('tour again', await vis(p)); await p.keyboard.press('Escape'); await p.waitForTimeout(500)
  await b(p,'NestSheet').click(); await p.waitForTimeout(900); await b(p,'AskSheet').click(); await p.waitForTimeout(900); await p.screenshot({path:__dirname+'/g-nest-0.png'}); await p.evaluate(()=>{const c=[...document.querySelectorAll('button')].find(e=>e.textContent==='DiscardSheet'); setTimeout(()=>c.click(),30)}); await p.waitForTimeout(100); await p.screenshot({path:__dirname+`/g-nest-${S}.png`})
  if (S==='after') return
  const o = await open('over',{theme:'dark',nogl:true,height:860}); o.setDefaultTimeout(8000)
  await b(o,'Window').click(); await o.waitForTimeout(700); await b(o,'Toast').click(); await o.waitForTimeout(500); await o.getByRole('dialog').getByRole('button',{name:'Say'}).focus(); await o.keyboard.press('Escape'); await o.waitForTimeout(400); console.log('window after Escape with a toast out', await vis(o))
  await b(o,'Leave').dblclick({delay:60}); await o.waitForTimeout(700); console.log('popconfirm', await vis(o)); await o.keyboard.press('Escape'); await o.waitForTimeout(500); console.log(await vis(o))
}
