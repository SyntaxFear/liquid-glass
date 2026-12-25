const fs=require('fs');const T0=fs.readFileSync(__dirname+'/s.cjs','utf8').match(/const T0=`\(\$\{(function[\s\S]*?\n\})\}\)\(\)`/)[1]
module.exports=async({open})=>{
 for(const how of ['code','wheel','wheel-small','code-late']){
 const p=await open('chat',{theme:'dark',nogl:true,height:700});await p.evaluate('('+T0+')()')
 await p.evaluate(()=>{window.L=[];const t=performance.now();const f=()=>{L.push([Math.round(performance.now()-t),Math.round(b().scrollTop),Math.round(b().scrollHeight-b().clientHeight-b().scrollTop)]);requestAnimationFrame(f)};f()})
 await p.locator('[data-slot=scroll-area-viewport]').hover()
 await p.evaluate(()=>{set(a=>a.map(m=>m.id===31?{...m,kind:'tall',n:18}:m))})
 if(how==='code-late')await p.waitForTimeout(3000)
 else await p.waitForTimeout(500)
 if(how.startsWith('code'))await p.evaluate(async()=>{at(32,150);await w(300);at(32,150)})
 else for(let i=0;i<6;i++){await p.mouse.wheel(0,how==='wheel'?-200:-40);await p.waitForTimeout(60)}
 await p.waitForTimeout(1500)
 const l=await p.evaluate(()=>L);let last='';console.log(how,l.filter(x=>{const s=x[1]+'/'+x[2];const r=s!==last;last=s;return r}).filter((x,i,a)=>i<6||i%4===0||i>a.length-4).map(x=>x.join(':')).join('  '))
 await p.context().close()}
}
