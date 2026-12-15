const D=__dirname+'/'
module.exports = async ({ open }) => { let p; const O={theme:'dark',nogl:true,width:900,height:900}
 const shot=(k)=>p.screenshot({path:D+`k-${k}.png`})
 p=await open('scene:compact',O); for(const i of [0,1]){ await p.locator('table').nth(i).hover(); await p.waitForTimeout(500); await shot('compact'+i) } await p.context().close()
 p=await open('glass-event-calendar-basic',O); await p.addStyleTag({content:'[data-stage] [popover][role=button]{color:inherit}'}); { const b=await p.locator('[data-event-value="budget"]').boundingBox(); await p.mouse.move(b.x+30,b.y+20); await p.mouse.down(); await p.mouse.move(b.x+120,b.y+90,{steps:8}); await p.waitForTimeout(800); await shot('held-fixed'); await p.mouse.up() } await p.context().close()
 p=await open('scene:meters',O); await p.click('[data-v="NaN"]'); await p.waitForTimeout(900); await shot('nan'); await p.click('[data-v="42"]'); await p.waitForTimeout(900); await shot('nan42'); await p.context().close()
 p=await open('scene:table',O); const h=()=>p.evaluate(()=>[...document.querySelectorAll('thead th')].map(t=>Math.round(t.offsetWidth)).join(',')); console.log(await h()); { const e=p.locator('[role=separator],[data-slot*=resize]').first(); const b=await e.boundingBox(); console.log(b); if(b){await p.mouse.move(b.x+b.width/2,b.y+b.height/2);await p.mouse.down();await p.mouse.move(b.x+80,b.y+5,{steps:8});await p.mouse.up();await p.waitForTimeout(300);console.log(await h());await shot('resized')} } await p.context().close()
 p=await open('glass-data-table-long',O); await shot('long'); await p.context().close()
 p=await open('glass-listbox-basic',{...O,reduced:true}); await p.locator('[role=option]').nth(4).click(); await p.waitForTimeout(30); await shot('lred'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(500); await shot('lred2'); await p.context().close()
 p=await open('scene:weeks',{...O,phone:true}); await p.screenshot({path:D+'k-weeks.png',fullPage:true}); await p.context().close()
}
