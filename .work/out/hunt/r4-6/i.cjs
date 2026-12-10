process.env.BARS='1'
const D=__dirname+'/',fs=require('fs');const T0=Date.now(),log=(...a)=>console.log(((Date.now()-T0)/1000).toFixed(1),...a)
module.exports=async({open})=>{
 const only=process.env.ONLY2?.split(',');let p
 const part=async(n,d,o,f)=>{if(only&&!only.includes(n))return;try{p=await open(d,{theme:'dark',nogl:true,height:900,...o});p.setDefaultTimeout(4000);await f()}catch(e){log('ERR',n,e.message.slice(0,250));await p?.screenshot({path:D+'err-'+n+'.png'})}await p?.context().close()}
 const foc=()=>p.evaluate(()=>{const e=document.activeElement;return e.tagName+' '+(e.getAttribute('aria-label')||e.innerText||'').slice(0,40)})
 await part('w','c-w',{},async()=>log(await p.evaluate(()=>[...document.querySelectorAll('[data-k]')].map(k=>k.dataset.k+' '+Math.round(k.firstElementChild?.getBoundingClientRect().width)).join('  '))))
 await part('copy','c-media',{query:'s=copy'},async()=>{
  await p.context().grantPermissions(['clipboard-read','clipboard-write']).catch(()=>{})
  const row=k=>p.evaluate(k=>[...document.querySelectorAll(`[data-k=${k}] button`)].map(b=>b.dataset.state+' '+Math.round(b.getBoundingClientRect().width)+(b.getAttribute('aria-busy')?' busy':'')).join(' | ')+' status: '+[...document.querySelectorAll(`[data-k=${k}] [role=status]`)].map(e=>e.textContent).join(','),k)
  for(const k of ['ok','slow','bad']){log(k,'rest',await row(k));const n=await p.locator(`[data-k=${k}] button`).count();for(let i=0;i<n;i++)await p.locator(`[data-k=${k}] button`).nth(i).click();await p.waitForTimeout(350);log(k,'+350',await row(k));await p.screenshot({path:D+'i-'+k+'.png'});await p.waitForTimeout(k==='slow'?1000:300);log(k,'later',await row(k));if(k==='slow')await p.screenshot({path:D+'i-slow2.png'});await p.waitForTimeout(2300);log(k,'after',await row(k))}
  log('clip',await p.evaluate(()=>navigator.clipboard.readText()))
  const b=p.locator('[data-k=ok] button').first();await b.focus();await p.keyboard.press('Enter');await p.waitForTimeout(200);log(await foc(),await b.getAttribute('data-state'));await p.waitForTimeout(1500);await b.click();await p.waitForTimeout(800);log('again pressed: still copied',await b.getAttribute('data-state'))
 })
 await part('nocopy','c-media',{query:'s=copy'},async()=>{await p.evaluate(()=>Object.defineProperty(navigator,'clipboard',{value:undefined,configurable:true}));const b=p.locator('[data-k=ok] button').first();await b.click();await p.waitForTimeout(300);log('no clipboard api',await b.getAttribute('data-state'),await foc())})
 await part('ask','c-chat',{},async()=>{
  const b=()=>p.evaluate(()=>{const b=document.querySelector('[data-slot=scroll-area-viewport]');return Math.round(b.scrollHeight-b.clientHeight-b.scrollTop)+'/'+b.scrollHeight})
  log(await b());await p.getByText('Two of us').click();await p.waitForTimeout(1200);log('q2',await b());await p.getByText('Walks',{exact:true}).click();await p.getByRole('button',{name:'Next'}).last().click();await p.waitForTimeout(900);log('q3',await b());await p.screenshot({path:D+'i-ask3.png'});await p.keyboard.press('4');await p.waitForTimeout(900);await p.screenshot({path:D+'i-ask4.png'});const nb=p.getByRole('button',{name:/Next|Done/}).last();log(await nb.innerText());await nb.click();await p.waitForTimeout(1500);log('end',await b());await p.screenshot({path:D+'i-ask5.png'});
  await p.evaluate(()=>{setAsk(false)});await p.waitForTimeout(500);log('gone',await b())
  await p.getByRole('button',{name:/Show all 22/}).click().catch(e=>log(e.message.slice(0,60)));await p.waitForTimeout(700);log('code open',await b())
 })
 await part('lb','c-chat',{},async()=>{
  await p.evaluate(()=>{const b=document.querySelector('[data-slot=scroll-area-viewport]');b.scrollTop=b.scrollHeight-b.clientHeight-1400});await p.waitForTimeout(400)
  await p.getByRole('button',{name:'Harbour'}).click();await p.waitForTimeout(1000);await p.screenshot({path:D+'i-lb.png'});await p.keyboard.press('ArrowRight');await p.waitForTimeout(800);await p.evaluate(()=>say('while open'));await p.waitForTimeout(400);await p.keyboard.press('Escape');await p.waitForTimeout(1200);log('closed',await p.evaluate(()=>!!document.querySelector('[role=dialog][data-open]')),await foc());await p.screenshot({path:D+'i-lb2.png'})
 })
}
