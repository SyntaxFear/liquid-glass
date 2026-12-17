module.exports=async({open,ok})=>{
 const p=await open('All',{nogl:true,width:700,height:900,wait:300});const show=async(id,x,w=1200,k=0)=>{await p.evaluate((x)=>window.show(x),{ids:[id],p:{[id]:x},k});await p.waitForTimeout(w)}
 const seg=()=>p.evaluate(()=>[...document.querySelectorAll('[data-xcell] input')].map(e=>[e.getAttribute('aria-label'),e.value,getComputedStyle(e).backgroundColor,e===document.activeElement].join(' ')).concat(document.activeElement.tagName))
 await show('TimePicker',{});console.log(await seg());await show('TimePicker',{withSeconds:true});console.log('seconds',await seg());await p.waitForTimeout(3000);console.log('later',await seg());await p.screenshot({path:'/home/claude/liquid-glass/.work/out/hunt/r14-3/time.png',clip:{x:0,y:0,width:700,height:100}})
 const L=()=>p.evaluate(()=>[...document.querySelectorAll('[data-xcell] [role=option]')].map(e=>e.getAttribute('aria-selected')+' '+getComputedStyle(e).backgroundColor))
 for(const v of ['plain','glass']){} await show('Listbox',{});console.log(await L());await show('Listbox',{variant:'glass'});console.log(await L());await p.click('[role=option]:nth-of-type(2)').catch(()=>p.locator('[role=option]').nth(1).click());await p.waitForTimeout(800);console.log('chosen 2',await L())
 const C=()=>p.evaluate(()=>[document.querySelector('[data-xcell] [aria-live],[data-xcell] h2,[data-xcell] table')?.getAttribute('aria-label'),document.querySelector('[data-xcell]').innerText.slice(0,40).replace(/\n/g,' ')])
 await show('Calendar',{value:'2026-10-16'});console.log(await C());await show('Calendar',{value:'2027-02-01'});console.log('to Feb',await C())
}
