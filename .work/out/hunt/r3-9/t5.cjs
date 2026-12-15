const {samp}=require('./s.cjs'); const {run,wait}=require('./pr.cjs')
const f=()=>[...document.querySelectorAll('[role=menu]')].filter(e=>e.checkVisibility()).map(e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(Math.round).join(',')+' o'+(+getComputedStyle(e).opacity).toFixed(1)}).slice(1).join(' | ')
module.exports=async({open})=>{ 
 for(const o of [{phone:true},{},{phone:true,reduced:true}]) await run(open,[
 ['glass-menu-basic',{...o,theme:'dark'},async(p)=>{ const go=o.phone?'tap':'click'; await p.locator('[data-stage] button').first()[go](); await wait(700); const subs=p.locator('[role=menuitem][aria-haspopup]'); console.log('subs',await subs.count()); if(!await subs.count())return
   console.log('sub',await samp(p,f,()=>subs.first()[go](),900,20)); 
   console.log('back',await samp(p,f,()=>p.keyboard.press('Escape'),700,12)); console.log('again',await samp(p,f,()=>subs.first()[go](),900,12)) }],
 ])}
