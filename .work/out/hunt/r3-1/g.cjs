const D=__dirname+'/'
module.exports = async ({ open }) => {
 let p
 const val=()=>p.evaluate(()=>JSON.stringify([...new FormData(document.querySelector('form'))].map(([k,v])=>k+'='+(v instanceof File?'file:'+v.name:v)).join(' ')))
 const st=()=>p.evaluate(()=>[...document.querySelectorAll('[data-h]')].filter(f=>f.hasAttribute('data-invalid')).map(f=>f.dataset.h).join(' ')+' | '+document.activeElement.closest('[data-h]')?.dataset.h)
 const seg=(k)=>p.locator(`[data-h=${k}] [role=group] input:not([type=hidden])`)
 const shown=k=>p.evaluate(k=>[...document.querySelectorAll(`[data-h=${k}] [role=group] input:not([type=hidden])`)].map(i=>i.value||'_').join('/'),k)
 const T=async(n,f)=>{try{console.log(n,await f()??'')}catch(e){console.log('ERR',n,e.message.slice(0,200))}}
 for (const [way,loc] of [['','en-US'],['','tr'],['','sv']]) {
 p=await open('g&cols=3&loc='+loc,{theme:'dark',width:1100,height:1100,nogl:true}); p.setDefaultTimeout(4000); await p.addStyleTag({content:'main{max-width:1080px!important}'})
 if(loc==='en-US'){ await p.click('button[type=submit]'); await p.waitForTimeout(600); console.log('EMPTY SUBMIT',await st()); await p.screenshot({path:D+'g-empty.png',fullPage:true}) }
 const typ=async(k,t)=>{await seg(k).first().focus(); await p.keyboard.type(t,{delay:25}); await p.waitForTimeout(80); const a=await shown(k); await p.keyboard.press('Tab'); await p.mouse.click(3,3); await p.waitForTimeout(150); return a+' -> '+await shown(k)+' = '+await p.evaluate(k=>new FormData(document.querySelector('form')).getAll(k).join('|'),k)}
 const us=loc==='en-US',tr=loc==='tr'




 await T('reset',async()=>{await p.click('button[type=reset]');await p.waitForTimeout(300);return await val()})
 await p.context().close() }
 p=await open('g&cols=3&filled&long',{theme:'dark',width:1100,height:1100,nogl:true}); p.setDefaultTimeout(4000); await p.addStyleTag({content:'main{max-width:1080px!important}'})
 const was=await val(); console.log('FILLED',was); await p.screenshot({path:D+'g-long.png',fullPage:true})
 await T('change',async()=>{ await seg('date').first().focus(); await p.keyboard.press('ArrowUp'); await seg('time').first().focus(); await p.keyboard.press('ArrowUp'); await seg('range').first().focus(); await p.keyboard.press('ArrowDown'); for(const k of ['check','switch'])await p.locator(`[data-h=${k}] button`).first().click(); await p.locator('[data-h=radio] [role=radio]').first().click(); await p.locator('[data-h=choice] [role=radio]').nth(1).click(); await p.locator('[data-h=slider] input >> nth=0').focus(); await p.keyboard.press('ArrowRight'); await p.locator('[data-h=knob] input >> nth=0').focus(); await p.keyboard.press('ArrowRight'); await p.locator('[data-h=rating] [role=radio],[data-h=rating] input').first().focus(); await p.keyboard.press('ArrowRight'); return await val()})
 await T('reset same',async()=>{await p.click('button[type=reset]');await p.waitForTimeout(400);const n=await val();return n===was?'same':n})
 await T('disabled',async()=>{await p.evaluate(()=>setD(true));await p.waitForTimeout(200);const n=await val();await p.screenshot({path:D+'g-dis.png',fullPage:true});await p.evaluate(()=>setD(false));return n})
}
