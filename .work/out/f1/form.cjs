module.exports=async({open,ok})=>{
 const fd=p=>p.evaluate(()=>JSON.stringify([...new FormData(document.querySelector('form'))].map(([k,v])=>k+':'+v)))
 const look=p=>p.evaluate(()=>[...document.querySelectorAll('[data-h]')].map(h=>h.dataset.h+' '+[...h.querySelectorAll('[aria-checked=true],[role=slider],input[type=range]')].map(e=>(e.id&&e.getAttribute('aria-valuenow')||e.value||e.getAttribute('role'))).join()).join(' | '))
 const change=async p=>{const F=n=>p.locator(`[data-h="${n}"]`)
  await F('Checkbox').locator('label').first().click();await F('Switch').locator('label').first().click();await F('Radio').getByText('Beta').click()
  for(const n of ['Slider','Knob']){await F(n).locator('input:not([type=hidden])').first().focus();await p.keyboard.press('PageUp')}
  await F('Rating').locator('[role=radio]').nth(3).click({force:true});await F('Choice').getByText('Beta').click()
  await F('Select').locator('button').click();await p.waitForTimeout(500);await p.keyboard.press('ArrowDown');await p.keyboard.press('Enter');await p.waitForTimeout(400)
  await F('Date').locator('input:not([type=hidden])').first().focus();await p.keyboard.press('ArrowUp');await F('Range').locator('input:not([type=hidden])').last().focus();await p.keyboard.press('ArrowUp');await F('Time').locator('input:not([type=hidden])').first().focus();await p.keyboard.press('ArrowUp');await p.waitForTimeout(200)}
 for(const q of ['','&stop','&own','&field']){const p=await open('f1-form'+q,{nogl:true,height:1700,width:600});const a=[await fd(p),await look(p)];await change(p);const b=[await fd(p),await look(p)];await p.locator('#reset').click();await p.waitForTimeout(700);const c=[await fd(p),await look(p)]
  if(q===''||q==='&field'){ok(`reset${q} form`,c[0]===a[0],c[0]===a[0]?b[0]:a[0]+c[0]);ok(`reset${q} shown`,c[1]===a[1],c[1]===a[1]?'':a[1]+' // '+c[1]);console.log('told',await p.locator('output').textContent())
   await p.locator('[data-h=Checkbox] label').first().click();await p.locator('#reset').click();await p.waitForTimeout(300);ok('reset again',(await fd(p))===a[0])}
  if(q==='&stop'){ok('prevented form',c[0]===b[0],c[0]);ok('prevented shown',c[1]===b[1])}
  if(q==='&own')console.log('OWN first',a[0],'\n changed',b[0],'\n reset',c[0],'\n shown',c[1])
  await p.context().close()}
 // required, shake
 for(const q of ['&required','&required&field']){const p=await open('f1-form'+q,{nogl:true,height:1300,width:600});
  await p.evaluate(()=>{window.shakes=[];const a=Element.prototype.animate;Element.prototype.animate=function(k,o){const d=typeof o=='number'?o:o?.duration;if(d===200&&Array.isArray(k)&&k.length===6)window.shakes.push((this.closest('[data-h]')?.dataset.h??'?')+':'+(this.dataset.slot??this.tagName));return a.call(this,k,o)}})
  await p.locator('#send').click();await p.waitForTimeout(400);console.log(q,'shook',JSON.stringify(await p.evaluate(()=>[shakes,window.sent??0,[...document.querySelectorAll(':invalid')].map(e=>e.closest('[data-h]')?.dataset.h+':'+e.validationMessage),document.activeElement.closest('[data-h]')?.dataset.h])))
  const F=n=>p.locator(`[data-h="${n}"]`);await F('Checkbox').locator('button').click();await F('Switch').locator('button').click();await F('Radio').getByText('Beta').click();await F('Rating').locator('[role=radio]').nth(3).click({force:true});await F('Choice').getByText('Beta').click();await F('Select').locator('button').click();await p.waitForTimeout(500);await p.keyboard.press('ArrowDown');await p.keyboard.press('Enter');await p.waitForTimeout(400);await p.locator('#send').click();await p.waitForTimeout(300);ok('sent once all are filled'+q,(await p.evaluate(()=>window.sent))===1,JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('input:invalid,textarea:invalid')].map(e=>e.closest('[data-h]')?.dataset.h+e.name))));await p.context().close()}
 // none chosen: Tab finds a radio
 // off
 const dims=async(id)=>{const p=await open(id,{nogl:true,height:2000,width:600});const r=await p.evaluate(()=>{const o=[];for(const e of document.querySelectorAll('form *')){if(!['LABEL','SPAN','DIV','LEGEND'].includes(e.tagName)||![...e.childNodes].some(n=>n.nodeType==3&&n.data.trim())||e.closest('button,.sr-only,[aria-hidden=true],[data-glass-popup]')||e.closest('[hidden]')||!e.getClientRects().length)continue;let op=1;for(let x=e;x;x=x.parentElement)op*=+getComputedStyle(x).opacity;o.push((e.closest('[data-h]')?.dataset.h??'')+'/'+e.textContent.trim().slice(0,16)+' '+op.toFixed(2))}return o});await p.context().close();return r}
 console.log('FIELDSET OFF',(await dims('f1-form&off')).join(' | '));console.log('DISABLED',(await dims('h3-form&disabled')).join(' | '))
}
