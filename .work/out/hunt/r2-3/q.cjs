const {go}=require('./h.cjs')
const W=(p,t=900)=>p.waitForTimeout(t)
module.exports=go(async run=>{
  const g={theme:'dark',width:760,height:520}
  await run('bar gl','glass-navbar-bar',g,async(p,s)=>{await p.mouse.move(380,300);await p.mouse.wheel(0,300);await W(p,2500);await s('q-bar-gl')})
  await run('split gl','glass-split-button-remember',g,async(p,s)=>{await p.locator('[data-stage] button[aria-haspopup]').first().click();await W(p,3000);await s('q-split-gl')})
  const look=p=>p.evaluate(()=>{const h=[...document.querySelectorAll('header [data-glass-host],[data-glass-banner] [data-glass-host],[data-stage] [data-glass-host]')][0];const o=[];for(let e=h;e&&e!==document.body;e=e.parentElement){const c=getComputedStyle(e);o.push([e.tagName,c.backdropFilter,c.clipPath,c.backgroundColor,c.opacity,c.maskImage.slice(0,20),c.willChange].join(' '))}return o.slice(0,6)})
  for(const th of['dark','light'])for(const id of['glass-navbar-bar','glass-navbar-basic','glass-banner-basic'])await run(id,id,{...g,nogl:true,theme:th},async(p,s)=>{await p.mouse.move(380,300);await p.mouse.wheel(0,300);await W(p,900);await s('q-'+th+id);if(th==='dark')console.log(await look(p))})
  await run('fixed','glass-navbar-bar',{...g,nogl:true},async(p,s)=>{await p.addStyleTag({content:'header{clip-path:none!important}'});await p.mouse.move(380,300);await p.mouse.wheel(0,300);await W(p,900);await s('q-fixed')})
})
