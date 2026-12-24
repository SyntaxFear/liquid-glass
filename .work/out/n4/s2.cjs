const T=process.argv[2]
const trace=(p,i,ms)=>p.evaluate(async([i,ms])=>{const h=document.querySelectorAll('[data-glass-accordion-item]')[i],hd=h.querySelector('[data-glass-accordion-heading]');const out=[],t0=performance.now();for(;;){await new Promise(requestAnimationFrame);const t=performance.now()-t0;out.push([Math.round(t),h.offsetWidth,h.offsetHeight,hd.offsetWidth,hd.offsetHeight]);if(t>ms)break}return out},[i,ms])
module.exports=async({open,ok})=>{
 for(const [q,i,o] of [['faq',1,{phone:true}],['faq&t=quick',2,{phone:true}],['faq&beside=1',1,{phone:true}],['faq&q=short',1,{width:900,height:600}]]){
  const p=await open(q,{...o,nogl:true});const b=p.locator('h3 button').nth(i);
  for(const step of ['open','close','open-interrupt']){
   const tr=trace(p,i,700);await p.waitForTimeout(50)
   if(step==='close')await p.keyboard.press('Escape');else{await b.click({noWaitAfter:true});if(step==='open-interrupt'){await p.waitForTimeout(120);await p.keyboard.press('Escape')}}
   const r=await tr;const hw=new Set(r.map(x=>x[3]+'x'+x[4]));const w=r.map(x=>x[1]),h=r.map(x=>x[2])
   console.log(T,q,step,'label sizes',[...hw].join(' '),'| w',w[0],'→',w.at(-1),'h',h[0],'→',h.at(-1),'range',Math.min(...w),Math.max(...w),Math.min(...h),Math.max(...h),'focus',await p.evaluate(()=>document.activeElement.tagName),'n',r.length)
   if(T==='n4')ok('label keeps its size',hw.size===1)
   await p.waitForTimeout(200)}
  // keyboard, resize while open
  await b.focus();await p.keyboard.press('Enter');await p.waitForTimeout(700);const vp=p.viewportSize();await p.setViewportSize({width:vp.width-60,height:vp.height});await p.waitForTimeout(200);await p.keyboard.press('Escape');await p.waitForTimeout(800);console.log('  after resize',await p.evaluate(i=>{const h=document.querySelectorAll('[data-glass-accordion-item]')[i];return h.offsetWidth+'x'+h.offsetHeight+' '+h.getAttribute('style')+' | '+h.querySelector('h3').getAttribute('style')+' over '+(document.documentElement.scrollWidth-innerWidth)},i))
  await p.context().close()}
}
