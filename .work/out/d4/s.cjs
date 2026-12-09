const T=process.env.TREE||'d4'
module.exports=async({open})=>{const C=['w-60','max-w-60','size-24','h-40','max-h-40'];const p=await open('s:1:sizes&cls='+C.join(),{nogl:true,theme:'dark',width:1000,height:1200});await p.waitForTimeout(800)
 const r=await p.evaluate(()=>[...document.querySelectorAll('[data-k]')].map(k=>{const m=k.dataset.k;const e=k.querySelector('[data-error]');if(e)return [k.closest('[data-c]').dataset.c,m,e.textContent.slice(0,150)];
  const el=[...k.querySelectorAll('*')].find(x=>x.classList?.contains(m));if(!el)return [k.closest('[data-c]').dataset.c,m,'class nowhere'];const w=el.offsetWidth??0,h=el.offsetHeight??0
  const bad=m==='w-60'?w!==240:m==='max-w-60'?w>240:m==='size-24'?w!==96||h!==96:m==='h-40'?h!==160:h>160;
  const sh=el.scrollWidth>el.clientWidth+1&&getComputedStyle(el).overflowX==='visible'
  return [k.closest('[data-c]').dataset.c,m,bad?w+'x'+h:null]}).filter(x=>x[2]))
 const o={};for(const [c,m,v] of r)(o[c]??=[]).push(m+': '+v);for(const [c,v] of Object.entries(o))console.log(c.padEnd(18),v.join(' | '))}
