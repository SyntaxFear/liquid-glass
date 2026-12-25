const o=__dirname+'/'
module.exports=async({open,ok})=>{
 const st=(p,n)=>p.evaluate(n=>`${n}: y=${scrollY} w=${document.documentElement.scrollWidth}/${innerWidth} focus=${document.activeElement.tagName}:${(document.activeElement.getAttribute('aria-label')||document.activeElement.textContent).slice(0,24)} open=${[...document.querySelectorAll('[data-open][data-slot]')].map(e=>e.dataset.slot).join()}`,n)
 let p=await open('site',{theme:'dark',phone:true,nogl:true})
 const s=async n=>{await p.waitForTimeout(700);console.log(await st(p,n));await p.screenshot({path:o+`nq-${n}.png`})}
 const at=async(sel)=>{const b=await p.locator(sel).first().boundingBox({timeout:3000});return[b.x+b.width/2,b.y+b.height/2]}
 await p.evaluate(()=>scrollTo(0,500));await p.waitForTimeout(300);await p.touchscreen.tap(...await at('header [aria-haspopup=dialog]'));await s('1sheet')
 await p.keyboard.press('Escape');await s('3closed')
 await p.context().close()
 p=await open('site',{theme:'dark',nogl:true,width:700,height:760});p.setDefaultTimeout(5000)
 console.log(await p.evaluate(()=>[...document.querySelectorAll('[aria-haspopup=menu]')].map(e=>e.outerHTML.slice(0,100)+e.getBoundingClientRect().width)))
 await p.setViewportSize({width:500,height:760});await p.waitForTimeout(300)
 await p.mouse.click(...await at('[data-crumb] [aria-haspopup=menu], nav [aria-haspopup=menu]')).catch(e=>console.log(e.message));await s('5crumb')
 await p.mouse.move(100,600);await p.mouse.wheel(0,400);await s('6wheel');await p.mouse.click(80,600);await s('7outside')
 await p.context().close()
 p=await open('site',{theme:'dark',nogl:true,width:1000,height:700});p.setDefaultTimeout(5000)
 await p.mouse.click(...await at('header button:has-text("Visit")'));await s('8panel');await p.setViewportSize({width:700,height:700});await s('9narrow');await p.setViewportSize({width:1000,height:700});await s('a-wide')
 await p.keyboard.press('Escape');await p.keyboard.press('Escape')
 await p.setViewportSize({width:700,height:700});await p.waitForTimeout(300);await p.mouse.click(...await at('header [aria-haspopup=dialog]'));await s('b-sheet');await p.setViewportSize({width:1000,height:700});await s('c-sheetwide')
 await p.keyboard.press('Escape');await s('d-after')
 await p.locator('button[aria-label=Add]').last().click();await p.setViewportSize({width:1000,height:240});await s('e-fablow');await p.setViewportSize({width:1000,height:700});await s('f-fabhigh')
}
