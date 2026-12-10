const S=require('./site.cjs')
S.run(async({ctx,url})=>{for(const [n,o] of [['desk',{theme:'dark',nogl:true}],['phone',{phone:true,nogl:true}]]){const c=await ctx(o);const p=await c.newPage()
 await p.goto(url+'/');await p.waitForTimeout(1500);if(n=='desk'){const t=Date.now();await p.getByRole('link',{name:'Components',exact:true}).first().click();await p.waitForURL(/components/);await p.waitForSelector('main h1');console.log(n,'to components',Date.now()-t)}else await p.goto(url+'/docs/components')
 await p.waitForTimeout(1500)
 for(const s of ['date-picker','message','kbd']){const l=p.locator(`main a[href$="/docs/${s}"]`).first();await l.scrollIntoViewIfNeeded();await p.waitForTimeout(2000)
 const at=()=>p.evaluate(s=>[Math.round(scrollY),Math.round(document.querySelector(`main a[href$="/docs/${s}"]`)?.getBoundingClientRect().top)],s)
 const a=await at();await l.evaluate(e=>e.click());await p.waitForURL(new RegExp('/'+s));await p.waitForTimeout(1500);const y=await p.evaluate(()=>scrollY);await p.goBack();await p.waitForTimeout(400);const b0=await at();await p.waitForTimeout(2500);console.log(n,s,'before',a,'page y',y,'back',b0,await at())}
 await c.close()}})
