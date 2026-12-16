// An inner thing open, the outer closed by code: told once, gone with it, and not back the next time. Plain and controlled.
module.exports=async(o)=>{const {p}=await require('./common.cjs')(o); let bad=0
 const up=()=>p.evaluate(()=>{const v=e=>e.isConnected&&!e.closest('[data-closed],[data-ending-style]')&&e.checkVisibility();const own=e=>e.querySelector('[data-host]');return [[...document.querySelectorAll('[data-host]')].filter(v).length,[...document.querySelectorAll('[popover],[role=dialog],[role=alertdialog]')].filter(e=>v(e)&&!own(e)&&!/backdrop|tooltip/.test(e.dataset.slot||'')&&!/backdrop/.test(e.id)&&e.getBoundingClientRect().height>10&&e.innerText+e.querySelectorAll('input,img').length!=='0').length].join('/')})
 const log=()=>p.evaluate(()=>__log.splice(0).join(','))
 for(const h of (process.env.H||'dialog,popover').split(','))for(const i of (process.env.I||'dialog,alert,sheet,popover,hover,menu,dropdown,command,lightbox,tour,window,popconfirm,emoji,range,date,time,color').split(','))for(const c of (process.env.C||'1,0').split(',')){
  if(c==='0'&&['tour','window','lightbox'].includes(i))continue
  try{const start=async()=>{await p.goto('about:blank');await p.goto(`${o.url}index.html?d=along&theme=dark&h=${h}&i=${i}&c=${c}${process.env.K?'&k=1':''}`);await p.waitForFunction(()=>window.setOuter);await p.waitForTimeout(300);await p.evaluate(()=>setOuter(true));await p.waitForTimeout(500)
   if(c==='1')await p.evaluate(()=>setInner(true));else if(i==='hover')await p.locator('[data-host] a').hover();else await p.locator('[data-host] button').nth(1).click();await p.waitForTimeout(700)}
  await start();const a=await up(),l=await log();await p.evaluate(()=>setOuter(false));await p.waitForTimeout(700);const b=await up(),l1=await log();await p.evaluate(()=>setOuter(true));await p.waitForTimeout(700);const d=await up(),l2=await log()
  await start();await log();await p.evaluate(()=>{setOuter(false);setTimeout(()=>setOuter(true),60)});await p.waitForTimeout(900);const e=await up(),l3=await log()
  const good=/^1\/[1-9]/.test(a)&&b==='0/0'&&(l1.match(/in false/g)||[]).length===1&&d==='1/0'&&e==='1/0';if(!good)bad++
  console.log(good?'ok ':'BAD',h,i,c==='1'?'yours':'own',`open ${a} [${l}] shut ${b} [${l1}] again ${d} [${l2}] shut+again ${e} [${l3}]`)}catch(x){console.log('FAILED',h,i,c,x.message.slice(0,140).replace(/\n/g,' '))}}
 console.log(bad,'bad')}
