module.exports=async({open,ok})=>{ const N={nogl:true}
 const say=(n,v)=>console.log('--',n,JSON.stringify(v))
 const p=await open('Chat',N); const box=p.locator('[data-slot=scroll-area-viewport]'); const log=()=>p.evaluate(()=>window.log?.splice(0)??[]), top=()=>box.evaluate(e=>e.scrollTop)
 const bb=await box.boundingBox(); await p.mouse.move(bb.x+150,bb.y+100); await p.evaluate(()=>{window.fails=1}); await p.mouse.wheel(0,-1440); await p.waitForTimeout(1500); say('first',[await top(),await log()])
 for(const d of [-40,20,-30,300,-200]){await p.mouse.wheel(0,d); await p.waitForTimeout(900); say('wheel '+d,[await top(),await log()])}
 await p.evaluate(()=>{window.fails=0}); await p.mouse.wheel(0,-10); await p.waitForTimeout(900); say('works',[await top(),await log()]); await p.close()
 // a finger down at the end, then a new one
 const q=await open('Chat',{...N,phone:true}); const b=q.locator('[data-slot=scroll-area-viewport]'); const at=()=>b.evaluate(e=>Math.round(e.scrollHeight-e.clientHeight-e.scrollTop)); await b.evaluate(e=>{const t=e.querySelector('[data-glass-message]'); const o={bubbles:true,touches:[new Touch({identifier:1,target:t,clientX:9,clientY:200})],changedTouches:[]}; t.dispatchEvent(new TouchEvent('touchstart',o))}); await q.evaluate(()=>add()); await q.waitForTimeout(500); say('finger down',await at()); await b.evaluate(e=>{const t=e.querySelector('[data-glass-message]'); t.dispatchEvent(new TouchEvent('touchend',{bubbles:true,touches:[]}))}); await q.waitForTimeout(700); say('lifted',await at()); await q.close()
 // Voice: no microphone, and no recorder
 for (const [n,f] of [['NotAllowedError',null],['NotFoundError',null]]) { const v=await open('glass-voice-input-hold',N); await v.evaluate(n=>{navigator.mediaDevices.getUserMedia=()=>Promise.reject(new DOMException('',n))},n); await v.locator('[data-glass-voice] button').last().focus(); await v.keyboard.press('Enter'); await v.waitForTimeout(700); say(n,await v.locator('[data-glass-voice]').innerText()); await v.close() }
 const h=await open('glass-lightbox-basic',N); await h.close()
}
