process.env.BARS='1'; const W=process.env.W, D='/home/user/liquid-glass/.work/out/t2/', S=process.env.SET
module.exports = async ({ open, ok }) => {
  const th=process.env.TH||'dark', sfx=th==='light'?'-light':''
  const settle=async(p)=>{await p.waitForTimeout(500);await p.waitForFunction(()=>!document.querySelector('[data-glass-arriving]')&&document.getAnimations().filter(a=>a.playState==='running'&&a.effect?.getComputedTiming().iterations!==Infinity).length===0,null,{timeout:20000,polling:250}).catch(()=>console.log('still moving'));await p.waitForTimeout(700)}
  const shot=async(p,n)=>{await settle(p);await p.screenshot({path:`${D}${n}-${W}${sfx}.png`})}
  const F='[data-date-field] input:not([type=hidden])', TB='[data-time-field] button'
  if(S==='1'){
  let p=await open('glass-event-calendar-basic',{theme:th,width:1100,height:800}); const b=await p.locator('[data-event-value="kofi"]').first().boundingBox(); const x=b.x+20,y=b.y+20
  await p.mouse.move(x,y); await p.mouse.down(); await p.mouse.move(x+260,y+100,{steps:8}); await p.waitForTimeout(300); await p.mouse.up(); await p.waitForTimeout(2500); await p.keyboard.press('Space'); await p.waitForTimeout(900); await shot(p,'R5.1'); await p.close()
  p=await open('glass-date-range-picker-basic',{theme:th,height:800}); await p.locator(F).first().click(); await p.keyboard.type('0110202701152027',{delay:20}); await shot(p,'R5.2'); await p.close()
  p=await open('glass-kanban-basic',{theme:th,width:1000,height:700}); await p.mouse.move(300,200); await p.mouse.wheel(60,0); await p.waitForTimeout(400); await p.screenshot({path:`${D}R5.3-${W}${sfx}.png`}); await p.close()
  }
  if(S==='2'){
  let p=await open('glass-date-range-picker-basic',{theme:th,height:800}); await p.locator(F).first().click(); await p.keyboard.type('05102027',{delay:20}); await p.locator('[data-date-field] button').click(); await settle(p); await shot(p,'R5.4'); await p.close()
  p=await open('glass-time-picker-basic',{theme:th}); await p.evaluate(()=>document.documentElement.lang='tr'); await p.locator(TB).click(); await settle(p); await p.keyboard.type('1430',{delay:40}); await shot(p,'R5.5'); await p.close()
  p=await open('glass-date-picker-basic',{theme:th}); await p.locator(F).first().click(); await p.keyboard.type('1/5/27',{delay:20}); await p.keyboard.press('Tab'); await p.locator('[data-date-field] button').click(); await settle(p); await shot(p,'R5.6'); await p.close()
  }
  const F6=async()=>{const p=await open('glass-date-picker-basic',{theme:th}); await p.locator(F).first().click(); await p.keyboard.type('1/5/27',{delay:20}); await p.keyboard.press('Tab'); await p.locator('[data-date-field] button').click(); await shot(p,'R5.6'); await p.close()}
  const F7=async()=>{const p=await open('glass-time-picker-basic',{theme:th}); await p.locator('[data-time-field] input:not([type=hidden])').first().click(); await p.keyboard.type('0230p',{delay:20}); await p.locator(TB).click(); await shot(p,'R5.7'); await p.close()}
  const F8=async()=>{const p=await open('glass-time-picker-columns',{theme:th}); await p.locator(TB).first().click(); await shot(p,'R5.7-columns'); await p.close()}
  if(S==='6') await F6(); if(S==='7') await F7(); if(S==='8') await F8()
}
