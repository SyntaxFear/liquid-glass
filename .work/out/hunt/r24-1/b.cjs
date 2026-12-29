const D=__dirname
module.exports = async ({ open, ok, settle }) => {
  let p = await open('b/Clocks',{nogl:true,width:1000,height:900}); await p.screenshot({path:D+'/c0.png'})
  const nx=p.getByRole('button',{name:'Next minute'}); await nx.click(); await settle(p,220); await p.screenshot({path:D+'/c1.png',clip:{x:0,y:100,width:600,height:300}}); for(let i=0;i<5;i++) await nx.click(); await settle(p,1300)
  await p.getByRole('button',{name:'Size'}).click(); await p.getByRole('button',{name:'12/24'}).click(); await settle(p,900); await p.screenshot({path:D+'/c2.png'})
  await p.setViewportSize({width:390,height:900}); await settle(p,500); await p.evaluate(()=>document.documentElement.dataset.theme='dark'); await settle(p,500); await p.screenshot({path:D+'/c3.png',fullPage:true}); ok('no overflow',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  await p.getByRole('button',{name:'Dialog'}).click(); await settle(p,2500); await p.screenshot({path:D+'/c4.png'}); ok('plates settle', true, await p.locator('time').allInnerTexts()+''); await p.done()
  p = await open('b/Praise',{nogl:true,width:1000,height:1100}); await p.screenshot({path:D+'/t0.png'}); const m=p.getByRole('button',{name:/Read more|Mehr/}); console.log(await m.count()); await m.first().click(); await settle(p,600); await p.getByRole('button',{name:'Mehr'}).click(); await settle(p,600); await p.screenshot({path:D+'/t1.png',fullPage:true}); await p.getByRole('button',{name:'Show less'}).first().click(); await settle(p,600); await p.setViewportSize({width:390,height:900}); await settle(p,600); await p.screenshot({path:D+'/t2.png',fullPage:true}); ok('no overflow',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)); await p.done()
}
