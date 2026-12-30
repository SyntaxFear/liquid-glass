module.exports=async({open,ok,settle,K,V})=>{
 const phone=V==='phone',p=await open('s/Clinic',{width:phone?390:1280,height:phone?844:900,touch:phone,theme:process.env.TH||'light',wait:100,nogl:!!process.env.NOGL}); if(!process.env.NOGL)await K.count(p)
 const hit=(l)=>phone?l.tap():l.click()
 await settle(p,2500); await K.rest(p,'clinic start',ok)
 await hit(p.getByRole('tab',{name:'Bergen'}).or(p.getByRole('radio',{name:'Bergen'})).first()); await settle(p,1500)
 ok('zone goes along',(await p.getByRole('combobox').inputValue()).includes('Oslo'),await p.getByRole('combobox').inputValue())
 await hit(p.getByRole('gridcell',{name:/October 19/}).first()); await settle(p,500)
 await hit(p.getByRole('option',{name:/9:30/}).first()); await settle(p,600)
 console.log('slot',await p.evaluate(()=>st.slot))
 await hit(p.getByRole('button',{name:'Book',exact:true})); await settle(p,2500)
 console.log(await p.evaluate(()=>JSON.stringify([st.booked,st.slot,st.news.length])), (await p.getByRole('button',{name:/Notifications/}).getAttribute('aria-label')))
 // the bell
 await hit(p.getByRole('button',{name:/Notifications/})); await settle(p,1500); await p.screenshot({path:__dirname+'/bell-'+V+'.png'}); await p.keyboard.press('Escape'); await settle(p,1200)
 ok('read after',await p.evaluate(()=>st.news.every(n=>n.read)))
 // zone
 const c=p.getByRole('combobox'); await hit(c); await settle(p,900); await c.fill('tbil'); await settle(p,600); await p.screenshot({path:__dirname+'/zone-'+V+'.png'}); await hit(p.getByRole('option').first()); await settle(p,900); ok('Tbilisi',await p.evaluate(()=>st.zone)==='Asia/Tbilisi',await p.evaluate(()=>st.zone)+' '+await c.inputValue())
 // book another, cancel the first
 await hit(p.getByRole('gridcell',{name:/October 22/}).first()); await settle(p,500)
 await hit(p.getByRole('option',{name:/11:00/}).first()); await settle(p,500)
 await hit(p.getByRole('button',{name:/^Cancel/}).first()); await settle(p,900)
 console.log(await p.evaluate(()=>JSON.stringify(st)),'wide',await K.wide(p))
 await K.rest(p,'clinic end',ok); await K.same(p,'clinic-'+V,ok); await p.done()}
