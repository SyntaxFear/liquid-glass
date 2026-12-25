module.exports=async({open})=>{
 const {left}=require(__dirname+'/u.cjs')
 for(const q of ['','&vt=1']){const p=await open('App'+q,{nogl:true,theme:'dark',width:1280,height:1000});p.setDefaultTimeout(5000);const w=(n)=>p.waitForTimeout(n);const k=p.keyboard
 const t=async(n,f)=>{try{await f()}catch(e){console.log('  STEP',n,e.message.split('\n').slice(0,3).join(' ')+(/[^\n]*intercepts.*/.exec(e.message)?.[0]??''))}}
 const L=async(n)=>{const j=JSON.parse(await left(p));console.log(q,n,j.h1,j.at,'seen',j.seen.join()||'-','inert',j.inert.length,j.of,'focus',j.focus)}
 await p.evaluate(()=>go('/list'));await w(1400);await L('list')
 // a field, tabs and a select whose value is in the address, which TanStack gives back only once the loader has ended
 for(const l of ['native','find'])await t(l,async()=>{const i=p.getByLabel(l,{exact:true});await i.click();await k.type('quick fox',{delay:90});await w(1800);console.log(l,JSON.stringify(await i.inputValue()),'address',await p.evaluate(()=>location.hash),'loads',await p.evaluate(()=>loads));await i.fill('');await w(1500)})
 await t('tabs',async()=>{await p.getByRole('radio',{name:'Done'}).click();await w(150);const a=await p.getByRole('radio',{name:'Done'}).isChecked().catch(()=>0);await w(1000);console.log('tabs at once',a,'then',await p.getByRole('radio',{name:'Done'}).isChecked());await p.getByRole('radio',{name:'Open'}).click();await w(60);await p.getByRole('radio',{name:'All'}).click();await w(1500);console.log('two quick',await p.evaluate(()=>search.tab),await p.getByRole('radio',{name:'All'}).isChecked())})
 await t('select',async()=>{await p.getByRole('combobox',{name:'Kind'}).click();await w(900);await p.locator('[data-glass-popup] [role=option]:visible',{hasText:'Open'}).click();await w(1300);console.log('select',await p.evaluate(()=>search.kind),await p.getByRole('combobox',{name:'Kind'}).innerText())})
 await t('page',async()=>{await p.locator('main nav a',{hasText:'3'}).first().click();await w(1300);console.log('page',await p.evaluate(()=>search.page),await p.locator('main nav [aria-current=page]').innerText())})
 // dialog and sheet that are routes
 await t('routes',async()=>{await p.locator('main li a').nth(1).click();await w(1500);await L('row');await p.getByRole('link',{name:'Edit it'}).click();await w(1200);await L('edit');await k.press('Escape');await w(1200);await L('esc');await p.goForward();await w(1200);await L('fwd');await p.goBack();await w(30);await p.goBack();await w(1500);await L('back twice');await p.locator('main li a').nth(1).click();await w(150);await p.goBack();await w(1500);await L('back while it loads');await p.evaluate(()=>{location.hash='#/list/x/edit'});await w(2200);await L('straight to edit');await p.evaluate(()=>go('/'));await w(1500);await L('home');await p.getByRole('link',{name:'nav /list'}).click();await w(900);await L('list by a press')})
 // reload on the deep address
 await t('deep',async()=>{await p.evaluate(()=>{location.hash='#/list/x/edit'});await w(200);await p.reload();await w(2500);await L('loaded deep');await k.press('Escape');await w(1200);await L(' esc')})
 await p.context().close()}
}
