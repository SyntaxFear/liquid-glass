// Every control at rest, held, dragged and held, and with a key held: the pictures of two trees are then compared.
const fs=require('fs'),T=process.env.T,O=__dirname+'/rest'; fs.mkdirSync(O,{recursive:true})
module.exports=async({open})=>{ for(const d of process.env.IDS.split(',')) for(const theme of (process.env.TH||'light,dark').split(',')){ const p=await open(d,{theme,width:900,height:900,deviceScaleFactor:2,dir:process.env.DIR||'ltr'}); await p.waitForTimeout(+process.env.W||1500)
 const shot=n=>p.screenshot({path:`${O}/${T}-${d}-${theme}${process.env.DIR||''}-${n}.png`})
 await shot('rest')
 if(process.env.HOLD&&theme==='light'){ const el=p.locator(process.env.HOLD).first(),b=await el.boundingBox(); const x=b.x+b.width*+(process.env.X||.5),y=b.y+b.height*+(process.env.Y||.5)
  await p.mouse.move(x,y); await p.mouse.down(); await p.waitForTimeout(+process.env.W||1500); await shot('held'); await p.mouse.move(x+24,y-6,{steps:4}); await p.waitForTimeout(+process.env.W||1500); await shot('dragged'); await p.mouse.up(); await p.waitForTimeout(+process.env.W||1500); await shot('letgo')
  await p.keyboard.press('Shift'); await p.keyboard.down(' '); await p.waitForTimeout(1200); await shot('key'); await p.keyboard.up(' ') }
 await p.context().close() } }
