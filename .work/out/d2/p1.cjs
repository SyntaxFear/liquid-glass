module.exports = async ({ open, D, w }) => {
 const shot = (l, n) => l.screenshot({ path: `${D}${n}-${w}.png` }), sec = (p) => p.locator('main > section')
 let p = await open('glass-table-basic', { theme:'dark' }); await p.locator('tbody tr').nth(2).hover(); await p.mouse.wheel(0,60); await p.waitForTimeout(700); await shot(sec(p),'R6.1'); await p.context().close()
 p = await open('scene:nan', { theme:'dark' }); await p.waitForTimeout(500); await p.click('[data-go]'); await p.waitForTimeout(2500); await shot(sec(p),'R6.2'); await p.context().close()
 p = await open('scene:weeks', { theme:'dark', phone:true }); await p.waitForTimeout(1500); await shot(sec(p),'R6.6'); const l = p.locator('ul').last(); await l.scrollIntoViewIfNeeded(); await p.waitForTimeout(400); await shot(l,'R6.3'); await p.context().close()
 p = await open('scene:loading', { theme:'dark' }); await shot(sec(p),'R6.4'); await p.context().close()
 p = await open('scene:pinned', { theme:'dark', nogl:true }); await p.evaluate(()=>{document.querySelector('table').parentElement.parentElement.scrollLeft=60}); await p.waitForTimeout(500); await shot(sec(p),'R6.7'); await p.context().close()
}
