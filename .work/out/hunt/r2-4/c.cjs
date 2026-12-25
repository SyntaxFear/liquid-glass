process.env.BARS='1'
module.exports=async({open,ok})=>{
 const p=await open('over',{theme:'dark',nogl:true,width:1000,height:800})
 p.setDefaultTimeout(6000);const btn=n=>p.getByRole('button',{name:n,exact:true}).first()
 const vis=s=>p.locator(s).first().isVisible().catch(()=>false)
 
 const t0=Date.now();while(await vis('[data-inside=sheet]')&&Date.now()-t0<3000)await p.waitForTimeout(30);console.log('sheet gone after',Date.now()-t0)
 // toast then open dialog; press on toast's close while dialog open
 await btn('Toast').click();await p.waitForTimeout(900);const r=()=>p.evaluate(()=>JSON.stringify([...document.querySelectorAll('[data-slot=toast]')].map(e=>{const b=e.getBoundingClientRect();return [b.x,b.y,b.width].map(Math.round)})))
 console.log('toast before',await r());await btn('Dialog').click();const seen=new Set();for(let i=0;i<14;i++){seen.add(await r());await p.waitForTimeout(40)};console.log('during dialog',[...seen])
 await p.screenshot({path:'c-toast-dialog.png'})
 await p.locator('[data-slot=toast]').first().hover();await p.waitForTimeout(300);await p.locator('[data-slot=toast-close]').first().click({timeout:3000}).catch(e=>console.log('close fail',e.message.slice(0,200)));await p.waitForTimeout(600)
 console.log('after toast close: dialog',await vis('[data-inside=dialog]'),'toasts',await r())
 await p.keyboard.press('Escape');await p.waitForTimeout(500);console.log('dialog after Esc',await vis('[data-inside=dialog]'),await r(),await p.evaluate(()=>document.activeElement?.outerHTML.slice(0,90)));if(await vis('[data-inside=dialog]')){await p.keyboard.press('Escape');await p.waitForTimeout(600);console.log('2nd',await vis('[data-inside=dialog]'))}
 // loading bar & window with dialog
 await btn('Load').click();await btn('Window').click();await p.waitForTimeout(900);await p.screenshot({path:'c-window.png'})
 const w=()=>p.evaluate(()=>{const e=[...document.querySelectorAll('[role=dialog]')].find(e=>e.textContent.includes('Notes'));const b=e.getBoundingClientRect();return [b.x,b.y,b.width].map(x=>+x.toFixed(1)).join()})
 const w0=await w();await btn('Alert').click();const ws=new Set();for(let i=0;i<14;i++){ws.add(await w());await p.waitForTimeout(40)}
 await p.screenshot({path:'c-window-alert.png'});await p.keyboard.press('Escape');for(let i=0;i<14;i++){ws.add(await w());await p.waitForTimeout(40)};console.log('window',w0,[...ws])
 // while a dialog is open: resize the window
 await p.locator('[role=dialog]').getByRole('button',{name:/close/i}).first().click();await p.waitForTimeout(400)
 // lightbox
 await p.getByRole('button',{name:/red one/}).click();await p.waitForTimeout(1300);await p.screenshot({path:'c-light.png'})
 await p.getByRole('button',{name:'say'}).click();await p.waitForTimeout(900);await p.screenshot({path:'c-light-toast.png'});console.log('lightbox toast',await r())
 await p.keyboard.press('ArrowRight');await p.waitForTimeout(900);await p.screenshot({path:'c-light-long.png'})
 await p.locator('[data-slot=toast]').first().hover();await p.locator('[data-slot=toast-close]').first().click({timeout:3000}).catch(e=>console.log('close fail',e.message.slice(0,200)));await p.waitForTimeout(600);console.log('lightbox still',await p.locator('[role=dialog]').count())
 for(let i=0;i<3;i++){await p.getByRole('dialog').getByRole('button').nth(i).hover().catch(()=>{})} await p.waitForTimeout(700);await p.screenshot({path:'c-light-tip.png'})
 await p.keyboard.press('Escape');await p.waitForTimeout(1200);console.log('after esc',await p.locator('[role=dialog]').count(), await p.evaluate(()=>document.activeElement?.outerHTML.slice(0,120)))
 // tour w/ last step long
 await btn('Tour').click();await p.waitForTimeout(700);await p.getByRole('button',{name:'Next'}).click();await p.waitForTimeout(1400);await p.screenshot({path:'c-tour2.png'});await p.getByRole('button',{name:'Next'}).click();await p.waitForTimeout(900);await p.screenshot({path:'c-tour3.png'});await p.keyboard.press('Escape');await p.waitForTimeout(500);console.log('tour',await p.locator('[role=dialog]').count(),await p.evaluate(()=>[scrollY,document.activeElement.textContent]))
}
