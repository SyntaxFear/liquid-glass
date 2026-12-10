const {session}=require('./k.cjs')
const S={
'glass-context-menu-basic':async(s)=>{await s.key('Tab');await s.key('Shift+F10',700);await s.key('ArrowDown Escape',400);await s.key('Escape',400);await s.key('Tab',200)},
'glass-hover-card-basic':async(s)=>{await s.key('Tab',1200);await s.diff();await s.key('Tab',500);await s.key('Shift+Tab',900);await s.key('Escape',400);await s.key('Tab',900);await s.key('Tab Tab',900)},
'glass-skeleton-basic':async(s)=>{await s.wait(3500);await s.key('Tab');await s.key('Enter',500);await s.diff();await s.wait(4000);await s.diff()},
'glass-toast-basic':async(s)=>{await s.key('Tab');await s.key('Enter',900);await s.key('F6',400);await s.key('Enter',500);await s.key('Shift+Tab',300);await s.wait(6500);await s.diff();
  s.say('three, open the pile');await s.p.evaluate(()=>[...document.querySelectorAll('button')].find(b=>/Notify/.test(b.textContent)).focus());await s.key('Enter Enter Enter',500);await s.key('F6 Enter',700);await s.diff();await s.key('Tab Tab Tab Tab',250);await s.key('Escape',600);await s.diff();await s.wait(7000);await s.diff()},
'glass-data-table-basic':async(s)=>{await s.key('Tab');await s.type('mei',900);await s.type('zzz',900);await s.diff();await s.key('Escape',600);await s.key('Tab',200)},
'glass-top-loading-bar-basic':async(s)=>{await s.key('Tab Tab',150);await s.key('Enter',150);await s.diff();await s.wait(300);await s.wait(3000);await s.diff()},
'glass-video-player-basic':async(s)=>{await s.key('Tab Tab',200);console.log(await s.p.evaluate(()=>document.activeElement.outerHTML.slice(0,400)));await s.key('k m c l j ArrowUp',400);await s.key('Space',400)},
}
module.exports=async({open})=>{const t0=Date.now();for(const [n,f] of Object.entries(S)){if(process.env.ONLY&&!n.includes(process.env.ONLY))continue;console.log('\n## '+n);const p=await open(n,{nogl:true,viewport:{width:900,height:900}});await p.waitForTimeout(700);const s=await session(p);try{await f(s)}catch(e){console.log('ERR',e.message.slice(0,200))}await p.context().close()}}
