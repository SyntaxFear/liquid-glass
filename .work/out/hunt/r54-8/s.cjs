module.exports=async({open,ok})=>{let p=await open('s/Svg',{nogl:true,quiet:true,width:1000,height:660,wait:600});
await p.evaluate(()=>snap());await p.waitForTimeout(800);await p.screenshot({path:`${__dirname}/pic/s.png`});await p.done()
p=await open('s/Big',{nogl:true,quiet:true,width:1000,height:660,wait:600});console.log('cost ms',await p.evaluate(()=>[run(),run()]));await p.done()}
