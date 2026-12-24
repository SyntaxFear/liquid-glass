const D=__dirname+'/'
module.exports = async ({ open }) => { let p; const O={theme:'dark',nogl:true,width:900,height:900}
 const shot=(k)=>p.screenshot({path:D+`l-${k}.png`})
 p=await open('scene:weeks',{...O,phone:true}); await p.evaluate(()=>scrollTo(0,9999)); await p.waitForTimeout(1500); await shot('donut'); await p.context().close()
 const h=()=>p.evaluate(()=>[...document.querySelectorAll('thead th')].map(t=>Math.round(t.offsetWidth)).join(','))
 for(const s of ['scene:rsz','scene:table']){ p=await open(s,O); console.log(await h()); const b=await p.locator('[role=separator]').first().boundingBox(); const x=b.x+b.width/2,y=b.y+b.height/2; console.log(b, await p.evaluate(([x,y])=>{const e=document.elementFromPoint(x,y);return e.outerHTML.slice(0,160)},[x,y])); await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x-60,y,{steps:8});await p.mouse.up();await p.waitForTimeout(400);console.log(await h()); await shot(s.slice(6)); await p.context().close() }
}
