// the page of all components, scrolled as one does (small steps), a tile pressed, Back: is the tile where it was?
const S=require('./site.cjs')
const only=(process.env.ONLY||'').split(',')
S.run(async({ctx,url})=>{for(const [n,o,via,slug] of [['desk by link',{theme:'dark',nogl:true},1,'date-picker'],['desk opened',{theme:'dark',nogl:true},0,'date-picker'],['phone by link',{phone:true,nogl:true,theme:'dark'},1,'date-picker'],['phone opened',{phone:true,nogl:true,theme:'dark'},0,'date-picker'],['phone opened',{phone:true,nogl:true,theme:'dark'},0,'dialog']]){
 const c=await ctx(o);const p=await c.newPage();await p.goto(url+(via?'/docs':'/docs/components'));await p.waitForTimeout(1200)
 if(via){await p.evaluate(()=>[...document.querySelectorAll('a[href$="/docs/components"]')][0].click());await p.waitForURL(/components/);await p.waitForTimeout(1200)}
 const sel=`main a[href$="/docs/${slug}"]`
 for(let i=0;i<400;i++){const t=await p.evaluate(s=>{const l=document.querySelector(s).getBoundingClientRect();if(l.bottom<innerHeight-60)return true;scrollBy({top:Math.min(500,l.bottom-innerHeight+80),behavior:'instant'})},sel);await p.waitForTimeout(90);if(t)break}
 await p.waitForTimeout(1500);const at=()=>p.evaluate(s=>[Math.round(scrollY),Math.round(document.querySelector(s)?.getBoundingClientRect().top)],sel)
 const a=await at();if(process.env.PIC)await p.screenshot({path:`place-${process.env.PIC}-${n.replace(/ /g,'')}-${slug}-1.png`})
 const l=p.locator(sel).first();if(o.phone)await l.tap();else await l.click();await p.waitForURL(new RegExp('docs/'+slug));await p.waitForTimeout(1500);await p.goBack();await p.waitForTimeout(3000);const b=await at()
 const see=await p.evaluate(()=>[...document.querySelectorAll('[data-tile]')].filter(e=>{const r=e.getBoundingClientRect();return r.bottom>120&&r.top<innerHeight-60}).map(e=>e.dataset.tile));if(process.env.PIC)await p.screenshot({path:`place-${process.env.PIC}-${n.replace(/ /g,'')}-${slug}-2.png`})
 console.log(n,slug,'before',a,'after Back',b,'in sight:',see.join());await c.close()}})
