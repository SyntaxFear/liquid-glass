process.env.BARS='1'
// In motion: by wheel, by finger, by Home, several batches in a row. What is seen may move no more in one frame than the hand moves it.
const {install}=require('./lib-older.cjs')
module.exports=async({open,ok})=>{
 const N=+(process.env.N||5)
 for(const how of (process.env.HOW||'wheel,touch,home').split(',')) for(const slow of (process.env.SLOW||'1,6').split(','))
 for(const v of (process.env.V||'n=10|n=10&tall=1|n=10&grow=1').split('|')){
  const phone=how==='touch'||process.env.PH==='1'
  const p=await open('s-older',{theme:'dark',nogl:true,height:800,query:v+'&delay=120&total='+(process.env.TOTAL||600)+'',...(phone?{phone:true}:{})})
  let c;if(!process.env.WK){c=await p.context().newCDPSession(p);if(+slow>1)await c.send('Emulation.setCPUThrottlingRate',{rate:+slow})}
  await install(p)
  const box=await p.locator('[data-slot=scroll-area-viewport]').boundingBox();const x=box.x+box.width/2,y=box.y+80
  const info=()=>p.evaluate(()=>({n:B.querySelectorAll('[data-glass-message]').length,top:Math.round(B.scrollTop),loads:window.loads}))
  const out=[];let homeBad=0
  if(how==='home')await p.locator('[data-glass-message]').last().focus()
  for(let i=0;i<N;i++){
   await p.evaluate(()=>{R.worst=0;R.log=[]})
   const a=await info()
   if(how==='wheel'){await p.mouse.move(x,y);for(let k=0;k<30;k++){await p.mouse.wheel(0,-60);await p.waitForTimeout(16)}}
   if(how==='touch'){const t=(type,yy)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y:yy}]});for(let g=0;g<4;g++){await t('touchStart',y);for(let k=1;k<=14;k++){await t('touchMove',y+k*17);await p.waitForTimeout(12)}await t('touchEnd');await p.waitForTimeout(250)}}
   if(how==='home'){await p.keyboard.press('Home')}
   await p.waitForTimeout(how==='home'?1100:500)
   if(how==='home'){const f=await p.evaluate(()=>{const e=document.activeElement,r=e.getBoundingClientRect(),b=B.getBoundingClientRect();return [e.dataset.i??e.tagName,Math.round(r.top-b.top),r.bottom>b.top&&r.top<b.bottom].join('/')});out.push('focus '+f);if(!/true/.test(f))homeBad++}
   const r=await p.evaluate(()=>[R.worst,R.log.join(',')]);const b=await info();out.push(`w${r[0]} (${r[1]}) n${a.n}>${b.n} top${b.top}`)
   if(Math.abs(r[0])>(how==='touch'?170:how==='home'?1e9:+slow*125))homeBad++
  }
  ok(`${how} ${phone?'phone':'desk'} x${slow} ${v}`,!homeBad,'\n    '+out.join('\n    '));await p.context().close()
 }
}
