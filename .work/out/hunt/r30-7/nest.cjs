// one level deeper, Escape one at a time, focus back. nogl.
module.exports = async ({ open, ok, settle }) => {
  const W=(process.env.W??'dock,controls,hot,scan').split(',')
  for (const f of process.env.FR.split(',')) for (const part of W) {
    const p = await open(`nest/Frame&part=${part}&f=${f}`, { nogl: true, wait: 400, timeout: 6000, height: 950 }), k=`${part} ${f}`
    const see=()=>p.evaluate(()=>{const e=document.activeElement;return {f:e===document.body?'BODY':(e.getAttribute('aria-label')||e.innerText||e.name||e.tagName).replace(/\s+/g,' ').slice(0,30),d:[...document.querySelectorAll('[role=dialog],[role=menu],[role=listbox]')].filter(x=>x.checkVisibility()).map(x=>x.getAttribute('role')[0]).join('')}})
    const esc=async(want,n)=>{await p.keyboard.press('Escape'); await settle(p,800); const s=await see(); ok(`${k}: Escape after ${n}`,want.test(s.f),JSON.stringify(s))}
    const btn=(n)=>p.getByRole('button',{name:n})
    try {
      if (f!=='Page') { await p.getByRole('button',{name:'Open',exact:true}).click(); await settle(p,900) }
      const base=(await see()).d
      const step=async(b,n,want)=>{await b.click(); await settle(p,800); const s=await see(); ok(`${k}: ${n} opens`,s.d.length===base.length+1,JSON.stringify(s)); await esc(want,n); const z=await see(); ok(`${k}: below still there`,z.d===base,JSON.stringify(z))}
      if (part==='dock') { await step(btn(/Notes/),'menu',/Notes/); await step(btn(/Maps/),'dialog',/Maps/); await btn(/Music/).click({button:'right'}); await settle(p,700); let s=await see(); ok(k+': context menu',/m/.test(s.d),JSON.stringify(s)); await p.keyboard.press('Escape'); await settle(p,700); s=await see(); ok(k+': context shut',s.d===base,JSON.stringify(s)); await btn(/Notes/).focus(); await p.keyboard.press('ArrowRight'); s=await see(); ok(k+': arrows go on',/Maps/.test(s.f),JSON.stringify(s)); await p.keyboard.press('Enter'); await settle(p,800); s=await see(); ok(k+': Enter opens dialog',s.d.length===base.length+1,JSON.stringify(s)); await esc(/Maps/,'dialog by key'); await btn(/Mail/).click(); await settle(p,300); ok(k+': told once',(await p.evaluate(()=>log.filter(l=>l.name==='mail').length))===1) }
      if (part==='controls') { await step(btn(/Room/),'menu',/Room/); await step(btn(/Timer/),'dialog',/Timer/); await step(btn('Pop'),'popover',/Pop/); await btn(/Wi-Fi/).click(); await btn(/Sun/).click(); await settle(p,200); ok(k+': told once each',(await p.evaluate(()=>log.filter(l=>l.name==='wifi'||l.name==='press').length))===2) }
      if (part==='hot') { const sail=btn('Sail').first(); await p.getByRole('button',{name:'Sail',exact:true}).click(); await settle(p,800); const b=(await see()).d; ok(k+': card',b.length===base.length+1,b)
        for (const [n,w] of [['Dialog Sail',/Dialog Sail/],['Menu Sail',/Menu Sail/],['Pop Sail',/Pop Sail/]]) { await btn(n).click(); await settle(p,800); let s=await see(); ok(`${k}: ${n} opens`,s.d.length===b.length+1,JSON.stringify(s)); await esc(w,n); s=await see(); ok(k+': card still there',s.d===b,JSON.stringify(s)) }
        const c=p.getByRole('combobox',{name:'Colour'}).or(btn(/Colour/)).first(); await c.click(); await settle(p,500); await p.getByRole('option',{name:'Red'}).click(); await settle(p,600); let s=await see(); ok(k+': select chosen, card there',s.d===b,JSON.stringify(s)); await esc(/Sail/,'card'); s=await see(); ok(k+': card shut, frame there',s.d===base,JSON.stringify(s))
        await p.getByRole('button',{name:/Hull/}).click(); await settle(p,600); await p.getByRole('button',{name:/Next room/}).click(); await settle(p,600); s=await see(); ok(k+': point with onClick, told once and the card shut',s.d===base&&(await p.evaluate(()=>log.filter(l=>l.name==='next').length))===1,JSON.stringify(s)) }
      if (part==='scan') { await btn('Start the camera').click(); await settle(p,2600); const l=await p.evaluate(()=>log.map(x=>x.name+x.v).join()); ok(k+': read, told',/scanSN-1/.test(l),l+JSON.stringify(await see())); if(f!=='Page') {await p.keyboard.press('Escape'); await settle(p,900); const s=await see(); ok(k+': frame shut, focus back',s.d===''&&s.f==='Open',JSON.stringify(s)+await p.evaluate(()=>log.map(x=>x.name+x.v).join()))} }
    } catch(e) { ok(k,false,e.message.slice(0,300)) }
    await p.done()
  }
}
