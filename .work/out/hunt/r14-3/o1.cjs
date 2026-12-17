// While a surface is open: its component is changed (disabled, size, surface, options), theme and language; the list seen, words legible, closes with Escape, page usable, opens again.
module.exports=async({open,ok})=>{ const GL=!!process.env.GL; const ids=process.env.IDS.split(','); const ch=JSON.parse(process.env.CH||'[{"disabled":true},{"size":"sm"},{"surface":"liquid"},{"theme":"dark"},{"lang":"de"}]')
 for(const id of ids){ const p=await open('Pop',{nogl:!GL,width:1000,height:800,wait:300}); let k=0
  for(const c of ch){ await p.evaluate(([id,k])=>window.set({id:null}),[id,k]); await p.waitForTimeout(250); await p.evaluate(([id])=>{document.documentElement.dataset.theme='light';document.documentElement.lang='en';window.set({id,p:{},c:{}})},[id]); await p.waitForTimeout(500)
   const isOpen=()=>p.evaluate(()=>[...document.querySelectorAll('[data-open]')].filter(e=>e.getBoundingClientRect().width>20&&getComputedStyle(e).visibility!=='hidden').length)
   if(!(await isOpen())){ await p.locator('.place-items-center :is(button,input,a,[role=combobox])').first().click({timeout:3000}).catch((e)=>console.log(id,'no click')) } await p.waitForTimeout(1000); const was=await isOpen()
   await p.evaluate((c)=>{ if(c.theme)document.documentElement.dataset.theme=c.theme; else if(c.lang)document.documentElement.lang=c.lang; else { const m={...c}; for(const k in m)if(m[k]==='O2')m[k]=window.O2; window.set({p:m}) } },c); await p.waitForTimeout(1000)
   const now=await isOpen(); if(process.env.PIC)await p.screenshot({path:`${__dirname}/o-${id}-${k}.png`,clip:{x:150,y:0,width:700,height:760}}); k++
   const act=await p.evaluate(()=>{const a=document.activeElement;return a.tagName+(a.dataset.slot||a.getAttribute('role')||'')})
   await p.keyboard.press('Escape'); await p.waitForTimeout(800); const shut=await isOpen()
   const hit=await p.evaluate(()=>document.elementFromPoint(20,10)?.id), foc=await p.evaluate(()=>{const a=document.activeElement;return a.tagName+(a.dataset.slot||'')})
   console.log(id,JSON.stringify(c).slice(0,60),'| open',was,'->',now,act,'| after Escape',shut,foc,hit==='before'?'':'PAGE COVERED '+hit)
  } await p.context().close() } }
