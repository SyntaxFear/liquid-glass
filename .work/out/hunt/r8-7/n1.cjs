const {session}=require('./k.cjs')
module.exports=async({open})=>{const p=await open('DialogForm',{nogl:true,bare:true,strict:!!process.env.STRICT});await p.waitForTimeout(600);const s=await session(p)
s.say('open dialog by keys');await s.key('Tab Tab');await s.key('Enter',900);await s.diff()
s.say('tab ring');await s.key('Tab Tab Tab Tab Tab Tab Tab Tab Tab Tab Tab Tab',160)
s.say('submit empty');await p.evaluate(()=>document.querySelector('input[name=name]')?.focus());await s.key('Enter',900);await s.diff()
s.say('taken name');await s.type('bad');await s.key('Tab');await s.key('Enter',500);await s.key('ArrowDown Enter',400)
await s.key('Tab',300);await s.type('lis');await s.key('ArrowDown Enter',400);await s.key('Tab',250);await s.type('os');await s.key('ArrowDown Enter Backspace Escape',350)
s.say('date');await s.key('Tab',300);await s.type('12282026');await s.key('Tab',300);await s.key('Enter',800);await s.diff();await s.key('ArrowRight Enter',600)
s.say('Book');for(let i=0;i<6;i++){await p.keyboard.press('Tab');await p.waitForTimeout(80);if(/Book/.test(await s.at()))break}
await s.key('Enter',300);await s.wait(1200);await s.diff()
}
