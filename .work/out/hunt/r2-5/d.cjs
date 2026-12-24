process.env.BARS='1'
module.exports = async ({ open }) => {
  const D=__dirname+'/'
  const foc=p=>p.evaluate(()=>{const a=document.activeElement;return a.tagName+' '+(a.getAttribute('aria-label')||a.textContent||'').slice(0,60)})
  const live=(p)=>p.evaluate(()=>[...document.querySelectorAll('[aria-live],[role=status]')].map(x=>x.textContent).filter(Boolean).join(' / '))
  const rows=p=>p.evaluate(()=>[...document.querySelectorAll('[data-sortable-list]')].map(l=>[...l.querySelectorAll(':scope > [data-sortable-row]')].map(r=>r.textContent.slice(0,16)).join(',')))
  let p = await open('glass-event-calendar-basic',{theme:'dark',nogl:true,width:1100,height:800})
  const n=()=>p.evaluate(()=>new Set([...document.querySelectorAll('[data-event-value]')].map(e=>e.dataset.eventValue)).size)
  let b=await p.locator('[data-event-value="kofi"]').first().boundingBox(); let x=b.x+20,y=b.y+20
  await p.mouse.move(x,y); await p.mouse.down(); await p.mouse.move(x+260,y+100,{steps:12}); await p.waitForTimeout(300); await p.mouse.up(); await p.waitForTimeout(700)
  console.log('after mouse drag', await foc(p), await n()); await p.keyboard.press('Space'); await p.waitForTimeout(700); console.log('space', await foc(p), await n()); await p.screenshot({path:D+'d0.png'}); 
  await p.keyboard.press('Escape');
  await p.getByRole('button',{name:'Previous'}).click();await p.waitForTimeout(400);await p.getByRole('button',{name:'Previous'}).click();await p.waitForTimeout(600); await p.screenshot({path:D+'d1.png'}); await p.close()
  // kanban
  p = await open('glass-kanban-basic',{theme:'dark',nogl:true,width:1000,height:700}); await p.screenshot({path:D+'d2.png'})
  const card=t=>p.locator('[data-sortable-row]').filter({hasText:t}).last()
  b=await card('Borrow').boundingBox(); await p.mouse.move(b.x+40,b.y+20); await p.mouse.down(); await p.mouse.move(b.x+80,b.y+30,{steps:5}); await p.mouse.move(b.x+360,b.y+20,{steps:12}); await p.waitForTimeout(600); await p.screenshot({path:D+'d3.png'}); await p.mouse.up(); await p.waitForTimeout(700); console.log('kanban mouse', await foc(p), await live(p)); await p.screenshot({path:D+'d4.png'})
  await card('Draw the').focus(); await p.keyboard.press('Space'); await p.waitForTimeout(200); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(300); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(500); await p.screenshot({path:D+'d5.png'}); await p.keyboard.press('Space'); await p.waitForTimeout(700); console.log('kanban kb', await foc(p), await live(p));
  // fold
  await p.locator('button[aria-expanded]').first().click(); await p.waitForTimeout(700); await p.screenshot({path:D+'d6.png'}); console.log('foc fold',await foc(p)); await p.close()
  p = await open('glass-sortable-list-basic',{theme:'dark',nogl:true}); await p.screenshot({path:D+'d7.png'}); 
  await p.keyboard.press('Tab'); await p.keyboard.press('Space'); await p.waitForTimeout(200); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(400); await p.screenshot({path:D+'d8.png'}); await p.keyboard.press('Escape'); await p.waitForTimeout(400); console.log('sortable kb', await foc(p), await live(p)); await p.close()
  for(const d of ['basic','days','row','sides']){ p=await open('glass-timeline-'+d,{theme:'dark',nogl:true}); await p.screenshot({path:D+`d-t-${d}.png`}); await p.evaluate(()=>document.documentElement.lang='tr'); await p.waitForTimeout(400); await p.screenshot({path:D+`d-t-${d}-tr.png`}); await p.close()}
  p=await open('glass-date-reel-basic',{theme:'dark',nogl:true}); await p.screenshot({path:D+'d9.png'}); await p.evaluate(()=>document.documentElement.lang='tr'); await p.waitForTimeout(400); await p.screenshot({path:D+'d10.png'}); await p.close()
}
