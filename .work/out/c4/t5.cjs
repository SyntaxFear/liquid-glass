process.env.BARS='1'
// following the end, many times on a slow phone
module.exports=async({open,ok})=>{for(const slow of (process.env.SLOW||'6,1').split(',')){
 const p=await open('s-older',{theme:'dark',nogl:true,height:800,phone:true,query:'n=10&total=600'});const c=await p.context().newCDPSession(p);await c.send('Emulation.setCPUThrottlingRate',{rate:+slow})
 const r=await p.evaluate(async(slow)=>{const w=ms=>new Promise(r=>setTimeout(r,ms));const b=document.querySelector('[data-slot=scroll-area-viewport]');const end=()=>Math.round(b.scrollHeight-b.clientHeight-b.scrollTop);const B=()=>[...document.querySelectorAll('button')].filter(b=>!b.closest('[inert]')).map(b=>b.ariaLabel).filter(x=>/new mess/.test(x)).join();const out=[]
  for(let i=0;i<14;i++){const k=i%3+1;for(let j=0;j<k;j++)say('m'+i+j);if(i%2){await w(120);say('late')}await w(slow>1?1800:1200);out.push(end()+(B()?'['+B()+']':''));if(end()>2){b.scrollTop=1e9;await w(500)}}
  for(let i=0;i<3;i++){const s=stream();await s;await w(1800);out.push('s'+end()+(B()?'['+B()+']':''));if(end()>2){b.scrollTop=1e9;await w(500)};clear();await w(500)}
  return out},+slow)
 ok('phone x'+slow+' stays at the end',r.every(x=>/^s?[01]$/.test(x)),r.join(' '));await p.context().close()}}
