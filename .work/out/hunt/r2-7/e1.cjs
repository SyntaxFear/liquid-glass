process.env.BARS='1'
const D=__dirname+'/'
const T0=Date.now(); const log=(...a)=>console.log(((Date.now()-T0)/1000).toFixed(1),...a)
const F=(p)=>p.evaluate(()=>{const e=document.activeElement;return e.tagName+' '+(e.getAttribute('aria-label')||e.textContent.slice(0,40))})
const part=async(n,f)=>{try{await f()}catch(e){log('ERR',n,e.message.slice(0,200))}}
const theme=(p,t)=>p.evaluate(t=>{document.documentElement.dataset.theme=t},t)
module.exports=async({open,ok})=>{
  let p; const o={theme:'dark',width:900,height:900,nogl:true}
  await part('one',async()=>{p=await open('m-one',{...o,height:1500}); await p.waitForTimeout(800); await p.screenshot({path:D+'one.png'})
   await p.locator('[data-x=a] button').first().focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(300); log('alone tile',await F(p)); await p.waitForTimeout(900); log('later',await F(p)); await p.locator('[data-x=b] button').first().focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(300); log('alone row',await F(p)); await p.context().close()})
  await part('stream',async()=>{p=await open('m-stream',o); const st=()=>p.evaluate(()=>{const v=document.querySelector('[data-slot=scroll-area-viewport]');return [Math.round(v.scrollTop),v.scrollHeight-v.clientHeight-Math.round(v.scrollTop)]+' btn='+[...document.querySelectorAll('button')].filter(b=>/newest|new mess/.test(b.getAttribute('aria-label')||'')).map(b=>b.getAttribute('aria-label'))})
   log('start',await st()); await p.evaluate(()=>stream(60,40)); for(let i=0;i<5;i++){await p.waitForTimeout(400); log('str',await st())}
   await p.mouse.move(450,250); await p.mouse.wheel(0,-150); await p.waitForTimeout(300); log('up',await st()); await p.waitForTimeout(500); log('up',await st()); await p.waitForTimeout(1500); log('ended',await st()); await p.screenshot({path:D+'str1.png'})
   await p.evaluate(()=>say('Hello')); await p.waitForTimeout(500); log('new1',await st()); await p.evaluate(()=>{say('Two');say('Three')}); await p.waitForTimeout(600); log('new3',await st()); await p.screenshot({path:D+'str2.png'}); await p.locator('button[aria-label*="new message"]').click(); await p.waitForTimeout(900); log('jump',await st());
   await p.evaluate(()=>stream(60,30)); await p.waitForTimeout(500); await p.setViewportSize({width:420,height:700}); await p.waitForTimeout(500); log('resized',await st()); await p.waitForTimeout(1700); log('end',await st()); await p.screenshot({path:D+'str3.png'}); await p.setViewportSize({width:900,height:900}); await p.waitForTimeout(500); log('wide',await st()); await p.context().close()})
  for (const d of ['glass-audio-player-basic','glass-audio-player-card','glass-attachment-states','glass-file-upload-basic','glass-compare-slider-basic','glass-image-cropper-basic','glass-qr-code-basic','glass-carousel-basic','glass-avatar-glass','glass-message-basic']) await part(d,async()=>{p=await open(d,{theme:'dark',width:900,height:640}); await theme(p,'light'); await p.waitForTimeout(1100); await p.screenshot({path:D+'tl-'+d+'.png'}); await theme(p,'dark'); await p.waitForTimeout(1100); await p.screenshot({path:D+'td-'+d+'.png'}); await p.context().close()})
}
