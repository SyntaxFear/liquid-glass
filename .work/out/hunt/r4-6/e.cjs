process.env.BARS='1'
module.exports=async({open})=>{
 for(const [d,o,n] of [['glass-message-scroller-basic',{},8]]){
  const p=await open(d,{theme:'dark',nogl:true,height:800,...o});const res=[]
  for(let i=0;i<n;i++){
   if(i||1){await p.reload();await p.waitForSelector('[data-glass-message]');await p.waitForTimeout(1500)}
   res.push(await p.evaluate(async()=>{const b=document.querySelector('[data-slot=scroll-area-viewport]');const w=ms=>new Promise(r=>setTimeout(r,ms));for(let k=0;k<12&&b.scrollTop>0;k++){b.scrollTop-=60;await w(30)}await w(120+Math.random()*30);const el=document.querySelector('[data-glass-message]');const y=()=>Math.round(el.getBoundingClientRect().top-b.getBoundingClientRect().top);const a=y();const n=()=>document.querySelectorAll('[data-glass-message]').length;const n0=n();while(n()===n0)await w(4);await w(150);return a+'>'+y()}))
  }
  console.log(d,JSON.stringify(o),res.join('  '),'| not held:',res.filter(r=>{const [a,b]=r.split('>');return Math.abs(a-b)>2}).length+'/'+n);await p.context().close()
 }
}
