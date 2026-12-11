module.exports=async({open,ok})=>{
 {const p=await open('over',{theme:'dark',nogl:true,width:1000,height:900});p.setDefaultTimeout(4000)
 const w=p.locator('[data-inside=window]');const vis=()=>w.isVisible().catch(()=>false)
 const T={select:()=>w.locator('[data-slot=select-trigger]').click(),combobox:()=>w.getByPlaceholder('Town').click(),day:()=>w.locator('button[aria-haspopup=dialog]').first().click(),tip:async()=>{await w.getByRole('button',{name:'Say'}).focus();await w.getByRole('button',{name:'tip'}).hover();await p.waitForTimeout(500)},hover:async()=>{await w.getByRole('button',{name:'Say'}).focus();await w.getByText('Ana').hover();await p.waitForTimeout(700)},menu:()=>w.getByRole('button',{name:'Menu'}).click(),pop:()=>w.getByRole('button',{name:'Pop',exact:true}).click(),ask:()=>w.getByRole('button',{name:'Ask'}).click(),second:()=>w.getByRole('button',{name:'Second'}).click()}
 for(const k in T){try{if(!await vis()){await p.getByRole('button',{name:'Window',exact:true}).click();await p.waitForTimeout(800)}
  await T[k]();await p.waitForTimeout(500);if(k==='combobox')await p.screenshot({path:`R4.2-${process.env.TAG}-1open.png`});await p.keyboard.press('Escape');await p.waitForTimeout(700);if(k==='combobox')await p.screenshot({path:`R4.2-${process.env.TAG}.png`});const s=await vis();ok('window, '+k+': first Escape leaves it',s)
  if(s){await p.mouse.move(2,2);await p.keyboard.press('Escape');await p.waitForTimeout(600);ok('   second closes it',!await vis())}}catch(e){console.log(k,e.message.slice(0,150))}}
 await p.context().close()}
 {const p=await open('glass-action-bar-basic',{theme:'dark',nogl:true,width:900,height:800});p.setDefaultTimeout(4000)
 const bar=p.locator('[role=toolbar]').first();const n=()=>p.locator('input:checked').count()
 console.log('chosen',await n());const b=bar.locator('button').nth(1);await b.focus();await b.hover();await p.waitForTimeout(1200)
 console.log(await p.evaluate(()=>[...document.querySelectorAll('[popover][data-open]')].map(e=>e.dataset.slot).join()))
 await p.keyboard.press('Escape');await p.waitForTimeout(500);ok('action bar: a tooltip goes first',await n()>0);await p.keyboard.press('Escape');await p.waitForTimeout(500);ok('   then the choice',await n()===0)}
}
