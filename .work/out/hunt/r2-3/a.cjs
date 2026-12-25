process.env.BARS='1'
const D=__dirname
module.exports=async({open})=>{
 const T0=Date.now(); const o={theme:'dark',width:760,height:460}
 const run=async(id,opt,f)=>{const t=Date.now();const p=await open(id,opt);try{await f(p,async(n)=>p.screenshot({path:`${D}/${n}.png`}))}catch(e){console.log(id,'ERR',e.message.slice(0,200))}await p.context().close();console.log(id,Date.now()-t)}
 await run('glass-menu-basic',o,async(p,s)=>{const b=p.locator('[data-stage] button').first();await b.click();await p.waitForTimeout(1500);await s('menu');const st=p.getByRole('menuitem').filter({has:p.locator('svg path[d^="M9 6"]')});if(await st.count()){await st.first().hover();await p.waitForTimeout(900);await s('menu-sub')}})
 await run('glass-context-menu-basic',o,async(p,s)=>{const c=await p.locator('[role=group]').first().boundingBox();await p.mouse.click(c.x+c.width-20,c.y+c.height-20,{button:'right'});await p.waitForTimeout(1500);await p.getByRole('menuitem',{name:'Move to'}).hover();await p.waitForTimeout(900);await s('ctx-corner')})
 await run('glass-menubar-basic',o,async(p,s)=>{await p.getByRole('menuitem',{name:'File'}).click();await p.waitForTimeout(1300);await s('bar-file');await p.getByRole('menuitem',{name:'Open recent'}).hover();await p.waitForTimeout(800);await s('bar-file-sub');for(const n of['Edit','View','Help','View'])await p.getByRole('menuitem',{name:n,exact:true}).hover();await p.waitForTimeout(1500);await s('bar-fast')})
 await run('glass-split-button-basic',o,async(p,s)=>{await p.getByRole('button',{name:'Other ways'}).click();await p.waitForTimeout(1500);await s('split')})
 await run('glass-dropdown-menu-basic',o,async(p,s)=>{await p.locator('[data-stage] button').first().click();await p.waitForTimeout(1500);await s('drop')})
 console.log(Date.now()-T0)
}
