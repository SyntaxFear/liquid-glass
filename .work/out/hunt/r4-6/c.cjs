process.env.BARS='1'
module.exports=async({open})=>{
 for(const [d,q,how] of [['c-chat','','wheel'],['c-chat','','wheel2'],['c-chat','','set'],['glass-message-scroller-basic','','wheel'],['glass-message-scroller-basic','','set']]){
  const p=await open(d,{theme:'dark',nogl:true,height:800,query:q});
  await p.evaluate(()=>{const b=document.querySelector('[data-slot=scroll-area-viewport]');window.L=[];const t0=performance.now();let last='';const f=()=>{const top=b.getBoundingClientRect().top;const m=[...document.querySelectorAll('[data-glass-message]')].find(m=>/Who is in\?|I will be there|ranger/.test(m.innerText));const s=[Math.round(b.scrollTop),b.scrollHeight,m?Math.round(m.getBoundingClientRect().top-top):'-'].join('/');if(s!==last){last=s;L.push(Math.round(performance.now()-t0)+':'+s)}requestAnimationFrame(f)};f()})
  await p.locator('[data-slot=scroll-area-viewport]').hover()
  if(how==='set'){await p.evaluate(()=>{document.querySelector('[data-slot=scroll-area-viewport]').scrollTop=0})}
  else if(how==='wheel'){for(let i=0;i<14;i++){await p.mouse.wheel(0,-120);await p.waitForTimeout(40)}}
  else {await p.mouse.wheel(0,-900);await p.waitForTimeout(800);await p.mouse.wheel(0,-900)}
  await p.waitForTimeout(1800);const l=await p.evaluate(()=>L);console.log(d,how,l.length,'\n  ',l.slice(-22).join('  '));await p.context().close()
 }
}
