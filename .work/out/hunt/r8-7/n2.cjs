const {session}=require('./k.cjs')
module.exports=async({open})=>{const p=await open('TableBar',{nogl:true,bare:true,viewport:{width:1000,height:800}});await p.waitForTimeout(600);const s=await session(p)
const to=async(re,k='Tab')=>{for(let i=0;i<30&&!re.test(await s.at());i++){await p.keyboard.press(k);await p.waitForTimeout(80)}await p.evaluate(()=>__take());console.log('  to '+await s.at())}
s.say('add a filter');await s.key('Tab');await s.key('Enter',600);await s.key('ArrowDown Enter',700);await s.diff();await s.key('Enter ArrowDown Enter',400);await s.key('Escape',700);await s.diff()
s.say('chip by arrows');await s.key('Home ArrowRight ArrowRight',250);await s.key('Enter',600);await s.key('Escape',600);await s.key('Delete',700)
s.say('second try: text filter');await to(/"Filter"/,'Shift+Tab');await s.key('Enter',500);await s.key('Enter',600);await s.type('mei',900);await s.key('Enter',700)
s.say('remove by its button');await s.key('End',250);await s.key('Enter',800)
s.say('sort');await to(/"Customer"/);await s.key('Enter',800);await s.key('Enter',800);
s.say('hide a column / row menu');await to(/"More for/);await s.key('Enter',600);await s.key('Escape',500)
s.say('choose rows');await to(/checkbox "Select /,'Shift+Tab');await s.key('Space',900);await s.diff();await to(/"Archive"/);await s.key('ArrowRight Enter',500);await s.key('Escape',500)
s.say('delete by the bar');await s.key('ArrowRight Enter',800);await s.key('Escape',800);await s.key('Enter',800);await s.key('Tab Enter',900);await s.wait(1500)
s.say('escape clears');await to(/checkbox "Select /,'Shift+Tab');await s.key('Space',800);await to(/"Archive"/);await s.key('Escape',900);
s.say('archive');await to(/checkbox "Select /,'Shift+Tab');await s.key('Space',800);await to(/"Archive"/);await s.key('Enter',1300)
s.say('page');await to(/"Next page"/);for(let i=0;i<5;i++)await s.key('Enter',500)
}
