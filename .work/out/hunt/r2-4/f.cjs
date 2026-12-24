process.env.BARS='1'
module.exports=async({open,ok})=>{
 const snap=()=>{const r=(s)=>[...document.querySelectorAll(s)].map(e=>{const b=e.getBoundingClientRect();return [b.left,b.top,b.width].map(x=>+x.toFixed(1))});return JSON.stringify([r('[data-fixed]'),r('[data-flow]'),scrollY])}
 const left=()=>JSON.stringify({open:document.querySelectorAll('[role=dialog],[role=alertdialog]').length,html:document.documentElement.getAttributeNames().join(),style:document.documentElement.getAttribute('style'),body:document.body.getAttribute('style'),inert:document.querySelectorAll('[inert]').length,held:document.querySelectorAll('[data-glass-held]').length,foc:(document.activeElement?.textContent||'').slice(0,12)})
 for(const dir of ['ltr','rtl']){
 const p=await open('over',{theme:'dark',nogl:true,width:1000,height:800,dir}); p.setDefaultTimeout(5000)
 const btn=n=>p.getByRole('button',{name:n,exact:true}).first()
 await p.evaluate(()=>scrollTo(0,40));await p.waitForTimeout(200);const base=await p.evaluate(snap),l0=await p.evaluate(left);console.log(dir,'base',l0)
 for(const n of ['Dialog','Sheet','Side','Alert','Leave','Popover']){
  const c=async()=>{const b=await btn(n).boundingBox();return [b.x+b.width/2,b.y+b.height/2]}
  const [x,y]=await c()
  await p.mouse.dblclick(x,y);await p.waitForTimeout(900);const o1=await p.locator('[role=dialog],[role=alertdialog]').count()
  for(let i=0;i<3&&await p.locator('[role=dialog],[role=alertdialog]').count();i++){await p.keyboard.press('Escape');await p.waitForTimeout(450)}
  // fast: open, esc at 40ms, reopen, esc
  for(let i=0;i<3;i++){await btn(n).focus();await p.keyboard.press('Enter');await p.waitForTimeout(40+60*i);await p.keyboard.press('Escape');await p.waitForTimeout(30)}
  await p.waitForTimeout(900);const s=await p.evaluate(snap),l=await p.evaluate(left)
  console.log(dir,n,'dbl opens',o1,s===base?'same':'MOVED '+s+' was '+base,l)
  // press outside (gutter strip) closes?
  if(['Dialog','Sheet','Side'].includes(n)){await btn(n).click();await p.waitForTimeout(600);await p.mouse.click(dir==='ltr'&&n!=='Side'?995:3,300);await p.waitForTimeout(700);console.log('  outside press in the strip closes:',await p.locator('[role=dialog]').count()===0,(await p.evaluate(snap))===base);await p.keyboard.press('Escape');await p.waitForTimeout(400)}
 }
 // resize while open
 for(const n of ['Dialog','Side','Popover','Tour']){await btn(n).click();await p.waitForTimeout(700);await p.setViewportSize({width:560,height:420});await p.waitForTimeout(700);
  console.log(' resized',n,await p.evaluate(()=>[...document.querySelectorAll('[role=dialog]')].map(e=>{const b=e.getBoundingClientRect();return [b.x,b.y,b.right,b.bottom].map(Math.round).join()+' content '+e.scrollHeight+'/'+e.clientHeight}).join('|')));await p.screenshot({path:`f-${dir}-${n}-small.png`});await p.keyboard.press('Escape');await p.waitForTimeout(500);await p.setViewportSize({width:1000,height:800});await p.waitForTimeout(300)}
 }}
