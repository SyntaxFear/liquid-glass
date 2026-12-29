const D=(process.env.D).split(','),cp=require('child_process'),path=require('path'),O=path.join(__dirname,'pics')
module.exports=async({open,ok})=>{for(const d of D){const f=[];for(const theme of ['light','dark'])for(const nogl of [true,false]){const p=await open('glass-'+d,{theme,nogl});await p.waitForTimeout(nogl?500:2500);const n=`${O}/t-d-${d}-${theme}-${nogl?'n':'g'}.png`;await p.screenshot({path:n});f.push(n);await p.context().close()}
cp.execFileSync('montage',[...f,'-geometry','700x+4+4','-tile','2x2',`${O}/demo-${d}.png`]);ok(d,true)}}
