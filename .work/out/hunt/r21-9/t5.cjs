module.exports=async({open,ok})=>{ const N={nogl:true}
 const say=(n,v)=>console.log('--',n,JSON.stringify(v))
 const p=await open('Chat',N); const box=p.locator('[data-slot=scroll-area-viewport]'); const log=()=>p.evaluate(()=>window.log?.splice(0)??[]), top=()=>box.evaluate(e=>e.scrollTop)
 await box.evaluate(b=>{ window.ev=[]; const d=Object.getOwnPropertyDescriptor(Element.prototype,'scrollTop'); Object.defineProperty(b,'scrollTop',{get(){return d.get.call(this)},set(v){window.ev.push(['set',Math.round(d.get.call(this)),v]); d.set.call(this,v)}}); for(const k of ['scrollTo','scrollIntoView']){const o=b[k]; b[k]=function(...a){window.ev.push([k,...a]); return o.apply(this,a)}} b.addEventListener('scroll',()=>window.ev.push(['at',Math.round(b.scrollTop)])); b.parentElement.addEventListener('wheel',e=>window.ev.push(['wheel',e.deltaY,e.target.className.slice?.(0,20)]),true)})
 const ev=()=>p.evaluate(()=>{const e=window.ev.splice(0); return e.length>14?[...e.slice(0,9),'…'+e.length,...e.slice(-4)]:e})
 const bb=await box.boundingBox(); say('box',bb); await p.mouse.move(bb.x+150,bb.y+100); await p.evaluate(()=>{window.fails=1}); await p.mouse.wheel(0,-1440); await p.waitForTimeout(1500); say('first',[await top(),await log(),await ev()])
 for(const d of [-40,300,300,-200,150]){await p.mouse.wheel(0,d); await p.waitForTimeout(1400); say('wheel '+d,[await top(),await log(),await ev()])}
 // the wheel over the button
 const j=await p.locator('[data-glass-skip] button').last().boundingBox(); await p.mouse.move(j.x+j.width/2,j.y+j.height/2); const a=await top(); await p.mouse.wheel(0,200); await p.waitForTimeout(700); say('wheel over the button',[a,await top()]); await p.close()
}
