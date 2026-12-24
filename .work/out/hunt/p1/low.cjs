// A window 340 px high: is every row in reach by the wheel and by the arrow keys, inside the window, with the kit's bar?
module.exports = async ({ open, ok }) => {
  const list=(process.env.L).split(',')
  const one=async(x)=>{ const [d,sel,how]=x.split('@'); let p
    try{ p=await open(d,{nogl:true,width:+process.env.W||700,height:+process.env.H||340})
      const t=sel?p.locator(sel).first():p.locator('[data-stage] [aria-haspopup=menu],[data-stage] [aria-haspopup]').first()
      if(process.env.AT) await t.evaluate((e,at)=>e.scrollIntoView({block:at}),process.env.AT); else await t.evaluate(e=>e.scrollIntoView({block:'center'}))
      if(how==='right') await t.click({button:'right'}); else if(how==='hover') await t.hover(); else await t.click()
      await p.waitForTimeout(900)
      const state=()=>p.evaluate(()=>{const e=[...document.querySelectorAll('[data-glass-popup]')].filter(e=>e.getBoundingClientRect().height>5&&e.checkVisibility()).at(-1); if(!e)return null; const b=e.getBoundingClientRect(), s=[e,...e.querySelectorAll('*')].find(k=>/auto|scroll/.test(getComputedStyle(k).overflowY)&&k.scrollHeight-k.clientHeight>1); const v=s?s.getBoundingClientRect():b
        const rows=[...e.querySelectorAll('[role^=menuitem],[role=option],button,input,[role=slider],h2')].filter(r=>r.getBoundingClientRect().height>3&&!r.closest('[aria-hidden=true]')).map(r=>{const q=r.getBoundingClientRect();return q.top>=Math.max(v.top,0)-1&&q.bottom<=Math.min(v.bottom,innerHeight)+1})
        return {side:e.dataset.side,t:Math.round(b.top),b:Math.round(b.bottom),l:Math.round(b.left),r:Math.round(b.right),scroll:s?s.clientHeight+'/'+s.scrollHeight:'-',top:s?s.scrollTop:0,rows,bar:!!e.querySelector('[data-glass-scroll-bar][data-visible]')}})
      const a=await state(); if(!a){ok(x+' opened',false);return}
      let seen=a.rows.slice(), bar=a.bar
      if(a.scroll!=='-'){ await p.mouse.move((a.l+a.r)/2,(a.t+a.b)/2); for(let i=0;i<14;i++){await p.mouse.wheel(0,40);await p.waitForTimeout(90);const s=await state();s.rows.forEach((v,i)=>seen[i]||=v);bar||=s.bar} }
      ok(`${d} ${how||''} ${a.side} ${a.t}..${a.b} x${a.l}..${a.r} scroll ${a.scroll}`, a.t>=0&&a.b<=(+process.env.H||340)&&a.l>=0&&a.r<=(+process.env.W||700)&&seen.every(Boolean)&&(a.scroll==='-'||bar), `rows ${seen.filter(Boolean).length}/${seen.length} bar ${bar}`)
      if(process.env.PIC) await p.screenshot({path:`${__dirname}/low-${d}.png`})
      // keys
      if(!process.env.NOKEYS){ let bad=0,n=0; for(let i=0;i<a.rows.length+1;i++){ await p.keyboard.press('ArrowDown'); await p.waitForTimeout(60); const r=await p.evaluate(()=>{const e=[...document.querySelectorAll('[data-glass-popup] [data-highlighted]')].at(-1);if(!e)return null;const q=e.getBoundingClientRect(),l=e.closest('[data-glass-popup]').getBoundingClientRect();return q.top>=l.top&&q.bottom<=l.bottom&&q.top>=0&&q.bottom<=innerHeight}); if(r===null)continue;n++; if(!r)bad++ } ok(`   keys ${d}`,!bad&&n>0,`${n} steps, ${bad} out of sight`) }
    }catch(e){ok('ran '+x,false,e.message.slice(0,200).replace(/\n/g,' '))}finally{await p?.context().close()} }
  for(let i=0;i<list.length;i+=5) await Promise.all(list.slice(i,i+5).map(one))
}
