const {session}=require('./k.cjs')
module.exports=async({open})=>{const p=await open('DialogForm',{nogl:true,bare:true,strict:!!process.env.STRICT});await p.waitForTimeout(600);const s=await session(p)
await s.key('Tab Tab',100);await s.key('Enter',900)
for(let i=0;i<14&&!/"More"/.test(await s.at());i++){await p.keyboard.press('Tab');await p.waitForTimeout(80)}
s.say('menu in dialog');await s.key('Enter',600);await s.diff();await s.key('ArrowDown Enter ArrowDown ArrowRight ArrowLeft Escape',500)
s.say('copy: toast behind a dialog');await s.key('Enter Enter',700);await s.diff();await s.wait(5500)
s.say('delete -> alert -> keep');await s.key('Enter',500);await s.key('End',200);await s.key('Enter',900);await s.diff();await s.key('Tab Tab',150);await s.key('Escape',800)
s.say('delete -> yes: both close');for(let i=0;i<14&&!/"More"/.test(await s.at());i++){await p.keyboard.press('Tab');await p.waitForTimeout(80)}
await s.key('Enter',500);await s.key('End',200);await s.key('Enter',900);await s.key('Tab',150);await s.key('Enter',1200)
s.say('escape closes');await s.key('Enter',900);await s.key('Escape',900)
}
