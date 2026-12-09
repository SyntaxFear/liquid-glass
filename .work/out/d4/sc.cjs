module.exports=async({open})=>{const p=await open('s:2:pic3',{theme:'dark',width:900,height:800});const T=process.env.TREE||'d4'
 const ev=p.getByText('Dentist').first();const b=await ev.boundingBox();const x=b.x+20,y=b.y+5
 await p.mouse.move(x,y+90);await p.mouse.wheel(0,130);await p.waitForTimeout(600);await p.screenshot({path:__dirname+`/sc1-${T}.png`})
 await p.mouse.wheel(0,-130);await p.waitForTimeout(500);await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x,y+80,{steps:8});await p.waitForTimeout(500);await p.mouse.up();await p.waitForTimeout(700);await p.mouse.wheel(0,200);await p.waitForTimeout(600);await p.screenshot({path:__dirname+`/sc2-${T}.png`})}
