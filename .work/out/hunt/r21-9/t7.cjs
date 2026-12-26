module.exports=async({open,ok})=>{ const N={nogl:true}
 const say=(n,v)=>console.log('--',n,JSON.stringify(v))
 for(const id of ['PlainBox','Bare']) for(const seq of [[-40,20,-30,300,-200],[-40,20,-30,-20,300,-200],[-40,-30,300,-200],[300,300,-100,300]]) {
 const p=await open(id,N); const box=p.locator('[data-box],[data-slot=scroll-area-viewport]').first(); const top=()=>box.evaluate(e=>Math.round(e.scrollTop))
 const bb=await box.boundingBox(); await box.evaluate(e=>{e.scrollTop=700}); await p.waitForTimeout(400); await p.evaluate(()=>{window.w=[]; window.addEventListener('wheel',e=>setTimeout(()=>window.w.push([e.deltaY,e.defaultPrevented,e.cancelable,e.target.tagName])))}); await p.mouse.move(bb.x+150,bb.y+100); const r=[await top()]
 for(const d of seq){await p.mouse.wheel(0,d); await p.waitForTimeout(600); r.push([d,await top()])} say(id,[r,await p.evaluate(()=>window.w)]); await p.close()}
}
