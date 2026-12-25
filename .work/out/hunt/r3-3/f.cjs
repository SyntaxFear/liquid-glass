const b=(p,n)=>p.getByRole('button',{name:n,exact:true})
module.exports = async ({ open, ok }) => {
  for (const d of ['glass-popover-basic','glass-select-basic','glass-dropdown-menu-basic','glass-menu-basic','glass-color-picker-basic','glass-emoji-picker-basic','glass-popconfirm-basic']) { try {
    const k = await open(d,{theme:'dark',nogl:true}); k.setDefaultTimeout(6000); await k.evaluate(()=>addEventListener('click',e=>console.log('CLICK '+(e.target.closest('button,[role]')?.textContent||e.target.tagName).slice(0,30)),true)); const said=[]; k.on('console',m=>/^CLICK/.test(m.text())&&said.push(m.text())); await k.locator('[data-stage] button').first().dblclick({delay:60}); await k.waitForTimeout(900)
    console.log(d, await k.evaluate(()=>[...document.querySelectorAll('[popover],[role=dialog],[role=menu],[role=listbox]')].filter(e=>e.checkVisibility()).map(e=>(e.dataset.slot||e.getAttribute('role'))+':'+(e.innerText||'').slice(0,24).replace(/\n/g,' '))), JSON.stringify(said)); await k.context().close() } catch(e) { console.log(d,'?',e.message.slice(0,80)) } }
  if (process.argv[2]!=='main') return
  const p = await open('nest',{theme:'dark',nogl:true,height:760})
  await b(p,'NestSheet').click(); await p.waitForTimeout(900); await b(p,'AskSheet').click(); await p.waitForTimeout(900); await p.evaluate(()=>{const c=[...document.querySelectorAll('button')].find(e=>e.textContent==='DiscardSheet'); setTimeout(()=>c.click(),30)}); await p.waitForTimeout(150); await p.screenshot({path:__dirname+'/f-before.png'})
}
