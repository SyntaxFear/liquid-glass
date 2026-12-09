const L=require('/home/user/liquid-glass/.work/tools/lib.cjs')
module.exports=async({open,ok,browser})=>{const pics=[],tag=process.env.TAG||'x'
 for(const th of ['light','dark']){
  const p=await open('f1-auto'+(process.env.ONLY?'&only='+process.env.ONLY:''),{theme:th,width:440,height:2100,nogl:!!process.env.NOGL});
  const c=await p.context().newCDPSession(p);await c.send('DOM.enable');await c.send('Autofill.enable').catch(()=>{});
  const kinds=await p.evaluate(()=>[...document.querySelectorAll('[data-f]')].map(f=>{const e=[...f.querySelectorAll('input:not([data-start]):not([type=hidden]):not([type=radio]):not([type=checkbox]),textarea:not([aria-hidden]),select:not([aria-hidden])')].filter(e=>getComputedStyle(e).display!=='none'&&!e.matches('[aria-hidden=true]'))[0];if(!e)return [f.dataset.f,'none'];const was=e.autocomplete;e.setAttribute('autocomplete',e.tagName=='SELECT'?'cc-exp-month':/Number|Otp|Password/.test(f.dataset.f)?'cc-csc':/Phone/.test(f.dataset.f)?'tel':'cc-name');if(/Phone/.test(f.dataset.f))f.querySelector('[data-start]').autocomplete='name';e.setAttribute('data-target','');return [f.dataset.f,was]}))
  if(th=='light')console.log('own autocomplete',JSON.stringify(kinds))
  const ink=()=>p.evaluate(()=>Object.fromEntries([...document.querySelectorAll('[data-target]')].map(e=>{const s=getComputedStyle(e);return [e.closest('[data-f]').dataset.f,[e.matches(':autofill'),s.backgroundColor,s.color,s.webkitTextFillColor,s.caretColor,e.value]]})))
  const before=await ink()
  for(const [k,w] of kinds){ if(w==='none')continue
   const {result}=await c.send('Runtime.evaluate',{expression:`document.querySelector('[data-f="${k}"] [data-start]')`});
   const {node}=await c.send('DOM.describeNode',{objectId:result.objectId});
   await p.evaluate(k=>document.querySelector(`[data-f="${k}"] [data-start]`).focus({preventScroll:true}),k)
   await c.send('Autofill.trigger',{fieldId:node.backendNodeId,...( /Phone/.test(k)?{address:{fields:[{name:'NAME_FULL',value:'Ada Lovelace'},{name:'PHONE_HOME_WHOLE_NUMBER',value:'+905321234567'}]}}:{card:{number:'4111111111111111',name:'Ada Lovelace',expiryMonth:'10',expiryYear:'2030',cvc:'1234'}})}).catch(e=>console.log(k,e.message)); await p.waitForTimeout(120)}
  await p.waitForTimeout(700); const after=await ink()
  for(const k in after){const [f,bg,col,fill,,v]=after[k];const near=(a,b)=>{const n=x=>/okl(ch|ab)\(0\.205 0 [n0][^/]*$|^rgb\(23, 23, 23\)/.test(x)?'dark':x.replace(/okl(ab|ch)\(0\.205 0 0/,'q');return n(a)===n(b)};const same=near(bg,before[k][1])&&near(fill,before[k][3])&&(k==='Otp'||/Number/.test(k)||near(after[k][4],before[k][4]));if(!f)console.log('NOT FILLED',th,k,JSON.stringify(v));else ok(`${th} ${k}`,same,same?'':JSON.stringify([before[k].slice(1,4),after[k].slice(1,4)]))}
  if(process.env.FLIP){await p.evaluate(()=>{document.documentElement.dataset.theme=document.documentElement.dataset.theme==='dark'?'light':'dark'});await p.waitForTimeout(1200);const q=await ink();const ref=await p.evaluate(()=>Object.fromEntries([...document.querySelectorAll('[data-target]')].map(e=>[e.closest('[data-f]').dataset.f,getComputedStyle(e.parentElement).color])));for(const k in q)if(q[k][0])ok(`flip from ${th} ${k}`,q[k][3]===ref[k]||/oklch\(0\.205/.test(ref[k])&&q[k][3]==='rgb(23, 23, 23)'||q[k][3]==='rgba(0, 0, 0, 0)',q[k][3]+' vs '+ref[k])}
  await p.evaluate(()=>document.activeElement.blur());await p.waitForTimeout(500)
  const f=__dirname+`/.a${pics.length}.png`;await p.screenshot({path:f,fullPage:true});pics.push([th,f]);await p.context().close()}
 await L.montage(browser,__dirname+`/auto-${tag}.png`,2,440,pics)}
