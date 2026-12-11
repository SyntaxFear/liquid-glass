const T=process.argv[2]==='x4'?'after':'before'
module.exports=async({open})=>{for(const [n,d,o] of process.env.ONLY?[]:[['R4-1.4','x4-dates&w=200,220',{}],['R4-1.6','x4-filters&w=200,240',{}],...(T==='after'?[['light14','x4-dates&w=200,220',{theme:'light'}],['light16','x4-filters&w=200,240',{theme:'light'}],['rtl','x4-dates&w=200,220',{dir:'rtl',nogl:true}],['sm','x4-dates&w=180,200&size=sm',{nogl:true}],['phone','x4-dates&w=220',{phone:true,nogl:true}]]:[])]){
 const p=await open(d,{theme:'dark',width:640,height:620,...o});await p.waitForTimeout(o.nogl?300:5000);await p.screenshot({path:`${__dirname}/${n}-${T}.png`});
 await p.context().close()}
 // 21:30:15 typed without colons
 const p=await open('x4-type',{theme:'dark',width:480,height:460});await p.locator('[data-h=secs] input[data-type=hour]').focus();await p.keyboard.type('213015',{delay:20});await p.waitForTimeout(3000);await p.screenshot({path:`${__dirname}/R4-1.8-${T}.png`})}
