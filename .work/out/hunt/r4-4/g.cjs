module.exports=async({open})=>{const p=await open('sec',{width:420,height:1300,deviceScaleFactor:1});await p.waitForTimeout(1500);await p.screenshot({path:__dirname+'/sec.png',fullPage:true})}
