process.env.BARS='1'
const T=process.env.TAG,D='/home/user/liquid-glass/.work/out/s2/',W=(process.env.ONLY||'').split(',')
module.exports=async({open})=>{const go=async(k,n,d,f,o={})=>{if(!W.includes(k))return;const p=await open(d,{theme:process.env.THEME||'dark',...o});try{if(f)await f(p)}catch(e){console.log(k,e.message.slice(0,200))}await p.locator('[data-stage]').first().screenshot({path:`${D}${n}-${T}.png`});await p.close();console.log(k,'ok')}
 const pop=(name)=>async p=>{const b=name?p.getByRole('button',{name}).first():p.locator('[data-stage] button').first();await b.click();await p.waitForTimeout(1800)}
 await go('color','R10.6-color-picker','glass-color-picker-basic',pop())
 await go('date','R10.6-date-picker','glass-date-picker-basic',async p=>{await p.locator('[data-stage] button').last().click();await p.waitForTimeout(1800)})
 await go('range','R10.6-date-range-picker','glass-date-range-picker-basic',async p=>{await p.locator('[data-stage] button').last().click();await p.waitForTimeout(1800)})
 await go('time','R10.6-time-picker','glass-time-picker-basic',async p=>{await p.locator('[data-stage] button').last().click();await p.waitForTimeout(1800)})
 await go('emoji','R10.6-emoji-picker','glass-emoji-picker-basic',pop())
 await go('react','R10.6-emoji-reactions','glass-emoji-picker-reactions',async p=>{await p.locator('[data-stage] button').nth(6).click();await p.waitForTimeout(1800)})
 await go('fab','R10.7-fab','glass-floating-action-button-basic')
 await go('cal','R10.8-event-calendar','glass-event-calendar-basic',async p=>{await p.waitForTimeout(600)})
}
