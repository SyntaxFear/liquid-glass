const { mk } = require('./u.cjs')
module.exports = async ({ open }) => { const h = await open('club', {}), { p } = mk(h); const box=p.getByLabel('Write a post')
 const f=(n)=>({name:n,mimeType:/png/.test(n)?'image/png':'application/pdf',buffer:Buffer.alloc(3000,1)})
 const go=async(from,to,ms)=>{const n=Math.round(ms/16);for(let i=1;i<=n;i++){const k=i/n,e=k*k*(3-2*k);await p.mouse.move(from.x+(to.x-from.x)*e,from.y+(to.y-from.y)*e);await h.wait(16)}}
 const under=(q)=>p.evaluate(({x,y})=>{const e=document.elementFromPoint(x,y);return e.tagName+' '+(e.closest('[role=tooltip]')?'TOOLTIP':'')+(e.getAttribute('aria-label')||e.textContent||'').slice(0,20)},q)
 const walk=async(n,a,to)=>{await p.mouse.move(a.x,a.y+250);await go({x:a.x,y:a.y+250},a,200);await h.wait(900);console.log(n,'tip',await p.evaluate(()=>[...document.querySelectorAll('[role=tooltip]')].filter(e=>e.checkVisibility({opacityProperty:true})).map(e=>e.textContent+' pe='+getComputedStyle(e).pointerEvents+' '+JSON.stringify(e.getBoundingClientRect())).join(';')));await go(a,to,250);const u=await under(to);await p.mouse.click(to.x,to.y);await h.wait(60);const f1=await h.focus();await p.mouse.click(to.x,to.y);await h.wait(60);console.log(n,'under',u,'| 1st',f1,'| 2nd',await h.focus(), await h.log());await p.evaluate(()=>document.activeElement.blur());await p.mouse.move(5,600);await h.wait(500)}
 const a=await h.mid(p.getByRole('button',{name:'Add a file'}).first()); await walk('clip',a,{x:a.x+18,y:a.y-48})
 await p.locator('[data-t=file]').setInputFiles([f('a.pdf'),f('two.png'),f('three.pdf'),f('four.pdf'),f('five.pdf')]); await h.wait(1500)
 const it=(n)=>p.getByRole('listitem').filter({hasText:n}).first(); const c=await h.mid(it('three.pdf')),t=await box.boundingBox(); await walk('file',c,{x:c.x,y:t.y+t.height/2}); await h.shot('b3')
 console.log(await p.getByRole('listitem').evaluateAll(l=>l.map(e=>e.textContent.slice(0,14)+' '+['x','y','right'].map(k=>Math.round(e.getBoundingClientRect()[k])))))
 // from the second row to the cross above
 const low=await it('five.pdf').or(it('four.pdf')).last().boundingBox(); const cr=await h.mid(p.getByRole('button',{name:'Remove a.pdf'})); const low1={x:low.x+low.width-30,y:low.y+30}; await walk('cross',low1,cr)
 await h.close() }
