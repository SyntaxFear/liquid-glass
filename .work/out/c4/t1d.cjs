process.env.BARS='1'
const {install}=require('./lib-older.cjs')
module.exports=async({open,ok})=>{
 const N=+(process.env.N||20), only=process.env.ONLY?.split(',')
 for(const ph of (process.env.PH||'0,1').split(',')) for(const slow of (process.env.SLOW||'1,6').split(','))
 for(const v of (process.env.V||'n=10|n=10&tall=1|n=10&grow=1|n=5&way=after').split('|')){
  const p=await open('s-older',{theme:'dark',nogl:true,height:800,query:v+'&total=600',...(ph==='1'?{phone:true}:{})})
  if(+slow>1&&!process.env.WK){const c=await p.context().newCDPSession(p);await c.send('Emulation.setCPUThrottlingRate',{rate:+slow})}
  await install(p)
  // N loads, standing still each time: go to the start, wait until they have come
  const res=await p.evaluate(async(N)=>{const w=ms=>new Promise(r=>setTimeout(r,ms));const c=()=>B.querySelectorAll('[data-glass-message]').length;const out=[]
   for(let i=0;i<N;i++){const n0=c();B.scrollTop=i%3===0?0:i%3===1?100:200;await w(60)
     if(c()!==n0){out.push('early');continue}
     const t=B.getBoundingClientRect().top;const el=[...B.querySelectorAll('[data-glass-message]')].find(e=>e.getBoundingClientRect().bottom>t);const y=()=>el.getBoundingClientRect().top-t;const a=y(),s0='s'+Math.round(B.scrollTop)+'h'+B.scrollHeight+'el'+el.offsetHeight;let k=0;while(c()===n0&&k++<300)await w(8);let bad=0;const S=[i,s0];const t0=performance.now();const dm=document.body.appendChild(document.createElement('i'));dm.style.cssText='position:fixed;left:0;top:0;height:1px;visibility:hidden';let odd=0;const ro=new ResizeObserver(()=>{const d=y()-a;if(Math.abs(d)>Math.abs(bad)){bad=d;S.push([Math.round(performance.now()-t0),el.dataset.i,Math.round(a),Math.round(d),Math.round(B.scrollTop),B.scrollHeight,Math.round(el.offsetHeight)].join('/'))}});ro.observe(dm);while(performance.now()-t0<700){dm.style.width=(odd^=1)+1+'px';await new Promise(r=>requestAnimationFrame(r))}ro.disconnect();dm.remove();
     out.push(Math.round(bad)+(k>299?'!':'')+(Math.abs(bad)>1?'{'+S.join(' ')+'}':''))}
   return out},N).catch(e=>['ERR '+e.message])
  const moved=res.filter(r=>r!=='early'&&Math.abs(parseFloat(r))>1).length
  ok(`${ph==='1'?'phone':'desk'} x${slow} ${v}`,!moved,`moved ${moved}/${res.length} ${res.join(' ')}`)
  await p.context().close()
 }
}
