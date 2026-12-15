module.exports = async ({ open, ok }) => {
 for (const nogl of [false,true]) {
  const p = await open('glass-event-calendar-basic', { width: 1000, height: 820, nogl })
  const T = nogl?'n':'g'
  const sc = '[data-event-scroll]'
  await p.waitForTimeout(2500)
  const top = async (sel='[data-event-value=dentist]') => { await p.evaluate(({sc,sel})=>{ const s=document.querySelector(sc), h=document.querySelector('[data-event-top]').getBoundingClientRect(), e=[...document.querySelectorAll(sel)].pop().getBoundingClientRect(); s.scrollTop += e.top - (h.bottom - 34) },{sc,sel}); await p.waitForTimeout(1500) }
  const shot = async (n) => { const b = await p.locator('[data-event-top]').boundingBox(); await p.screenshot({ path: `${__dirname}/ev-${T}-${n}.png`, clip: { x: b.x, y: b.y, width: b.width, height: b.height+60 } }) }
  await top(); await shot('0before')
  // drag dentist
  await p.evaluate(sc=>{document.querySelector(sc).scrollTop=400}, sc); await p.waitForTimeout(600)
  const e = await p.locator('[data-event-value=dentist]').last().boundingBox()
  await p.mouse.move(e.x+20,e.y+8); await p.mouse.down(); await p.mouse.move(e.x+60,e.y+30,{steps:4}); await p.mouse.move(e.x+20+108*2,e.y+60,{steps:8}); await p.waitForTimeout(600); await p.mouse.up(); await p.waitForTimeout(5000)
  await p.mouse.move(5,5)
  console.log(T, await p.evaluate(()=>{const o=[...document.querySelectorAll('[data-event-value=dentist]')]; return o.map(e=>e.className.slice(-60)+' anims '+e.getAnimations({subtree:true}).length+' active '+(document.activeElement===e)+' style '+e.getAttribute('style')+' z '+getComputedStyle(e).zIndex+' focusvis '+e.matches(':focus-visible'))}), await p.evaluate(()=>({hands:document.querySelectorAll('[data-glass-ready]').length, anim:document.getAnimations().map(a=>a.playState+' '+(a.effect.target?.className||'').toString().slice(0,60))})))
  await top(); await shot('1after')
  await p.evaluate(()=>document.activeElement.blur()); await p.waitForTimeout(600); await shot('2blurred')
  await top('[data-event-value=printer]'); await shot('3other')
 }
}
