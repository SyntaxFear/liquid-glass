const M=()=>[...document.querySelectorAll('[data-box]')].map(b=>{const r=b.getBoundingClientRect(),x=[...b.children].filter(e=>!e.matches('[data-side],style,script'))
 const vis=x.filter(e=>{const s=getComputedStyle(e);return s.position!=='fixed'&&s.display!=='none'})
 const rs=vis.map(e=>e.getBoundingClientRect())
 const over=Math.max(0,...rs.map(q=>Math.max(q.right-r.right,r.left-q.left)))
 const side=[...b.querySelectorAll(':scope>[data-side]')].map(s=>Math.round(s.getBoundingClientRect().width))
 // cut words
 const cut=[...b.querySelectorAll('button,a,span,p,b,h3')].filter(e=>e.childElementCount===0&&e.textContent.trim()&&e.scrollWidth>e.clientWidth+1&&e.clientWidth>0&&getComputedStyle(e).textOverflow!=='ellipsis'&&getComputedStyle(e).overflowX!=='visible').map(e=>e.textContent.slice(0,20)).slice(0,3)
 return [b.dataset.box,rs.map(q=>Math.round(q.width)+'x'+Math.round(q.height)).join('+')||'none',Math.round(r.width),Math.round(over),b.scrollWidth-b.clientWidth,side.join('/'),cut.join('|')]})
module.exports=async({open,ok})=>{for(const c of ['block','flex','flexcol','flexcolc','grid','gridauto','center','abs'])for(const w of [288,720]){const p=await open(`cells&c=${c}&w=${w}`,{nogl:true,width:w+32,height:800});const m=await p.evaluate(M);console.log('#',c,w,'page over',await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth));for(const x of m)console.log(c,w,x.join(' ; '));await p.context().close()}}
