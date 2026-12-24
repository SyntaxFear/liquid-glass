module.exports=async({open,ok})=>{
 {const p=await open('acc',{theme:'dark',nogl:true,width:800,height:800});p.setDefaultTimeout(5000)
 const v=()=>p.locator('[data-inside=acca]').evaluate(e=>e.checkVisibility({opacityProperty:true})&&e.getBoundingClientRect().height>50&&!e.closest('[inert],[hidden]')).catch(()=>false)
 try{await p.getByRole('button',{name:/Item a/}).first().click();await p.waitForTimeout(800);console.log('acc open',await v());await p.locator('[data-inside=acca]').getByPlaceholder('Town').click();await p.waitForTimeout(600);await p.screenshot({path:'k-acc1.png'});await p.keyboard.press('Escape');await p.waitForTimeout(900);await p.screenshot({path:'k-acc2.png'});console.log('acc after Esc in combobox: still open',await p.getByRole('button',{name:/Item a/}).first().getAttribute('aria-expanded'),await v())}catch(e){console.log(e.message.slice(0,300))}
 await p.context().close()}
 const p=await open('over',{theme:'dark',nogl:true,phone:true});p.setDefaultTimeout(5000)
 const tap=(l)=>l.tap()
 const vis=s=>p.locator(s).isVisible().catch(()=>false)
 for(const n of ['Dialog','Sheet','Popover','Window']){const w=`[data-inside=${n.toLowerCase()}]`
  await tap(p.getByRole('button',{name:n,exact:true}).first());await p.waitForTimeout(900);await p.screenshot({path:`k-${n}-0.png`})
  await tap(p.locator(w).locator('button[aria-haspopup=listbox],[role=combobox]').first());await p.waitForTimeout(700);await p.screenshot({path:`k-${n}-1select.png`})
  await tap(p.getByRole('option',{name:'Mestia'}).first()).catch(e=>console.log('opt',e.message.slice(0,150)));await p.waitForTimeout(600);console.log(n,'after choosing, stays',await vis(w),await p.locator(w).locator('button').first().textContent())
  await tap(p.locator(w).getByRole('button',{name:'Ask'}));await p.waitForTimeout(700);await p.screenshot({path:`k-${n}-2ask.png`});await tap(p.getByRole('button',{name:'Keep'}));await p.waitForTimeout(500);console.log('  after Keep stays',await vis(w))
  await tap(p.locator(w).getByRole('button',{name:'tip'}));await p.waitForTimeout(500);await tap(p.locator(w).getByRole('button',{name:'Say'}));await p.waitForTimeout(900);await p.screenshot({path:`k-${n}-3toast.png`})
  await p.locator('[data-slot=toast-close]').first().tap().catch(e=>console.log('toast x',e.message.slice(0,150)));await p.waitForTimeout(500);console.log('  after toast x stays',await vis(w))
  if(n==='Window')break
  await p.touchscreen.tap(8,8);await p.waitForTimeout(700);console.log('  outside tap closes',!await vis(w)); if(await vis(w)){await p.keyboard.press('Escape');await p.waitForTimeout(600)}
 }}
