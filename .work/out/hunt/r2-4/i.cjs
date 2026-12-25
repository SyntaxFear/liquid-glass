module.exports=async({open,ok})=>{
 const p=await open('glass-popover-basic',{theme:'dark',width:640,height:560});p.setDefaultTimeout(40000)
 const px=async(n)=>{await p.screenshot({path:`i-${n}.png`})}
 await p.locator('[data-stage] button').first().click();await p.waitForTimeout(2500)
 await p.evaluate(()=>{document.documentElement.dataset.theme='light'});await p.waitForTimeout(2000);await px('1switched')
 await p.evaluate(()=>dispatchEvent(new Event('scroll')));await p.waitForTimeout(1500);await px('2scroll')
 await p.evaluate(()=>dispatchEvent(new Event('resize')));await p.waitForTimeout(1500);await px('3resize')
 await p.keyboard.press('Escape');await p.waitForTimeout(2500);await px('4closed')
}
