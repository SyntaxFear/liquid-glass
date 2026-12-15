process.env.BARS='1'
const D=__dirname+'/'
const T0=Date.now(), log=(...a)=>console.log(((Date.now()-T0)/1000).toFixed(1),...a)
module.exports=async({open})=>{
 const only=process.env.ONLY?.split(',')
 let p;const part=async(n,o,f)=>{if(only&&!only.includes(n))return;try{p=await open('c-chat',{theme:'dark',nogl:true,height:800,...o});p.setDefaultTimeout(4000);await f()}catch(e){log('ERR',n,e.message.slice(0,300));await p?.screenshot({path:D+'err-'+n+'.png'})}await p?.context().close()}
 const box=()=>p.evaluate(()=>{const b=document.querySelector('[data-slot=scroll-area-viewport]');return {top:Math.round(b.scrollTop),h:b.scrollHeight,end:Math.round(b.scrollHeight-b.clientHeight-b.scrollTop)}})
 const btn=()=>p.evaluate(()=>[...document.querySelectorAll('button')].map(b=>b.getAttribute('aria-label')).filter(x=>/newest|new mess/.test(x)).join('|'))
 const foc=()=>p.evaluate(()=>{const e=document.activeElement;return e.tagName+' '+(e.getAttribute('aria-label')||e.innerText||'').slice(0,40)})
 const up=(d)=>p.evaluate(d=>{const b=document.querySelector('[data-slot=scroll-area-viewport]');b.scrollTop=b.scrollHeight-b.clientHeight-d},d)
 await part('photo',{},async()=>{
  await up(1750);await p.waitForTimeout(600)
  const msgs=await p.evaluate(()=>[...document.querySelectorAll('[data-glass-message]')].map((m,i)=>[i,m.innerText.slice(0,15),m.querySelectorAll('[data-glass-attachments]').length]))
  const i=msgs.findIndex(m=>m[2]);const m=p.locator('[data-glass-message]').nth(i);await m.hover();await p.waitForTimeout(500)
  log('photo-only message: buttons',await m.evaluate(e=>[...e.querySelectorAll('button')].map(b=>b.getAttribute('aria-label')||b.innerText).join('|')+' tabIndex '+e.tabIndex))
  await p.screenshot({path:D+'b-photo.png'})
  const n=p.locator('[data-glass-message]').nth(i-1);await n.hover();await p.waitForTimeout(500);log('text message: buttons',await n.evaluate(e=>[...e.querySelectorAll('button')].map(b=>b.getAttribute('aria-label')||b.innerText).join('|')))
  await p.screenshot({path:D+'b-text.png'})
 })
 await part('flow',{},async()=>{
  log('start',await box());await p.evaluate(()=>say('A new one'));await p.waitForTimeout(900);log('new at end',await box())
  await p.evaluate(()=>{say('one');say('two');say('three')});await p.waitForTimeout(900);log('3 at once',await box(),await btn())
  await up(700);await p.waitForTimeout(400);const a=await box();log('up',a,await btn())
  await p.evaluate(()=>say('while away'));await p.waitForTimeout(500);log('one away',await box(),await btn());await p.evaluate(()=>{say('w2');say('w3')});await p.waitForTimeout(500);log('three away',await box(),await btn());await p.screenshot({path:D+'b-away.png'})
  await p.evaluate(()=>drop());await p.waitForTimeout(500);log('one taken away',await box(),await btn())
  await p.evaluate(()=>stream());await p.waitForTimeout(1500);log('streams away',await box(),await btn());await p.waitForTimeout(3500);log('done',await box(),await btn())
  await p.getByRole('button',{name:/new message/}).click();await p.waitForTimeout(1200);log('jump',await box(),await btn())
  let far=[];p.evaluate(()=>stream());for(let i=0;i<12;i++){await p.waitForTimeout(250);far.push((await box()).end)}log('streams at end, distance',far.join());await p.waitForTimeout(2500);log(await box());await p.screenshot({path:D+'b-stream.png'})
  await p.waitForTimeout(1000)
  await up(900);await p.waitForTimeout(300);await p.locator('textarea').first().click();await p.keyboard.type('From me');await p.keyboard.press('Enter');await p.waitForTimeout(1300);log('mine goes to end',await box(),await foc())
 })
 await part('older',{},async()=>{
  await p.locator('[data-slot=scroll-area-viewport]').hover()
  const first=()=>p.evaluate(()=>{const b=document.querySelector('[data-slot=scroll-area-viewport]').getBoundingClientRect();const m=[...document.querySelectorAll('[data-glass-message]')].find(m=>m.getBoundingClientRect().bottom>b.top+30);return m.innerText.replace(/\n/g,' ').slice(0,30)+' @'+Math.round(m.getBoundingClientRect().top-b.top)})
  for(let i=0;i<9;i++){await p.mouse.wheel(0,-900);await p.waitForTimeout(120);const f=await first();await p.waitForTimeout(700);log(await box(),f,'->',await first())}
  await p.screenshot({path:D+'b-older.png'});log('days',await p.evaluate(()=>[...document.querySelectorAll('[data-glass-marker=sticky]')].map(e=>e.innerText+' '+(e.style.visibility||'v')+Math.round(e.getBoundingClientRect().top)).join('|')))
 })
 await part('keys',{},async()=>{
  await p.locator('textarea').first().focus();for(let i=0;i<14;i++){await p.keyboard.press('Shift+Tab');await p.waitForTimeout(60);log(await foc())}
 })
 await part('react',{},async()=>{
  await up(1750);await p.waitForTimeout(500);const m=p.locator('[data-glass-message]').filter({hasText:'Who is in?'});
  await m.hover();await p.waitForTimeout(300);await m.getByRole('button',{name:'React'}).click();await p.waitForTimeout(800);await p.screenshot({path:D+'b-react.png'});await p.keyboard.press('Escape');await p.waitForTimeout(400);log(await foc())
  await m.getByRole('button',{name:/2/}).click();await p.waitForTimeout(700);log(await m.innerText())
  await m.getByRole('button',{name:'Copy'}).click();await p.waitForTimeout(400);log('state',await m.getByRole('button',{name:'Copy'}).getAttribute('data-state'));await p.screenshot({path:D+'b-copied.png'})
  await p.getByRole('button',{name:/NX-4821/}).click();await p.waitForTimeout(300);await p.screenshot({path:D+'b-copied2.png'})
 })
}
