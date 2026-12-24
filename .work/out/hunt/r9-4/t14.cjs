const {run}=require('./h.cjs')
run(async({each})=>{
 for(const steps of [5,30])await each('glass-trace-citations',{},async(h,q)=>{const l=h.p.locator('p a');console.log(await l.evaluateAll(l=>l.map(e=>e.innerText)));for(const i of [0,1,2,1]){const m=await h.mid(l.nth(i));await h.p.mouse.move(m.x,m.y,{steps});for(let k=0;k<3;k++){await h.wait(600);const t=await h.txt();console.log(steps,i,k,['Jvari pass','at sunrise','The last week is quiet'].map(w=>t.includes(w)).join())}}await h.shot('cite')})
})
