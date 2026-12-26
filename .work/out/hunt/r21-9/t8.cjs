module.exports=async({open,ok})=>{ const N={nogl:true}
 const say=(n,v)=>console.log('--',n,JSON.stringify(v))
 const p=await open('Chat',N); const box=p.locator('[data-slot=scroll-area-viewport]'), top=()=>box.evaluate(e=>Math.round(e.scrollTop))
 await p.evaluate(()=>{window.w=[]; window.addEventListener('wheel',e=>{const c=[]; for(let n=e.target;n&&c.length<7;n=n.parentElement){const s=getComputedStyle(n); c.push([n.tagName,n.dataset.slot||n.getAttribute('aria-label')||n.className.slice?.(0,30),s.position,s.pointerEvents,n.matches(':popover-open')].join(' '))} window.w=c},true)})
 const bb=await box.boundingBox(); await p.mouse.move(bb.x+150,bb.y+100); await p.mouse.wheel(0,-900); await p.waitForTimeout(900)
 for(const d of [-40,20,-30,300,-200,-200]){const a=await top(); await p.mouse.wheel(0,d); await p.waitForTimeout(700); const b=await top(); say('wheel '+d,[a,b]); if(a===b){say('chain',await p.evaluate(()=>window.w)); await p.screenshot({path:__dirname+'/stuck.png'}); }}
 await p.mouse.move(bb.x+150,bb.y+180); await p.waitForTimeout(500); const a=await top(); await p.mouse.wheel(0,100); await p.waitForTimeout(500); say('after moving the pointer',[a,await top()]); await p.close()
}
