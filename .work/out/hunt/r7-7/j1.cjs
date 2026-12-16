// tasks on a computer (EN, dark, mouse) and on a phone (TR, touch): home -> all components -> a page -> try -> copy
const S=require('./site.cjs')
S.run(async({ctx,url})=>{
 const log=(...a)=>console.log(...a)
 {const c=await ctx({theme:'dark'});await c.grantPermissions(['clipboard-read','clipboard-write'],{origin:url});const p=await c.newPage();p.on('pageerror',e=>log('PAGEERR',e.message.slice(0,200)));p.on('console',m=>m.type()=='error'&&!/ERR_FAILED/.test(m.text())&&log('CON',m.text().slice(0,200)))
 await p.goto(url+'/');await p.waitForTimeout(2500);await p.screenshot({path:'j-home.png'})
 let t=Date.now();await p.getByRole('link',{name:'Components',exact:true}).first().click();await p.waitForURL(/components/);log('to components',Date.now()-t);await p.waitForTimeout(2500);await p.screenshot({path:'j-comp.png'})
 const box=await p.getByRole('link',{name:/^Date Picker/}).count();log('date picker links',box)
 t=Date.now();const l=p.locator('main a[href$="/docs/date-picker"]').first();await l.scrollIntoViewIfNeeded();await p.waitForTimeout(1800);await p.screenshot({path:'j-comp2.png'});await l.click();await p.waitForURL(/date-picker/);await p.waitForTimeout(2500);log('y',await p.evaluate(()=>scrollY));await p.screenshot({path:'j-dp.png'})
 const st=p.locator('main .bg-stage').first();const btn=st.locator('button').last();await btn.click();await p.waitForTimeout(2500);await p.screenshot({path:'j-dp2.png'})
 await p.getByRole('gridcell',{name:/20/}).first().click().catch(e=>log('no cell',e.message.slice(0,80)));await p.waitForTimeout(1500);await p.screenshot({path:'j-dp3.png'})
 await p.locator('main').getByRole('tab',{name:'Code'}).first().click();await p.waitForTimeout(600);await p.screenshot({path:'j-dp4.png'})
 await p.locator('main').getByRole('button',{name:'Copy',exact:true}).first().click();await p.waitForTimeout(300);log('clip',(await p.evaluate(()=>navigator.clipboard.readText())).slice(0,220))
 // back
 await p.goBack();await p.waitForTimeout(2000);log('back y',await p.evaluate(()=>scrollY));await p.screenshot({path:'j-back.png'});await c.close()}
 {const c=await ctx({theme:'dark',phone:true});const p=await c.newPage();p.on('pageerror',e=>log('PAGEERR',e.message.slice(0,200)))
 await p.goto(url+'/tr');await p.waitForTimeout(2500);await p.screenshot({path:'k-home.png'})
 const b=p.locator('header button').last();await b.tap();await p.waitForTimeout(1500);await p.screenshot({path:'k-menu.png'})
 const l=p.locator('[role=dialog] a[href$="/docs/date-picker"]').first();log('in menu',await l.count());if(await l.count()){await l.scrollIntoViewIfNeeded();await p.waitForTimeout(500);await p.screenshot({path:'k-menu2.png'});await l.tap();await p.waitForTimeout(3000);log(p.url(),await p.evaluate(()=>scrollY));await p.screenshot({path:'k-dp.png'})
 const bt=p.locator('main .bg-stage').first().locator('button').last();await bt.tap();await p.waitForTimeout(2500);await p.screenshot({path:'k-dp2.png'})}
 await c.close()}
})
