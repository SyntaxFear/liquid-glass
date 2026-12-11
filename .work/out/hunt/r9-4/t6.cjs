const {run}=require('./h.cjs')
const D=(h,x)=>h.p.getByRole('gridcell',{name:new RegExp(x+', 20\\d\\d')}).first()
const sel=h=>h.p.locator('[role=gridcell][aria-selected=true]').evaluateAll(l=>l.map(e=>e.getAttribute('aria-label').replace(/^\w+, /,'').replace(/, 202\d.*/,'')))
run(async({each})=>{
 await each('glass-calendar-range',[{phone:true},{}],async(h,q)=>{await h.press(D(h,'May 9'),300);console.log('9',await sel(h));for(const d of ['May 28','May 28','June 4','May 20','May 9','May 28','June 4','May 9'] ){const m=D(h,d);await h.press(m,350);console.log(d,await sel(h),'disabled:',await h.a(m,'aria-disabled'),await m.evaluate(e=>[e.hasAttribute('data-disabled'),getComputedStyle(e).opacity,getComputedStyle(e).color].join()))}await h.shot('range'+(q.phone?'p':''));await h.press({x:5,y:5},400);console.log('outside press',await sel(h));await h.press(D(h,'May 28'),300);console.log(await sel(h))})
})
