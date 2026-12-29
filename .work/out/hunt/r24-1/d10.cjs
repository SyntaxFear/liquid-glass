const D=__dirname
module.exports = async ({ open, ok }) => {
  let p = await open('glass-pricing-table-glass',{theme:'dark'}); await p.getByRole('button').first().click(); await p.waitForTimeout(900); await p.screenshot({path:D+'/a.png'}); await p.context().close()
  p = await open('glass-pricing-table-basic',{nogl:true}); await p.getByText(/^Yearly/).first().focus().catch(()=>{}); await p.keyboard.press('Tab'); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(900); await p.screenshot({path:D+'/b.png'}); await p.getByRole('button',{name:/Choose Team/}).click(); await p.waitForTimeout(500); await p.screenshot({path:D+'/c.png'}); await p.waitForTimeout(2500); await p.screenshot({path:D+'/d.png'}); await p.context().close()
  p = await open('glass-world-clock-meeting',{phone:true}).catch(()=>null); if(p){ await p.screenshot({path:D+'/e.png'}); await p.context().close() }
  const n=require('fs').readdirSync('/home/user/liquid-glass/src/docs/demos').filter(f=>/world-clock/.test(f)); console.log(n.join())
  p = await open('glass-world-clock-basic',{phone:true,nogl:true}); await p.getByRole('button',{name:/More/}).first().tap(); await p.waitForTimeout(600); await p.screenshot({path:D+'/f.png'}); await p.getByRole('menuitem').first().tap(); await p.waitForTimeout(800); for(let i=0;i<3;i++){await p.getByRole('button',{name:/More/}).first().tap(); await p.waitForTimeout(500); await p.getByRole('menuitem').first().tap(); await p.waitForTimeout(600)} await p.screenshot({path:D+'/g.png'}); await p.context().close()
}
