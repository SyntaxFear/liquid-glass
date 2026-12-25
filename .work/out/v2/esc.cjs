module.exports=async({open,ok})=>{
 const p=await open('acc',{theme:'dark',nogl:!process.env.GL,width:900,height:900});p.setDefaultTimeout(4000)
 const st=async n=>String(await p.locator(`[data-inside=${n}a]`).isVisible().catch(()=>false))
 for(const n of ['pg','in']){
  if(n==='in'){await p.keyboard.press('Escape');await p.waitForTimeout(700);await p.getByRole('button',{name:'Open',exact:true}).click();await p.waitForTimeout(700)}
  const w=p.locator(`[data-inside=${n}a]`)
  const up=async()=>{if(!await w.isVisible().catch(()=>false)){if(n==='in'&&!await p.getByRole('dialog').count()){await p.getByRole('button',{name:'Open',exact:true}).click();await p.waitForTimeout(600)}await p.locator('[data-slot=accordion-trigger]',{hasText:'Item '+n+'a'}).click();await p.waitForTimeout(900)}}
  const see=async k=>{const o=await p.evaluate(()=>[...document.querySelectorAll('[popover]')].filter(e=>e.matches(':popover-open')).map(e=>e.dataset.slot+(e.hasAttribute('data-ending-style')?'*':'')).join());await p.keyboard.press('Escape');await p.waitForTimeout(800);const s=await st(n);ok(n+' '+k+' first Escape leaves the card open',s==='true',`[${o}]`);
   const o2=await p.evaluate(()=>[...document.querySelectorAll('[popover]')].filter(e=>e.matches(':popover-open')).map(e=>e.dataset.slot).join());if(s==='true'){await p.keyboard.press('Escape');await p.waitForTimeout(800);ok(n+' '+k+' second closes it',await st(n)!=='true',`[${o2}]`);if(n==='in')ok('  dialog stays',await p.getByRole('dialog').count()===1)}}
  const T={combobox:async()=>w.getByPlaceholder('Town').click(),date:async()=>w.locator('[data-slot*=trigger]').nth(1).click(),select:async()=>w.getByRole('combobox',{name:'City'}).or(w.getByRole('button',{name:'City'})).first().click(),tip:async()=>{await w.getByRole('button',{name:'Say'}).focus();await w.getByRole('button',{name:'tip'}).hover();await p.waitForTimeout(500)},hover:async()=>{await w.getByRole('button',{name:'Say'}).focus();await w.getByText('Ana').hover();await p.waitForTimeout(700)},menu:async()=>w.getByRole('button',{name:'Menu'}).click(),pop:async()=>w.getByRole('button',{name:'Pop',exact:true}).click(),ask:async()=>w.getByRole('button',{name:'Ask'}).click(),second:async()=>w.getByRole('button',{name:'Second'}).click()}
  for(const k in T){try{await up();await T[k]();await p.waitForTimeout(500);await see(k)}catch(e){console.log(n,k,e.message.slice(0,200))}
   await p.mouse.move(2,2)}
 }
}
