const W=(p,t)=>p.waitForTimeout(t)
module.exports=async({open})=>{for(const id of ['glass-popconfirm-rows','my-form'])for(const gap of [120,250,600]){const p=await open(id,{nogl:true,theme:'dark'});p.setDefaultTimeout(4000)
 if(id==='my-form'){await p.locator('[data-stage] [aria-haspopup]').first().click();await W(p,600)}
 await p.evaluate(()=>{window.L=[];addEventListener('click',e=>L.push(e.timeStamp),true)})
 const t=p.getByRole('button',{name:/^Remove/}).first();const b=await t.boundingBox();await p.mouse.click(b.x+b.width/2,b.y+b.height/2);await W(p,gap)
 const c=p.locator('[data-slot=popover-content] button',{hasText:id==='my-form'?'Confirm':'Remove'}).last();const r=await c.boundingBox();await p.mouse.click(r.x+r.width/2,r.y+r.height/2);await W(p,150)
 console.log(id,'dist',Math.round(Math.hypot(r.x+r.width/2-b.x-b.width/2,r.y+r.height/2-b.y-b.height/2)),'clicks apart',Math.round(await p.evaluate(()=>L[1]-L[0])),'ms ->',id==='my-form'?'log: '+await p.locator('#log').innerText():'busy: '+await p.locator('[aria-busy=true]').count());await p.context().close()}
 // the double click still answers nothing
 for(const id of ['glass-popconfirm-rows','glass-popconfirm-basic','glass-popover-basic','glass-dropdown-menu-basic']){const p=await open(id,{nogl:true,theme:'dark'});const t=p.locator('[data-stage] [aria-haspopup]').first();await t.dblclick();await W(p,400);console.log(id,'dblclick: open',await p.locator('[role=dialog]:visible,[role=menu]:visible').count(),'busy',await p.locator('[aria-busy=true]').count());await p.context().close()}}
