process.env.BARS='1'
const D=__dirname+'/', only=process.env.ONLY?.split(',')
const T0=Date.now(); const log=(...a)=>console.log(((Date.now()-T0)/1000).toFixed(1),...a)
const F=(p)=>p.evaluate(()=>{const e=document.activeElement;return e.tagName+' '+(e.getAttribute('aria-label')||e.textContent.slice(0,40))})
const o={theme:'dark',width:900,height:760,nogl:true}
module.exports=async({open})=>{
 let p;const part=async(n,d,f,x={})=>{if(only&&!only.includes(n))return;try{p=await open(d,{...o,...x});p.setDefaultTimeout(4000);await f();}catch(e){log('ERR',n,e.message.slice(0,220));await p?.screenshot({path:D+'err-'+n+'.png'})}await p?.context().close()}
 const isOpen=()=>p.evaluate(()=>!!document.querySelector('[data-slot=dialog-content][data-open]'))
 const esc=async(n)=>{await p.waitForTimeout(500);const a=await p.evaluate(()=>[...document.querySelectorAll('[popover][data-open]')].map(e=>e.dataset.slot).join());await p.keyboard.press('Escape');await p.waitForTimeout(700);log('esc',n,'was open:',a,'| dialog still open:',await isOpen(),'| focus',await F(p));if(!await isOpen()){await p.getByRole('button',{name:'Open'}).click();await p.waitForTimeout(600)}}
 await part('dlg','n-dlg',async()=>{
  await p.getByRole('button',{name:'Open'}).click();await p.waitForTimeout(700);await p.screenshot({path:D+'dlg.png'})
  await p.locator('[data-k=edit] button, [data-k=edit] [role=button]').first().click();await p.keyboard.type('xx');await esc('editable');
  await p.locator('[data-k=lb] button').last().click();await esc('emoji')
  await p.locator('[data-k=lb] button').first().click();await esc('lightbox')
  await p.locator('textarea[placeholder=Ask]').click();await p.keyboard.type('@');await esc('mention')
  await p.locator('[contenteditable]').first().dblclick();await esc('bubble')
  await p.getByText('See you at seven').hover();await p.waitForTimeout(400);log('msg buttons',await p.evaluate(()=>[...document.querySelectorAll('[data-glass-message] button')].map(b=>b.getAttribute('aria-label')).join()))
  await p.locator('[data-glass-message] button').first().click();await p.waitForTimeout(600);await p.screenshot({path:D+'dlg-react.png'});await esc('react')
 })
 await part('att','m-one',async()=>{
  const r=p.getByRole('button',{name:/^Retry: Alone row/});await r.focus();await p.keyboard.press('Enter');await p.waitForTimeout(100);log('after retry',await F(p));await p.waitForTimeout(1200);await p.keyboard.press('Tab');log('tab',await F(p));await p.screenshot({path:D+'att.png'})
 })
 await part('attg','glass-attachment-basic',async()=>{
  for(let i=0;i<3;i++){await p.keyboard.press('Tab');log(await F(p))}
  await p.keyboard.press('ArrowRight');log('right',await F(p));await p.keyboard.press('Delete');await p.waitForTimeout(400);log('del',await F(p));await p.keyboard.press('Delete');await p.waitForTimeout(400);log('del',await F(p));await p.keyboard.press('Delete');await p.waitForTimeout(400);log('del',await F(p),await p.evaluate(()=>document.querySelectorAll('[data-glass-attachment]:not([inert])').length));await p.screenshot({path:D+'attg.png'})
 })
 await part('q','glass-questionnaire-basic',async()=>{
  await p.locator('[role=radio]').first().focus();for(let i=0;i<3;i++)await p.keyboard.press('ArrowDown');await p.keyboard.type('three friends',{delay:20});await p.waitForTimeout(200);log('other',await F(p),await p.evaluate(()=>document.activeElement.value));await p.keyboard.press('Enter');await p.waitForTimeout(700);
  await p.keyboard.press('1');await p.keyboard.press('3');await p.keyboard.press('Enter');await p.waitForTimeout(700);await p.screenshot({path:D+'q3.png'});log(await F(p));await p.keyboard.press('4');await p.waitForTimeout(900);log(await F(p));await p.keyboard.type('bir diz');await p.keyboard.press('Enter');await p.waitForTimeout(700);await p.screenshot({path:D+'q5.png'});log(await F(p));await p.keyboard.press('Enter');await p.waitForTimeout(400);await p.screenshot({path:D+'q6.png'});await p.waitForTimeout(1500);await p.screenshot({path:D+'q7.png'})
 })
 await part('code','glass-code-block-tabs',async()=>{
  const h=()=>p.evaluate(()=>[...document.querySelectorAll('[data-stage] pre')].map(e=>{let r=e.closest('[data-glass-panel]')||e.parentElement.parentElement;return Math.round(r.getBoundingClientRect().height)}).join())
  log(await h());for(const n of ['npm','yarn','pnpm']){await p.getByRole('tab',{name:n,exact:true}).first().click();await p.waitForTimeout(60);const a=await h();await p.waitForTimeout(400);log(n,a,await h())}
 })
 await part('prompt','glass-prompt-input-lists',async()=>{
  const t=p.locator('textarea');await t.click();await p.keyboard.type('/pl');await p.waitForTimeout(500);await p.keyboard.press('Enter');await p.waitForTimeout(400);log('v',await t.inputValue());await p.keyboard.type('with @an');await p.waitForTimeout(500);await p.screenshot({path:D+'pr.png'});await p.keyboard.press('Tab');await p.waitForTimeout(400);log('v tab',await t.inputValue(),await F(p));await p.keyboard.type('@kofi mensah');await p.waitForTimeout(400);await p.mouse.click(5,5);await p.waitForTimeout(400);log('v out',await t.inputValue());await t.click();await p.keyboard.press('Enter');await p.waitForTimeout(300);log('sent',await p.locator('p[role=status]').first().textContent())
 })
}
