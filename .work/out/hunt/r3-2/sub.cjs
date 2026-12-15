// submenus: phone, narrow, rtl, low window; tap and hover, keys
const V=()=>[...document.querySelectorAll('[role=menu]')].filter(e=>e.offsetWidth).map(e=>{const r=e.getBoundingClientRect();return [r.left,r.top,r.right,r.bottom].map(Math.round).join(',')+(r.left<0||r.right>innerWidth||r.top<0||r.bottom>innerHeight?' OUT':'')+' '+[...e.querySelectorAll('[role^=menuitem]')].filter(x=>x.closest('[role=menu]')===e).length+'rows'})
const T='[data-stage] [aria-haspopup=menu]'
module.exports=async({open})=>{
 const shot=(p,n)=>p.screenshot({path:__dirname+'/'+n+'.png'})
 for(const [id,trig] of [['glass-menu-basic',0],['glass-menubar-basic',0],['glass-context-menu-basic',-1],['glass-toolbar-fold',0],['glass-menubar-fold',3]])
 for(const [n,o] of [['phone',{phone:true}],['phonertl',{phone:true,dir:'rtl'}],['low',{width:420,height:400}],['narrow',{width:560,height:700}]]){
  const p=await open(id,{nogl:true,theme:'dark',...o}); p.setDefaultTimeout(4000)
  try{
   if(trig<0) await p.locator('[data-stage] svg').first().click({button:'right',position:{x:200,y:100}}); else {const all=p.locator(T);const c=await all.count();await all.nth(Math.min(trig,c-1)).click()}
   await p.waitForTimeout(600)
   // descend: open first subtrigger repeatedly
   for(let d=0;d<3;d++){
    const s=p.locator('[role=menu]').last().locator('[aria-haspopup=menu]').first()
    if(!(await s.count()))break
    if(o.phone) await s.tap({timeout:2000}); else await s.hover()
    await p.waitForTimeout(700)
    console.log(id,n,'level',d+1,JSON.stringify(await p.evaluate(V)))
    if(!o.phone){ // go into the submenu by hand
      const b=await p.evaluate(()=>{const m=[...document.querySelectorAll('[role=menu]')].filter(e=>e.offsetWidth).at(-1);const x=m.querySelector('[role^=menuitem]').getBoundingClientRect();return [x.left+x.width/2,x.top+x.height/2]})
      await p.mouse.move(...b,{steps:12});await p.waitForTimeout(500)
      const v=await p.evaluate(V);console.log('   after moving in',v.length)
    }
   }
   await shot(p,`sub-${id}-${n}`)
   await p.keyboard.press('Escape');await p.waitForTimeout(400);console.log('   after Esc',JSON.stringify(await p.evaluate(V)),await p.evaluate(()=>document.activeElement?.textContent?.slice(0,20)+'|'+document.activeElement?.tagName))
  }catch(e){console.log(id,n,'!!',e.message.slice(0,140))}
  await p.context().close()
 }}
