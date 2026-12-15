module.exports = async ({ open, ok }) => {
 for (const nogl of [false,true]) {
  const p = await open('glass-event-calendar-basic', { width: 1000, height: 820, nogl, theme:'dark' })
  const T = nogl?'n':'g', sc = '[data-event-scroll]'
  await p.waitForTimeout(2500)
  await p.evaluate(sc=>{document.querySelector(sc).scrollTop=400; window.N=0; const f=()=>{N++;requestAnimationFrame(f)};f()}, sc); await p.waitForTimeout(600)
  const e = await p.locator('[data-event-value=dentist]').last().boundingBox()
  await p.mouse.move(e.x+20,e.y+8); await p.mouse.down(); await p.mouse.move(e.x+60,e.y+30,{steps:4}); await p.mouse.move(e.x+20+108*2,e.y+60,{steps:8}); await p.waitForTimeout(600); await p.mouse.up()
  const t=Date.now()
  const st = ()=>p.evaluate(()=>{const e=[...document.querySelectorAll('[data-event-value=dentist]')], pop=document.querySelector(':popover-open'); return JSON.stringify({N, ev:e.map(x=>getComputedStyle(x).opacity), pop:pop&&[pop.getAttribute('aria-label'),pop.style.cssText.slice(0,150)]})})
  for (let i=0;i<14;i++){ console.log(T,Date.now()-t, await st()); await p.waitForTimeout(400)}
  // scroll with a wheel, pictures on the way
  await p.mouse.move(500,500); const b = await p.locator('[data-event-scroll]').boundingBox()
  for (let i=0;i<7;i++){ await p.mouse.wheel(0,i<5?25:-20); await p.waitForTimeout(60); await p.screenshot({path:`${__dirname}/w-${T}-${i}.png`,clip:{x:b.x,y:b.y,width:b.width,height:150}}); console.log(i, await st()) }
  await p.waitForTimeout(3000); await p.screenshot({path:`${__dirname}/w-${T}-7.png`,clip:{x:b.x,y:b.y,width:b.width,height:150}})
 }
}
