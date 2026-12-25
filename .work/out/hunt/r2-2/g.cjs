process.env.BARS='1'
module.exports=async({open})=>{const O={theme:'dark',width:760,height:700,nogl:true};const log=(...a)=>console.log(...a.map(x=>typeof x==='string'?x:JSON.stringify(x)))
 const pop=()=>[...document.querySelectorAll('[data-glass-popup]')].filter(e=>e.getBoundingClientRect().height>5&&e.checkVisibility({opacityProperty:true,visibilityProperty:true})).map(e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.right,r.bottom].map(Math.round)})
 const T={'glass-select-search':p=>p.locator('[data-stage] button').first(),'glass-combobox-basic':p=>p.locator('[data-stage] input[role=combobox]').first(),'glass-multi-select-basic':p=>p.locator('[data-stage] input[role=combobox]').first(),'glass-color-picker-basic':p=>p.locator('[data-stage] button').first(),'glass-emoji-picker-basic':p=>p.locator('[data-stage] button').first(),'glass-filters-basic':p=>p.locator('[data-stage] button',{hasText:'Due, Late'}).first()}
 const mode=process.env.M
 for(const d in T){try{const p=await open(d,mode==='phone'?{...O,phone:true}:mode==='rtl'?{...O,dir:'rtl'}:O);const t=T[d](p)
  if(mode==='phone'){await t.tap();await p.waitForTimeout(900);await p.screenshot({path:`${__dirname}/g-phone-${d}.png`});log(d,await p.evaluate(pop),await p.evaluate(()=>[document.activeElement.tagName,innerWidth,scrollX]));}
  else if(mode==='rtl'){await t.click();await p.waitForTimeout(900);await p.screenshot({path:`${__dirname}/g-rtl-${d}.png`})}
  else{ // resize, fast
   await t.click();await p.waitForTimeout(900);await p.setViewportSize({width:380,height:500});await p.waitForTimeout(700);const h=await t.evaluate(e=>{const r=(e.closest('[data-glass-host]')||e).getBoundingClientRect();return [r.x,r.y,r.right,r.bottom].map(Math.round)});log(d,'resized host',h,'pane',await p.evaluate(pop));await p.screenshot({path:`${__dirname}/g-resize-${d}.png`});await p.keyboard.press('Escape');await p.waitForTimeout(500);await p.setViewportSize({width:760,height:700});await p.waitForTimeout(300)
   for(const n of [2,3]){await t.click({clickCount:n,delay:0});await p.waitForTimeout(1200);log('  clicks',n,'open',(await p.evaluate(pop)).length);await p.keyboard.press('Escape');await p.keyboard.press('Escape');await p.waitForTimeout(600);log('  after esc',(await p.evaluate(pop)).length)}
  }
  await p.context().close()}catch(e){log('ERR',d,e.message.slice(0,200))}}
}
