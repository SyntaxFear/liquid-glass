module.exports=async({browser,url})=>{
 const c=await browser.newContext({viewport:{width:900,height:800},colorScheme:'dark'}); await c.addInitScript(()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /webgl/.test(t)?null:g.call(this,t,...a)}})
 const p=await c.newPage(); p.setDefaultTimeout(4000); p.on('pageerror',e=>console.log('ERR',e.message.slice(0,200))); p.on('console',m=>m.type()==='error'&&!/404|favicon/.test(m.text())&&console.log('CONSOLE',m.text().slice(0,250)))
 // open popups, topmost
 const up=()=>p.evaluate(()=>{const v=e=>e.checkVisibility()&&!e.hasAttribute('data-closed')&&!e.hasAttribute('data-ending-style');const h=[...document.querySelectorAll('[data-t=host]')].some(v);const i=[...document.querySelectorAll('[popover],[role=dialog]')].filter(e=>v(e)&&e.matches(':popover-open,[role=dialog]')&&!e.matches('[data-t=host]')&&!e.querySelector('[data-t=host]')&&!/backdrop/.test(e.dataset.slot||'')).length;return `host=${h} inner=${i}`})
 const take=()=>p.evaluate(()=>__log.splice(0).join(','))
 for(const h of (process.env.H||'dialog,popover').split(','))for(const i of (process.env.I||'dialog,cdialog,popover,menu,dropdown,select,combobox,date,time,phone,popconfirm,emoji,color,window').split(',')){ try{
  const start=async(x='')=>{await p.goto(`${url}index.html?d=goes&theme=dark&h=${h}&i=${i}${x}`);await p.locator('button').filter({hasText:'Host'}).first().click();await p.waitForTimeout(500);const pane=p.locator('[data-t=host]');
   if(i==='combobox'){await pane.getByRole('combobox').click()} else if(['date','time'].includes(i)) await pane.locator('button').first().click(); else if(i==='phone')await pane.locator('button').first().click(); else await pane.locator('button').first().click();await p.waitForTimeout(500)}
  await start(); const a=await up(), l0=await take()
  await p.evaluate(()=>{tick();}); await p.waitForTimeout(250); const b=await up(), l1=await take()
  await p.evaluate(()=>{setOuter(false)}); await p.waitForTimeout(60); const at=await p.evaluate(()=>[...document.querySelectorAll('[popover]')].filter(e=>e.matches(':popover-open')&&e.checkVisibility()&&!e.closest('[data-t=host]')?.isSameNode(e)&&!e.hasAttribute('data-closed')&&!e.hasAttribute('data-ending-style')&&!/backdrop/.test(e.dataset.slot||'')&&e.dataset.t!=='host'&&!e.querySelector('[data-t=host]')).length); await p.waitForTimeout(600); const d=await up(), l2=await take()
  await p.evaluate(()=>{setOuter(true)}); await p.waitForTimeout(500); const e=await up(), l3=await take()
  await start(); await take(); await p.evaluate(()=>{setOuter(false);setTimeout(()=>setOuter(true),60)}); await p.waitForTimeout(800); const f=await up(), l4=await take()
  console.log(`${h} > ${i}: opened ${a} [${l0}] | tick ${b} [${l1}] | shut: still open at 60ms=${at}; ${d} [${l2}] | again ${e} [${l3}] | shut+reopened 60ms ${f} [${l4}]`)
 }catch(e){console.log(`${h} > ${i} FAILED`,e.message.slice(0,150).replace(/\n/g,' '))}}
}
