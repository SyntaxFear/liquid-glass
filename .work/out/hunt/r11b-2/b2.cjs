const { mk } = require('./u.cjs')
module.exports = async ({ open }) => { const h = await open('club', {}), { p } = mk(h); const box=p.getByLabel('Write a post')
 const f=(n)=>({name:n,mimeType:/png/.test(n)?'image/png':'application/pdf',buffer:Buffer.alloc(3000,1)})
 const go=async(from,to,ms)=>{const n=Math.round(ms/16);for(let i=1;i<=n;i++){const k=i/n,e=k*k*(3-2*k);await p.mouse.move(from.x+(to.x-from.x)*e,from.y+(to.y-from.y)*e);await h.wait(16)}}
 const under=(q)=>p.evaluate(({x,y})=>{const e=document.elementFromPoint(x,y);return e.tagName+' '+(e.closest('[role=tooltip]')?'TOOLTIP':'')+(e.textContent||'').slice(0,20)},q)
 for(const ms of [150,300,600]) for(const w of [0,150]){ // paperclip, rest, then up to the field straight above it
  const a=await h.mid(p.getByRole('button',{name:'Add a file'}).first()); await p.mouse.move(a.x+200,a.y+100); await h.wait(400); await go({x:a.x+200,y:a.y+100},a,200); await h.wait(900)
  const t=await box.boundingBox(); const to={x:t.x+30,y:t.y+t.height/2}; await go(a,to,ms); await h.wait(w); const u=await under(to); await p.mouse.click(to.x,to.y); await h.wait(60); console.log('clip',ms,w,'under',u,'| focus',await h.focus()); await p.evaluate(()=>document.activeElement.blur()); await p.mouse.move(5,600); await h.wait(500) }
 await p.locator('[data-t=file]').setInputFiles([f('a.pdf'),f('two.png'),f('three.pdf'),f('four.pdf')]); await h.wait(1500)
 for(const ms of [150,300,600]) for(const w of [0,150]){ const a=await h.mid(p.getByRole('listitem').filter({hasText:'three.pdf'}).first()); await p.mouse.move(a.x,a.y+300); await go({x:a.x,y:a.y+300},a,200); await h.wait(900); const t=await box.boundingBox(); const to={x:a.x,y:t.y+t.height/2}; await go(a,to,ms); await h.wait(w); const u=await under(to); await p.mouse.click(to.x,to.y); await h.wait(60); console.log('file',ms,w,'under',u,'| focus',await h.focus()); await p.evaluate(()=>document.activeElement.blur()); await p.mouse.move(5,600); await h.wait(500) }
 await h.close() }
