// what comes and what goes: the first and last frames of one thing, in the kit's real glass off
module.exports=async({open,browser})=>{
 const samp=(p,fn,act,ms=600,n=16)=>(async()=>{ await p.evaluate((f)=>{window.__s=[];const g=eval(f);const t0=performance.now();window.__go=true;const l=()=>{if(!__go)return;let v;try{v=g()}catch(e){v='x'};__s.push([Math.round(performance.now()-t0),v]);requestAnimationFrame(l)};l()},`(${fn})`); await act(); await p.waitForTimeout(ms); return p.evaluate((n)=>{__go=false;const o=[];let q;for(const [t,v] of __s){const j=JSON.stringify(v);if(j!==q)o.push(t+':'+j);q=j}return o.slice(0,n).join('  ')},n)})()
 const O={nogl:true}; let p
 const T=async(name,f)=>{p=null;try{await f()}catch(e){console.log(name,'ERR',e.message.slice(0,160))}finally{await p?.context().close()}}
 const press=async(l,off)=>{const b=await l.boundingBox();await p.mouse.move(b.x+(off??b.width/2),b.y+b.height/2);await p.waitForTimeout(350);await p.mouse.down();await p.mouse.up()}
 await T('reaction',async()=>{p=await open('glass-message-basic',O); const f=()=>[...document.querySelectorAll('[data-stage] button')].filter(b=>/\p{Extended_Pictographic}/u.test(b.textContent)).map(b=>b.textContent.slice(0,3)+Math.round(b.getBoundingClientRect().left)+'/'+(+getComputedStyle(b.firstElementChild||b).opacity).toFixed(1))
  console.log('REACTIONS now',JSON.stringify(await p.evaluate(`(${f})()`)))
  const msg=p.locator('[data-stage] button',{hasText:'❤️'}).first(); await msg.hover(); await p.waitForTimeout(300)
  const add=p.locator('button[aria-label*="eact"]').first(); await press(add); await p.waitForTimeout(700)
  const em=p.getByRole('button',{name:/thumbs up/i}).or(p.locator('[data-glass-popup] button, [role=toolbar] button')).first(); console.log('REACTION comes',await samp(p,f,()=>em.click(),700,10)); await p.waitForTimeout(500)
  const mine=p.locator('[data-stage] button',{hasText:'👍'}).first(); console.log('REACTION goes',await samp(p,f,()=>press(mine),700,10)) })
 await T('chip',async()=>{p=await open('glass-chip-removable',O); const f=()=>[...document.querySelectorAll('[data-glass-chip],.group\\/chip')].map(b=>b.textContent.slice(0,5)+Math.round(b.getBoundingClientRect().left)+'/'+(+getComputedStyle(b).opacity).toFixed(1)); console.log('CHIP goes',await samp(p,f,()=>press(p.getByRole('button',{name:/Remove/}).first()),500,8))})
 await T('upload err',async()=>{p=await open('glass-field-list',O).catch(()=>null)})
 await T('tags',async()=>{p=await open('glass-tags-input-invite',O); const i=p.locator('[data-stage] input').first(); await i.click(); await p.keyboard.type('foo'); const f=()=>{const m=[...document.querySelectorAll('[data-glass-input-error],[data-slot*=error],[role=alert]')].filter(e=>e.textContent);return m.map(e=>e.textContent.slice(0,16)+' o'+(+getComputedStyle(e.querySelector('[data-glass-host]')||e).opacity).toFixed(2)+' h'+Math.round(e.getBoundingClientRect().height))}; console.log('TAGS error',await samp(p,f,()=>p.keyboard.press('Enter'),800,14))})
}
