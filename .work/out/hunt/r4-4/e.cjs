module.exports=async({open,ok})=>{const S=(p,n,o)=>p.screenshot({path:__dirname+`/e-${n}.png`,...o})
 const over=p=>p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)
 for(const [w,h,theme] of [[1200,900,'dark'],[360,640,'light']]){
 const p=await open('dash&m=one',{nogl:true,width:w,height:h,theme,deviceScaleFactor:1});p.setDefaultTimeout(9000);const t=async(n,f)=>{try{await f()}catch(e){console.log(w,n,'ERR',e.message.slice(0,160))}}
 await t('filter',async()=>{await p.getByRole('button',{name:'Filter'}).click();await p.waitForTimeout(900);console.log(w,'after filter:',(await p.locator('nav:has([aria-label*="page"])').first().innerText()).replace(/\n/g,'|'));await S(p,w+'-filter')})
 await t('settings',async()=>{await p.getByRole('button',{name:'Open settings'}).click();await p.waitForTimeout(1200);await S(p,w+'-set1');const d=p.getByRole('dialog');
  for(const n of ['Section 1','Section 2'])await d.getByRole('button',{name:n}).click();await p.waitForTimeout(900);await S(p,w+'-set2')
  await d.getByText('Team',{exact:true}).first().click();await p.waitForTimeout(700);await d.getByRole('button',{name:'Roles'}).click();await p.waitForTimeout(900);await S(p,w+'-set3')
  await d.getByText('Billing',{exact:true}).first().click();await p.waitForTimeout(700);await d.getByRole('button',{name:'Next',exact:true}).click();await p.waitForTimeout(1200);await S(p,w+'-set4')
  const b=await d.boundingBox();console.log(w,'dialog',JSON.stringify(b),'focus',await p.evaluate(()=>document.activeElement.outerHTML.slice(0,80)))
  await d.getByRole('button',{name:'Save'}).click();await p.waitForTimeout(700);console.log(w,'closed',await d.count(),'focus',await p.evaluate(()=>document.activeElement.textContent.slice(0,30)))})
 await t('menubar dbl',async()=>{const f=p.locator('main').getByText('File',{exact:true}).first();await f.scrollIntoViewIfNeeded();await f.dblclick();await p.waitForTimeout(900);console.log(w,'menubar after dbl: menus',await p.getByRole('menu').count());await S(p,w+'-menubar');await p.keyboard.press('Escape');await p.waitForTimeout(500)})
 await t('fab dbl',async()=>{const f=p.getByRole('button',{name:'New order'});await f.dblclick();await p.waitForTimeout(1200);console.log(w,'fab expanded',await f.getAttribute('aria-expanded'));await S(p,w+'-fab');await p.keyboard.press('Escape');await p.waitForTimeout(500)})
 await t('sidebar',async()=>{await p.getByRole('button',{name:'Toggle sidebar'}).first().click();await p.waitForTimeout(1000);await S(p,w+'-side');console.log(w,'over',await over(p));await p.keyboard.press('Escape');await p.waitForTimeout(600)})
 await p.context().close()}
}
