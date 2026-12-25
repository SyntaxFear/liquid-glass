module.exports=async({open})=>{for(const nogl of [false,true]){const p=await open('s:1:pic',{theme:'light',width:900,height:800,nogl});const T=nogl?'n':'g'
 await p.waitForTimeout(1500)
 const ev=p.locator('[data-event-value=x]').first();const b=await ev.boundingBox();const x=b.x+40,y=b.y+5
 await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x,y+6);await p.mouse.move(x,y+80,{steps:8});await p.waitForTimeout(500);await p.mouse.up();const t=Date.now()
 await p.waitForTimeout(nogl?100:700);await p.mouse.wheel(0,200)
 const c=await p.locator('[data-event-scroll]').boundingBox()
 for(let i=0;i<8;i++){console.log(T,i,Date.now()-t,await p.evaluate(()=>{const q=document.querySelector(':popover-open');return [q?.getAttribute('aria-label')??'landed',document.querySelector('[data-event-value=x]').className.includes('opacity-0 ')]}));await p.screenshot({path:`${__dirname}/z-${T}-${i}.png`,clip:{x:c.x,y:c.y,width:c.width,height:130}});await p.waitForTimeout(nogl?60:900)}
 await p.context().close()}}
