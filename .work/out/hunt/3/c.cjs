// names sent, reset, focus rings, read-only presses
module.exports=async({open})=>{
 let p=await open('h3-size&nohint&filled',{nogl:true,height:1900,width:600}); const out=()=>p.locator('output').textContent()
 const send=async()=>p.evaluate(()=>{const f=document.querySelector('form');console.log;return [...new FormData(f)].map(([k,v])=>[k,typeof v=='string'?v:'file'])}); const bad=()=>p.evaluate(()=>[...document.querySelectorAll('form :invalid')].map(e=>[e.closest('[data-h]')?.dataset.h,e.validationMessage]).filter(x=>x[0]))
 const a=await send(); console.log('FILLED',JSON.stringify(a))
 // change everything by hand
 const F=n=>p.locator(`[data-h="${n}"]`)
 for(const n of ['Input','Textarea','Input Group','Password']){await F(n).locator('input,textarea').first().fill('changed')}
 await F('Native Select').locator('select').selectOption('lisbon')
 await F('Number').locator('button').first().click(); await F('Number split').locator('button').last().click()
 await F('Phone').locator('input[type=tel]').fill('5551112233')
 for(const n of ['Combobox'])  await F(n).locator('button[aria-label=Clear]').click()
 for(const n of ['Multi Select','Tags']) await F(n).locator('button[aria-label^=Remove]').first().click()
 for(const n of ['Date','Date Range','Time']){await F(n).locator('input:not([type=hidden])').first().click();await p.keyboard.type('11')}
 await F('Rich Text').locator('[contenteditable]').click();await p.keyboard.type('X')
 await p.waitForTimeout(300)
 const b=await send();console.log('CHANGED',JSON.stringify(b),'bad',JSON.stringify(await bad()));console.log('UNCHANGED?',b.filter((x,i)=>JSON.stringify(x)===JSON.stringify(a[i])).map(x=>x[0]).join())
 await p.locator('#reset').click();await p.waitForTimeout(900)
 const c=await send();console.log('RESET same as at first',JSON.stringify(c)===JSON.stringify(a),JSON.stringify(c.filter((x,i)=>JSON.stringify(x)!==JSON.stringify(a[i]))))
 console.log('sel',await F('Select').locator('button').first().textContent())
 await p.context().close()
}
