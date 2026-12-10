const S=require('./site.cjs')
S.run(async({ctx,url})=>{for(const via of [0,1])for(const h of ['Dates and times','Media and conversation']){const c=await ctx({theme:'dark',nogl:true}),p=await c.newPage();await p.goto(url+(via?'/docs':'/docs/components'));await p.waitForTimeout(1200)
 if(via){await p.evaluate(()=>document.querySelector('a[href$="/docs/components"]').click());await p.waitForURL(/components/);await p.waitForTimeout(1500)}
 await p.locator('aside').last().getByRole('link',{name:h}).click();const o=[];for(let i=0;i<5;i++){await p.waitForTimeout(1000);o.push(await p.evaluate(h=>Math.round([...document.querySelectorAll('main h2')].find(e=>e.textContent===h).getBoundingClientRect().top),h))}console.log(via?'by link':'opened',h,'heading at',o.join());await c.close()}})
