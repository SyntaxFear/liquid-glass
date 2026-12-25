const L=require('/home/user/liquid-glass/.work/tools/lib.cjs')
module.exports=async({open,browser})=>{
 const pics=[];
 for(const [th,qs] of (process.env.Q||'light:size=md;light:size=md&filled;dark:size=md&filled;light:size=md&filled&readonly;light:size=md&filled&disabled;light:size=md&invalid').split(';').map(x=>x.split(':'))){
 const p=await open('h3-size&nohint&'+qs,{theme:th,height:1700,width:+process.env.W||500}); await p.waitForTimeout(2500); const f=__dirname+'/.p'+pics.length+'.png'; await p.locator('main > section').first().screenshot({path:f}); pics.push([th+' '+qs,f]); await p.context().close()}
 await L.montage(browser,__dirname+'/'+(process.env.O||'b')+'.png',pics.length,+process.env.MW||480,pics)
}
