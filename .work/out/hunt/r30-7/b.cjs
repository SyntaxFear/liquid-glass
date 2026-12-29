const A=(process.env.ACT??',submit,close,gone').split(','), F=(process.env.F??'Page,Dialog').split(','), P=process.env.P.split(',')
const DO={
 masked:async(p,t)=>{await p.getByLabel('Gift code').click(); await p.keyboard.type('2580',{delay:20})}, maskedown:async(p,t)=>{await p.getByLabel('Gift code').click(); await p.keyboard.type('2580',{delay:20})},
 font:async(p,t)=>{await p.getByRole('combobox',{name:'Font'}).click(); await t(300); await p.getByRole('option',{name:'Verdana'}).click()},
 calc:async(p,t)=>{for(const n of ['2','Plus','3','Equals']) await p.getByRole('button',{name:n,exact:true}).click()},
 viewer:async(p,t)=>{const s=p.getByRole('slider',{name:'Turn'}); await s.focus(); await p.keyboard.press('ArrowRight')},
 controls:async(p,t)=>{const b=await p.getByRole('slider',{name:'Light'}).evaluate(e=>{const r=e.closest('[data-orientation]').getBoundingClientRect();return{x:r.x,y:r.y,w:r.width,h:r.height}}); await p.mouse.click(b.x+b.w/2,b.y+b.h*0.3)},
 dock:async(p,t)=>{await p.getByRole('button',{name:/Mail/}).click()},
 hot:async(p,t)=>{await p.getByRole('button',{name:'Sail',exact:true}).click(); await t(600); await p.getByRole('combobox',{name:'Colour'}).or(p.getByRole('button',{name:/Colour/})).first().click(); await t(500); await p.getByRole('option',{name:'Red'}).click()},
 weather:async()=>{}, scan:async(p,t)=>{await p.getByRole('button',{name:'Start the camera'}).click(); await t(2500)}
}
module.exports = async ({ open, ok, settle }) => {
  for (const part of P) for (const f of F) for (const act of A) {
    if (f==='Page'&&act==='close') continue
    const p = await open(`b/Frame&part=${part}&f=${f}&act=${act}`, { nogl: true, wait: 400, timeout: 5000, height: 900 }), k=`${part} ${f} ${act}`
    try {
      if (f!=='Page') { await p.getByRole('button',{name:'Open',exact:true}).click(); await settle(p,900) }
      await DO[part](p,(ms)=>settle(p,ms)); await settle(p,900)
      const s = await p.evaluate(()=>({log:window.log, dialogs:document.querySelectorAll('[role=dialog]').length, over:document.documentElement.scrollWidth-innerWidth, inert:document.querySelectorAll('[inert]').length, err:[...document.querySelectorAll('[role=alert],[data-slot=field-error]')].map(e=>e.textContent).join('|'), focus:document.activeElement===document.body?'BODY':(document.activeElement.getAttribute('aria-label')||document.activeElement.textContent||document.activeElement.tagName).slice(0,30)}))
      console.log(k, JSON.stringify(s))
    } catch(e) { ok(k,false,e.message.slice(0,300)) }
    await p.done()
  }
}
