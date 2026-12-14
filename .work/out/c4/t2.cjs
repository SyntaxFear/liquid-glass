process.env.BARS='1'
module.exports=async({open})=>{
 const p=await open('s-older',{theme:'dark',nogl:true,height:800,query:'n=10&total=600'})
 console.log(await p.evaluate(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));const B=document.querySelector('[data-slot=scroll-area-viewport]');const c=()=>B.querySelectorAll('[data-glass-message]').length;const L=[];
  const d=Object.getOwnPropertyDescriptor(Element.prototype,'scrollTop');Object.defineProperty(B,'scrollTop',{get(){return d.get.call(this)},set(v){L.push('SET '+v+' was '+d.get.call(this)+' '+new Error().stack.split('\n')[2].trim().slice(0,60));d.set.call(this,v)}})
  for(const s of [0,100]){L.push('---'+s);B.scrollTop=s;await w(30);const t=B.getBoundingClientRect().top;const el=[...B.querySelectorAll('[data-glass-message]')].find(e=>e.getBoundingClientRect().bottom>t);L.push(el.dataset.i);let last='';const t0=performance.now();while(performance.now()-t0<700){const k=c()+' top '+Math.round(d.get.call(B))+' h '+B.scrollHeight+' y '+Math.round(el.getBoundingClientRect().top-t);if(k!==last){last=k;L.push(Math.round(performance.now()-t0)+' '+k)}await w(4)}}
  return L.join('\n')}))}
