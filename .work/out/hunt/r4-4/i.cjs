module.exports=async({open,ok})=>{for(const n of [3,30]){const p=await open('tocs&n='+n,{nogl:n===30,width:520,height:600,theme:'dark',deviceScaleFactor:1});p.setDefaultTimeout(15000)
 const b=p.locator('nav button').first();const box=await b.boundingBox();
 await p.mouse.dblclick(box.x+box.width/2,box.y+20);await p.waitForTimeout(2500);const st=()=>p.evaluate(()=>{const q=document.querySelector('[data-glass-popup][data-open]');const a=document.querySelector('#t');return {open:!!q,bar:q?[...q.parentElement.querySelectorAll('[data-visible]')].length:0,scroll:Math.round(a.scrollTop),pop:q&&Math.round(q.getBoundingClientRect().height)}})
 console.log(n,'dbl',JSON.stringify(await st()));if(!(await st()).open){await b.click();await p.waitForTimeout(500);console.log(n,'one, .5 s',JSON.stringify(await st()));await p.waitForTimeout(400)}await p.screenshot({path:__dirname+`/i-${n}.png`})
 const row=p.locator('[data-glass-popup] a').nth(n-1);await row.scrollIntoViewIfNeeded();await row.click();await p.waitForTimeout(1500);console.log(n,'chose last',JSON.stringify(await st()));await p.screenshot({path:__dirname+`/i-${n}-b.png`})
 await p.context().close()}}
