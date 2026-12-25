const o=__dirname+'/'
module.exports=async({open,ok})=>{
 let p=await open('site',{theme:'light',width:900,height:300});p.setDefaultTimeout(9000)
 const s=async(n,w=3000)=>{await p.waitForTimeout(w);await p.screenshot({path:o+`gl-${n}.png`})}
 await p.click('button[aria-label=Add] >> nth=-1');await s('1fablow')
 await p.keyboard.press('Escape');await p.waitForTimeout(1500);await p.setViewportSize({width:700,height:760});await p.evaluate(()=>scrollTo(0,430));await p.waitForTimeout(1500);await p.mouse.click(350,100);await s('2toc',4000)
 await p.evaluate(()=>document.documentElement.dataset.theme='dark');await s('3tocdark',3000)
 await p.keyboard.press('Escape');await p.locator('button:has-text("Who may")').click();await s('4acc',3000)
 await p.locator('header [aria-haspopup=dialog]').click();await s('5sheet',4500)
}
