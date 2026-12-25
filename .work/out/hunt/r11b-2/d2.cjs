const { mk } = require('./u.cjs')
module.exports = async ({ open }) => { let h = await open('club', {theme:'dark',touch:true}), { b, key, step, p } = mk(h); const tap=async(l)=>{await l.scrollIntoViewIfNeeded().catch(()=>{});await h.wait(250);await h.tap(l)}
 await h.wait(4000)
 await step('answers',()=>tap(p.locator('[data-post=post0]').getByRole('button',{name:'2 answers'})))
 await step('to top',()=>p.evaluate(()=>scrollTo(0,0)))
 const at=(x,y)=>p.evaluate(([x,y])=>{const e=document.elementFromPoint(x,y);return e.outerHTML.slice(0,120)},[x,y])
 for(const pt of [[100,780],[100,560],[30,600]]){ await step('bell',()=>tap(p.getByRole('button',{name:'Notifications'}))); console.log(await at(...pt)); await step('outside '+pt,()=>h.tap({x:pt[0],y:pt[1]})); console.log(await at(...pt)); }
 for(const pt of [[100,560]]){ await step('bell',()=>tap(p.getByRole('button',{name:'Notifications'}))); await step('swipe far',()=>h.flick(p.getByRole('dialog').getByRole('listitem').first(),-260,0,12)); await step('outside '+pt,()=>h.tap({x:pt[0],y:pt[1]})); }
 await h.close() }
