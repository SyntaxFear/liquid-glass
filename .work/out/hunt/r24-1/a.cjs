const D=__dirname
module.exports = async ({ open, ok, settle }) => {
  let p = await open('a/Plans',{nogl:true,width:1000}); await p.screenshot({path:D+'/pl0.png'})
  await p.getByRole('button',{name:'Upgrade'}).click(); await settle(p,1300); await p.screenshot({path:D+'/pl1.png'})
  for(let i=0;i<3;i++) await p.getByRole('button',{name:'Delete first'}).click(); await settle(p,1500); await p.screenshot({path:D+'/pl2.png'}); await p.evaluate(()=>document.documentElement.dataset.theme='dark'); await p.setViewportSize({width:390,height:760}); await settle(p,500); await p.screenshot({path:D+'/pl3.png'}); await p.done()
  p = await open('a/Site',{nogl:true,width:390,touch:true}); 
  await p.getByRole('button',{name:'Toast'}).tap(); await settle(p,600); await p.screenshot({path:D+'/si0.png'})
  await p.getByRole('button',{name:'Dialog'}).tap(); await settle(p,600); await p.screenshot({path:D+'/si1.png'}); await p.keyboard.press('Escape'); await settle(p,500)
  await p.getByRole('button',{name:'Accept all'}).tap(); await settle(p,700); await p.screenshot({path:D+'/si2.png'}); ok('kept',/true/.test(await p.locator('[data-choice]').innerText()))
  await p.getByRole('button',{name:'Dialog'}).tap(); await settle(p,600); await p.getByRole('button',{name:'Cookies here'}).tap(); await settle(p,700); await p.screenshot({path:D+'/si3.png'})
  let r = await p.getByRole('switch').last().tap({timeout:2500}).then(()=>'ok',e=>e.message.slice(0,900)); console.log('switch over dialog',r); await settle(p,300); await p.screenshot({path:D+'/si4.png'})
  await p.keyboard.press('Escape'); await settle(p,500); await p.screenshot({path:D+'/si5.png'}); await p.keyboard.press('Escape'); await settle(p,500); await p.screenshot({path:D+'/si6.png'}); 
  console.log(await p.evaluate(()=>JSON.stringify(window.said)), await p.locator('[data-choice]').innerText()); await p.done()
  p = await open('a/OnServer',{nogl:true}); await settle(p,400); ok('asks',await p.getByRole('dialog').count()===1); await p.getByRole('button',{name:'Choose'}).click(); await settle(p,500); await p.getByRole('switch').last().click(); await p.getByRole('button',{name:'Save choice'}).click(); await settle(p,60); await p.screenshot({path:D+'/os0.png'}); await p.getByRole('button',{name:'Save choice'}).click({timeout:300}).catch(()=>{}); await settle(p,900); ok('gone',await p.getByRole('dialog').count()===0); console.log(await p.evaluate(()=>JSON.stringify(window.said))); await p.done()
}
