const T=process.argv[2],D=__dirname,fs=require('fs')
module.exports=async({open,ok,browser})=>{
 // demos at rest and open, for the pixel comparison
 for(const theme of ['light','dark'])for(const phone of [true,false]){const o={theme,phone,width:900,height:760,deviceScaleFactor:1},k=theme+(phone?'-390':'-900')
  let p=await open('glass-accordion-basic',o);await p.waitForTimeout(700);await p.screenshot({path:`${D}/px/${T}-acc-${k}-shut.png`});await p.getByRole('button',{name:'Zakat'}).click();await p.mouse.move(2,2);await p.waitForTimeout(2200);await p.screenshot({path:`${D}/px/${T}-acc-${k}-open.png`});await p.keyboard.press('Escape');await p.waitForTimeout(2200);await p.screenshot({path:`${D}/px/${T}-acc-${k}-again.png`});await p.context().close()
  p=await open('glass-accordion-tiles',o);await p.waitForTimeout(700);await p.screenshot({path:`${D}/px/${T}-tiles-${k}.png`});await p.context().close()
 }
}
