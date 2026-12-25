const D='/home/user/liquid-glass/.work/out/hunt/r2-6/'
module.exports = async ({ open }) => {
 let p=await open('glass-chart-basic',{theme:'dark',width:760,height:560}); await p.waitForTimeout(2500); const b=await p.locator('main > section').boundingBox(); await p.mouse.move(b.x+b.width*.6,b.y+b.height*.5); await p.waitForTimeout(1500); await p.screenshot({path:D+'i-chart1.png'}); await p.evaluate(()=>document.documentElement.dataset.theme='light'); await p.waitForTimeout(1500); await p.screenshot({path:D+'i-chart2.png'}); await p.context().close()
 p=await open('scene:meters',{theme:'dark',width:760,height:860}); await p.click('[data-v="NaN"]'); await p.waitForTimeout(1500); await p.screenshot({path:D+'i-m1.png'}); await p.click('[data-v="42"]'); await p.waitForTimeout(1000); await p.evaluate(()=>document.documentElement.dataset.theme='light'); await p.waitForTimeout(1500); await p.screenshot({path:D+'i-m2.png'}); await p.context().close()
}
