const {samp}=require('./s.cjs'); const wait=(ms)=>new Promise(r=>setTimeout(r,ms))
module.exports=async({open})=>{ for(const o of [{nogl:true},{nogl:true,reduced:true},{}]){ const p=await open('z-alert',{theme:'dark',width:760,...o}); console.log('==',JSON.stringify(o)); const b=(t)=>p.evaluate((t)=>[...document.querySelectorAll('button')].find(b=>b.textContent===t).click(),t)
 const f=()=>['a','b','after'].map(i=>{const e=document.getElementById(i);if(!e)return '-';const r=e.getBoundingClientRect();return Math.round(r.top)+'/'+Math.round(r.height)+'/'+(+getComputedStyle(e).opacity).toFixed(1)}).join(' ')
 console.log('next',await samp(p,f,()=>b('next'),600,14))
 console.log('next,next fast',await samp(p,f,async()=>{await b('next');await wait(100);await b('next')},700,18))
 console.log('fold then back',await samp(p,f,async()=>{await b('fold');await wait(110);await b('fold')},700,18))
 console.log('open+next half',await samp(p,f,async()=>{await b('fold');await wait(500);await b('fold');await wait(120);await b('next')},900,24))
 console.log('both',await samp(p,f,()=>b('both'),600,14)); await p.context().close() } }
