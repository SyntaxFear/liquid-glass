module.exports=async({open})=>{
 const hook=p=>p.addInitScript(()=>{window.shakes=[];const a=Element.prototype.animate;Element.prototype.animate=function(k,o){const d=typeof o=='number'?o:o?.duration;if(d===200&&Array.isArray(k)&&k.length===6)window.shakes.push((this.closest('[data-h]')?.dataset.h??'?')+(this.dataset.slot?':'+this.dataset.slot:':'+this.tagName));return a.call(this,k,o)};window.inv=[];addEventListener('invalid',e=>window.inv.push(e.target.closest('[data-h]')?.dataset.h),true)})
 for(const d of ['h3-size','h3-form']){
  const p=await open(d+'&nohint&required',{nogl:true,height:1900,width:600});await hook(p);await p.reload();await p.waitForSelector('[data-h]');await p.waitForTimeout(1000)
  await p.evaluate(()=>{const i=document.querySelectorAll('[data-h]');window.sent=0;document.querySelector('form').addEventListener('submit',()=>window.sent++)})
  await p.locator('#send').click();await p.waitForTimeout(700)
  console.log(d,'REQUIRED',JSON.stringify(await p.evaluate(()=>({invalid:[...new Set(inv)],shook:[...new Set(shakes)],marked:[...document.querySelectorAll('[data-h][data-invalid]')].map(e=>e.dataset.h),pill:[...document.querySelectorAll('[data-h]')].filter(e=>/Fix this/.test(e.innerText)).map(e=>e.dataset.h),focus:document.activeElement.closest('[data-h]')?.dataset.h,all:[...document.querySelectorAll('[data-h]')].map(e=>e.dataset.h),aria:[...document.querySelectorAll('[data-h]')].filter(e=>!e.querySelector('[aria-required=true],[required]')).map(e=>e.dataset.h)})),null,1).replace(/\n\s*/g,' '))
  await p.context().close()
 }
 const p=await open('h3-size&nohint&filled',{nogl:true,height:1900,width:600});
 await p.evaluate(()=>{window.sent=0;document.querySelector('form').addEventListener('submit',e=>{window.sent++;e.preventDefault()})})
 for(const n of await p.locator('[data-h]').evaluateAll(e=>e.map(x=>x.dataset.h))){
  await p.locator(`[data-h="${n}"] label`).first().click();await p.waitForTimeout(250);
  const f=await p.evaluate(n=>{const a=document.activeElement;return [a.closest('[data-h]')?.dataset.h===n?a.tagName+(a.getAttribute('role')||''):'NOT FOCUSED '+a.tagName,document.querySelectorAll('[data-glass-popup][data-open],[role=listbox]:not([hidden])').length]},n)
  const b=await p.evaluate(()=>sent);let e='';if(/INPUT/.test(f[0])){await p.keyboard.press('Enter');await p.waitForTimeout(250);e=(await p.evaluate(()=>sent))-b}
  await p.keyboard.press('Escape');await p.waitForTimeout(300);console.log('LABEL',n,f.join(' open:'),'enter submits',e)}
}
