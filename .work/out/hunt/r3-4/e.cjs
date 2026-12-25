const o=__dirname+'/'
module.exports=async({open,ok})=>{
 let p
 const st=n=>p.evaluate(n=>`${n}: y=${scrollY},${scrollX} w=${document.documentElement.scrollWidth}/${innerWidth} h=${document.documentElement.scrollHeight}/${innerHeight} focus=${document.activeElement.tagName}:${(document.activeElement.getAttribute('aria-label')||document.activeElement.textContent).slice(0,24)} open=${[...document.querySelectorAll('[data-open][role=menu],[data-open][role=dialog]')].map(e=>{const r=e.getBoundingClientRect();return e.role+[r.left,r.top,r.right,r.bottom].map(Math.round)}).join(' ')}`,n)
 const s=async n=>{await p.waitForTimeout(650);console.log(await st(n));await p.screenshot({path:o+`ap-${n}.png`})}
 const at=async(sel,k=0)=>{const b=await p.locator(sel).nth(k).boundingBox({timeout:3000});return[b.x+b.width/2,b.y+b.height/2]}
 const tr=async(f)=>{try{await f()}catch(e){console.log('ERR',e.message.slice(0,140))}}
 p=await open('app',{theme:'dark',nogl:true,width:1100,height:760});p.setDefaultTimeout(4000)
 await tr(async()=>p.mouse.click(...await at('button[aria-label*="idebar"]')));await s('1fold')
 await tr(async()=>{await p.mouse.move(...await at('[data-sidebar-folded] a, a:has-text("Calendar")',1))});await s('2tip')
 await tr(async()=>{await p.mouse.click(...await at('text="File"'));await p.waitForTimeout(500);await p.mouse.move(...await at('text="Window"'));await p.waitForTimeout(500);await p.mouse.move(...await at('text="More of Window"'))});await s('3menubar')
 await p.keyboard.press('Escape');await p.keyboard.press('Escape')
 await tr(async()=>{const b=await at('[role=separator][aria-label=Resize],[aria-label=Resize]');await p.mouse.move(...b);await p.mouse.down();await p.mouse.move(b[0]+160,b[1],{steps:8});await p.mouse.up()});await s('4drag')
 await tr(async()=>{await p.mouse.click(...await at('text="What it costs"'))});await s('5coll')
 await tr(async()=>{await p.mouse.click(...await at('button:has-text("Next")'))});await s('6next')
 await p.setViewportSize({width:760,height:500});await s('7small')
 await tr(async()=>{await p.mouse.click(...await at('button[aria-label=Write]'))});await s('8fab')
 await p.context().close()
 p=await open('app',{theme:'dark',phone:true,nogl:true});p.setDefaultTimeout(4000)
 await s('a0')
 await tr(async()=>p.touchscreen.tap(...await at('text="Help"')));await s('a1help');await tr(async()=>p.touchscreen.tap(...await at('text="More of Help"')));await s('a2sub')
 await p.keyboard.press('Escape');await p.keyboard.press('Escape');await p.waitForTimeout(400)
 await tr(async()=>p.touchscreen.tap(...await at('button[aria-label*="idebar"]')));await s('a3side')
 await tr(async()=>p.touchscreen.tap(...await at('[role=dialog] a:has-text("Calendar")')));await s('a4nav')
}
