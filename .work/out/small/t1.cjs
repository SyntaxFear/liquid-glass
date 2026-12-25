const S=__dirname+'/'
module.exports=async({open,ok})=>{
 // chip
 let p=await open('glass-chip-basic'); let c=p.locator('[data-glass-chip]')
 const w=async i=>(await c.nth(i).boundingBox()).width
 const w0=await w(1); await c.nth(1).hover(); await p.waitForTimeout(250)
 await p.screenshot({path:S+'s-chip-hover.png',clip:{x:150,y:80,width:600,height:300}})
 await p.mouse.down(); await p.waitForTimeout(250); ok('chip press scale',(await c.nth(1).evaluate(e=>getComputedStyle(e).scale))==='0.97'); await p.mouse.up(); await p.waitForTimeout(700)
 ok('chip on',await c.nth(1).getAttribute('data-on')===''); ok('chip width kept',Math.abs(await w(1)-w0)<0.1,`${w0}`)
 ok('chip check drawn',(await c.nth(1).locator('svg path').evaluate(e=>getComputedStyle(e).strokeDashoffset))==='0px')
 await p.keyboard.press('ArrowRight'); await p.keyboard.press('Space'); await p.waitForTimeout(400); ok('chip keys',await c.nth(2).locator('button').getAttribute('aria-pressed')==='true')
 await p.mouse.move(5,5); await p.waitForTimeout(300); await p.screenshot({path:S+'s-chip-on.png',clip:{x:150,y:80,width:600,height:300}})
 await p.context().close()
 p=await open('glass-chip-tones'); const cs=await p.locator('[data-glass-chip]').nth(6).evaluate(e=>[e.offsetHeight,getComputedStyle(e).fontSize,getComputedStyle(e.firstElementChild).paddingInlineStart]); ok('chip md is 28 / 13 / 10',cs.join()==='28,13px,10px',cs.join()); await p.context().close()
 p=await open('glass-chip-removable'); await p.locator('[data-glass-chip]:not([inert]) button').nth(1).focus(); await p.keyboard.press('Delete'); await p.waitForTimeout(400); ok('chip Delete, focus goes on',await p.locator('[data-glass-chip]').count()===5&&await p.evaluate(()=>!!document.activeElement.closest('[data-glass-chip]'))); await p.locator('[data-glass-chip] button').first().click(); await p.waitForTimeout(400); ok('chip cross',await p.locator('[data-glass-chip]').count()===4); await p.context().close()
 p=await open('glass-chip-basic',{reduced:true}); await p.locator('[data-glass-chip]').nth(1).hover(); await p.mouse.down(); ok('chip reduced: no scale',['1','none'].includes(await p.locator('[data-glass-chip]').nth(1).evaluate(e=>getComputedStyle(e).scale))); await p.mouse.up(); await p.context().close()
 // kbd
 p=await open('glass-kbd-basic'); await p.keyboard.down('Control'); await p.waitForTimeout(300); const k=await p.locator('kbd[data-down]').evaluateAll(a=>a.map(e=>[e.textContent,getComputedStyle(e).translate,getComputedStyle(e).backgroundColor])); ok('kbd down',k.length===2&&k[0][1]==='0px 1px',JSON.stringify(k)); await p.screenshot({path:S+'s-kbd.png',clip:{x:250,y:60,width:400,height:300}}); await p.keyboard.up('Control'); await p.waitForTimeout(250); ok('kbd up',await p.locator('kbd[data-down]').count()===0); await p.context().close()
 // group
 p=await open('glass-avatar-group-more'); let b=p.getByRole('button',{name:'5 more'}); const r=await b.boundingBox(); ok('+5 is 32 px',r.width===32&&r.height===32); await b.hover(); await p.waitForTimeout(800); await p.screenshot({path:S+'s-group.png',clip:{x:250,y:60,width:400,height:300}}); await p.mouse.move(5,5); await p.keyboard.press('Tab'); await p.keyboard.press('End'); await p.waitForTimeout(700); ok('+5 has the focus',await b.evaluate(e=>e===document.activeElement)); await p.keyboard.press('Enter'); await p.waitForTimeout(500); ok('all shown',await p.getByRole('list',{name:'Editors'}).getByRole('listitem').count()===8); await p.context().close()
}
