const fs=require('fs'); const probe=fs.readFileSync(__dirname+'/probe2.js','utf8')
const ids=process.env.IDS.split(','); const OPT=JSON.parse(process.env.OPT||'{}'); const MAX=+process.env.MAX||6
module.exports=async({open})=>{ const q=[...ids]; const T0=Date.now()
 const one=async(id)=>{ const L=[`### ${id}`]; let p; try{ p=await open(id,{nogl:true,...OPT}); await p.evaluate(probe)
  const SEL='button,[role=button],[role=tab],[role=checkbox],[role=radio],[role=switch],[role=option],[role=menuitem],[role=combobox],[role=treeitem],a[href],input:not([type=hidden]),textarea,summary,[contenteditable=true]'
  const found=await p.evaluate((SEL)=>{ const a=[...document.querySelectorAll('[data-stage] '+SEL.split(',').join(',[data-stage] '))].filter(e=>{const r=e.getBoundingClientRect();const s=getComputedStyle(e);return r.width>6&&r.height>6&&s.visibility==='visible'&&!e.disabled&&!e.closest('[inert]')&&e.checkVisibility({opacityProperty:true})}); a.forEach((e,i)=>e.dataset.hunt=i); return a.map((e,i)=>({i,n:(e.getAttribute('aria-label')||e.textContent||e.placeholder||e.type||'').trim().slice(0,24),inp:/INPUT|TEXTAREA/.test(e.tagName)&&!/checkbox|radio|range|file/.test(e.type)||e.isContentEditable}))},SEL)
  const step=Math.max(1,found.length/MAX); const pick=[]; for(let k=0;k<found.length&&pick.length<MAX;k+=step) pick.push(found[Math.floor(k)])
  const act=async(label,fn,ms=750)=>{ await p.evaluate(()=>__rec()); await fn(); await p.waitForTimeout(ms); const r=await p.evaluate((r)=>__end(r),!!OPT.reduced); if(r.res.length) L.push(`  [${label}] n=${r.n} gap=${r.gap} ${r.extra}`,...r.res.map(x=>'     '+x)) }
  for(const f of pick){ if(Date.now()-T0>88000){L.push('  (time)');break}
   const at=async(s)=>p.evaluate((s)=>{const e=document.querySelector(s);if(!e||!e.isConnected)return null;const r0=e.getBoundingClientRect();if(r0.top<0||r0.bottom>innerHeight)e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();return r.width?[r.left+r.width/2,r.top+r.height/2]:null},s)
   const sel=`[data-hunt="${f.i}"]`; let c=await at(sel); if(!c)continue
   await p.mouse.move(c[0],c[1]); await p.waitForTimeout(260)
   const pops=()=>p.evaluate(()=>[...document.querySelectorAll('[role=dialog],[role=alertdialog],[role=menu],[role=listbox],[data-glass-popup]')].filter(e=>e.checkVisibility({opacityProperty:true,visibilityProperty:true})&&!e.closest('[data-stage]')).length)
   const b4=await pops()
   if(f.inp){ await act('focus+type '+f.n,async()=>{await p.mouse.click(c[0],c[1]);await p.keyboard.type('a')}); await act('erase',async()=>{await p.keyboard.press('Backspace')}) }
   else await act('click '+f.n,()=>p.mouse.click(c[0],c[1]))
   if(await pops()>b4){ 
     const inner=await p.evaluate(()=>{const o=[...document.querySelectorAll('[role=dialog],[role=alertdialog],[role=menu],[role=listbox],[data-glass-popup]')].filter(e=>e.checkVisibility()&&!e.closest('[data-stage]')).pop();const b=[...o.querySelectorAll('[role=option],[role^=menuitem],button')].filter(e=>e.checkVisibility()&&!e.disabled)[1];if(!b)return null;const r=b.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2,b.textContent.slice(0,20)]})
     if(inner){await p.mouse.move(inner[0],inner[1]);await p.waitForTimeout(200);await act('  inside: '+inner[2],()=>p.mouse.click(inner[0],inner[1]))}
     for(let k=0;k<3&&await pops()>b4;k++) await act('  Escape',()=>p.keyboard.press('Escape'),600)
   } else if(!f.inp){ c=await at(sel); if(c&&Date.now()-T0<86000) await act('click again '+f.n,()=>p.mouse.click(c[0],c[1])) }
   await p.mouse.move(2,2) }
 }catch(e){L.push('  ERR '+e.message.slice(0,200))} fs.appendFileSync(process.env.OUT,L.join('\n')+'\n'); await p?.context().close() }
 await Promise.all([0,1,2].map(async()=>{while(q.length&&Date.now()-T0<80000)await one(q.shift())})); if(q.length)console.log('LEFT',q.join(',')) }
