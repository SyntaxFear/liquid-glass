// keys, wheel and fling while things come; 1000 messages
const fs=require('fs');const T0=fs.readFileSync(__dirname+'/s.cjs','utf8').match(/const T0=`\(\$\{(function[\s\S]*?\n\})\}\)\(\)`/)[1]
const st=()=>[Math.round(b().scrollTop),b().scrollHeight]
module.exports=async({open})=>{
 const go=async(d,o,f)=>{const p=await open(d,{theme:'dark',nogl:true,height:700,...o});await p.evaluate('('+T0+')()');try{await f(p)}catch(e){console.log('ERR',e.message.slice(0,200))}await p.context().close()}
 const foc=(p)=>p.evaluate(()=>b().focus())
 await go('chat',{},async p=>{await foc(p);const l=[];for(const k of ['PageUp','PageUp','PageDown','Home','End','Home']){await p.keyboard.press(k);await p.waitForTimeout(900);l.push(k,(await p.evaluate(st))[0])}console.log('keys',l.join(' '))})
 // a press of Page Up while something above it changes its size, and a message arrives
 for(const what of ['none','above','below'])await go('chat',{},async p=>{await foc(p);await p.evaluate(()=>{at(41)});await p.waitForTimeout(400);const [a]=await p.evaluate(st);await p.evaluate(()=>{window.t=track('[data-id="41"]')});await p.keyboard.press('PageUp');await p.waitForTimeout(60);
  if(what!=='none')await p.evaluate((w)=>set(a=>w==='above'?a.map(m=>m.id===5?{...m,kind:'tall'}:m):[...a,{id:60,from:'them'}]),what);await p.waitForTimeout(1200);console.log('PageUp with',what,await p.evaluate(()=>t()))})
 await go('older',{},async p=>{await foc(p);await p.keyboard.press('Home');await p.waitForTimeout(2600);console.log('Home with older',await p.evaluate(st),await p.evaluate(()=>[...document.querySelectorAll('[data-id]')].find(e=>window.y('[data-id="'+e.dataset.id+'"]')>=0)?.dataset.id).catch(e=>'?'))})
 // fling on a phone up to the start, older ones loading
 await go('older',{phone:true},async p=>{const c=await p.context().newCDPSession(p);await p.evaluate(()=>{window.slow=250;window.J=[];let pt=null,ph=0,el=null,y=0;const f=()=>{const top=b().getBoundingClientRect().top;if(el&&el.isConnected){const ny=el.getBoundingClientRect().top-top;J.push(Math.round(ny-y))}el=[...document.querySelectorAll('[data-id]')].find(e=>e.getBoundingClientRect().top>=top);y=el.getBoundingClientRect().top-top;requestAnimationFrame(f)};f()});
  const r=await p.locator('[data-slot=scroll-area-viewport]').boundingBox();for(let i=0;i<5;i++){await c.send('Input.synthesizeScrollGesture',{x:r.x+150,y:r.y+80,yDistance:260,speed:3500,preventFling:false,gestureSourceType:'touch'});await p.waitForTimeout(500)}
  await p.waitForTimeout(1500);const j=await p.evaluate(()=>J);console.log('fling: end',await p.evaluate(st),'messages',await p.locator('[data-id]').count(),'biggest steps',[Math.max(...j),Math.min(...j)])})
 await go('thousand',{},async p=>{const m=await p.evaluate(async()=>{const l=[];const f=async(n,g)=>{const t=performance.now();g();await new Promise(r=>requestAnimationFrame(()=>{const c=new MessageChannel();c.port1.onmessage=r;c.port2.postMessage(0)}));l.push(n+' '+Math.round(performance.now()-t))};for(let i=0;i<4;i++)await f('scroll',()=>{b().scrollTop-=900});await w(300);const t=track('[data-id="985"]');for(let i=0;i<3;i++)await f('append',()=>set(a=>[...a,{id:a.at(-1).id+1,from:'them'}]));await f('prepend',()=>set(a=>[...Array.from({length:20},(_,i)=>({id:a[0].id-20+i})),...a]));await w(500);return [l.join(', '),t()]});console.log('1000',JSON.stringify(m))})
}
