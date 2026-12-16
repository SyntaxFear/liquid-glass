// tasks: each finds its page by the menu, tries the first demo, reads the code, copies. node j3.cjs <part>
const S=require('./site.cjs');const part=process.argv[2]
S.run(async({ctx,url})=>{const log=(...a)=>console.log(...a)
 const see=(p,t)=>{p.on('pageerror',e=>log(t,'PAGEERR',e.message.slice(0,200)));p.on('console',m=>/error|warning/.test(m.type())&&!/ERR_FAILED|GPU stall|WebGL/i.test(m.text())&&log(t,m.text().slice(0,200)))}
 const shot=(p,n)=>p.screenshot({path:`t-${part}-${n}.png`})
 if(part==='trphone'){ // Turkish, finger: colour, dropdown, toast, table, file
  const c=await ctx({phone:true,theme:'dark',locale:'tr-TR'});await c.grantPermissions(['clipboard-read','clipboard-write'],{origin:url})
  const p=await c.newPage();see(p,'tr');await p.goto(url+'/tr/docs');await p.waitForTimeout(1500)
  for(const [slug,go] of [
   ['color-picker',async st=>{await st.locator('button').first().tap()}],
   ['data-table',async st=>{await st.locator('input:not([type=checkbox])').first().tap();await p.keyboard.type('a')}],
   ['toast',async st=>{await st.locator('button').first().tap()}],
   ['select',async st=>{await st.locator('button').first().tap()}],
   ['file-upload',async()=>{}]]){
   await p.getByRole('button',{name:'Menü'}).tap();await p.waitForTimeout(900);const l=p.locator(`[role=dialog] a[href$="/docs/${slug}"]`).first();await l.scrollIntoViewIfNeeded();await p.waitForTimeout(300);await l.tap();await p.waitForURL(new RegExp(slug));await p.waitForTimeout(1500)
   const st=p.locator('main .bg-stage').first();await st.evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}));await p.waitForTimeout(900);await go(st).catch(e=>log(slug,'GO',e.message.slice(0,120)));await p.waitForTimeout(1500);await shot(p,slug+'1')
   await p.keyboard.press('Escape');await p.waitForTimeout(500);await p.touchscreen.tap(30,200);await p.waitForTimeout(500)
   const code=p.locator('main').getByRole('tab',{name:'Kod'}).first();await code.tap();await p.waitForTimeout(500);const y=await p.evaluate(()=>[scrollY,document.documentElement.scrollWidth]);await p.locator('main').getByRole('button',{name:'Kopyala',exact:true}).first().tap();await p.waitForTimeout(250);await shot(p,slug+'2');log(slug,y,new URL(p.url()).pathname,JSON.stringify((await p.evaluate(()=>navigator.clipboard.readText())).slice(0,60)))}
 }
 if(part==='enkeys'){ // English, keys alone: from the top of a page to the menu, a dialog, a combobox, a command
  const c=await ctx({theme:'light'});await c.grantPermissions(['clipboard-read','clipboard-write'],{origin:url});const p=await c.newPage();see(p,'en')
  const who=()=>p.evaluate(()=>{const e=document.activeElement;return e===document.body?'BODY':e.tagName+':'+(e.getAttribute('aria-label')||e.textContent||'').trim().slice(0,30)})
  for(const [slug,keys] of [['dropdown-menu',['Enter','ArrowDown','Escape']],['dialog',['Enter','Tab','Escape']],['combobox',['ArrowDown','ArrowDown','Enter']],['date-picker',['1','2','2','5','2','0','2','6']],['sidebar',['Enter']]]){
   await p.goto(url+'/docs/'+slug);await p.waitForTimeout(1800);await p.keyboard.press('Tab');const skip=await who();await p.keyboard.press('Enter');await p.waitForTimeout(300)
   let n=0,w='';for(;n<40;n++){await p.keyboard.press('Tab');if(await p.evaluate(()=>!!document.activeElement.closest('.bg-stage')))break}
   const seq=[await who()];for(const k of keys){await p.keyboard.press(k);await p.waitForTimeout(700);seq.push(k+'>'+await who())}
   await shot(p,slug);let m=0,left=false;for(;m<40;m++){await p.keyboard.press('Tab');await p.waitForTimeout(60);if(await p.evaluate(()=>!document.activeElement.closest('.bg-stage,[data-glass-popup],[role=dialog]')&&document.activeElement!==document.body)){left=true;break}}
   log(slug,'| skip:',skip,'| tabs to demo',n+1,'|',seq.join(' '),'| out after',m+1,left,await who())}
 }
})
