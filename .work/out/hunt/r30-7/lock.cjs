const L='[data-glass-lock]'
module.exports = async ({ open, ok, settle }) => {
  for (const code of ['', '&code=1']) for (const o of ['none','Dialog Page','Menu Page','Pop Page','Fruit','Sheet','Tip']) {
    const p=await open('lock/Idle'+code,{nogl:true,wait:400,timeout:4000}), k=`${o}${code}: `
    const top=()=>p.evaluate((L)=>{const l=document.querySelector(L); if(!l) return 'no lock'; const out=[]; for(const [x,y] of [[500,300],[60,90],[300,150],[900,700],[500,700],[60,150],[500,420]]){const e=document.elementFromPoint(x,y); out.push(l.contains(e)?1:(e?.textContent||e?.tagName||'').slice(0,20))} return out.every(x=>x===1)?'covers':JSON.stringify(out)},L)
    const who=()=>p.evaluate(()=>{const e=document.activeElement;return e===document.body?'BODY':(e.getAttribute('aria-label')||e.labels?.[0]?.textContent||e.textContent).slice(0,24)+(e.closest('[data-glass-lock]')?' (lock)':'')})
    try {
      if(o==='Tip') { await p.getByRole('button',{name:o}).hover(); await settle(p,900) } else if (o!=='none') { await p.getByRole('button',{name:o,exact:true}).or(p.getByRole('combobox',{name:o})).first().click(); await settle(p,700) }
      const f0=await who(); await p.evaluate(()=>window.lock()); await settle(p,700)
      const c=await top(); ok(k+'the lock covers all',c==='covers',c); const f1=await who(); ok(k+'focus in the lock',/lock/.test(f1),f0+' > '+f1)
      let out=[]; for(let i=0;i<5;i++){await p.keyboard.press('Tab'); const x=await who(); if(!/lock|BODY/.test(x)) out.push(x)} ok(k+'Tab stays in it',!out.length,out.join())
      await p.keyboard.press('Escape'); await settle(p,400); ok(k+'Escape opens nothing',(await top())==='covers',await top())
      await p.getByRole('button',{name:'SOS'}).click(); await settle(p,700); const d=await p.getByRole('dialog',{name:'Call for help'}).isVisible(); ok(k+'dialog over the lock',d); await p.getByLabel('Number').click(); await p.keyboard.type('112'); ok(k+'typed',(await p.getByLabel('Number').inputValue())==='112'); await p.keyboard.press('Escape'); await settle(p,600); ok(k+'only the dialog shut, focus back',(await top())==='covers'&&/SOS/.test(await who()),await who())
      await p.getByRole('button',{name:'Reply'}).click(); await settle(p,600); await p.getByLabel('Words').click(); await p.keyboard.type('hi'); await p.keyboard.press('Escape'); await settle(p,500); ok(k+'only the popover shut',(await top())==='covers'&&/Reply/.test(await who()),await who())
      await p.getByRole('slider').focus(); await p.keyboard.press('End'); await settle(p,1000); if(code){await p.keyboard.type('2468'); await settle(p,900)}
      ok(k+'open again',(await p.locator(L).count())===0); const f2=await who(); ok(k+'focus back where it was',o==='Tip'||f2===f0,f0+' > '+f2)
      const there=await p.evaluate(()=>({dialogs:[...document.querySelectorAll('[role=dialog],[role=menu],[role=listbox]')].filter(e=>e.checkVisibility()).map(e=>e.getAttribute('aria-label')||e.textContent.slice(0,20)),inert:[...document.querySelectorAll('[inert]')].length,scroll:getComputedStyle(document.documentElement).overflow+getComputedStyle(document.body).overflow})); console.log('   ',k,JSON.stringify(there))
      const log=await p.evaluate(()=>window.log.filter(x=>x.name==='locked')); ok(k+'told once',log.length===1,JSON.stringify(log))
    } catch(e){ok(k+'ran',false,e.message.slice(0,300))}
    await p.done()
  }
}
