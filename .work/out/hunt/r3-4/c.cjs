const o=__dirname+'/'
module.exports=async({open,ok})=>{
 const p=await open('site',{theme:'dark',phone:true,nogl:true})
 const st=n=>p.evaluate(n=>`${n}: y=${scrollY} w=${document.documentElement.scrollWidth} focus=${document.activeElement.tagName}:${(document.activeElement.getAttribute('aria-label')||document.activeElement.textContent).slice(0,30)} sheet=${!!document.querySelector('[data-slot=drawer-content][data-open]')}`,n)
 const s=async n=>{await p.waitForTimeout(800);console.log(await st(n));await p.screenshot({path:o+`np-${n}.png`})}
 await p.evaluate(()=>scrollTo(0,500));await s('0')
 const b=await p.locator('header button').last().boundingBox();console.log(b)
 await p.touchscreen.tap(b.x+b.width/2,b.y+b.height/2);await s('1sheet')
 await p.locator('[data-slot=drawer-content] button:has-text("Shop"), [data-slot=drawer-content] summary').last().tap().catch(e=>console.log(e.message.slice(0,150)));await s('2sheetfold')
 await p.keyboard.press('Escape');await s('3closed')
 await p.touchscreen.tap(195,120);await s('4toc')
 await p.locator('[data-open] a:has-text("Questions")').last().tap().catch(e=>console.log(e.message.slice(0,150)));await p.waitForTimeout(700);await s('5questions')
 await p.locator('button:has-text("Who may")').tap();await s('6acc')
 await p.locator('button[aria-label=Add]').last().tap();await s('7fab')
 await p.keyboard.press('Escape');await p.evaluate(()=>scrollTo(0,99999));await s('8end')
}
