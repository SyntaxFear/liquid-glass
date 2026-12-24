module.exports=async({open,ok})=>{
 for(const [d,q,n] of [['glass-popconfirm-basic','Not yet','Send'],['glass-popconfirm-rows','Keep','Remove']]){
 const p=await open(d);await p.locator('main button').first().click();await p.waitForTimeout(8000)
 await p.screenshot({path:__dirname+`/s-${d}.png`})
 const go=p.getByRole('dialog').getByRole('button',{name:n,exact:true})
 console.log(d,await go.evaluate(e=>getComputedStyle(e).backgroundColor+' '+getComputedStyle(e).filter))
 // (Two frames is all a slow machine draws of a second: the transitions are taken to their end by hand.)
 const o=await go.evaluate(async b=>{const r=b.closest('[role=dialog]');b.click();for(let i=0;i<40&&!r.querySelector('[aria-busy=true]');i++)await new Promise(f=>setTimeout(f,5));const bs=[...r.querySelectorAll('button')];bs.forEach(x=>{getComputedStyle(x).opacity;x.getAnimations().forEach(a=>a.finish())});return bs.map(x=>[x.textContent,x.getAttribute('aria-disabled'),+getComputedStyle(x).opacity])})
 console.log(JSON.stringify(o));ok(`${d}: ${q} is dimmed to 40%`,Math.abs(o[0][2]-.4)<.02);ok(`${d}: ${n} stays whole`,o[1][2]===1)
 await p.context().close()}
 for(const d of ['glass-sheet-basic','glass-dialog-basic']){const p=await open(d,{phone:true,theme:'dark'});const w=()=>p.evaluate(()=>[innerWidth,document.documentElement.scrollWidth,visualViewport.width]);const a=await w();await p.locator('main button').first().click();await p.waitForTimeout(5000);const b=await p.getByRole('dialog').boundingBox();console.log(d,JSON.stringify([a,await w(),b]));await p.context().close()}
 {const p=await open('glass-context-menu-rows',{theme:'dark'});await p.getByText('Old town').click({button:'right'});await p.waitForTimeout(8000);await p.screenshot({path:__dirname+'/s-ctxdark.png'});await p.context().close()}
}
