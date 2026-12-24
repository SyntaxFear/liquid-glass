module.exports=async({open,ok})=>{const p=await open('Own',{width:480,height:1000,wait:process.env.NOGL?1500:4000,nogl:!!process.env.NOGL,theme:process.env.THEME||'light'});const w=n=>p.waitForTimeout(n),k=p.keyboard
 const chk=(c,r)=>p.locator(`[data-c=${c}] [role=${r}]`).evaluateAll(a=>a.map(e=>e.getAttribute('aria-checked')).join())
 const S=()=>p.evaluate(()=>window.state)
 await p.getByRole('switch').click();await w(1500);await p.getByRole('button',{name:'Keep it on'}).click();await w(1500)
 ok('switch shows what the parent has',await chk('switch','switch')===String((await S()).on),[await chk('switch','switch'),(await S()).on].join(' / '))
 await p.locator('[data-c=toggle] button').click();await w(1500);await p.getByRole('button',{name:'Keep it on'}).click();await w(1200)
 ok('toggle',await p.locator('[data-c=toggle] button').getAttribute('aria-pressed')===String((await S()).pin))
 await p.locator('[data-c=boxes]').getByText('Wed').click();await w(600);const b=await chk('boxes','checkbox');ok('checkboxes, two at most',b==='true,true,false',b+' / '+(await S()).days)
 await p.locator('[data-c=cards]').getByText('Wed').click();await w(600);const c=await chk('cards','checkbox');ok('choice cards, two at most',c==='true,true,false',c)
 const sl=p.locator('[data-c=slider] input,[data-c=slider] [role=slider]').first(),box=await p.locator('[data-c=slider]').boundingBox();const y=box.y+box.height-14
 await p.mouse.move(box.x+box.width*.3,y);await p.mouse.down();await p.mouse.move(box.x+box.width*.9,y,{steps:12});await w(300);await p.mouse.up();await w(1500)
 const v=await sl.evaluate(e=>e.value??e.getAttribute('aria-valuenow'));ok('slider, 60 at most',+v===(await S()).price,v+' / '+(await S()).price)
 await sl.focus();for(let i=0;i<5;i++)await k.press('ArrowRight');await w(500);const v2=await sl.evaluate(e=>e.value??e.getAttribute('aria-valuenow'));ok('slider by keys',+v2===(await S()).price,v2)
 const kn=p.locator('[data-c=knob] input,[data-c=knob] [role=slider]').first();await kn.focus();await k.press('End');await w(900);const kv=await kn.evaluate(e=>e.value??e.getAttribute('aria-valuenow'));ok('knob',+kv===(await S()).gain,kv+' / '+(await S()).gain)
 await p.locator('[data-c=radio]').getByText('Pro').click();await w(900);const r=await chk('radio','radio');ok('radio, a save that fails',r==='true,false',r+' / '+(await S()).plan)
 // and what is taken still is
 await p.locator('[data-c=boxes]').getByText('Mon').click();await w(200);await p.locator('[data-c=boxes]').getByText('Wed').click();await w(600);ok('a choice that is taken',await chk('boxes','checkbox')==='false,true,true')
 await p.getByRole('switch').focus();await k.press('Space');await w(1300);await p.getByRole('button',{name:'Turn off'}).click();await w(1300);ok('answered yes: off',await chk('switch','switch')==='false')
 await p.mouse.move(2,2);await w(1500);await p.screenshot({path:`${__dirname}/own-${process.env.PATCH?'fixed':process.argv[2]}.png`})
 if(p.errs.length)console.log(p.errs)}
