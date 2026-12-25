// Work that ends after the page has gone: errors, wakes on the next page, focus stolen
const {left}=require(__dirname+'/u.cjs')
module.exports=async({open})=>{
 for(const bad of ['','&bad=1']){
  console.log('####',bad||'good')
  const p=await open('App'+bad,{nogl:true,theme:'dark',width:1280,height:1200});p.setDefaultTimeout(4000);const w=(n)=>p.waitForTimeout(n)
  const t=async(n,f)=>{try{await f()}catch(e){console.log('  STEP',n,e.message.split('\n').slice(0,3).join(' '))}}
  const b=(n)=>p.locator('main').getByRole('button',{name:n,exact:true}).last()
  const does={act:()=>b('act').click(),plain:()=>b('plain').click(),slide:async()=>{await p.locator('main [role=slider]').focus();for(let i=0;i<14;i++)await p.keyboard.press('ArrowRight');await p.keyboard.press('End');await p.keyboard.press('Enter')},
   ask:async()=>{await b('ask').click();await w(900);await p.getByRole('button',{name:'yes'}).click()},send:()=>b('send').click(),edit:async()=>{await b(/Name|Editable/).click().catch(()=>p.getByText('Editable').click());await p.keyboard.type('Z');await p.keyboard.press('Enter')},
   item:async()=>{await p.locator('main li').first().getByRole('button').last().click();await w(900);await p.getByRole('menuitem',{name:'Remove'}).click()},pick:async()=>{await b('pick').click();await w(900);await p.getByRole('menuitem',{name:'do it'}).click()},
   file:()=>p.locator('main input[type=file]').setInputFiles({name:'a.txt',mimeType:'text/plain',buffer:Buffer.from('x')})}
  for(const k of Object.keys(does)){if(process.env.ONLY&&process.env.ONLY!==k)continue;await t(k,async()=>{
   await p.evaluate(()=>{went=0;go('/wait')});await w(700);await p.evaluate(()=>{began=0;ended=0});await does[k]();await w(250);const on=await p.evaluate(()=>window.began);await p.evaluate(()=>go('/list'));await w(1300)
   await p.getByLabel('native').click();const f=await p.evaluate(()=>document.activeElement.ariaLabel);await w(1500);const s=JSON.parse(await left(p));console.log(k,'began',on,'ended',await p.evaluate(()=>window.ended),'focus',f,'->',s.focus,'seen',s.seen.join(),'inert',s.inert.join(),s.of,s.h1)
   // and the same while one stays, for the shape of the end
   if(bad){await p.evaluate(()=>go('/wait'));await w(700);await does[k]();await w(2600);console.log('   stayed:',(await p.locator('main').innerText()).replace(/\n/g,'|').slice(0,260));await p.keyboard.press('Escape');await w(500)}
  })}
  await p.context().close()
 }
}
