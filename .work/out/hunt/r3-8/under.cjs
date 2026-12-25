// lines of the page's text under an open menu, dark; at rest
module.exports=async({open})=>{const o=process.env.OUT; for(const [d,s] of (process.env.D||'glass-menu-basic|button,glass-select-basic|button').split(',').map(x=>x.split('|'))){const p=await open(d,{theme:process.env.THEME||'dark',width:520,height:620})
 await p.evaluate(()=>{const s=document.querySelector('[data-stage]');const t=document.createElement('div');t.style.cssText='position:absolute;inset:0;font:500 15px/26px sans-serif;overflow:hidden;z-index:0';t.className='text-neutral-900 dark:text-white';t.textContent='Lucia Ortega Ingrid Dahl Chidi Okafor Kwame '.repeat(40);s.prepend(t)})
 await p.waitForTimeout(800)
 const b=await p.locator('[data-stage] button,[data-stage] [role=combobox]').first().boundingBox();await p.mouse.click(b.x+b.width/2,b.y+b.height/2);await p.mouse.move(5,5);await p.waitForTimeout(+process.env.WAIT||11000)
 await p.screenshot({path:`${__dirname}/under-${o}-${d}-${process.env.THEME||'dark'}.png`});await p.context().close()}}
