const D=__dirname
module.exports = async ({ open, ok }) => {
  let p = await open('glass-stopwatch-basic',{theme:'dark'}); await p.screenshot({path:D+'/a.png'}); await p.getByRole('button',{name:'Start'}).click(); for(let i=0;i<4;i++) await p.getByRole('button',{name:'Lap',exact:true}).click(); await p.waitForTimeout(900); await p.screenshot({path:D+'/b.png'}); await p.context().close()
  p = await open('glass-stopwatch-plain',{phone:true,nogl:true}); await p.getByRole('button',{name:'Start'}).tap(); await p.waitForTimeout(2300); await p.getByRole('button',{name:'Stop'}).tap(); await p.waitForTimeout(700); await p.screenshot({path:D+'/c.png'}); await p.getByRole('button',{name:'Reset'}).focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(900); await p.screenshot({path:D+'/d.png'}); console.log(await p.evaluate(()=>document.activeElement.innerText)); await p.context().close()
  p = await open('glass-ticket-glass',{}); await p.screenshot({path:D+'/e.png'}); await p.context().close()
  p = await open('glass-ticket-status',{phone:true,nogl:true,theme:'dark'}); const t=p.getByRole('button',{name:/Read at/}); await t.tap(); await p.waitForTimeout(700); await p.screenshot({path:D+'/f.png'}); await t.tap(); await t.tap(); await t.tap(); await p.waitForTimeout(1000); await p.screenshot({path:D+'/g.png'}); await p.context().close()
  p = await open('glass-ticket-basic',{nogl:true}); await p.emulateMedia({media:'print'}); await p.waitForTimeout(300); await p.screenshot({path:D+'/h.png'}); await p.context().close()
}
