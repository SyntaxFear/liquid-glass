const{px,measure}=require('/home/user/liquid-glass/.work/out/over2/lib2.cjs')
module.exports=async({open,ok})=>{
 // popconfirm C
 for(const theme of ['light','dark']){
  const blue=theme==='light'?[[0,136,255],[0,129,242]]:[[0,145,255],[0,160,255]],is=c=>blue.some(b=>b.every((v,i)=>Math.abs(v-c[i])<=4))
  const p=await open('glass-popconfirm-basic',{theme});await p.locator('main button').first().click();await p.waitForTimeout(4000)
  const b=p.getByRole('dialog').getByRole('button',{name:'Send',exact:true}),r=await b.boundingBox(),at=[r.x+22,r.y+r.height/2]
  const S={rest:await px(p,...at)};await p.mouse.move(r.x+r.width-20,at[1]);await p.mouse.down();for(const t of [1,2,3]){await p.waitForTimeout(80);S['down'+t]=await px(p,...at)}
  const f=await p.evaluate(()=>getComputedStyle(document.querySelector('[role=dialog] [data-glass-list]')).filter+' | '+document.querySelector('[role=dialog] [data-glass-list]').style.getPropertyValue('--glass-list-lit'))
  await p.mouse.up();for(const t of [1,2,3]){await p.waitForTimeout(120);if(await b.count())S['busy'+t]=await px(p,...at).catch(()=>null)}
  ok(`${theme}: blue stays blue, pressed and pending`,Object.values(S).filter(Boolean).every(is),JSON.stringify(S)+' '+f);await p.context().close()}
 // the same in Popover (the original's)
 {const p=await open('glass-zz-sheets');await p.getByRole('button',{name:'pop',exact:true}).click();await p.waitForTimeout(4000);const r=await p.getByRole('button',{name:'Blue'}).boundingBox();await p.mouse.move(r.x+r.width-14,r.y+20);await p.mouse.down();await p.waitForTimeout(160);console.log('GlassPopover, blue pressed',JSON.stringify(await px(p,r.x+12,r.y+20)));await p.mouse.up();await p.context().close()}
 // tour dots, command chevron
 {const p=await open('glass-command-basic');ok('chevron 60 %',await p.locator('[role=option] svg.opacity-60').count()>0);await p.context().close()}
 // menubar: run along it faster than it opens
 {const p=await open('glass-menubar-basic');const w=n=>p.getByRole('menuitem',{name:n,exact:true}).boundingBox();const F=await w('File'),E=await w('Edit'),V=await w('View'),H=await w('Help');await p.mouse.click(F.x+F.width/2,F.y+10);await p.waitForTimeout(2500)
  for(let i=0;i<4;i++)for(const b of [E,V,H,V,E,F])await p.mouse.move(b.x+b.width/2,b.y+12)
  await p.mouse.move(V.x+V.width/2,V.y+12);await p.waitForTimeout(3000);const m=await p.evaluate(()=>[...document.querySelectorAll('[role=menu]')].filter(e=>e.checkVisibility()).map(e=>e.innerText.slice(0,12)));ok('menubar: one menu is left, View',m.length===1&&/Day/.test(m[0]),JSON.stringify(m));await p.keyboard.press('Escape');await p.waitForTimeout(2000);ok('and it closes',await p.locator('[role=menu]:visible').count()===0);await p.context().close()}
 // lightbox: home before it goes
 const flight=async(p,busy)=>{const i=1;const home=await p.locator('main button').nth(i).boundingBox();await p.locator('main button').nth(i).click();await p.waitForTimeout(3500);if(busy)await p.evaluate(()=>setInterval(()=>{const t=performance.now();while(performance.now()-t<90);},100))
  const r=await p.evaluate(async()=>{const d=document.querySelector('[role=dialog]'),pic=d.querySelector('figure:not([inert])>div');let last=null;const t0=performance.now();d.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',code:'Escape',bubbles:true,cancelable:true}));for(;;){await new Promise(requestAnimationFrame);if(!pic.isConnected||performance.now()-t0>8000)break;const m=new DOMMatrix(pic.style.transform);last=[+m.a.toFixed(3),Math.round(m.e),Math.round(m.f),+pic.style.opacity]}return{last,ms:Math.round(performance.now()-t0)}})
  return{home,...r}}
 {let p=await open('glass-lightbox-basic');const a=await flight(p,false);await p.waitForTimeout(500);const b=await flight(p,true);console.log('flight',JSON.stringify([a,b]));ok('home at the same place, idle and on a busy page',Math.abs(a.last[0]-b.last[0])<.01&&Math.abs(a.last[1]-b.last[1])<3&&Math.abs(a.last[2]-b.last[2])<3);ok('nothing is left over the page',await p.getByRole('dialog').count()===0);await p.context().close()
  p=await open('glass-lightbox-basic',{reduced:true});await p.locator('main button').nth(1).click();await p.waitForTimeout(1500);const t=await p.evaluate(async()=>{const d=document.querySelector('[role=dialog]'),t0=performance.now();d.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',code:'Escape',bubbles:true,cancelable:true}));while(d.isConnected&&d.checkVisibility()&&performance.now()-t0<5000)await new Promise(requestAnimationFrame);return performance.now()-t0});ok('reduced: gone without the wait',t<1200,String(Math.round(t)));await p.context().close()}
}
