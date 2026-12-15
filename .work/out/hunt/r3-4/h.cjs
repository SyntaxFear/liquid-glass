const o=__dirname+'/'
module.exports=async({open,ok})=>{
 const p=await open('app',{theme:'dark',phone:true,nogl:true});p.setDefaultTimeout(4000)
 console.log(await p.evaluate(()=>[...document.querySelectorAll('button')].slice(0,12).map(b=>b.getAttribute('aria-label')+'|'+b.getAttribute('aria-expanded')+'|'+b.getBoundingClientRect().width).join('\n')))
 await p.touchscreen.tap(30,47);await p.waitForTimeout(800);await p.screenshot({path:o+'sb-1.png'})
 const b=await p.locator('[data-slot=drawer-content] a:has-text("Calendar")').boundingBox();if(b)await p.touchscreen.tap(b.x+50,b.y+15);await p.waitForTimeout(800);await p.screenshot({path:o+'sb-2.png'})
 // short window
 const q=await open('app',{theme:'dark',nogl:true,width:1000,height:420});await q.mouse.move(100,250);await q.mouse.wheel(0,200);await q.waitForTimeout(500);await q.screenshot({path:o+'sb-3.png'})
 for(const dir of ['rtl']){const r=await open('site',{theme:'dark',nogl:true,dir,width:1000,height:760});await r.screenshot({path:o+'rt-1.png'});await r.click('header button:has-text("Shop")');await r.waitForTimeout(600);await r.screenshot({path:o+'rt-2.png'});await r.keyboard.press('Escape');await r.evaluate(()=>scrollTo(0,1900));await r.locator('button[aria-label=Add]').last().click();await r.waitForTimeout(900);await r.screenshot({path:o+'rt-3.png'})}
}
