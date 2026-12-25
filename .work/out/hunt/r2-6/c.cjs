const D='/home/user/liquid-glass/.work/out/hunt/r2-6/'
module.exports = async ({ open }) => {
 for (const o of [{},{phone:true}]) { const p = await open('scene:weeks', { theme:'dark', nogl:true, ...o }); await p.waitForTimeout(800); await p.screenshot({ path: D+`c-weeks${o.phone?'-phone':''}.png`, fullPage:true }); await p.context().close() }
 const p = await open('scene:wide', { theme:'dark', nogl:true, height:900 }); await p.screenshot({ path: D+'c-wide.png', fullPage:true })
 const h = p.getByRole('separator').first(); await h.focus(); for (let i=0;i<4;i++) await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(500); await p.screenshot({ path: D+'c-wide2.png' }); await p.keyboard.press('Home'); await p.waitForTimeout(500); await p.screenshot({ path: D+'c-wide3.png' })
 await p.evaluate(()=>{const b=[...document.querySelectorAll('table')].pop().parentElement.parentElement; b.scrollTo(200,150)}); await p.evaluate(()=>document.documentElement.dataset.theme='light'); await p.waitForTimeout(600); await p.screenshot({ path: D+'c-wide4.png' })
 await p.context().close()
}
