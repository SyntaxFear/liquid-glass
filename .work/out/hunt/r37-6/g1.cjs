module.exports = async ({ open, ok, settle }) => {
  const dark=process.env.TH==='dark', phone=!!process.env.PH, tag=(phone?'p':'w')+(dark?'d':'l')
  const o={ theme:dark?'dark':'light', width:phone?390:1200, height:phone?844:900, touch:phone, timeout:40000 }
  const shot=(p,n)=>p.screenshot({path:`${__dirname}/g-${n}-${tag}.png`})
  const which=(process.env.S||'home,spend').split(',')
  if(which.includes('home')){ const p=await open('app/AtHome',o); await p.evaluate(()=>{window.pay('€42.10')}); await settle(p,1200); await p.evaluate(()=>window.ring()); await settle(p,2200); await shot(p,'ring'); await p.getByRole('button',{name:'Answer'}).click(); await settle(p,2500); await shot(p,'two');
    await p.getByRole('button',{name:/Account/}).click(); await settle(p,1800); await shot(p,'user'); await p.keyboard.press('Escape'); await settle(p,1200); await p.getByRole('button',{name:'Add a card'}).click(); await settle(p,1500); const d=p.getByRole('dialog').last(); await p.getByPlaceholder('1234 1234 1234 1234').fill('4242424242424242'); await p.getByPlaceholder('MM / YY').fill('0124'); await d.getByRole('button',{name:'Add',exact:true}).click(); await settle(p,1500); await shot(p,'card'); await p.done() }
  if(which.includes('spend')){ const p=await open('app/AtSpend',o); await p.getByRole('button',{name:/^Month/}).click(); await settle(p,1800); await shot(p,'month'); await p.keyboard.press('Escape'); await settle(p,1000); const b=await p.getByRole('slider',{name:/Spent this month/}).boundingBox(); if(phone) await p.touchscreen.tap(b.x+100,b.y+100); else await p.mouse.move(b.x+b.width*.66,b.y+100,{steps:3}); await settle(p,1800); await shot(p,'tm'); await p.done() }
  if(which.includes('docs')){ const p=await open('app/AtDocs',o); await settle(p,2500); await p.getByRole('button',{name:'Share'}).click(); await settle(p,2000); await shot(p,'share'); await p.done() }
}
