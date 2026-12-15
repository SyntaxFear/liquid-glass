const {page}=require('./h.cjs')
module.exports=async(k)=>{
 for(const reduced of [false,true]){console.log('==== OFF',reduced?'reduced':'normal');const p=await page(k,'z-off',{reduced})
  await p.watch('[data-k]','o');await p.evaluate(()=>off(true));await p.tick(300);await p.got('off');await p.watch('[data-k]','o');await p.evaluate(()=>off(false));await p.tick(300);await p.got('on')
  const FL='[data-k=t1] span,[data-k=t2] span,[data-k=tg1] span,[data-k=tg2] span'
  await p.evaluate(()=>{for(const k of ['t1','t2','tg1','tg2'])[...document.querySelectorAll(`[data-k=${k}] [aria-hidden]`)].forEach((e,i)=>e.dataset.k=k+'-f'+i)})
  await p.watch('[data-k*="-f"]','oxwr');await p.press('[data-k=t2]');await p.tick(500);await p.got('toolbar second on')
  await p.watch('[data-k*="-f"]','oxwr');await p.press('[data-k=tg2]');await p.tick(500);await p.got('toggle group second on')
  await p.watch('[data-k*="-f"]','oxwr');await p.press('[data-k=t2]');await p.tick(80);await p.press('[data-k=t2]');await p.tick(500);await p.got('toolbar second off, on again')
  await p.context().close()}
}
