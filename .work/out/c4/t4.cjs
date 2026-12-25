process.env.BARS='1'
module.exports=async({open,ok})=>{for(const phone of [false,true]) for(const slow of [1,6]){
 const p=await open('s-older',{theme:'dark',nogl:true,height:800,query:'n=10&grow=1&total=600',...(phone?{phone:true}:{})});const T=(phone?'phone':'desk')+' x'+slow+' '
 if(slow>1){const c=await p.context().newCDPSession(p);await c.send('Emulation.setCPUThrottlingRate',{rate:slow})}
 const end=()=>p.evaluate(()=>{const b=document.querySelector('[data-slot=scroll-area-viewport]');return Math.round(b.scrollHeight-b.clientHeight-b.scrollTop)})
 const btn=()=>p.evaluate(()=>[...document.querySelectorAll('button')].filter(b=>!b.closest('[inert]')).map(b=>b.ariaLabel).filter(x=>/newest|new mess/.test(x)).join('|'))
 ok(T+'opens at the end',await end()<2)
 await p.evaluate(()=>say('A new one'));await p.waitForTimeout(1100);ok(T+'follows one',await end()<2,await end())
 await p.evaluate(()=>{say('1');say('2');say('3')});await p.waitForTimeout(1100);ok(T+'follows three',await end()<2&&await btn()==='',await btn())
 const far=[];p.evaluate(()=>stream()).catch(()=>{});for(let i=0;i<14;i++){await p.waitForTimeout(120);far.push(await end())}await p.waitForTimeout(slow>1?3500:1500);ok(T+'streamed answer is followed',await end()<2&&Math.max(...far)<90,far.join())
 await p.evaluate(()=>clear());await p.waitForTimeout(200)
 // away, by going to the start: older come, and then new ones
 await p.evaluate(()=>{document.querySelector('[data-slot=scroll-area-viewport]').scrollTop=0});await p.waitForTimeout(1500)
 const n=await p.evaluate(()=>document.querySelectorAll('[data-glass-message]').length);ok(T+'older came, none counted',n>=34&&/newest/.test(await btn()),n+' '+await btn())
 const mark=()=>p.evaluate(()=>{const b=document.querySelector('[data-slot=scroll-area-viewport]').getBoundingClientRect();const m=window.M??=[...document.querySelectorAll('[data-glass-message]')].find(m=>m.getBoundingClientRect().bottom>b.top+30);return Math.round(m.getBoundingClientRect().top-b.top)})
 const a=await mark();await p.evaluate(()=>say('x'));await p.waitForTimeout(400);const b1=await btn();await p.evaluate(()=>{say('y');say('z')});await p.waitForTimeout(400);const b3=await btn();ok(T+'count',/^1 new/.test(b1)&&/^3 new/.test(b3),b1+' / '+b3)
 await p.evaluate(()=>stream());await p.waitForTimeout(300);ok(T+'reading held while it is written',await mark()===a,a+'>'+await mark())
 const c4=await btn();await p.getByRole('button',{name:/new message/}).click();await p.waitForTimeout(slow>1?2500:1500);ok(T+'button goes to the end',await end()<2&&await btn()==='',c4+' '+await end()+await btn())
 await p.evaluate(()=>{document.querySelector('[data-slot=scroll-area-viewport]').scrollTop-=900});await p.waitForTimeout(1800);await p.evaluate(()=>clear());await p.waitForTimeout(300);await p.evaluate(()=>say('mine','me'));await p.waitForTimeout(slow>1?2500:1500);ok(T+'mine goes to the end',await end()<2,await end())
 await p.context().close()}}
