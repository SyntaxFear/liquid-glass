const D=__dirname+'/'
module.exports = async ({ open, browser }) => {
 const p=await open('f&only=combobox,phone,input',{theme:'dark',width:460,height:640});
 await p.locator('[data-h=combobox] input').first().click(); await p.waitForTimeout(2500)
 await p.evaluate(()=>document.documentElement.dataset.theme='light'); 
 for(const t of [1500,3000,6000]){await p.waitForTimeout(t); await p.screenshot({path:D+`j-${t}.png`}); console.log(await p.evaluate(()=>[...document.querySelectorAll('[data-glass-tone]')].map(e=>e.dataset.glassTone+getComputedStyle(e).color).join()))}
 await p.keyboard.press('Escape'); await p.waitForTimeout(2500); await p.screenshot({path:D+'j-closed.png'})
}
