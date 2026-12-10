process.env.BARS='1'
const D=__dirname+'/', ids=process.env.IDS.split(',')
module.exports=async({open})=>{for(const d of ids){try{const p=await open(d,{theme:process.env.TH||'dark',phone:!!process.env.PH,nogl:!!process.env.NOGL});await p.waitForTimeout(900);await p.screenshot({path:D+'s-'+(process.env.PH?'ph-':'')+d+'.png'});const w=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(w>0)console.log(d,'page wider by',w);await p.context().close()}catch(e){console.log(d,e.message.slice(0,150))}}}
