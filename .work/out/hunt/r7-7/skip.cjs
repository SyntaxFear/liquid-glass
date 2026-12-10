// the skip link: how many Tabs from it to the page's own content; as it is, and with the id on <main> (moved in the served HTML and in the scripts)
const S=require('./site.cjs')
S.run(async({ctx,url})=>{for(const mend of [0,1])for(const u of ['/docs/dialog','/docs/date-picker','/changelog','/tr/docs/button']){const c=await ctx({theme:'dark',nogl:true}),p=await c.newPage();await p.goto(url+u);await p.waitForTimeout(1500)
 if(mend)await p.evaluate(()=>{document.getElementById('content').removeAttribute('id');document.querySelector('main').id='content'})
 await p.keyboard.press('Tab');await p.keyboard.press('Enter');await p.waitForTimeout(500);let n=0;for(;n<300;){await p.keyboard.press('Tab');n++;if(await p.evaluate(()=>!!document.activeElement.closest('main')))break}
 const w=await p.evaluate(()=>[scrollY,(document.activeElement.getAttribute('aria-label')||document.activeElement.textContent).slice(0,30)])
 await p.evaluate(()=>scrollTo({top:1500,behavior:'instant'}));const t=p.locator('a[href="#content"]').last();let y='-';if(await p.locator('a[href="#content"]').count()>1){await t.click();await p.waitForTimeout(1200);y=await p.evaluate(()=>scrollY)}
 console.log(mend?'mended':'as it is',u,'Tabs to the content:',n,w.join(' '),'| back to top y',y);await c.close()}})
