const h=require('./h.cjs');const fs=require('fs');process.env.DIR=__dirname;require('../../../tools/scenes.cjs').run(process.env.TREE||'main',['c'],async({open,ok})=>{const p=await open('c/Page',{width:520,height:440,timeout:60000,theme:process.env.TH||'light'});await h.rest(p,5000)
 await p.click('[data-t]');await p.mouse.move(5,430);await p.waitForTimeout(5000);const a=(await h.rest(p)).b;fs.writeFileSync('/tmp/pics38/n1.png',a)
 await p.setViewportSize({width:521,height:440});await p.setViewportSize({width:520,height:440});await p.waitForTimeout(1500);fs.writeFileSync('/tmp/pics38/n2.png',(await h.rest(p)).b)
 const d=h.diff('/tmp/pics38/n1.png','/tmp/pics38/n2.png');ok('the glass shows what is under it now',+d.split(' ')[0]<150,d);await p.done()})
