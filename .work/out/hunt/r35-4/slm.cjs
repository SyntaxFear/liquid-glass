module.exports=async({open,ok,settle})=>{ for(const o of [{width:1000},{width:390,touch:true}]) for(const s of (process.env.S||'Pricing,Product,Ticket,Bento,Rest,Trans,Foot,Lock,Mag').split(',')){
 const p=await open('sl/'+s,{nogl:!process.env.GL,height:1600,quiet:true,...o}); if(process.env.PIC) await p.screenshot({path:`${__dirname}/pic-${s}-${o.width}.png`,fullPage:true})
 console.log('##',s,o.width,'page+',await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth), [...new Set(p.errs)].map(e=>e.slice(0,160)).join(' || '))
 const els=await p.$$('#x :is(a,button,[role=switch],[role=option])'); const line=[]
 for(const e of els){ if(!await e.isVisible().catch(()=>false)||!await e.evaluate(x=>x.isConnected&&!x.closest('[inert]')&&!x.closest('[role=grid],[data-calendar]')))continue; const name=await e.evaluate(x=>(x.getAttribute('aria-label')||x.textContent).slice(0,14)); await p.evaluate(()=>{window.told=[]}); const b=await e.boundingBox(); if(!b)continue
   for(const [fx,fy] of [[.5,.5],[.03,.5],[.97,.5],[.5,.06],[.5,.94]]) { await e.scrollIntoViewIfNeeded().catch(()=>{}); const b=await e.boundingBox(); if(!b)break; const X=b.x+b.width*fx,Y=b.y+b.height*fy; if(o.touch) await p.touchscreen.tap(X,Y); else await p.mouse.click(X,Y); await settle(p,30) }
   line.push(name+' ⇒ '+(await p.evaluate(()=>window.told)).join(' ').slice(0,150)) }
 console.log(line.join('\n')); await p.done() } }
