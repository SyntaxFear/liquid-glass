const {session}=require('./k.cjs')
const S={
'glass-prompt-input-basic':async(s)=>{await s.key('Tab');await s.type('Is it cold');await s.key('Enter',400);await s.wait(3000);await s.wait(6000);await s.diff()},
'glass-message-scroller-basic':async(s)=>{await s.key('Tab Tab',200);await s.type('hello');await s.key('Enter',500);await s.wait(6000);await s.diff()},
'glass-trace-basic':async(s)=>{await s.wait(12000);await s.diff()},
'glass-spinner-basic':async(s)=>{await s.wait(8000);await s.diff();await s.key('Tab Enter',600);await s.wait(5000)},
'glass-progress-circle-basic':async(s)=>{await s.key('Tab Enter',500);await s.diff();await s.wait(5000);await s.diff()},
'glass-carousel-vertical':async(s)=>{await s.key('Tab Tab Enter',400);await s.wait(6000);await s.key('Tab Tab',300);await s.wait(5000)},
'glass-popconfirm-basic':async(s)=>{await s.key('Tab Enter',600);await s.key('Tab Enter',300);await s.wait(2500);await s.diff()},
'glass-slide-to-confirm-mirror':async(s)=>{await s.key('Tab Tab');await s.p.keyboard.down('Space');await s.p.waitForTimeout(1500);await s.p.keyboard.up('Space');await s.wait(2500);await s.wait(3000)},
'glass-editable-text-basic':async(s)=>{await s.key('Tab Enter',500);await s.type('Porto');await s.key('Enter',700);await s.wait(1500);await s.diff()},
'glass-calendar-basic':async(s)=>{await s.key('Tab Tab Enter',500);await s.diff();await s.key('ArrowRight Enter',600);await s.key('Escape',400)},
'glass-choice-card-basic':async(s)=>{await s.key('Tab ArrowDown ArrowUp ArrowUp',300)},
'glass-collapsible-basic':async(s)=>{await s.key('Tab Enter',500);await s.diff()},
}
module.exports=async({open})=>{for(const [n,f] of Object.entries(S)){if(process.env.ONLY&&!process.env.ONLY.split(',').some(x=>n.includes(x)))continue;console.log('\n## '+n);let p;try{p=await open(n,{nogl:true,viewport:{width:900,height:900}});await p.waitForTimeout(900);const s=await session(p);await f(s)}catch(e){console.log('ERR',e.message.slice(0,200))}await p?.context().close()}}
