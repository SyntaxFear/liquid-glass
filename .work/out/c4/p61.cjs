process.env.BARS='1'
module.exports=async({open,ok})=>{const T=process.env.AS;const N=20;let bad=0;const out=[]
 for(const phone of [false,true]){const p=await open('glass-message-scroller-basic',{theme:'dark',nogl:true,height:800,...(phone?{phone:true}:{})})
 for(let i=0;i<N/2;i++){if(i){await p.reload();await p.waitForSelector('[data-glass-message]');await p.waitForTimeout(900)}
  const go=()=>p.evaluate(()=>{const b=document.querySelector('[data-slot=scroll-area-viewport]');window.B=b;b.scrollTop=0});await go();await p.waitForTimeout(150)
  const y=()=>p.evaluate(()=>{const e=window.E??=document.querySelector('[data-glass-message]');return Math.round(e.getBoundingClientRect().top-B.getBoundingClientRect().top)});const a=await y();if(!i&&!phone)await p.locator('[data-stage]').screenshot({path:__dirname+'/older-0-'+T+'.png'})
  await p.waitForTimeout(900);const b=await y();if(Math.abs(a-b)>1){bad++};if(!phone&&(i===0||(T==='before'&&Math.abs(a-b)>1)))await p.locator('[data-stage]').screenshot({path:__dirname+'/R4-6.1-'+T+'.png'});out.push(a+'>'+b)}
 await p.context().close()}
 ok('the demo holds',!bad,`moved ${bad}/${N} ${out.join(' ')}`)}
