process.env.BARS='1'
module.exports = async ({ open, ok }) => {
  const vals=(p)=>p.evaluate(()=>[...document.querySelectorAll('[data-date-field],[data-time-field]')].map(g=>[...g.querySelectorAll('input:not([type=hidden])')].map(i=>i.value||'-').join('|')).join(' ; '))
  const hid=(p)=>p.evaluate(()=>[...document.querySelectorAll('input[type=hidden]')].filter(i=>i.name).map(i=>i.value).join())
  const at=(p)=>p.evaluate(()=>{const a=document.activeElement;return (a?.closest('[data-date-end]')?.dataset.dateEnd??'')+':'+(a?.dataset?.type||a?.getAttribute('aria-label')||a?.tagName)})
  const eq=async(n,p,v,a,h)=>{const g=[await vals(p),await at(p),await hid(p)];ok(n,g[0]===v&&(a==null||g[1]===a)&&(h==null||g[2]===h),JSON.stringify(g))}
  const first=(p,n=0)=>p.locator('[data-date-field] input:not([type=hidden])').nth(n)
  const o={theme:'dark',nogl:true,height:800}
  const only=process.env.ONLY
  if(!only||only==='range'){
  let p=await open('glass-date-range-picker-basic',o); const T=async(t,d=20)=>{await p.keyboard.type(t,{delay:d});await p.waitForTimeout(80)}
  await first(p).click(); await T('01102027'); await eq('typed on',p,'01|10|2027|-|-|-','1:month')
  await p.keyboard.press('Backspace'); await p.waitForTimeout(50); await eq('back',p,'01|10|2027|-|-|-','0:year')
  await first(p,3).click(); await T('0115'); await T('2027'); await eq('whole',p,'01|10|2027|01|15|2027','1:year','2027-01-10,2027-01-15')
  await first(p).click(); await T('01122027'); await eq('over existing',p,'01|12|2027|01|15|2027','1:month','2027-01-12,2027-01-15')
  await first(p).click(); await T('01/12/2027 - 01/20/2027'); await eq('same over, with separators',p,'01|12|2027|01|20|2027','1:year','2027-01-12,2027-01-20')
  await first(p).click(); await T('02'); await eq('only month',p,null??await vals(p),'0:day')
  await first(p,2).click(); await p.keyboard.press('ArrowUp'); await p.waitForTimeout(50); ok('arrow stays',(await at(p))==='0:year',await vals(p))
  await first(p,2).click(); await p.keyboard.press('Backspace'); await p.waitForTimeout(50); ok('backspace year',(await at(p))==='0:year',await vals(p)); await p.keyboard.press('Backspace'); await p.waitForTimeout(50); ok('to day',(await at(p))==='0:day',await vals(p))
  await p.close()
  p=await open('glass-date-range-picker-basic',o)
  await first(p).click(); await T('1/5/27 1/9/27'); await p.keyboard.press('Tab'); await p.waitForTimeout(100); await eq('two digits',p,'01|05|2027|01|09|2027',null,'2027-01-05,2027-01-09')
  await p.close()
  p=await open('glass-date-range-picker-basic',o); await p.evaluate(()=>document.documentElement.lang='sv'); await p.waitForTimeout(200)
  await first(p).click(); await T('20270110'); await eq('sv on',p,'2027|01|10|-|-|-','1:year'); await T('20270119');  await eq('sv whole',p,'2027|01|10|2027|01|19',null,'2027-01-10,2027-01-19')
  await p.close()
  p=await open('glass-date-range-picker-basic',o); await p.evaluate(()=>document.documentElement.lang='sv'); await p.waitForTimeout(200)
  await first(p).click(); await T('27-'); await eq('sv year written out',p,'2027|-|-|-|-|-','0:month'); await T('1-5 27-1-9'); await p.keyboard.press('Tab'); await p.waitForTimeout(80); await eq('sv short',p,'2027|01|05|2027|01|09',null,'2027-01-05,2027-01-09')
  await p.close()
  p=await open('glass-date-range-picker-basic',o)
  await first(p).click(); await p.evaluate(()=>{const d=new DataTransfer();d.setData('text/plain','1/5/27');document.activeElement.dispatchEvent(new ClipboardEvent('paste',{clipboardData:d,bubbles:true,cancelable:true}))}); await p.waitForTimeout(80); await eq('paste',p,'01|05|2027|-|-|-','0:month')
  await p.locator('[data-date-field] button').click(); await p.waitForTimeout(900); ok('opens on it',/Jan(uary)? 5, 2027|January 5/.test(await at(p)),await at(p)); 
  await p.keyboard.press('Escape'); await p.close()
  p=await open('glass-date-range-picker-basic',{phone:true,nogl:true}); await first(p).click(); await T('05102027'); await p.locator('[data-date-field] button').click(); await p.waitForTimeout(1200); ok('sheet opens on it',(await p.evaluate(()=>document.querySelector('[role=dialog]')?.textContent??'')).includes('May 2027'),await at(p)); await p.close()
  }
  if(!only||only==='date'){
  let p=await open('glass-date-picker-basic',o); const T=async(t)=>{await p.keyboard.type(t,{delay:20});await p.waitForTimeout(80)}
  await first(p).click(); await T('1/5/27'); await p.keyboard.press('Tab'); await p.waitForTimeout(100); await eq('date 27',p,'01|05|2027',null,'2027-01-05')
  await first(p,2).click(); await T('70'); await p.keyboard.press('Enter'); await p.waitForTimeout(100); await eq('70',p,'01|05|1970',null,'1970-01-05')
  await first(p,2).click(); await T('70'); await p.keyboard.press('Tab'); await p.waitForTimeout(100); await eq('70 again, same',p,'01|05|1970',null,'1970-01-05')
  await first(p,2).click(); await T('28'); await p.mouse.click(20,790); await p.waitForTimeout(100); await eq('blur by press',p,'01|05|2028',null,'2028-01-05')
  await p.locator('[data-date-field] button').click(); await p.waitForTimeout(900); ok('open at',/January 5, 2028/.test(await at(p)),await at(p)); await p.close()
  p=await open('glass-date-picker-time',o); console.log(await vals(p)); await first(p).click(); await T('1/5/27 9:30p'); await p.waitForTimeout(100); console.log('time',await vals(p),await hid(p),await at(p)); await p.close()
  p=await open('glass-date-reel-basic',o); const y=p.locator('input[data-type=year]'); console.log('reel n',await y.count(), await p.evaluate(()=>[...document.querySelectorAll('input')].map(i=>i.dataset.type+i.value).join()))
  await p.close()
  }
  if(!only||only==='time'){
  const btn='[data-time-field] button'
  let p=await open('glass-time-picker-basic',o)
  await p.locator(btn).click(); await p.waitForTimeout(800); await p.keyboard.type('1430',{delay:40}); ok('1430 in 12h',/0?2:30 PM/.test(await p.evaluate(()=>document.activeElement.textContent)),await p.evaluate(()=>document.activeElement.textContent)); await p.waitForTimeout(900); await p.keyboard.type('230',{delay:40}); console.log('230 →',await p.evaluate(()=>document.activeElement.textContent)); await p.waitForTimeout(900); await p.keyboard.type('02:30',{delay:40}); console.log('02:30 →',await p.evaluate(()=>document.activeElement.textContent))
  await p.keyboard.press('Enter'); await p.waitForTimeout(500); console.log(await vals(p),await hid(p))
  await p.locator(btn).click(); await p.waitForTimeout(800); await p.getByRole('button',{name:'Clear'}).click(); await p.waitForTimeout(700); await eq('cleared',p,'-|-|-',null,''); ok('shut',await p.locator('[role=listbox]').count()===0||!(await p.locator('[role=listbox]').first().isVisible()),await at(p)); await p.close()
  p=await open('glass-time-picker-basic',o); await p.evaluate(()=>document.documentElement.lang='tr'); await p.locator(btn).click(); await p.waitForTimeout(800); for(const t of ['1430','14:30','9','0930','23.0']){await p.keyboard.type(t,{delay:40}); console.log('tr',t,'→',await p.evaluate(()=>document.activeElement.textContent)); await p.waitForTimeout(900)} await p.close()
  p=await open('glass-time-picker-form',o); await p.locator(btn).click(); await p.waitForTimeout(800); ok('none where required',await p.getByRole('button',{name:'Clear'}).count()===0); await p.close()
  }
  if(!only||only==='event'){
  let p=await open('glass-event-calendar-basic',{theme:'dark',nogl:true,width:1100,height:800}); const b=await p.locator('[data-event-value="kofi"]').first().boundingBox(); const x=b.x+20,y=b.y+20
  await p.mouse.move(x,y); await p.mouse.down(); await p.mouse.move(x+260,y+100,{steps:12}); await p.waitForTimeout(300); await p.mouse.up(); await p.waitForTimeout(900); const n=await p.locator('[data-event-value]').count(); ok('focus on it',/Kofi/.test(await at(p)),await at(p)); ok('no ring',!(await p.evaluate(()=>document.activeElement.matches(':focus-visible'))))
  await p.keyboard.press('Space'); await p.waitForTimeout(500); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(300); await p.keyboard.press('Space'); await p.waitForTimeout(900); ok('Space moves it, none new',(await p.locator('[data-event-value]').count())===n&&/Kofi/.test(await at(p)),await at(p)); await p.close()
  }
}
