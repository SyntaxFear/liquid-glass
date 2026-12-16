const wait=ms=>new Promise(r=>setTimeout(r,ms)), E=encodeURIComponent, T=process.env.TAG, AT=100
module.exports=async({open})=>{
 const shot=async(name,id,o,prep,act,theme='dark')=>{ const AT=/9.5|9.3/.test(name)?100:35; const p=await open(id,{theme,...o}); if(prep) await prep(p); await p.clock.install(); await p.clock.pauseAt(Date.now()+400); await wait(300);
  await act(p); await wait(60);
  const hold=()=>p.evaluate(t=>document.getAnimations().forEach(a=>{a.pause();a.currentTime=t}),AT);
  await hold(); await p.clock.runFor(AT); await wait(150); await hold(); await p.clock.runFor(34); await wait(400); await hold(); await wait(200);
  await p.screenshot({path:`${name}-${T}.png`}); await p.context().close() }
 const rows=(k,i)=>p=>p.evaluate(([k,i])=>window.rows(w=>w.filter(r=>r[k]!==i)),[k,i])
 for(const theme of (process.env.TH||'dark').split(',')) { const s=theme==='dark'?'':'-light'; const on=(process.env.N||'1,2,3,4,5').split(',')
 if(on.includes('1')) await shot('R4-9.1'+s,`z-chips&g=${E('mx-auto max-w-md')}`,{width:700,height:220},async p=>{await p.setViewportSize({width:1000,height:220});await wait(400)},p=>p.evaluate(()=>names(w=>w.filter(n=>n!=='Kofi'))),theme)
 if(on.includes('2')) await shot('R4-9.2'+s,'glass-multi-select-basic',{dir:'rtl',width:700,height:360},async p=>{const b=p.getByRole('button',{name:/^Remove/});while(await b.count()>1){await b.first().click();await wait(400)}},p=>p.getByRole('button',{name:/^Remove/}).first().dispatchEvent('click'),theme)
 if(on.includes('3')) await shot('R4-9.3'+s,'glass-item-basic',{width:620,height:420},async p=>{await p.locator('[data-glass-item-more]').nth(1).click();await wait(1500)},p=>p.evaluate(()=>[...document.querySelectorAll('[role=menuitem]')].find(e=>/Archive/.test(e.textContent)).click()),theme)
 if(on.includes('4')) await shot('R4-9.4'+s,'z-table&n=7',{width:560,height:540},null,rows('id','r01'),theme)
 if(on.includes('5')) await shot('R4-9.5'+s,'z-sort',{width:460,height:420},null,rows('value','v1'),theme) }
}
