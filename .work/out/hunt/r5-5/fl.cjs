// keys, wheel and fling while things come; 1000 messages
const fs=require('fs');const T0=fs.readFileSync(__dirname+'/s.cjs','utf8').match(/const T0=`\(\$\{(function[\s\S]*?\n\})\}\)\(\)`/)[1]
const st=()=>[Math.round(b().scrollTop),b().scrollHeight]
module.exports=async({open})=>{
 const go=async(d,o,f)=>{const p=await open(d,{theme:'dark',nogl:true,height:700,...o});await p.evaluate('('+T0+')()');try{await f(p)}catch(e){console.log('ERR',e.message.slice(0,200))}await p.context().close()}
 // fling on a phone up to the start, older ones loading
 await go('older',{phone:true},async p=>{const c=await p.context().newCDPSession(p);await p.evaluate(()=>{window.slow=250;window.J=[];let pt=null,ph=0,el=null,y=0;const f=()=>{const top=b().getBoundingClientRect().top;if(el&&el.isConnected){const ny=el.getBoundingClientRect().top-top;J.push(Math.round(ny-y))}el=[...document.querySelectorAll('[data-id]')].find(e=>e.getBoundingClientRect().top>=top);y=el.getBoundingClientRect().top-top;requestAnimationFrame(f)};f()});
  const r=await p.locator('[data-slot=scroll-area-viewport]').boundingBox();const x=r.x+150;for(let i=0;i<6;i++){await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y:r.y+60}]});for(let k=1;k<=6;k++){await c.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y:r.y+60+k*42}]});await p.waitForTimeout(12)}await c.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await p.waitForTimeout(700)}
  await p.waitForTimeout(1500);const j=await p.evaluate(()=>J);console.log('fling: end',await p.evaluate(st),'messages',await p.locator('[data-id]').count(),'biggest steps',[Math.max(...j),Math.min(...j)],'steps back',j.filter(x=>x<-2).join(' '))})
}
