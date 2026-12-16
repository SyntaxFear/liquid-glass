const O=__dirname+'/'
const FAKE=()=>{const md={getUserMedia:async()=>{const c=new AudioContext(),o=c.createOscillator(),g=c.createGain(),l=c.createOscillator(),lg=c.createGain(),d=c.createMediaStreamDestination();g.gain.value=.25;l.frequency.value=2.3;lg.gain.value=.2;l.connect(lg).connect(g.gain);o.frequency.value=220;o.connect(g).connect(d);o.start();l.start();await c.resume();return d.stream}};Object.defineProperty(navigator,'mediaDevices',{get:()=>md})}
module.exports=async({open,ok})=>{
 const shot=async(p,n)=>p.locator('main').screenshot({path:O+n+'.png'})
 const W=(p,ms)=>p.evaluate(async(ms)=>{const o=[],t=performance.now(),e=document.querySelector('[data-glass-voice]');while(performance.now()-t<ms){const r=e.getBoundingClientRect(),i=e.querySelector('[inert],div>div'),c=i&&getComputedStyle(i);o.push(Math.round(performance.now()-t)+':'+Math.round(r.width)+(c?'/'+(+c.opacity).toFixed(2):''));await new Promise(requestAnimationFrame)}return o.join(' ')},ms)
 for(const [theme,reduced] of [['light',false],['dark',false],['light',true]]){
  const t=theme+(reduced?'-red':'')
  let p=await open('glass-voice-input-basic',{theme,reduced}); await p.evaluate(FAKE)
  await p.getByRole('button',{name:/record/i}).click(); console.log(t,'open',await W(p,900)); await p.waitForTimeout(700); await shot(p,'vo-open-'+t)
  await p.keyboard.press('Tab');
  await p.locator('[data-glass-voice] > button').click(); console.log(t,'close',await W(p,600)); await p.waitForTimeout(900); await shot(p,'vo-sent-'+t); await p.context().close()
  if(reduced) continue
  p=await open('glass-voice-input-hold',{theme}); await p.evaluate(FAKE); const b=await p.locator('[data-glass-voice] > button').boundingBox(); await p.mouse.move(b.x+20,b.y+20); await p.mouse.down(); await p.waitForTimeout(1400); await shot(p,'vo-hold-'+t); await p.mouse.move(b.x-160,b.y+20,{steps:6}); await p.waitForTimeout(400); await shot(p,'vo-armed-'+t); await p.mouse.up(); await p.waitForTimeout(700); await shot(p,'vo-away-'+t); await p.context().close()
  p=await open('glass-voice-input-transcribe',{theme}); await p.locator('[data-glass-voice] > button').click(); await p.waitForTimeout(1200); await shot(p,'vo-denied-'+t); await p.context().close()
  p=await open('glass-prompt-input-basic',{theme}); await p.evaluate(FAKE); const v=p.locator('[data-glass-voice] > button'); if(await v.count()){await v.click(); await p.waitForTimeout(1300); await shot(p,'vo-prompt-'+t)} await p.context().close()
 }
 let p=await open('glass-message-scroller-basic',{reduced:true}); await p.locator('[role=log]').hover(); await p.mouse.wheel(0,-260);
 console.log('red jump',await p.evaluate(async()=>{const o=[],t=performance.now();while(performance.now()-t<600){const e=document.querySelector('[data-glass-skip].bottom-3 > div');if(e){const c=getComputedStyle(e);o.push(c.opacity.slice(0,4)+'/'+c.scale)}await new Promise(requestAnimationFrame)}return o.join(' ')})); await p.context().close()
 p=await open('glass-questionnaire-basic',{reduced:true}); await p.locator('[role=radio]').first().click({force:true});
 console.log('red q',await p.evaluate(async()=>{const o=[],t=performance.now();while(performance.now()-t<900){o.push([...document.querySelectorAll('[role=group] fieldset [data-left], [role=group] fieldset div:has(> .px-3\\.5)')].map(e=>getComputedStyle(e).translate+'/'+(+getComputedStyle(e).opacity).toFixed(1)).join(','));await new Promise(requestAnimationFrame)}return [...new Set(o)].join(' | ')})); await p.context().close()
 p=await open('glass-questionnaire-basic'); await p.locator('[role=radio]').first().click({force:true});
 console.log('q',await p.evaluate(async()=>{const o=[],t=performance.now();while(performance.now()-t<1200){o.push(Math.round(performance.now()-t)+':'+document.querySelector('[data-glass-host]')?.offsetHeight+' '+[...document.querySelectorAll('fieldset [data-left], fieldset div:has(> .px-3\\.5)')].map(e=>getComputedStyle(e).translate+'/'+(+getComputedStyle(e).opacity).toFixed(1)).join(','));await new Promise(requestAnimationFrame)}return o.join(' | ')})); await p.context().close()
}
