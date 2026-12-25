const O=__dirname+'/',tr=process.argv[2],n=tr==='main'?'before':'after'
module.exports=async({open,ok})=>{
 let p=await open('copy',{theme:'dark',nogl:true,permissions:['clipboard-read','clipboard-write']});const clip=()=>p.evaluate(()=>navigator.clipboard.readText())
 const mark=(q)=>p.evaluate((q)=>{const r=new Range();r.selectNodeContents(document.querySelector(q));getSelection().removeAllRanges();getSelection().addRange(r)},q)
 await mark('#p');await p.screenshot({path:O+'R5-5.2-'+n+'.png',clip:{x:200,y:100,width:500,height:200}});await p.keyboard.press('Control+c');const t=await clip();ok('by hand',t==='Your booking is NX-4821. Show it, or call 690 000 0000.',t)
 const w=p.locator('#p [data-glass-pick]').first(),b=await w.boundingBox();await p.evaluate(()=>getSelection().removeAllRanges())
 await p.mouse.move(b.x+5,b.y+12);await p.mouse.down();await p.mouse.move(b.x+45,b.y+12,{steps:6});await p.mouse.up();ok('drag over a part',true,JSON.stringify(await p.evaluate(()=>String(getSelection()))));await p.evaluate(()=>getSelection().removeAllRanges())
 await p.waitForTimeout(2300);await p.mouse.click(b.x+20,b.y+12);await p.waitForTimeout(200);await mark('#p');await p.keyboard.press('Control+c');ok('by hand, just copied',!/Copied|Copy/.test(await clip()),await clip())
 ok('name',true,(await p.locator('#p').ariaSnapshot()).replace(/\n/g,' '));ok('button name',await p.locator('#p').getByRole('button',{name:'Copy NX-4821',exact:true}).count()===1)
 await p.locator('#l [data-glass-pick]').first().click({force:true,position:{x:20,y:8}});ok('in a link',await p.evaluate(()=>location.hash)==='',await p.evaluate(()=>location.hash));ok('it copied',await clip()==='NX-4821')
 await p.locator('#l [data-glass-pick]').nth(1).click({force:true,position:{x:20,y:8}});ok('off, in a link',await p.evaluate(()=>location.hash)==='')
 await p.locator('#lab [data-glass-pick]').click({force:true,position:{x:20,y:8}});await p.waitForTimeout(500);ok('in a label',!(await p.locator('#chk').isChecked()));await p.locator('#lab').screenshot({path:O+'R5-5.3-'+n+'.png'})
 await p.locator('#lab').click({position:{x:22,y:8}});ok('the label still ticks',await p.locator('#chk').isChecked())
 await p.locator('#row [data-glass-pick]').focus();await p.keyboard.press('Enter');ok('keys, own onClick, bubbles',await p.evaluate(()=>window.own===1&&document.querySelector('#row').innerText.startsWith('1')))
 await p.context().close()
 for(const dir of ['ltr','rtl'])for(const phone of [false,true]){p=await open('photos',{theme:'dark',dir,phone});for(let i=0;i<4;i++){const m=p.locator('[data-glass-message]').nth(i);if(phone)await m.focus();else await m.hover();await p.waitForTimeout(400)
  const g=await m.evaluate((el)=>{const t=[...el.querySelectorAll('button')].find(x=>x.ariaLabel==='Copy').getBoundingClientRect(),a=[...el.querySelectorAll('[data-glass-attachments]>*')].map(x=>x.getBoundingClientRect()),l=Math.min(...a.map(r=>r.left)),r=Math.max(...a.map(r=>r.right));return [Math.round(t.left-r),Math.round(l-t.right),a.map(r=>Math.round(r.top)).join('/')]})
  ok(`${dir} ${phone?'phone':'desktop'} message ${i}`,phone||i===3||Math.max(g[0],g[1])<=16,g.join(' '))
  if(i===0&&dir==='ltr'&&!phone){await p.screenshot({path:O+'R5-5.4-'+n+'.png',clip:{x:200,y:20,width:500,height:460}});await p.locator('#more').click();await m.hover();await p.waitForTimeout(500);ok('one more photo',true,await m.evaluate(el=>[...el.querySelectorAll('[data-glass-attachments]>*')].map(x=>{const r=x.getBoundingClientRect();return Math.round(r.left)+','+Math.round(r.top)}).join(' ')))}
  }
  if(!phone&&dir==='ltr'){await p.setViewportSize({width:380,height:760});await p.waitForTimeout(400);const m=p.locator('[data-glass-message]').nth(0);await m.hover();ok('narrow window',true,await m.evaluate(el=>[...el.querySelectorAll('[data-glass-attachments]>*')].map(x=>{const r=x.getBoundingClientRect();return Math.round(r.left)+','+Math.round(r.top)}).join(' ')))}
  await p.context().close()}
}
