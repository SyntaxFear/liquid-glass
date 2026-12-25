const { mk } = require('./u.cjs')
module.exports = async ({ open }) => { const T=!!process.env.T,n=T?'e1p':'e1'; let h = await open('stay', {theme:'dark',touch:T,pg:'home'}), { b, click, key, step, p } = mk(h); const tap=T?async(l)=>{await l.scrollIntoViewIfNeeded().catch(()=>{});await h.wait(250);await h.tap(l)}:click
 await step('compare drag',async()=>{const r=await h.mid(p.getByRole('slider').first());if(T)await h.flick(r,-60,0);else{await p.mouse.move(r.x,r.y);await p.mouse.down();await p.mouse.move(r.x-200,r.y,{steps:8});await p.mouse.up()}})
 const day=(d)=>p.locator('td[aria-label*="January '+d+',"]').first()
 await step('5 Jan',()=>tap(day(5))); await step('9 Jan (across the full days)',()=>tap(day(9))); await h.shot(n+'-cal1'); await step('12',()=>tap(day(12))); await step('15',()=>tap(day(15))); await h.shot(n+'-cal')
 await step('rules',()=>tap(p.getByText('I keep the house rules'))); await step('open rules',()=>tap(b('House rules'))); await step('book',()=>tap(b('Book it'))); await h.shot(n+'-q1')
 await step('next with none',()=>tap(b('Next').or(b('Continue')).last())); await h.shot(n+'-q1b')
 await step('family',()=>tap(p.getByText('A family'))); await h.wait(500); await h.shot(n+'-q2'); await step('desk',()=>tap(p.getByText('A desk'))); await step('dog',()=>tap(p.getByText('Room for a dog'))); await step('next',()=>tap(b('Next').or(b('Continue')).last())); await h.shot(n+'-q3')
 await step('back',()=>tap(b('Back').or(b('Previous')).last())); await h.shot(n+'-q2b'); await step('next',()=>tap(b('Next').or(b('Continue')).last()))
 await step('scale 4',()=>tap(p.getByRole('dialog').getByRole('radio',{name:/^4/}).or(b('4')).first())); await h.wait(400); await h.shot(n+'-q4'); await step('esc by mistake',()=>key('Escape')); await h.shot(n+'-esc')
 console.log(await p.getByRole('dialog').innerText().catch(()=>'gone'))
 console.log(h.errs.join('|')); await h.close() }
