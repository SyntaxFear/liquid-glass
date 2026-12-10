const vis=(p)=>p.evaluate(()=>{const o={};for(const w of ['Inner','Outer'])o[w]=[...document.querySelectorAll('[role=dialog],[role=alertdialog],[data-slot$=-content]')].some(e=>{const s=getComputedStyle(e);return e.checkVisibility({opacityProperty:true})&&+s.opacity>.5&&!e.hasAttribute('data-ending-style')&&(e.dataset.open!==undefined||!e.hasAttribute('data-closed'))&&((e.innerText||'')+' '+(e.getAttribute('aria-label')||'')).includes(w)});o.menu=[...document.querySelectorAll('[role=menu]')].some(e=>e.checkVisibility({opacityProperty:true})&&!e.hasAttribute('data-closed'));o.log=__log.join(' | ');o.focus=(document.activeElement.innerText||document.activeElement.getAttribute('aria-label')||document.activeElement.tagName).slice(0,14).replace(/\n/g,' ');return o})
module.exports=async({browser,url})=>{
 const H=(process.env.H||'popover,menu,dropdown,dialog,modeless,sheet,hover').split(','),I=(process.env.I||'dialog,alert,sheet,command,lightbox,tour,window,popover').split(','),P=(process.env.P||'in').split(',')
 const c=await browser.newContext({viewport:{width:900,height:760},colorScheme:'dark'}); await c.addInitScript(()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /webgl/.test(t)?null:g.call(this,t,...a)}})
 const p=await c.newPage(); p.setDefaultTimeout(4000); p.on('pageerror',e=>console.log('ERR',e.message.slice(0,200))); p.on('console',m=>m.type()==='error'&&!/404|favicon/.test(m.text())&&console.log('CONSOLE',m.text().slice(0,250)))
 for(const h of H)for(const i of I)for(const pl of P){ try{
  await p.goto(`${url}index.html?d=mx&theme=dark&h=${h}&i=${i}&p=${pl}&u=${process.env.U||0}`); const t=p.locator('button,a').filter({hasText:'Host'}).first(); await t.waitFor(); await p.waitForTimeout(h.endsWith('pop')?900:300)
  if(process.env.KEY){await t.focus();await p.keyboard.press('Enter')} else if(h==='hover')await t.hover(); else await t.click(); await p.waitForTimeout(h==='hover'?900:450)
  const g=p.locator('button,[role=menuitem]').filter({hasText:/^(Go)+$/}).first(); if(process.env.KEY){await g.focus();await p.keyboard.press('Enter')} else await g.click(); await p.waitForTimeout(900); const a=await vis(p)
  await p.keyboard.press('Escape'); await p.waitForTimeout(600); const b=await vis(p)
  console.log(`${h} > ${i} [${pl}]`,`inner=${a.Inner} host=${a.Outer||a.menu} focus=${a.focus}`,`| Esc: inner=${b.Inner} host=${b.Outer||b.menu} focus=${b.focus} | ${b.log}`)
 }catch(e){console.log(`${h} > ${i} [${pl}] FAILED`,e.message.slice(0,150).replace(/\n/g,' '))}}
}
