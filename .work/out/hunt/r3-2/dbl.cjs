const W=(p,t=500)=>p.waitForTimeout(t)
module.exports=async({open})=>{for(const id of ['glass-popover-basic','glass-dropdown-menu-basic','glass-popconfirm-basic'])for(const gl of [false,true]) for(const gap of gl?[150]:[60,120,200,350]){const p=await open(id,{nogl:!gl,theme:'dark'});
 await p.evaluate(()=>{window.L=[];document.addEventListener('click',e=>L.push('click:'+(e.target.closest('button,[role=menuitem],[data-slot]')?.innerText||'').split('\n')[0]+(e.defaultPrevented?'(prevented)':'')),true)})
 const b=await p.locator('[data-stage] [aria-haspopup]').first().boundingBox();const x=b.x+b.width/2,y=b.y+b.height/2;await p.mouse.move(x,y);
 const gone=()=>p.evaluate(()=>[...document.querySelectorAll('[popover][data-open]')].filter(e=>e.offsetWidth).length)
 const t0=Date.now();await p.mouse.down();await p.mouse.up();await W(p,gap);const t1=Date.now()-t0;await p.mouse.down({clickCount:2});await p.mouse.up({clickCount:2});await W(p,gl?2500:900)
 console.log(id,gl?'GL':'nogl','gap',gap,'real',t1,JSON.stringify(await p.evaluate(()=>L)),'open',await gone(),'trigger:',await p.locator('[data-stage] [aria-haspopup]').first().textContent()); if(gl)await p.screenshot({path:`${__dirname}/dbl-${id}.png`}); await p.context().close()}}
