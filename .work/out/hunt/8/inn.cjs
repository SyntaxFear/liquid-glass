const fs=require('fs');const D=__dirname
const L=(process.env.L||`glass-popover-basic|[data-stage] button
glass-dialog-basic|[data-stage] button
glass-dialog-alert|[data-stage] button
glass-sheet-basic|[data-stage] button
glass-date-picker-basic|[aria-label^="Choose a date"]
glass-date-range-picker-presets|[aria-label^="Choose"]
glass-time-picker-basic|[aria-label^="Choose a time"]
glass-time-picker-columns|[aria-label^="Choose a time"]
glass-color-picker-basic|[data-slot=popover-trigger]
glass-emoji-picker-basic|[data-slot=popover-trigger]
glass-filters-fields|[data-slot=popover-trigger]
glass-popconfirm-basic|[data-slot=popover-trigger]
glass-tour-basic|[data-stage] >> text=Show me around
glass-lightbox-actions|[data-slot=dialog-trigger],[aria-haspopup=dialog]
glass-image-cropper-dialog|[data-stage] button
glass-event-calendar-basic|[aria-label^="Mei is in Porto"]
glass-event-calendar-details|[data-slot=popover-trigger]
glass-table-of-contents-pill|[data-slot=popover-trigger]
glass-navigation-menu-basic|[data-slot=navigation-menu-trigger]
glass-command-dialog|[data-stage] button
glass-hover-card-basic|[data-slot=hover-card-trigger]
glass-toast-types|[data-stage] button
glass-accordion-basic|[data-slot=accordion-trigger]
glass-calendar-basic|[aria-expanded]
glass-floating-window-several|[aria-expanded=false]
glass-rich-text-editor-basic|[role=toolbar] button`).split('\n').map(x=>x.split('|'))
module.exports=async({open})=>{const t0=Date.now();let k=+(process.env.S||0);const th=process.env.THEME||'light';const one=async()=>{while(k<L.length&&Date.now()-t0<75000){const [id,sel]=L[k++];try{
 const p=await open(id,{nogl:true,theme:th});const c=await p.context().newCDPSession(p);await p.keyboard.press('Tab');await p.locator(sel).first().focus();await p.keyboard.press('Enter');await p.waitForTimeout(900);const out=[];const seen=[]
 for(let i=0;i<12;i++){const r=await p.evaluate(()=>{const e=document.activeElement;if(e===document.body)return {nm:'BODY'};window.__w??=[];const rep=window.__w.includes(e);window.__w.push(e);const b=e.getBoundingClientRect();const B=/50, 145, 255|39, 136, 245/;const hit=(x,ps)=>{const s=getComputedStyle(x,ps);return (s.outlineStyle!=='none'&&parseFloat(s.outlineWidth)>0)?s.outlineColor.replace('50, 145, 255','BLUE')+s.outlineOffset:(B.test(s.boxShadow)?'shadow':'')};let r='';let q=e;for(let k=0;k<5&&q&&q!==document.body&&!r;k++){for(const ps of [null,'::before','::after']){const h=hit(q,ps);if(h)r=k+(ps||'')+h}q=q.parentElement}if(!r)for(const d of [...e.querySelectorAll('*')].slice(0,40)){const h=hit(d,null);if(h){r='in'+h;break}}
   return {rep,nm:e.tagName+'.'+(e.getAttribute('role')||'')+'.'+(e.dataset.slot||''),b:[b.x,b.y,b.width,b.height],r,inpop:!!e.closest('[role=dialog],[role=alertdialog],[data-slot*=content],[role=menu]')}})
  if(r.nm==='BODY'){out.push('BODY');await p.keyboard.press('Tab');await p.waitForTimeout(150);continue}
  let nm='';try{const {result}=await c.send('Runtime.evaluate',{expression:'document.activeElement'});nm=(await c.send('Accessibility.getPartialAXTree',{objectId:result.objectId,fetchRelatives:false})).nodes[0].name?.value}catch{}
  out.push(`${r.inpop?'':'OUT '}${r.nm} «${(nm||'').slice(0,40)}» ${Math.round(r.b[2])}x${Math.round(r.b[3])} ring:${r.r||'NONE'}`)
  if(r.rep)break
  const [x,y,w,h]=r.b;const cl={x:Math.max(0,x-14),y:Math.max(0,y-14)};cl.width=Math.min(900,x+w+14)-cl.x;cl.height=Math.min(760,y+h+14)-cl.y;if(cl.width>4&&cl.height>4)await p.screenshot({path:`${D}/in/${id}-${th}-${i}.png`,clip:cl})
  await p.keyboard.press('Tab');await p.waitForTimeout(220)}
 console.log('##',id,'\n   '+out.join('\n   '));await p.context().close()}catch(e){console.log('##',id,'ERR',e.message.slice(0,150))}}};await Promise.all([one(),one(),one()]);console.log('next',k,'of',L.length)}
