// every main demo of the family, React development build, StrictMode: errors and pictures
const ids=process.env.IDS.split(',')
module.exports=async({open})=>{for(const d of ids){try{const p=await open(d,{theme:'dark',height:820});await p.screenshot({path:__dirname+`/d-${d}.png`});
 // press each button once, by its place, and see that nothing breaks
 const n=await p.locator('[data-stage] button:visible').count();for(let i=0;i<Math.min(n,7);i++){await p.locator('[data-stage] button:visible').nth(i).click({timeout:3000,force:true}).catch(()=>{});await p.waitForTimeout(250);await p.keyboard.press('Escape')}
 await p.waitForTimeout(500);await p.screenshot({path:__dirname+`/d2-${d}.png`});console.log(d,n,'bad',JSON.stringify(await p.evaluate(()=>window.bad)));await p.context().close()}catch(e){console.log(d,'ERR',e.message.slice(0,200))}}}
