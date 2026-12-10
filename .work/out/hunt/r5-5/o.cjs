// at the end of a conversation: older ones come above, or something above grows: what is on the screen should not move
const fs=require('fs');const T0=fs.readFileSync(__dirname+'/s.cjs','utf8').match(/const T0=`\(\$\{(function[\s\S]*?\n\})\}\)\(\)`/)[1]
const log=(p,q)=>p.evaluate((q)=>{window.L=[];let last='';const t=performance.now();const f=()=>{const c=new MessageChannel();c.port1.onmessage=()=>{const e=typeof q==='string'?document.querySelector(q):[...document.querySelectorAll('[data-glass-message]')].at(-1);const s=[Math.round(b().scrollTop),b().scrollHeight,Math.round(e.getBoundingClientRect().top-b().getBoundingClientRect().top)].join('/');if(s!==last){last=s;L.push(Math.round(performance.now()-t)+':'+s)}requestAnimationFrame(f)};c.port2.postMessage(0)};f()},q)
module.exports=async({open})=>{
 for(const d of ['few','few3','glass-message-scroller-basic']){
  const p=await open(d,{theme:'dark',nogl:true,height:700})
  await p.addInitScript('('+T0+')()');await p.addInitScript(()=>{window.slow=900});await p.reload();await p.waitForSelector('[data-glass-message]');await log(p)
  await p.waitForTimeout(4000);console.log(d,'open ms:scrollTop/height/last message',(await p.evaluate(()=>L)).slice(0,40).join('  '));await p.context().close()
 }
 const p=await open('chat',{theme:'dark',nogl:true,height:700});await p.evaluate('('+T0+')()');await log(p)
 for(const [n,f] of [['react',()=>set(a=>a.map(m=>m.id===54?{...m,text:'x '.repeat(200)}:m))],['prepend',()=>set(a=>[...Array.from({length:20},(_,i)=>({id:-20+i})),...a])],['grow far',()=>set(a=>a.map(m=>m.id===20?{...m,kind:'tall'}:m))]]){
  await p.evaluate(()=>{L.length=0});await p.evaluate(f);await p.waitForTimeout(1500);console.log(n,(await p.evaluate(()=>L)).join('  '))}
}
