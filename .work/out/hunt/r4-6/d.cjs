process.env.BARS='1'
module.exports=async({open})=>{
 for(const [d,how,o] of [['glass-message-scroller-basic','wheel',{}],['glass-message-scroller-basic','set',{}],['glass-message-scroller-basic','set',{reduced:true}],['glass-message-scroller-basic','set',{phone:true}],['c-chat','set',{}],['c-chat','twice',{}]]){
  const p=await open(d,{theme:'dark',nogl:true,height:800,...o}).catch(e=>null);if(!p)continue
  await p.evaluate(()=>{const b=document.querySelector('[data-slot=scroll-area-viewport]');window.L=[];const t0=performance.now();let last='';let el=null,was=0
   const set=Object.getOwnPropertyDescriptor(Element.prototype,'scrollTop');
   const f=()=>{setTimeout(()=>{const top=b.getBoundingClientRect().top;if(b.scrollTop<1&&!el)el=[...document.querySelectorAll('[data-glass-message]')][0];
    const s=[Math.round(b.scrollTop),b.scrollHeight,el?Math.round(el.getBoundingClientRect().top-top):'-',el?.innerText.replace(/\n/g,' ').slice(0,22),document.querySelectorAll('[data-glass-message]').length].join('/');if(s!==last){last=s;L.push(Math.round(performance.now()-t0)+':'+s)}});requestAnimationFrame(f)};f()})
  await p.locator('[data-slot=scroll-area-viewport]').hover()
  const zero=()=>p.evaluate(()=>{document.querySelector('[data-slot=scroll-area-viewport]').scrollTop=0})
  if(how==='wheel')for(let i=0;i<8;i++){await p.mouse.wheel(0,-120);await p.waitForTimeout(40)}
  else await zero()
  if(how==='twice'){await p.waitForTimeout(1200);await zero()}
  await p.waitForTimeout(1900);const l=await p.evaluate(()=>L);console.log(d,how,JSON.stringify(o),'\n  ',l.slice(-9).join('\n   '));await p.context().close()
 }
}
