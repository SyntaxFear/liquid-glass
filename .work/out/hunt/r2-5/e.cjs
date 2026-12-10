process.env.BARS='1'
module.exports = async ({ open }) => {
  const D=__dirname+'/'
  const live=(p)=>p.evaluate(()=>[...document.querySelectorAll('[aria-live],[role=status]')].map(x=>x.textContent).filter(Boolean).join(' / '))
  const wide=p=>p.evaluate(()=>document.documentElement.scrollWidth+'/'+innerWidth)
  const shot=async(p,n)=>{await p.screenshot({path:D+n+'.png'}); console.log(n,await wide(p))}
  const touch=async(p,sel,dx,dy,name)=>{ const c=await p.context().newCDPSession(p); const b=await p.locator(sel).first().boundingBox(); const x=b.x+Math.min(b.width/2,60),y=b.y+Math.min(b.height/2,20); const t=(type,x,y)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y}]}); await t('touchStart',x,y); await p.waitForTimeout(600); for(let i=1;i<=10;i++){await t('touchMove',x+dx*i/10,y+dy*i/10); await p.waitForTimeout(30)} await p.waitForTimeout(500); if(name) await p.screenshot({path:D+name+'.png'}); await t('touchEnd'); await p.waitForTimeout(800); console.log('touch',sel,await live(p)) }
  let p=await open('glass-date-picker-time',{theme:'dark',nogl:true,phone:true})
  await p.locator('[data-date-field] button').tap(); await p.waitForTimeout(900); await shot(p,'e1'); await p.close()
  p=await open('glass-date-range-picker-presets',{theme:'dark',nogl:true,phone:true})
  await p.locator('[data-date-field] button').tap(); await p.waitForTimeout(1300); await shot(p,'e2'); await p.close()
  p=await open('glass-time-picker-columns',{theme:'dark',nogl:true,phone:true})
  await p.locator('[data-time-field] button').first().tap(); await p.waitForTimeout(900); await shot(p,'e3'); await p.close()
  p=await open('glass-calendar-range',{theme:'dark',nogl:true,phone:true}); await shot(p,'e4'); await p.close()
  p=await open('glass-event-calendar-basic',{theme:'dark',nogl:true,phone:true}); await shot(p,'e5')
  await touch(p,'[data-event-value="review"]',20,110,'e6'); await shot(p,'e7')
  await p.getByText('Month',{exact:true}).first().tap().catch(()=>{}); await p.waitForTimeout(800); await shot(p,'e8'); await p.close()
  p=await open('glass-kanban-basic',{theme:'dark',nogl:true,phone:true}); await shot(p,'e9'); await touch(p,'[data-sortable-row] [data-sortable-row]',300,20,'e10'); await shot(p,'e11'); await p.close()
  p=await open('glass-sortable-list-basic',{theme:'dark',nogl:true,phone:true}); await touch(p,'[data-sortable-handle]',0,110,'e12'); await shot(p,'e13'); await p.close()
  p=await open('glass-timeline-row',{theme:'dark',nogl:true,phone:true}); await shot(p,'e14'); await p.close()
  p=await open('glass-date-range-picker-basic',{theme:'dark',nogl:true,width:700,height:420}); await p.locator('[data-date-field] button').click(); await p.waitForTimeout(900); await shot(p,'e15'); await p.setViewportSize({width:560,height:700}); await p.waitForTimeout(700); await shot(p,'e16'); await p.setViewportSize({width:900,height:700}); await p.waitForTimeout(700); await shot(p,'e17')
}
