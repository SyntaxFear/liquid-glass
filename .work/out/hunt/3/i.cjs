const L=require('/home/user/liquid-glass/.work/tools/lib.cjs')
module.exports=async({open,browser})=>{
 const p=await open('h3-reset',{nogl:true,height:1900,width:600});const fd=()=>p.evaluate(()=>Object.fromEntries(new FormData(document.querySelector('form'))));const look=()=>p.evaluate(()=>Object.fromEntries([...document.querySelectorAll('[data-h]')].map(h=>[h.dataset.h,[...h.querySelectorAll('[aria-checked=true],[data-selected],[role=slider],input[type=range]')].map(e=>(e.getAttribute('aria-label')||e.textContent||'').slice(0,8)+(e.getAttribute('aria-valuenow')||e.value||'')).join()])))
 console.log('first',JSON.stringify(await fd()),JSON.stringify(await look()))
 const F=n=>p.locator(`[data-h="${n}"]`)
 await F('Checkbox').locator('label').click();await F('Switch').locator('label').click();await F('Radio').getByText('Beta').click();
 for(const n of ['Slider','Knob']){await F(n).locator('input:not([type=hidden]),[role=slider]').first().focus();await p.keyboard.press('PageUp')}
 await F('Rating').locator('[role=radio]').nth(3).click({force:true});await F('Choice').getByText('Beta').click();await F('Listbox').getByText('Beta').click()
 await F('Select').locator('button').click();await p.waitForTimeout(500);await p.keyboard.press('ArrowDown');await p.keyboard.press('Enter');await p.waitForTimeout(500)
 await F('DateReel').locator('input:not([type=hidden])').first().focus();await p.keyboard.press('ArrowUp');await p.waitForTimeout(900)
 console.log('changed',JSON.stringify(await fd()),JSON.stringify(await look()))
 await p.locator('#reset').click();await p.waitForTimeout(1200)
 console.log('reset',JSON.stringify(await fd()),JSON.stringify(await look()));await p.context().close()
 const pics=[];for(const th of ['light','dark']){const q=await open('h3-tone',{theme:th,width:520,height:800});await q.waitForTimeout(1500);const f=__dirname+`/.i${pics.length}.png`;await q.screenshot({path:f});pics.push([th,f]);await q.context().close()}
 await L.montage(browser,__dirname+'/tone.png',2,520,pics)}
