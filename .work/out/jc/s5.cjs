module.exports=async({open})=>{
 const p=await open('glass-voice-input-basic'); 
 await p.evaluate(()=>{const md={getUserMedia:async()=>{const c=new AudioContext(),d=c.createMediaStreamDestination();return d.stream}};Object.defineProperty(navigator,'mediaDevices',{get:()=>md})})
 const r=()=>p.evaluate(()=>{const e=document.querySelector('[data-glass-voice]'),b=e.getBoundingClientRect(),q=e.parentElement.getBoundingClientRect();return [b.left-q.left,q.right-b.right,b.width,getComputedStyle(e).scale,getComputedStyle(e).translate].map(String).join(' ')})
 await p.locator('[data-glass-voice] > button').click(); await p.waitForTimeout(1500); console.log('pointer on it',await r()); await p.mouse.move(3,3); await p.waitForTimeout(900); console.log('pointer away',await r())
 // cross: hover then focus ring by key; scale numbers; q motion
 const q=await open('glass-questionnaire-basic'); await q.evaluate(()=>{window.L=[];const s=()=>{const t=performance.now();L.push([Math.round(t),document.querySelector('fieldset').closest('[class*=group\\/glass]').offsetHeight,...[...document.querySelectorAll('fieldset [data-left]')].map(e=>getComputedStyle(e).translate+'/'+(+getComputedStyle(e).opacity).toFixed(2)),document.querySelector('fieldset [data-left]')?.getAnimations().map(a=>a.effect.getTiming().duration)+''].join(' '));requestAnimationFrame(s)};s()})
 await q.locator('[role=radio]').nth(1).click({force:true}); await q.waitForTimeout(1200); const L=await q.evaluate(()=>L); console.log(L.filter((x,i)=>x.includes('/')||i%12==0).join('\n'))
}
