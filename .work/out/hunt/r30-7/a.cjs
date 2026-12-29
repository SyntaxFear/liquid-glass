const A=(process.env.ACT??',flush,submit,close,gone').split(','), F=(process.env.F??'Page,Popover,Dialog,Sheet').split(','), P=(process.env.P??'country,booking,tree').split(',')
module.exports = async ({ open, ok, settle }) => {
  for (const part of P) for (const f of F) for (const act of A) {
    if (f==='Page'&&act==='close') continue
    const p = await open(`a/Frame&part=${part}&f=${f}&act=${act}`, { nogl: true, wait: 400, timeout: 5000 }), k=`${part} ${f} ${act}`
    try {
      if (f!=='Page') { await p.getByRole('button',{name:'Open'}).click(); await settle(p,900) }
      if (part==='country') { await p.getByRole('combobox',{name:'Country'}).click(); await p.keyboard.type('fran'); await settle(p,200); await p.getByRole('option',{name:'France'}).click() }
      if (part==='booking') { await p.getByRole('option',{name:'9:30 AM'}).click() }
      if (part==='tree') { await p.getByText('Food',{exact:true}).click(); await settle(p,200); if (act===''||act==='flush') await p.getByRole('checkbox',{name:/Trains/}).click() }
      await settle(p,900)
      const s = await p.evaluate(()=>({log:window.log, dialogs:document.querySelectorAll('[role=dialog]').length, over:document.documentElement.scrollWidth-innerWidth, inert:document.querySelectorAll('[inert]').length, focus:document.activeElement===document.body?'BODY':(document.activeElement.getAttribute('aria-label')||document.activeElement.textContent||document.activeElement.tagName).slice(0,30)}))
      console.log(k, JSON.stringify(s))
    } catch(e) { ok(k,false,e.message.slice(0,300)) }
    await p.done()
  }
}
