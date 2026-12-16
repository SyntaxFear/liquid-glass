const S=require('./site.cjs')
S.run(async({ctx,url})=>{const c=await ctx({theme:'dark',nogl:true});await c.grantPermissions(['clipboard-read','clipboard-write'],{origin:url});let p=await c.newPage();const log=console.log
 for(const u of ['/docs','/docs/installation','/changelog']){await p.goto(url+u);await p.waitForTimeout(900);await p.screenshot({path:'l'+u.replace(/\//g,'-')+'.png'})}
 await p.goto(url+'/docs/installation');await p.waitForTimeout(500);await p.evaluate(()=>scrollBy(0,800));await p.waitForTimeout(400);await p.screenshot({path:'l-docs-installation2.png'})
 // keyboard: from the top of Button to pnpm, copy both, code, copy
 await p.goto(url+'/docs/button');await p.waitForTimeout(900);const f=()=>p.evaluate(()=>{const e=document.activeElement;return (e.getAttribute('aria-label')||e.textContent||e.tagName).trim().slice(0,40)});const seq=[];for(let i=0;i<24;i++){await p.keyboard.press('Tab');seq.push(await f())}log('tabs',seq.join(' | '))
 const pm=p.getByRole('tab',{name:'pnpm'}).first();await p.getByRole('tab',{name:'npm',exact:true}).first().focus();await p.keyboard.press('ArrowLeft');await p.waitForTimeout(300)
 log('pm',await p.evaluate(()=>[...document.querySelectorAll('main [role=tab][aria-selected=true]')].map(e=>e.textContent).join()))
 const copies=p.locator('main').getByRole('button',{name:'Copy',exact:true});const n=await copies.count();for(let i=0;i<n;i++){await copies.nth(i).click().catch(()=>{});await p.waitForTimeout(80);log(i,JSON.stringify((await p.evaluate(()=>navigator.clipboard.readText())).slice(0,190)))}
 await p.getByRole('button',{name:'Copy page'}).first().click();await p.waitForTimeout(600);log('page',(await p.evaluate(()=>navigator.clipboard.readText())).length)
 await p.goto(url+'/tr/docs/select');await p.waitForTimeout(800);log('pm kept',await p.evaluate(()=>[...document.querySelectorAll('main [role=tab][aria-selected=true]')].map(e=>e.textContent).join()))
 await c.close()
 const c2=await ctx({theme:'dark',phone:true,nogl:true});p=await c2.newPage();for(const u of ['/tr/docs','/tr/docs/installation','/tr/changelog','/tr/docs/components']){await p.goto(url+u);await p.waitForTimeout(900);await p.screenshot({path:'l-ph'+u.replace(/\//g,'-')+'.png'})}
 await p.goto(url+'/tr/docs/installation');await p.waitForTimeout(500);for(const k of [1,2,3]){await p.evaluate(()=>scrollBy(0,700));await p.waitForTimeout(400);await p.screenshot({path:`l-ph-tr-inst${k}.png`})}
})
