const {S,stage}=require('./h.cjs')
module.exports=async({open,ok})=>{
 let p
 for(const o of [{width:640,theme:'light'},{width:640,theme:'dark'},{phone:true}]){
  p=await open('glass-kanban-basic',o); const n=o.phone?'phone':o.theme; const ul=p.locator('[data-bleed] ul').first(); const m=()=>ul.evaluate(e=>[e.style.maskImage,e.scrollWidth-e.clientWidth]); let v=await m(); ok(`kanban ${n}: fades at the right`,/transparent, rgb\(0, 0, 0\) 0px|transparent, #000 0px|transparent/.test(v[0]),JSON.stringify(v)); await stage(p,`kanban-${n}.png`)
  if(!o.phone&&o.theme==='light'){
   const card=p.getByText('Draw the route'); const b=await card.boundingBox(); await p.mouse.move(b.x+30,b.y+8); await p.mouse.down(); await p.mouse.move(b.x+120,b.y+20,{steps:6}); await p.mouse.move(560,b.y+20,{steps:8}); await p.waitForTimeout(700); ok('held card is in the top layer',await p.locator('[data-lifted]:popover-open').count()===1,JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('[popover]')].map(e=>[e.matches(':popover-open'),e.hasAttribute('data-lifted'),e.className.slice(0,40)])))); await stage(p,'kanban-held.png'); await p.mouse.up(); await p.waitForTimeout(900)
   await ul.evaluate(e=>e.scrollLeft=0); for(let i=0;i<2;i++){await p.getByRole('button',{name:/^Fold /}).last().evaluate(e=>e.click()); await p.waitForTimeout(500)} v=await m(); ok('kanban: folded columns fit, no fade',v[1]<2&&v[0]==='',JSON.stringify(v))
  } await p.context().close()
 }
 p=await open('glass-kanban-basic',{width:640,reduced:true}); const t=await p.locator('section > div[inert]').first().evaluate(e=>[getComputedStyle(e).transitionProperty,getComputedStyle(e).transitionDuration,getComputedStyle(e.closest('section')).transitionProperty].join()); ok('kanban reduced: opacity fades, width does not',t==='opacity,0.15s,none',t); await p.context().close()
 // event calendar
 for(const theme of ['light','dark']){p=await open('glass-event-calendar-basic',{theme}); await p.locator('[data-event-scroll]').evaluate(e=>e.scrollTop+=30); await p.waitForTimeout(600); await stage(p,`event-${theme}.png`); await p.context().close()}
 // without WebGL2 the bead is a drop of the line
 p=await open('glass-top-loading-bar-basic',{nogl:true,deviceScaleFactor:3}); await p.waitForTimeout(1500); await p.getByRole('button',{name:'Guides'}).click(); await p.waitForTimeout(900); const r=await p.locator('[role=progressbar]').boundingBox(); await p.screenshot({path:S+'bar-nogl.png',clip:{x:r.x,y:r.y-8,width:r.width,height:44}}); await p.context().close()
}
