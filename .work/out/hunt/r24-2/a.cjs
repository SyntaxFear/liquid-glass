const D='/home/user/liquid-glass/.work/out/hunt/r24-2/'
const O=process.env.ONLY
module.exports = async ({ open, ok, settle }) => {
 const shot=(p,n)=>p.screenshot({path:D+n+'.png'})
 if(!O||O=='tree'){
  let p = await open('a/Tree',{nogl:true}); const at=()=>p.locator('#at').innerText(), S=p.getByRole('slider')
  await p.getByRole('button',{name:'Power'}).hover(); await settle(p,500); ok('list lights tile',(await S.getAttribute('aria-valuetext')).startsWith('Power'),await S.getAttribute('aria-valuetext')); await shot(p,'t1')
  await p.getByRole('button',{name:'Rent'}).click(); await p.mouse.move(5,700); await settle(p,700); await shot(p,'t2'); ok('after hide active null',await at()=='null',await at())
  const b=await S.boundingBox(); await p.mouse.move(b.x+60,b.y+100,{steps:4}); await settle(p,600); console.log(await at(),await S.getAttribute('aria-valuetext')); await p.mouse.move(b.x+60,740,{steps:3}); await settle(p,500); ok('leaves',await at()=='null',await at())
  await S.focus(); for(const k of['ArrowRight','ArrowRight','End','Home','Escape']){await p.keyboard.press(k);await settle(p,150);console.log(k,await at(),await S.getAttribute('aria-valuetext'))}
  await p.done()
  p=await open('a/TreeDialog',{touch:true,width:390,height:800,theme:'dark'}); await p.getByRole('button',{name:'Budget'}).tap(); await settle(p,2500); const s=p.getByRole('slider').first(), q=await s.boundingBox(); await p.touchscreen.tap(q.x+60,q.y+80); await settle(p,3500); await shot(p,'t3'); const r=p.getByRole('slider',{name:'Rent'}).last(); await r.focus(); for(let i=0;i<5;i++)await p.keyboard.press('PageUp'); await settle(p,2000); await shot(p,'t4'); await p.done()
 }
 const rows=(p)=>p.evaluate(()=>{const v=document.querySelector('[data-slot=scroll-area-viewport]'),r=v.getBoundingClientRect();return [...v.querySelectorAll('li[data-index]')].filter(l=>{const b=l.getBoundingClientRect();return b.bottom>r.top+4&&b.top<r.bottom-4}).map(l=>l.innerText.split('\n')[0])})
 if(!O||O=='list'){
  let p=await open('a/Find',{nogl:true}); await p.getByRole('listitem').first().hover(); await p.mouse.wheel(0,5000); await settle(p,400); console.log(await rows(p)); 
  await p.getByLabel('Find').fill('person 29'); await settle(p,400); console.log('filter',await rows(p),await p.locator('#n').innerText())
  await p.getByText('Person 29',{exact:true}).click().catch(e=>ok('first match is in reach',false,'no Person 29')); await p.getByLabel('Find').fill('zzz'); await settle(p,300); await shot(p,'l1'); await p.getByLabel('Find').fill(''); await settle(p,400); console.log('cleared',await rows(p)); await shot(p,'l2')
  await p.done()
  p=await open('a/Log',{nogl:true}); await settle(p,600); console.log('log start',await rows(p)); for(let i=0;i<4;i++){await p.getByRole('button',{name:'Add',exact:true}).click()} await settle(p,500); console.log('added',await rows(p)); ok('newest seen',(await rows(p)).at(-1)=='New 44'); await p.getByRole('button',{name:'Add direct'}).click(); await settle(p,400); ok('direct seen',(await rows(p)).at(-1)=='Direct',(await rows(p)).join()); await p.getByRole('button',{name:'Clear'}).click(); await settle(p,200); await p.getByRole('button',{name:'Add',exact:true}).click(); await settle(p,300); ok('after clear',(await rows(p)).length==1,(await rows(p)).join()); await p.done()
  for(const touch of [false,true]){p=await open('a/Pages',{nogl:true,touch,width:touch?390:900,height:800}); await p.getByRole('button',{name:'Orders'}).click(); await settle(p,900); const n=()=>p.locator('#n').innerText(); console.log('first',await n()); await shot(p,'l3'+touch)
   for(let i=0;i<6;i++){await p.evaluate(()=>{const v=document.querySelector('[data-slot=scroll-area-viewport]');v.scrollTop=1e6});await settle(p,350)} ok('all 60 come',+(await n())==60,await n()); await shot(p,'l4'+touch)
   await p.getByRole('button',{name:'open'}).click(); await settle(p,600); console.log('open',await n(),await rows(p)); ok('another filter begins at its top',(await rows(p))[0]=='open 1'); await p.getByRole('button',{name:'paid'}).click();await settle(p,50); await p.getByRole('button',{name:'all'}).click(); await settle(p,700); console.log('quick',await n(),await rows(p)); await p.done()}
 }
 if(!O||O=='gauge'){
  let p=await open('a/Gauges',{width:900}); await shot(p,'g1'); const s=p.getByRole('slider'); await s.focus(); await p.keyboard.press('End'); await p.getByRole('button',{name:'Unit'}).click(); await settle(p,2500); await shot(p,'g2'); await p.keyboard.press('Tab'); await s.focus(); await p.keyboard.press('Home'); await settle(p,2500); await p.evaluate(()=>document.documentElement.dataset.theme='dark'); await p.setViewportSize({width:390,height:900}); await settle(p,2500); await shot(p,'g3'); console.log(await p.getByRole('meter').evaluateAll(e=>e.map(x=>x.getAttribute('aria-valuetext')))); await p.done()
 }
 if(!O||O=='foot'){
  let p=await open('a/Foot',{nogl:true,touch:true,width:390}); await shot(p,'f1'); await p.getByRole('button',{name:'Help'}).tap(); await settle(p,500); await p.getByRole('link',{name:'Returns'}).tap(); await settle(p,400); ok('went',await p.locator('#at').innerText()=='Returns'); await shot(p,'f2'); await p.setViewportSize({width:1000,height:700}); await settle(p,300); await shot(p,'f3'); await p.getByRole('link',{name:'Jobs'}).click(); ok('wide link',await p.locator('#at').innerText()=='Jobs'); await p.setViewportSize({width:390,height:700}); await settle(p,300); await p.getByRole('button',{name:'Help'}).focus(); await p.keyboard.press('Enter'); await settle(p,400); await p.keyboard.press('Tab'); console.log(await p.evaluate(()=>document.activeElement.innerText)); await p.done()
 }
}
