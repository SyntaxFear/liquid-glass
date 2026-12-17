// Contexts lost in the middle of an opening (AT ms after the press): does it arrive, is it seen, does it close, open again, and is any host left bare?
const ids=process.env.IDS.split(',')
module.exports=async({open,browser})=>{
  const nc=browser.newContext.bind(browser);browser.newContext=async(o)=>{const c=await nc(o);await c.addInitScript(()=>{window.gls=[];const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){const r=g.call(this,t,...a);if(r&&/webgl/.test(t)&&!gls.some(x=>x.deref()===r))gls.push(new WeakRef(r));return r}});return c}
  const p=await open('life',{width:900,height:760,wait:400,theme:process.env.THEME??'light'})
  const look=()=>p.evaluate(()=>{
    const bare=[],dim=[];let n=0
    for(const h of document.querySelectorAll('[data-glass-ready]')){if(!h.getClientRects().length)continue;const c=[...h.querySelectorAll('canvas')].find(c=>c.closest('[data-glass-ready]')===h);if(!c)continue;const b=c.getBoundingClientRect();if(!b.width||b.bottom<0||b.top>innerHeight||!c.width)continue;const x=c.getContext('2d');if(!x)continue;const d=x.getImageData(0,0,c.width,c.height).data;let any=0;for(let i=3;i<d.length;i+=40)if(d[i]){any=1;break}if(!any)bare.push(h.tagName+'.'+(h.dataset.slot??h.className.slice(0,50)))}
    const pop=[...document.querySelectorAll('[role=dialog],[role=alertdialog],[role=menu],[role=listbox],[data-slot$=popup],[data-glass-popup],[role=tooltip]')].filter(e=>e.getClientRects().length&&!e.closest('[data-glass-left]'))
    for(const e of pop){for(const t of [e,...e.querySelectorAll('button,[role^=menuitem],[role=option],p,h2')].slice(0,12)){if(!t.getClientRects().length||t.closest('[inert]'))continue;n++;let o=1;for(let a=t;a;a=a.parentElement){const s=getComputedStyle(a);if(!s.opacity.startsWith('0.4')&&!s.opacity.startsWith('0.5')&&!s.opacity.startsWith('0.6')&&!s.opacity.startsWith('0.7'))o*=+s.opacity;if(s.visibility==='hidden')o=0;if(a.dataset?.stage)break}if(o<.9)dim.push(t.tagName+' '+(t.textContent??'').slice(0,20)+' '+o.toFixed(2))}}
    return{bare:bare.slice(0,4),pop:pop.length,n,dim:dim.slice(0,4),hosts:document.querySelectorAll('[data-glass-ready]').length}
  })
  for(const id of ids){try{
    p.errs.length=0
    await p.evaluate(async(id)=>{await load(id);mount()},id);await p.waitForTimeout(900)
    const press=async()=>{const t=await p.evaluate(()=>{const s=document.querySelector('[data-stage]');const vis=e=>e.getClientRects().length&&!e.closest('[role=dialog]');const e=[...s.querySelectorAll('[aria-haspopup],[role=combobox]')].find(vis)??[...s.querySelectorAll('button:not([disabled]),input,textarea,[tabindex="0"]')].find(vis);if(!e)return null;const b=e.getBoundingClientRect();return[b.left+Math.min(40,b.width/2),b.top+b.height/2,s.dataset.stage.includes('context')]});if(t)await p.mouse.click(t[0],t[1],{button:t[2]?'right':'left'})}
    await press();await p.waitForTimeout(+(process.env.AT??80))
    const lost=await p.evaluate(()=>{let n=0;for(const r of gls){const g=r.deref();if(g&&!g.isContextLost()){g.getExtension('WEBGL_lose_context')?.loseContext();n++}}gls=[];return n})
    await p.waitForTimeout(2500);let a;for(let i=0;i<8;i++){a=await look();if(!a.dim.length&&!a.bare.length&&i)break;await p.waitForTimeout(700)}
    await p.keyboard.press('Escape');await p.waitForTimeout(900);const b=await look()
    await press();await p.waitForTimeout(3000);let c;for(let i=0;i<10;i++){c=await look();if(!c.dim.length&&!c.bare.length&&c.pop===a.pop)break;await p.waitForTimeout(1200)}
    if(process.env.SHOT)await p.screenshot({path:`lost-${id}.png`})
    await p.keyboard.press('Escape');await p.evaluate(()=>unmount());await p.waitForTimeout(300)
    const bad=a.bare.length||a.dim.length||b.bare.length||c.bare.length||c.dim.length||(a.pop!==c.pop)||p.errs.length
    console.log(bad?'FAIL':'PASS',id,'lost',lost,'| mid',JSON.stringify(a),'| shut',b.pop,JSON.stringify(b.bare),'| again',JSON.stringify(c),p.errs.join('#').slice(0,200))
  }catch(e){console.log('FAIL threw',id,e.message.slice(0,200))}}
}
