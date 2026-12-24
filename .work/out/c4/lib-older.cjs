// install(p): records, per painted frame, where each message stands and the scrollTop.
exports.install=(p)=>p.evaluate(()=>{
 const b=document.querySelector('[data-slot=scroll-area-viewport]');window.B=b
 const all=()=>[...b.querySelectorAll('[data-glass-message]')]
 const top=()=>b.getBoundingClientRect().top
 window.R={worst:0,times:0,log:[]};let was=null
 const dummy=document.body.appendChild(document.createElement('i'));dummy.style.cssText='position:fixed;left:0;top:0;height:1px;visibility:hidden';let odd=0
 const f=()=>{ // in a ResizeObserver made last: what is painted
   const m=all(),t=top(),now={n:m.length,top:b.scrollTop,at:new Map(m.filter(e=>{const r=e.getBoundingClientRect();return r.bottom>t&&r.top<t+b.clientHeight}).map(e=>[e,Math.round(e.getBoundingClientRect().top-t)]))}
   if(was){let d=null;for(const [e,y] of was.at){if(e.isConnected){d=Math.round(e.getBoundingClientRect().top-t)-y;break}}
     if(now.n!==was.n){R.times++;R.log.push('+'+(now.n-was.n)+':'+d)}
     if(d!==null&&Math.abs(d)>100)R.log.push('J'+d+'@'+Math.round(b.scrollTop)+'/'+b.scrollHeight);if(d!==null&&Math.abs(d)>Math.abs(R.worst))R.worst=d}
   was=now};new ResizeObserver(f).observe(dummy);const g=()=>{dummy.style.width=(odd^=1)+1+'px';requestAnimationFrame(g)};g()})
