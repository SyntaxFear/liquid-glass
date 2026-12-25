module.exports=async({open,browser})=>{
  const nc=browser.newContext.bind(browser);browser.newContext=async(o)=>{const c=await nc(o);await c.addInitScript(()=>{window.gls=[];const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){const r=g.call(this,t,...a);if(r&&/webgl/.test(t))gls.push(r);return r}});return c}
  for(const [lose,where] of [[0],[1,'mid'],[1,'shut'],[1,'open']])for(const id of (process.env.IDS??'glass-dialog-basic').split(',')){
    const p=await open('life',{width:900,height:760,wait:400})
    await p.evaluate(async(id)=>{await load(id);mount()},id);await p.waitForTimeout(1200)
    const t=()=>p.locator('[data-stage] button').first().click({force:true,timeout:3000}).catch(e=>console.log('  no press',e.message.slice(0,80)))
    const kill=()=>lose&&p.evaluate(()=>gls.forEach(g=>g.getExtension('WEBGL_lose_context')?.loseContext()))
    const see=()=>p.evaluate(()=>{const e=document.querySelector('[role=dialog],[role=alertdialog],[role=menu]');if(!e)return'gone';const s=getComputedStyle(e);return s.opacity+' '+[...e.attributes].filter(a=>a.name.startsWith('data-')).map(a=>a.name).join(',')+' anim '+e.getAnimations().map(a=>a.transitionProperty+':'+a.playState+Math.round(a.currentTime)).join(',')})
    await t();await p.waitForTimeout(where==='mid'?80:1800);if(where!=='shut')await kill();await p.waitForTimeout(2000);console.log(id,lose,where,'first:',(await see()).slice(0,300))
    await p.keyboard.press('Escape');await p.waitForTimeout(1200);console.log('   shut:',(await see()).slice(0,100));if(where==='shut'){await kill();await p.waitForTimeout(500)}
    await t();for(const w of [300,1500,4000,4000]){await p.waitForTimeout(w);console.log('   again +'+w,(await see()).slice(0,330))}
    await p.context().close()
  }
}
