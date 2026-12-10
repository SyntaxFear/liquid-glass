const fs=require('fs');const O=__dirname+'/',tr=process.argv[2]
module.exports=async({open,browser,url})=>{
 const only=process.env.S?.split(',');const go=async(k,f)=>{if(only&&!only.includes(k))return;try{await f()}catch(e){console.log(k,'ERR',e.message.slice(0,1800))}}
 const J=(...a)=>console.log(...a.map(x=>typeof x==='string'?x:JSON.stringify(x)))
 await go('copy',async()=>{
  const p=await open('copy',{theme:'dark',nogl:true,permissions:['clipboard-read','clipboard-write']})
  const clip=()=>p.evaluate(()=>navigator.clipboard.readText())
  await p.evaluate(()=>{const s=getSelection();s.selectAllChildren(document.getElementById('p'))});await p.keyboard.press('Control+C');J('by hand:',JSON.stringify(await clip()))
  await p.locator('#p').click({clickCount:3,position:{x:20,y:10}});await p.keyboard.press('Control+C');J('triple click:',JSON.stringify(await clip()))
  J('aria',await p.locator('#p').ariaSnapshot(),await p.locator('#off').ariaSnapshot())
  const b=p.locator('#p [data-glass-pick]').first(),r=await b.boundingBox()
  await p.evaluate(()=>navigator.clipboard.writeText('before'));await p.mouse.move(r.x+8,r.y+10);await p.mouse.down();await p.mouse.move(r.x+45,r.y+10,{steps:4});await p.mouse.up();await p.waitForTimeout(100);J('drag over a part: selected',await p.evaluate(()=>String(getSelection())),'clip',await clip())
  await p.evaluate(()=>getSelection().removeAllRanges());await b.dblclick();J('double click: selected',await p.evaluate(()=>String(getSelection())),'clip',await clip())
  await p.locator('#l [data-glass-pick]').click();J('in a link: hash',await p.evaluate(()=>location.hash),'clip',await clip())
  await p.locator('#lab [data-glass-pick]').click();J('in a label: ticked',await p.locator('#chk').isChecked())
  await p.locator('#p [data-glass-pick]').first().focus();await p.evaluate(()=>navigator.clipboard.writeText('none'));await p.keyboard.press('Space');J('space',await clip(),'sent',await p.evaluate(()=>window.sent??0))
  await p.context().close()})
 await go('table',async()=>{const p=await open('table',{theme:'dark',phone:true});await p.screenshot({path:O+`table-${tr}.png`});J('table',await p.evaluate(()=>[document.documentElement.scrollWidth,innerWidth,...[...document.querySelectorAll('td [data-glass-pick]')].map(e=>[e.getClientRects().length,Math.round(e.closest('td').offsetWidth)])]));await p.context().close()})
 await go('photos',async()=>{for(const phone of [false,true]){const p=await open('photos',{theme:'dark',phone});for(let i=0;i<5;i++){const m=p.locator('[data-glass-message]').nth(i);if(phone)await m.focus();else await m.hover();await p.waitForTimeout(700);await p.screenshot({path:O+`ph-${tr}-${phone?'p':'d'}${i}.png`,clip:{x:0,y:0,width:phone?390:900,height:760}})}
   if(!phone){const m=p.locator('[data-glass-message]').nth(0);J(await m.ariaSnapshot());await m.hover();await m.getByRole('button',{name:/react/i}).first().click();await p.waitForTimeout(900);await p.screenshot({path:O+`ph-react-${tr}.png`})}
   await p.context().close()}})
 await go('video',async()=>{const p=await open('video',{theme:'dark',width:600,height:1200});await p.waitForTimeout(1500);await p.screenshot({path:O+`vid-${tr}.png`});
   const v=p.locator('video');J(await v.evaluateAll(l=>l.map(e=>[e.readyState,e.paused,getComputedStyle(e).visibility,e.error?.code])));await p.locator('#v1').evaluate(()=>0).catch(()=>0)
   await v.nth(0).evaluate(e=>e.closest('[class*=group]').focus());await p.keyboard.press('ArrowRight');await p.waitForTimeout(600);await p.screenshot({path:O+`vid2-${tr}.png`});J('after seek unplayed',await v.evaluateAll(l=>l.map(e=>[e.currentTime,getComputedStyle(e).visibility])));await p.keyboard.press('k');await p.waitForTimeout(700);await p.screenshot({path:O+`vid3-${tr}.png`});J(await v.evaluateAll(l=>l.map(e=>[e.currentTime,e.muted,getComputedStyle(e).visibility])));await p.context().close()})
 await go('quest',async()=>{for(const theme of ['dark','light']){const p=await open('quest',{theme,height:1100});await p.screenshot({path:O+`q-${tr}-${theme}.png`});await p.getByText('toggle').click();await p.waitForTimeout(400);await p.screenshot({path:O+`q-on-${tr}-${theme}.png`});await p.context().close()}})
}
