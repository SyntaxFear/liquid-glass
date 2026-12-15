const o=__dirname+'/'
module.exports=async({open,ok})=>{
 for(const theme of ['dark','light']){const p=await open('site',{theme,width:1100,height:760})
 const w=async n=>ok(n+' no overflow '+theme,await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),await p.evaluate(()=>document.documentElement.scrollWidth))
 await w('site');await p.screenshot({path:o+`site-${theme}-0.png`})
 for(let i=1;i<6;i++){await p.mouse.move(500,400);await p.mouse.wheel(0,560);await p.waitForTimeout(1200);await p.screenshot({path:o+`site-${theme}-${i}.png`})}
 await p.context().close()}
 for(const theme of ['dark','light']){const p=await open('app',{theme,width:1100,height:760});await p.screenshot({path:o+`app-${theme}.png`});await p.context().close()}
}
