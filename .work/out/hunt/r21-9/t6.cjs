module.exports=async({open,ok})=>{ const N={nogl:true}
 const say=(n,v)=>console.log('--',n,JSON.stringify(v))
 for(const load of [true,false]) for (const w of [600,900]) {
 const p=await open('Chat',N); const box=p.locator('[data-slot=scroll-area-viewport]'); const log=()=>p.evaluate(()=>window.log?.splice(0)??[]), top=()=>box.evaluate(e=>e.scrollTop)
 await box.evaluate(b=>{ window.ev=[]; const t0=performance.now(), T=()=>Math.round(performance.now()-t0); const d=Object.getOwnPropertyDescriptor(Element.prototype,'scrollTop'); Object.defineProperty(b,'scrollTop',{get(){return d.get.call(this)},set(v){window.ev.push([T(),'set',Math.round(d.get.call(this)),Math.round(v)]); d.set.call(this,v)}}); b.addEventListener('scroll',()=>window.ev.push([T(),'at',Math.round(b.scrollTop)])); b.parentElement.addEventListener('wheel',e=>window.ev.push([T(),'wheel',e.deltaY]),true)})
 const ev=()=>p.evaluate(()=>window.ev.splice(0))
 const bb=await box.boundingBox(); await p.mouse.move(bb.x+150,bb.y+100); await p.evaluate((f)=>{window.fails=f},load); await p.mouse.wheel(0,-1440); await p.waitForTimeout(1500); say(`fails ${load} wait ${w}`,[await top(),await log()]); await ev()
 for(const d of [-40,20,-30,300,-200]){await p.mouse.wheel(0,d); await p.waitForTimeout(w); say('wheel '+d,[await top(),await log(),await ev()])}
 await p.close()}
}
