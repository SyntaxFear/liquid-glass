process.env.BARS='1'
const fs=require('fs'),D=__dirname+'/'
module.exports=async({open,ok})=>{
 if(!process.env.SKIP)for(const phone of [false,true]){
  const p=await open('v-all',{theme:'dark',nogl:true,height:800,query:'s=att',...(phone?{phone:true}:{})});p.setDefaultTimeout(8000)
  const name=()=>p.evaluate(()=>{const e=document.activeElement;return e.tagName+' '+(e.getAttribute('aria-label')||e.dataset.t||'')})
  const seen=(t)=>p.evaluate(t=>[...document.querySelectorAll(`[data-t=${t}] button`)].filter(b=>/React|Copy|Reply/.test(b.ariaLabel)&&getComputedStyle(b).visibility==='visible').map(b=>{const r=b.getBoundingClientRect(),B=document.querySelector('[data-slot=scroll-area-viewport]').getBoundingClientRect();return b.ariaLabel+(r.left>=B.left&&r.right<=B.right&&r.top>=B.top&&r.bottom<=B.bottom?'':' OUT')}).join(),t)
  for(const t of ['a','b']){const m=p.locator(`[data-t=${t}]`)
   if(phone){if(t==='a'){await m.tap({position:{x:210,y:60}})}else await m.locator('[data-glass-attachment]').first().tap()} else await m.hover()
   await p.waitForTimeout(400);
   if(phone&&t==='a'){console.log('dialog',await p.evaluate(()=>!!document.querySelector('[role=dialog]')))}
   const s=await seen(t);ok(`${phone?'finger':'mouse'} ${t}: its three buttons`,s==='React,Copy,Reply',s);if(phone)await p.screenshot({path:D+`att-finger-${t}.png`})
   await m.getByRole('button',{name:'React'})[phone?'tap':'click']();await p.waitForTimeout(700);const e=p.locator('[role=dialog] button,[role=dialog] [role=radio],[data-slot*=popover] button').first();if(phone&&t==='a')await p.screenshot({path:D+'att-bar.png'});await e[phone?'tap':'click']();await p.waitForTimeout(500)
   ok(`${t}: reaction is on it`,await m.evaluate(m=>!!m.querySelector('[aria-pressed=true]')),await p.evaluate(()=>window.reacted))}
  if(!phone){const c=p.locator('[data-t=a]');await c.focus();await p.keyboard.press('Shift+Tab');await p.keyboard.press('Tab');const ring=await p.evaluate(()=>{const m=document.activeElement;return m.dataset.t+' '+[...m.querySelectorAll('*')].filter(e=>getComputedStyle(e).outlineStyle!=='none'&&parseFloat(getComputedStyle(e).outlineWidth)===2).length});ok('ring on the message',/^a [1-9]/.test(ring),ring+' '+await name());await p.screenshot({path:D+'att-key.png'});const L=[];for(let i=0;i<6;i++){await p.keyboard.press('Tab');L.push(await name())}ok('Tab reaches the buttons',/React/.test(L.join())&&/Reply/.test(L.join()),L.join(' | '))}
  await p.context().close()}
 // ── the text that copies
 const p=await open('v-all',{theme:'dark',nogl:true,height:800,query:'s=copy'});p.setDefaultTimeout(8000);await p.context().grantPermissions(['clipboard-read','clipboard-write']).catch(()=>{})
 const clip=()=>p.evaluate(()=>navigator.clipboard.readText());const B=p.locator('[data-p=w] [role=button]'),S=p.locator('[data-p=s] [role=button]')
 console.log(await p.evaluate(()=>[...document.querySelectorAll('[role=button]')].map(b=>[...b.getClientRects()].map(r=>{const e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return Math.round(r.left)+','+Math.round(r.top)+' '+Math.round(r.width)+'x'+Math.round(r.height)+(b.contains(e)?' ok':' '+e?.tagName+'.'+e?.className)}).join(' ; ')).join('\n')));const at=async(l,i=0)=>{const [x,y]=await l.evaluate((b,i)=>{const r=b.getClientRects()[i];return [r.left+r.width/2,r.top+r.height/2]},i);await p.mouse.move(x,y)};
 await at(B.nth(1));await p.waitForTimeout(250);await p.locator('[data-stage]').screenshot({path:D+'copy-hover.png'})
 await at(B.nth(0),1);await p.mouse.down();await p.mouse.up();await p.waitForTimeout(300);ok('mouse',await clip()==='GE29 NB00 0000 0101 9049 17'&&await B.nth(0).getAttribute('data-state')==='copied')
 await B.nth(0).focus();await p.keyboard.press('Tab');await p.waitForTimeout(100);await p.locator('[data-stage]').screenshot({path:D+'copy-focus.png'});await p.keyboard.press('Enter');await p.waitForTimeout(300);ok('Enter',/example/.test(await clip()))
 await p.keyboard.press('Tab');const y=await p.evaluate(()=>scrollY);await p.keyboard.press('Space');await p.waitForTimeout(300);ok('space',await clip()==='NX-4821'&&y===await p.evaluate(()=>scrollY))
 await p.keyboard.press('Tab');ok('disabled is no stop',await p.evaluate(()=>!document.activeElement.closest('[data-p=s]')));await S.nth(1).click({force:true});await p.waitForTimeout(200);ok('disabled copies nothing',await clip()==='NX-4821'&&await S.nth(1).getAttribute('aria-disabled')==='true')
 ok('name',await p.getByRole('button',{name:'Copy NX-4821'}).count()===2)
 await p.context().close()
 // ── the video: poster of another shape, then it plays
 const q=await open('v-all',{theme:'dark',nogl:true,height:800,query:'s=video'});await q.context().route(/m\.webm$/,r=>r.fulfill({body:fs.readFileSync(D+'m.webm'),contentType:'video/webm',headers:{'accept-ranges':'bytes'}}));await q.reload();await q.waitForTimeout(2000)
 const vis=()=>q.evaluate(()=>[...document.querySelectorAll('video')].map(v=>getComputedStyle(v).visibility[0]).join(''));ok('unseen only under a poster',await vis()==='hhvv',await vis())
 await q.evaluate(()=>{const v=document.querySelector('video');v.muted=true;return v.play()});await q.waitForTimeout(500);ok('seen once it plays',await vis()==='vhvv',await vis());await q.context().close()
}
