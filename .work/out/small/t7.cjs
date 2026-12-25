module.exports=async({open,ok})=>{ for(const reduced of [false,true]){const p=await open('zz-small',{reduced})
 // Every frame: the width (without the shrink) and the state of what is leaving.
 await p.evaluate(()=>{window.S=[];const f=()=>{for(const e of document.querySelectorAll('[data-glass-chip][inert]'))S.push([e.textContent.slice(0,6),e.offsetWidth,e.offsetLeft,+(+getComputedStyle(e).opacity).toFixed(2)]);requestAnimationFrame(f)};f()})
 const a=p.locator('[data-glass-chip]:not([inert])'); const long=a.first(), wide=p.locator('[data-wide] [data-glass-chip]').first(), tag=a.filter({hasText:'another'}); const w=async l=>l.evaluate(e=>e.offsetWidth); const W=[await w(long),await w(wide),await w(tag)]
 await long.locator('button').last().click(); await p.waitForTimeout(500); await tag.locator('button').last().click(); await p.waitForTimeout(500)
 const S=await p.evaluate(()=>S); const g=n=>S.filter(s=>s[0].startsWith(n)); console.log(JSON.stringify(W),JSON.stringify(S))
 if(reduced)ok('reduced: gone at once',S.length===0); else for(const [n,i,q] of [['chip',0,s=>s[0]==='A very'],['chip, w-full',1,s=>s[0]==='A ver'],['tag',2,s=>s[0]==='anothe']]){const x=S.filter(q);ok(`${n}: leaves as wide as it was`,x.length>0&&x.every(s=>s[1]===W[i]),`${W[i]} → ${[...new Set(x.map(s=>s[1]))]} over ${x.length} frames`)}
 ok('gone',await p.locator('[inert][data-glass-chip]').count()===0&&await p.locator('[data-glass-chip]').count()===5,await p.locator('[data-glass-chip]').count()+'')
 if(!reduced){const b=p.getByRole('button',{name:'Copy'}),w0=await w(b);await b.click();await p.waitForTimeout(700);ok('copy keeps its width when it fails',await b.getAttribute('data-state')==='failed'&&(await w(b))===w0,`${w0} ${await w(b)}`)}
 await p.context().close() }}
