module.exports=async({open,ok})=>{for(const nogl of [true,false]){const p=await open('repair/App',{nogl,width:1280,height:900,wait:900});
await p.getByRole('button',{name:'Week'}).or(p.getByRole('tab',{name:'Week'})).or(p.getByRole('radio',{name:'Week'})).first().click();await p.waitForTimeout(900)
await p.mouse.move(420,500);await p.mouse.down();await p.mouse.move(420,560,{steps:6});await p.mouse.up()
for(const t of [300,700,1500]){await p.waitForTimeout(t);console.log(nogl,t,JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('[role=dialog],[data-slot$=popover-content],[data-slot$=content]')].map(e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return [e.dataset.slot,Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height),c.opacity,c.visibility]}))));await p.screenshot({path:`${__dirname}/pic/w-${nogl}-${t}.png`})}
await p.done()}}
