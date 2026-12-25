module.exports=async({open})=>{
 const M=()=>[...document.querySelectorAll('[data-k]')].map(b=>{const e=b.firstElementChild;return b.dataset.k+':'+(e?Math.round(b.getBoundingClientRect().height)+'h ':'-')+(b.innerText||'').replace(/\s+/g,' ').slice(0,70)}).join('\n   ')+'\n   over '+(document.documentElement.scrollWidth-document.documentElement.clientWidth)
 for(const [w,nogl] of [[900,true],[390,true]]){const p=await open('shop',{nogl,width:w,height:900,theme:'dark',deviceScaleFactor:1});p.setDefaultTimeout(8000)
 for(const k of ['n6','n1','n0','n14','n6','width','width']){await p.getByRole('button',{name:k,exact:true}).click();await p.waitForTimeout(700);console.log(w,k,'\n  ',await p.evaluate(M));if(w===390||k==='n14')await p.screenshot({path:__dirname+`/h-${w}-${k}.png`,fullPage:true})}
 // carousel at its last, then fewer
 await p.getByRole('button',{name:'n14',exact:true}).click();await p.waitForTimeout(500)
 const nx=p.locator('[data-k=car] button').last();for(let i=0;i<13;i++){await nx.click({force:true,timeout:3000}).catch(()=>{});await p.waitForTimeout(250)}await p.waitForTimeout(700)
 const cur=()=>p.evaluate(()=>{const v=document.querySelector('[data-k=car] [data-glass-carousel-dot][data-selected]');return [...document.querySelectorAll('[data-glass-carousel-dot]')].indexOf(v)+'/'+document.querySelectorAll('[data-glass-carousel-dot]').length})
 console.log(w,'carousel at',await cur());await p.getByRole('button',{name:'n6',exact:true}).click();await p.waitForTimeout(1200);console.log(w,'then 6 slides',await cur(),'slides in view',await p.evaluate(()=>{const v=document.querySelector('[data-k=car]').getBoundingClientRect();return [...document.querySelectorAll('[data-k=car] .bg-teal-700')].map(e=>{const r=e.getBoundingClientRect();return Math.round(r.left-v.left)}).join()}))
 await p.context().close()}
}
