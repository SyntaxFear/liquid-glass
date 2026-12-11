const path=require('path'),L=require('/home/user/liquid-glass/.work/tools/lib.cjs')
module.exports=async({open,ok,browser})=>{
 const pics=[];const snap=async(p,n)=>{const f=path.join(__dirname,`.u-${n}.png`);await p.locator('main > section').first().screenshot({path:f});pics.push([n,f])}
 let p=await open('glass-textarea-basic',{width:640})
 const w=p.evaluate(()=>new Promise(r=>{const o=[],t0=performance.now();const f=()=>{const t=Math.round(performance.now()-t0),e=document.querySelector('[data-slot=field-error]'),b=[...document.querySelectorAll('button[type=submit]')].at(-1).getBoundingClientRect();o.push(`${t}:${e?getComputedStyle(e).opacity+','+e.getBoundingClientRect().top.toFixed(0)+' "'+e.textContent+'"':'-'} send ${b.top.toFixed(0)}`);t<6000?setTimeout(f,250):r(o.join(' | '))};f()}))
 await p.locator('button[type=submit]').click();console.log(await w);await p.context().close()
 p=await open('glass-textarea-basic',{width:640});await p.locator('button[type=submit]').focus();await p.keyboard.press('Enter');await p.waitForTimeout(700);await snap(p,'1textarea-err');await p.context().close()
 p=await open('glass-number-input-basic',{width:640});const b=p.locator('button[aria-label="One guest more"]');for(let i=0;i<5;i++){await b.click({force:true});await p.waitForTimeout(150)}await p.waitForTimeout(1200);await snap(p,'2number-end')
 await p.keyboard.press('Tab');await p.locator('input').first().focus();await p.waitForTimeout(400);await snap(p,'3number-focus');await p.context().close()
 p=await open('glass-number-input-formats',{width:640});await p.locator('button[data-step=up]').last().hover();await p.waitForTimeout(400);await snap(p,'4stack-hover');await p.context().close()
 p=await open('glass-input-group-basic',{width:640});await p.locator('section button').click();await p.waitForTimeout(1100);await snap(p,'5copied');await p.context().close()
 p=await open('glass-combobox-basic',{phone:true});await p.locator('input[role=combobox]').tap();await p.waitForTimeout(1500);await snap(p,'6combo-phone');await p.context().close()
 p=await open('glass-phone-input-basic',{phone:true,theme:'dark'});await p.locator('button[aria-label^=Country]').tap();await p.waitForTimeout(1500);await snap(p,'7phone-phone');await p.context().close()
 p=await open('glass-multi-select-limits',{width:640});await p.locator('input[role=combobox]').first().click();await p.locator('[role=option]').nth(1).click();await p.waitForTimeout(600);await p.keyboard.press('Escape');await p.keyboard.press('Tab');await p.waitForTimeout(1200);await snap(p,'8multi-three');console.log('multi host h',await p.locator('[data-glass-host]').first().evaluate(e=>e.offsetHeight));await p.context().close()
 await L.montage(browser,path.join(__dirname,'s4.png'),4,480,pics)
}
