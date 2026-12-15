const fs=require('fs');const D=__dirname
const ids=process.env.IDS.trim().split(/[\s,]+/)
module.exports=async({open})=>{const t0=Date.now();const [a,b]=(process.env.R||'0,999').split(',').map(Number)
 for(const id of ids.slice(a,b)){ if(Date.now()-t0>(+process.env.MAX||80000)){console.log('STOP',id,ids.indexOf(id));break}
  const p=await open(id,{nogl:true,theme:process.env.THEME||'light'})
  const st=()=>p.evaluate(()=>{const e=document.activeElement;const s=getComputedStyle(e);let ring=e.matches(':focus-visible');const nm=e===document.body?'BODY':(e.tagName.toLowerCase()+'.'+(e.getAttribute('role')||'')+'.'+(e.dataset.slot||'')+'«'+(e.getAttribute('aria-label')||e.textContent||'').trim().slice(0,28)+'»');
   const act=e.getAttribute('aria-activedescendant');const ae=act&&document.getElementById(act);
   const open=[...document.querySelectorAll('[role=dialog],[role=alertdialog],[role=menu],[role=listbox],[role=grid],[data-open][data-slot*=content]')].filter(x=>x.getClientRects().length&&getComputedStyle(x).visibility!=='hidden'&&!x.closest('[data-ending-style],[data-closed]')).length
   return {nm,fv:ring,ol:s.outlineStyle!=='none'&&parseFloat(s.outlineWidth)>0||/50, 145, 255/.test(s.boxShadow),act:ae?ae.textContent.trim().slice(0,24):'',open,sy:window.scrollY}})
  const f=(s)=>`${s.nm}${s.fv?(s.ol?'[ring]':'[fv,noring]'):''}${s.act?' act='+s.act:''} open=${s.open}`
  const n=await p.evaluate(()=>{const seen=new Set();let k=0;for(const e of document.querySelectorAll('[data-stage] [aria-haspopup],[data-stage] [aria-expanded],[data-stage] input[role=combobox]')){const key=(e.dataset.slot||'')+e.tagName+(e.getAttribute('aria-haspopup')||'');if(!e.getClientRects().length||seen.has(key)||k>2||e.closest('[inert]'))continue;seen.add(key);e.dataset.probe=k++}return k})
  console.log('##',id,n)
  for(let i=0;i<n;i++){const s=`[data-probe="${i}"]`; const w=(t=420)=>p.waitForTimeout(t); try{
   const say=[]; const step=async(l,k,t)=>{await p.keyboard.press(k);await w(t);say.push(l+': '+f(await st()))}
   await p.keyboard.press('Tab'); await p.focus(s); const lab=await p.evaluate((s)=>{const e=document.querySelector(s);return (e.getAttribute('aria-label')||e.textContent||'').trim().slice(0,30)+' pop='+e.getAttribute('aria-haspopup')+' exp='+e.getAttribute('aria-expanded')},s)
   const b0=(await st()).open; await step('Enter','Enter'); 
   const o=(await st()); if(o.open>b0||!/«/.test(o.nm)){ await step('Down','ArrowDown',120);await step('Up','ArrowUp',120);await step('Up2','ArrowUp',120);await step('End','End',120);await step('Down@end','ArrowDown',120);await step('Home','Home',120); await step('Esc','Escape')}
   await p.keyboard.press('Escape');await w(300); await p.focus(s); await step('Space',' '); await step('Esc','Escape'); await p.keyboard.press('Escape');await w(300);await p.focus(s); await step('ArrowDown','ArrowDown'); await step('Esc','Escape');await p.keyboard.press('Escape');await w(300)
   await p.evaluate(()=>document.activeElement.blur()); const bx=await p.locator(s).boundingBox(); if(bx){await p.mouse.click(bx.x+bx.width/2,bx.y+bx.height/2);await w(450);say.push('CLICK: '+f(await st()));await p.mouse.click(3,3);await w(400);say.push('OUTSIDE: '+f(await st()));await p.keyboard.press('Escape');await w(300)}
   console.log('  >',lab);console.log('     '+say.join('\n     ')) }catch(e){console.log('  ERR',e.message.slice(0,100))}}
  await p.context().close()
 }}
