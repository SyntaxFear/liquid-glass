// A gallery one of whose files is missing; the flight out of and back to a whole one and the missing one.
const fs=require('fs'),T=process.env.T,O=__dirname
module.exports=async({open,ok})=>{ for(const theme of ['light','dark']){ const p=await open(process.env.D||'glass-lightbox-basic',{theme,width:900,height:640,deviceScaleFactor:2})
 await p.screenshot({path:`${O}/lb-${T}-${theme}-rest.png`})
 const imgs=p.locator('[data-stage] button img'); 
 // (The file goes missing: the address answers with nothing.)
 await imgs.nth(1).evaluate(i=>{i.src='missing.jpg'}); await p.waitForTimeout(900)
 await p.screenshot({path:`${O}/lb-${T}-${theme}-missing.png`})
 console.log(await p.evaluate(()=>[...document.querySelectorAll('[data-stage] button')].slice(0,2).map(b=>b.textContent.slice(0,60)+'|'+(b.querySelector('img').alt)+'|'+b.getBoundingClientRect().height)))
 if(theme==='light')for(const n of [0,1]){ await p.locator('[data-stage] button').nth(n).click(); await p.waitForTimeout(80); const fr=[]; await p.waitForTimeout(1800); await p.screenshot({path:`${O}/lb-${T}-open${n}.png`}); await p.keyboard.press('Escape'); await p.waitForTimeout(1800); ok('home '+n,await p.locator('[role=dialog]').count()===0); ok('focus '+n,await p.evaluate(n=>document.activeElement===document.querySelectorAll('[data-stage] button')[n],n)); ok('thumb seen',await imgs.nth(n).evaluate(i=>getComputedStyle(i).visibility==='visible')) }
 await p.context().close() } }
