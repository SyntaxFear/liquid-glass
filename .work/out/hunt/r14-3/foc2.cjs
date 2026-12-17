module.exports=async({open,ok})=>{ for(const d of (process.env.D||'AllDay,DTimed,DEmpty,DClock,DLocale,TClock,TLocale,TSec,RMode,RLoc,PageLang').split(',')){ const p=await open(d,{nogl:true,wait:900}); 
 for(let k=0;k<3;k++){ await p.locator('[role=switch]').first().click();await p.waitForTimeout(900); const r=await p.evaluate(()=>[document.activeElement.getAttribute('role')=='switch',document.querySelector('output')?.textContent,[...document.querySelectorAll('input[role=spinbutton]')].map(e=>e.value).join(' ')])
 ok(d+' '+k,r[0],JSON.stringify(r.slice(1)))} await p.context().close()} }
