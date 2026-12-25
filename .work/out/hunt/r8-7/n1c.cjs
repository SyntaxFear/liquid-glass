const {session}=require('./k.cjs')
module.exports=async({open})=>{const p=await open('DialogForm',{nogl:true,bare:true});await p.waitForTimeout(600);const s=await session(p)
const to=async(re)=>{for(let i=0;i<16&&!re.test(await s.at());i++){await p.keyboard.press('Tab');await p.waitForTimeout(80)}await p.evaluate(()=>__take());console.log('  to '+await s.at())}
await s.key('Tab Tab',100);await s.key('Enter',900);await to(/"Name"/)
s.say('bad name');await s.type('bad');await to(/"Speed"/);await s.key('Enter',500);await s.key('ArrowDown Enter',400);await to(/"To"/);await s.type('os');await s.key('Enter',400)
s.say('multi');await to(/"With"/);await s.type('lis');await s.key('Enter',400);await s.type('ath');await s.key('Enter',400);await s.key('ArrowLeft Backspace',400);await s.key('Escape',300)
s.say('date');await to(/"month"/);await s.type('12282026');await to(/Choose a date/);await s.key('Enter',800);await s.diff();await s.key('ArrowRight ArrowDown PageDown',350);await s.key('Escape',500);await s.key('Enter',800);await s.key('ArrowRight Enter',600)
s.say('Book, refused');await to(/"Book"/);await s.key('Enter',300);await s.wait(1200);await s.diff()
s.say('Book, taken');await s.key('Control+A',50);await s.type('Ana');await s.key('Enter',200);await s.wait(700);await s.wait(1500);await s.diff()
}
