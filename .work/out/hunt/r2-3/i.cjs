const {go}=require('./h.cjs')
const n=(o)=>({theme:'dark',nogl:true,width:900,height:500,...o}), W=(p,t=450)=>p.waitForTimeout(t)
const L=[['menu','glass-menu-basic','[data-stage] button'],['drop','glass-dropdown-menu-basic','[data-stage] button'],['select','glass-select-basic','[data-stage] button'],['popover','glass-popover-basic','[data-stage] button'],['split','glass-split-button-basic','button[aria-label="Other ways to send"]'],['menubar','glass-menubar-basic','[role=menubar] [role=menuitem]'],['nav','glass-navigation-menu-basic','[data-stage] button[aria-expanded]'],['crumb','glass-breadcrumb-fold','[data-stage] nav button[aria-haspopup]'],['toolbar','glass-toolbar-basic','[data-stage] button[aria-haspopup=menu]'],['tocpill','glass-table-of-contents-pill','[data-stage] button[aria-expanded],[data-stage] button[aria-haspopup]'],['fab','glass-floating-action-button-basic','[data-stage] button[aria-expanded]']]
module.exports=go(async run=>{ for(const [name,id,q] of L)await run(name,id,n(),async(p,s)=>{
  await p.addStyleTag({content:'body{padding-bottom:900px}'});await p.evaluate(()=>{const b=document.createElement('button');b.id='after';b.textContent='after';b.style.cssText='position:absolute;left:4px;top:4px';b.onclick=()=>window.__c=(window.__c||0)+1;document.body.append(b)})
  const b=p.locator(q).first();const exp=()=>b.getAttribute('aria-expanded');const f=()=>p.evaluate(()=>{const e=document.activeElement;return e===document.body?'BODY':(e.getAttribute('role')||e.tagName)+':'+(e.getAttribute('aria-label')||e.innerText||'').slice(0,14).replace(/\n/g,' ')})
  const o=[];
  await b.click();await W(p);o.push('open='+await exp());
  await b.click({force:true,timeout:1500}).catch(()=>o.push('again:covered'));await W(p);o.push('press again='+await exp()+' '+await f());
  if(await exp()==='true'){await p.keyboard.press('Escape');await W(p)}
  await b.focus();for(const k of['Enter','Escape','ArrowDown','Escape','ArrowUp','Escape',' ','Tab']){await p.keyboard.press(k);await W(p);o.push(JSON.stringify(k)+'='+(await exp())+' '+await f())}
  if(await exp()==='true'){await p.keyboard.press('Escape');await W(p)}
  await b.click();await W(p);const pos=()=>p.evaluate((q)=>{const m=[...document.querySelectorAll('[data-glass-popup],[role=menu]')].filter(e=>e.getBoundingClientRect().width>2&&e.checkVisibility())[0];const t=document.querySelector(q);return [scrollY,Math.round(t.getBoundingClientRect().top),m&&Math.round(m.getBoundingClientRect().top)]},q)
  const a=await pos();await p.mouse.move(60,300);await p.mouse.wheel(0,60);await W(p);o.push('wheel '+a+' -> '+await pos()+' '+await exp());
  await p.mouse.move(400,300);
  if(await exp()!=='true'){await b.click();await W(p)}
  await p.evaluate(()=>scrollTo(0,0));await W(p,200);await p.mouse.click(12,12);await W(p);o.push('outside press='+await exp()+' went through='+(await p.evaluate(()=>window.__c||0))+' '+await f());
  console.log('##',name,o.join(' | '))
 })})
