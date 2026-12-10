process.env.BARS='1'
const W=(process.env.W||'Dialog,Sheet').split(',')
module.exports=async({open,ok})=>{
 const p=await open('over',{theme:'dark',nogl:true,width:1000,height:800})
 const where={Dialog:'dialog',Sheet:'sheet',Side:'side',Popover:'popover',Window:'window'}
 for(const n of W){
  const box=`[data-inside=${where[n]}]`
  const openIt=async()=>{ if(!await p.locator(box).isVisible().catch(()=>false)){await p.getByRole('button',{name:n,exact:true}).first().click();await p.waitForTimeout(700)}}
  const acts={
   select:l=>l.locator('[role=combobox],button[aria-haspopup=listbox]').first().click(),
   town:l=>l.getByPlaceholder('Town').click(),
   day:l=>l.locator('[data-slot="input-group-button"],button[aria-label*=alendar i]').last().click(),
   tip:l=>l.getByRole('button',{name:'tip'}).hover(),
   ask:l=>l.getByRole('button',{name:'Ask'}).click(),
   ana:l=>l.getByText('Ana',{exact:true}).hover(),
   menu:l=>l.getByRole('button',{name:'Menu'}).click(),
   pop:l=>l.getByRole('button',{name:'Pop',exact:true}).click(),
   second:l=>l.getByRole('button',{name:'Second'}).click()}
  for(const [k,f] of Object.entries(acts)){
   await openIt(); try{await f(p.locator(box))}catch(e){console.log(n,k,'CANNOT',e.message.slice(0,200));continue}
   await p.waitForTimeout(700); await p.screenshot({path:`b-${n}-${k}.png`})
   const count=()=>p.evaluate(()=>[...document.querySelectorAll('[role=listbox],[role=menu],[role=dialog],[role=alertdialog],[role=tooltip]')].filter(e=>e.checkVisibility({opacityProperty:true,visibilityProperty:true})&&e.getBoundingClientRect().width).map(e=>e.getAttribute('role')+(e.hasAttribute('data-open')?'*':'')).join())
   const a=await count(); await p.keyboard.press('Escape'); await p.waitForTimeout(600)
   const still=await p.locator(box).isVisible().catch(()=>false)
   const foc=await p.evaluate(()=>(document.activeElement?.getAttribute('aria-label')||document.activeElement?.textContent||document.activeElement?.placeholder||document.activeElement?.tagName||'').slice(0,20))
   let out='' 
   if(still&&!['tip','ana','second'].includes(k)){ await f(p.locator(box)).catch(()=>{}); await p.waitForTimeout(700); const b=await p.locator(box).boundingBox(); await p.mouse.click(b.x+b.width-3,b.y+ 6); await p.waitForTimeout(600); out=' outside→ '+await count()+' box '+await p.locator(box).isVisible().catch(()=>false)}
   console.log(n,k,'open:',a,'| after Esc box',still,await count(),'focus',foc,out)
   await p.mouse.move(5,400); await p.waitForTimeout(200)
  }
  await openIt(); await p.locator(box).getByRole('button',{name:'Say'}).click(); await p.waitForTimeout(1200); await p.screenshot({path:`b-${n}-say.png`})
  console.log('toast rect',await p.evaluate(()=>[...document.querySelectorAll('[data-slot=toast]')].map(e=>{const b=e.getBoundingClientRect();const t=document.elementFromPoint(b.x+b.width/2,b.y+b.height/2);return [b.x,b.y,b.width,e.contains(t),!!e.closest('[inert]')]})))
  await p.keyboard.press('Escape');await p.waitForTimeout(500);console.log('esc after toast, box',await p.locator(box).isVisible().catch(()=>false),'toasts',await p.locator('[data-slot=toast]').count())
  for(let i=0;i<3;i++){if(await p.locator(box).isVisible().catch(()=>false)){await p.keyboard.press('Escape');await p.waitForTimeout(500)}}
  await p.waitForTimeout(200)
 }}
