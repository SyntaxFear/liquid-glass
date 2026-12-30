const h=require('./h.cjs');h.run(['a'],async({open,ok})=>{
 // footer: groups opened on a phone, turned wide and back, other groups
 const p=await open('a/Foot',{width:390,height:900,timeout:60000,touch:true});await h.rest(p,4000)
 await p.locator('button:has-text("Places")').tap();await p.waitForTimeout(700)
 const open_=()=>p.evaluate(()=>[...document.querySelectorAll('footer button[aria-expanded]')].map(b=>b.textContent+b.getAttribute('aria-expanded')).join())
 const a=await h.snap(p,'fa');const was=await open_()
 await p.setViewportSize({width:900,height:700});await p.waitForTimeout(500);await h.cmp(p,ok,'foot wide',{keep:true})
 await p.setViewportSize({width:390,height:900});await p.waitForTimeout(500);await p.evaluate(()=>window.scrollTo(0,0));const now=await open_();console.log(was,'|',now)
 await h.put(p,{s:'more'});await h.cmp(p,ok,'foot more phone');await h.put(p,{s:'a'});await h.cmp(p,ok,'foot a phone')
 for(let i=0;i<5;i++){await p.locator('button:has-text("Places")').tap();await p.waitForTimeout(90)}await h.rest(p,4000);console.log(await open_(),await p.evaluate(()=>[...document.querySelectorAll('[data-slot=collapsible-panel]')].map(e=>e.getBoundingClientRect().height+e.getAttribute('style'))))
 await p.done()
 for(const theme of ['light','dark']){const q=await open('a/Rec',{in:'Dialog',theme,width:500,height:720,timeout:60000});await h.cmp(q,ok,'rec dialog '+theme,{keep:true});await q.done()}
})
