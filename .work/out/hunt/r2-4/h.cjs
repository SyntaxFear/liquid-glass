const tag=process.env.T
module.exports=async({open,ok})=>{
 for(const d of (process.env.D||'glass-popover-basic,glass-select-basic').split(',')){
 const p=await open(d,{theme:'dark',width:640,height:560});p.setDefaultTimeout(15000)
 const set=t=>p.evaluate(t=>{document.documentElement.dataset.theme=t},t)
 await p.locator('[data-stage] button').first().click();await p.waitForTimeout(2500)
 await set('light');await p.waitForTimeout(2500);await p.screenshot({path:`h-${tag}-${d.slice(6)}-1switched.png`})
 await p.waitForTimeout(4000);await p.screenshot({path:`h-${tag}-${d.slice(6)}-2six-seconds.png`})
 console.log(d,await p.evaluate(()=>{const e=document.querySelector('[data-glass-popup]');return e?.dataset.glassTone+' '+getComputedStyle(e).color}))
 await p.keyboard.press('Escape');await p.waitForTimeout(2000);await p.locator('[data-stage] button').first().click();await p.waitForTimeout(2500);await p.screenshot({path:`h-${tag}-${d.slice(6)}-3opened-anew.png`});await p.context().close()
 }}
