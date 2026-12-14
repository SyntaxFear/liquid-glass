module.exports = async ({ open, D, w }) => {
 const shot = (l, n) => l.screenshot({ path: `${D}${n}-${w}.png` }), sec = (p) => p.locator('main > section')
 let p = await open('scene:meters', { theme:'dark', phone:true }); await p.waitForTimeout(500); await p.screenshot({ path: `${D}R6.5-${w}.png`, fullPage:true }); await p.context().close()
 for (const [d,n] of [['glass-sidebar-basic','R6.8-sidebar'],['glass-resizable-panels-nested','R6.8-panels']]) { p = await open(d, { theme:'dark' }); const b = await sec(p).boundingBox(); await p.mouse.move(b.x+b.width*(n.includes('side')?.2:.6), b.y+b.height*(n.includes('side')?.5:.8)); await p.waitForTimeout(700); await shot(sec(p),n); console.log(n, await p.evaluate(()=>[...document.querySelectorAll('main *')].filter(e=>/auto|scroll/.test(getComputedStyle(e).overflowY)&&e.scrollHeight>e.clientHeight).map(e=>e.clientHeight+'/'+e.scrollHeight).join())); await p.context().close() }
 p = await open('scene:missing', { theme:'dark', phone:true }); await p.waitForTimeout(400); await shot(sec(p),'R6.9'); await p.context().close()
 p = await open('scene:empties', { theme:'dark' }); await p.waitForTimeout(400); await shot(sec(p),'R6.10'); await p.context().close()
}
