process.env.BARS='1'
module.exports = async ({ open }) => {
  const D=__dirname+'/'
  const pos=(p,v)=>p.evaluate(v=>[...document.querySelectorAll(`[data-event-value="${v}"]`)].filter(e=>!e.closest('[data-glass-left]')).map(e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(Math.round).join(' ')+' '+(e.getAttribute('aria-label')||e.textContent).slice(0,70)}),v)
  const live=(p)=>p.evaluate(()=>[...document.querySelectorAll('[aria-live],[role=status]')].map(x=>x.textContent).filter(Boolean).join(' / '))
  const log=async(p,t,v)=>console.log(t,JSON.stringify(await pos(p,v)),'|',await live(p),'| foc',await p.evaluate(()=>(document.activeElement?.getAttribute('aria-label')||document.activeElement?.textContent||'').slice(0,60)))
  let p = await open('glass-event-calendar-basic',{theme:'dark',nogl:true,width:1100,height:800})
  await log(p,'start','kofi'); await p.screenshot({path:D+'c1.png'})
  const c=async v=>{const b=await p.locator(`[data-event-value="${v}"]`).first().boundingBox();return [b.x+b.width/2,b.y+b.height/2,b]}
  let [x,y]=await c('kofi'); await p.mouse.move(x,y); await p.mouse.down(); await p.mouse.move(x+20,y+10,{steps:4}); await p.mouse.move(x+260,y+100,{steps:12}); await p.waitForTimeout(400); await p.screenshot({path:D+'c2.png'}); await p.mouse.up(); await p.waitForTimeout(700); await log(p,'dragged','kofi')
  // drag to right edge / beyond
  ;[x,y]=await c('market'); await p.mouse.move(x,y); await p.mouse.down(); await p.mouse.move(x+30,y+10,{steps:4}); await p.mouse.move(1095,790,{steps:10}); await p.waitForTimeout(1500); await p.screenshot({path:D+'c3.png'}); await p.keyboard.press('Escape'); await p.waitForTimeout(500); await p.mouse.up(); await log(p,'escaped','market')
  // keyboard
  await p.locator('[data-event-value="dentist"]').first().focus(); await p.keyboard.press('Space'); await p.waitForTimeout(300); await log(p,'lift','dentist'); for(const k of ['ArrowRight','ArrowDown','ArrowDown','Shift+ArrowDown']) {await p.keyboard.press(k); await p.waitForTimeout(150)} ; await p.waitForTimeout(400); await p.screenshot({path:D+'c4.png'}); await p.keyboard.press('Space'); await p.waitForTimeout(600); await log(p,'dropped kb','dentist')
  for(let i=0;i<6;i++){} 
  await p.keyboard.press('Space'); for(let i=0;i<6;i++){await p.keyboard.press('ArrowRight'); await p.waitForTimeout(100)} await p.waitForTimeout(500); await log(p,'keyboard past the week','dentist'); await p.screenshot({path:D+'c5.png'}); await p.keyboard.press('Space'); await p.waitForTimeout(600)
  await p.keyboard.press('Enter'); await p.waitForTimeout(700); await p.screenshot({path:D+'c6.png'}); await p.keyboard.press('Escape'); await p.waitForTimeout(400); await log(p,'closed','dentist')
  // tr language
  await p.evaluate(()=>document.documentElement.lang='tr'); await p.waitForTimeout(400); await p.screenshot({path:D+'c7.png'})
  // views
  for(const v of ['Month','Agenda','Day']){await p.getByText(v,{exact:true}).first().click(); await p.waitForTimeout(800); await p.screenshot({path:D+`c-${v}.png`})}
  await p.close()
  p = await open('glass-event-calendar-month',{theme:'dark',nogl:true,width:1100,height:800}); await p.screenshot({path:D+'c8.png'})
  await p.getByRole('button',{name:/more/}).first().click(); await p.waitForTimeout(700); await p.screenshot({path:D+'c9.png'})
}
