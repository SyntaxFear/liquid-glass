const D=__dirname+'/'
module.exports = async ({ open }) => { let p; const O={theme:'dark',width:900,height:760}
 const shot=(k)=>p.screenshot({path:D+`j-${k}.png`})
 p=await open('scene:tableHundred',O); await p.locator('thead input').click(); await p.locator('table').hover(); await p.mouse.wheel(0,500); await p.waitForTimeout(1500); await shot('head'); 
 await p.evaluate(()=>document.documentElement.dataset.theme='light'); await p.waitForTimeout(2500); await shot('headlight'); await p.context().close()
 p=await open('glass-table-columns',{...O,width:600}); await p.locator('table').hover(); await p.mouse.wheel(150,0); await p.waitForTimeout(1500); await shot('cols'); await p.context().close()
}
