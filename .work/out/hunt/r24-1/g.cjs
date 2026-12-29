const D=__dirname
module.exports = async ({ open, ok, settle }) => {
  const said=async(p)=>p.evaluate(()=>{const s=JSON.stringify(window.said);window.said=[];return s}); let p
  p = await open('g/Words',{nogl:true,width:960,height:900}); await p.screenshot({path:D+'/w.png'}); await p.done()
  p = await open('g/Doctor',{nogl:true,width:900,height:800}); await p.getByRole('button',{name:'Book'}).click(); await settle(p,900); await p.screenshot({path:D+'/k0.png'})
  const t=(x)=>p.locator(`[data-slot-time="${x}"]`)
  await t('2027-01-12T09:00').click(); await t('2027-01-12T14:30').click(); await settle(p,900); await p.screenshot({path:D+'/k1.png'}); console.log(await said(p), await p.locator('[data-s]').innerText())
  const nx=p.getByRole('dialog').getByRole('button',{name:'Next'}); await nx.click(); await settle(p,80); await p.screenshot({path:D+'/k2.png'}); await settle(p,900); await p.screenshot({path:D+'/k3.png'}); await nx.click(); await settle(p,900); await p.screenshot({path:D+'/k4.png'}); await p.getByRole('dialog').getByRole('button',{name:'Previous'}).click(); await settle(p,600); await p.getByRole('gridcell',{name:/3\. Februar/}).first().click({timeout:3000}).catch(e=>console.log(e.message.slice(0,300))); await settle(p,600); await p.screenshot({path:D+'/k5.png'}); await p.getByRole('button',{name:'Buchen'}).click(); await settle(p,900); await p.screenshot({path:D+'/k6.png'}); console.log(await said(p)); await p.getByRole('button',{name:'Buchen'}).click(); await settle(p,600); await p.screenshot({path:D+'/k7.png'});console.log(await said(p)); await p.setViewportSize({width:390,height:800}); await settle(p,700); await p.screenshot({path:D+'/k8.png'}); await p.done()
}
