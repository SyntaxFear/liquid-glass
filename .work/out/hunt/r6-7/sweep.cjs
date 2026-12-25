const fs=require('fs'),C=fs.readFileSync(__dirname+'/clock.js','utf8'),{execSync}=require('child_process')
const LITE=process.env.LITE==='1';const ids=(process.env.IDS||'').split(',').filter(Boolean),OUT=process.env.OUT||__dirname+'/sweep.jsonl',MAX=+process.env.MAX||6,LIMIT=+process.env.LIMIT||540000,RED=process.env.RED==='1'
module.exports=async({browser,url})=>{const T=Date.now(),q=[...ids]
 const worker=async()=>{let p,n=0
  const fresh=async()=>{await p?.context().close();const c=await browser.newContext({viewport:{width:900,height:760},colorScheme:'dark',reducedMotion:RED?'reduce':'no-preference'});await c.addInitScript(C);if(process.env.NOGL)await c.addInitScript(()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /webgl/.test(t)?null:g.call(this,t,...a)}});p=await c.newPage();p.setDefaultTimeout(60000);p.on('pageerror',e=>fs.appendFileSync(OUT+'.err',cur+' PE '+e.message.slice(0,200)+'\n'));p.on('console',m=>m.type()==='error'&&!/404|favicon|ERR_/.test(m.text())&&fs.appendFileSync(OUT+'.err',cur+' CE '+m.text().slice(0,200)+'\n'));await p.goto(`${url}index.html?d=none&theme=dark`);await p.waitForSelector('[data-stage]',{state:'attached'});await p.evaluate(INPAGE);n=0}
  let cur=''
  while(q.length&&Date.now()-T<LIMIT-60000){const id=cur=q.shift();const out={id,steps:[]},t0=Date.now()
   try{if(!p||n++>12)await fresh()
    await p.mouse.move(2,2)
    await p.evaluate(async(id)=>{__hold();await mount(id);for(let i=0;i<40;i++){await __settle();if(document.querySelector('[data-stage] > *'))break};__mark();await __tick(1500,33)},id)
    const step=async(name,ms,extra)=>{const r=await p.evaluate(async([ms])=>{await __tick(ms,33);const r=[__rows.slice(),__log.slice()];__rows.length=0;__mark();return r},[ms]);out.steps.push({name,extra,rows:r[0],log:r[1]});return r}
    await step('mount',1)
    const targets=await p.evaluate(MAX=>__targets(document.querySelector('[data-stage]'),MAX),MAX)
    const use=async(t,inner)=>{ if(Date.now()-t0>100000)return
      const at=await p.evaluate(i=>__aim(i),t.i);if(!at)return
      await p.mouse.move(at[0],at[1]);await step('hover',LITE?167:300,t)
      const pops=await p.evaluate(()=>__pops())
      await p.evaluate(()=>{window.__lit?.clear()});await p.mouse.down();await step("down",LITE?117:250,t);await p.mouse.up();await step('up',LITE?500:800,t)
      const now=await p.evaluate(()=>__pops())
      if(now>pops){if(!inner){const its=await p.evaluate(()=>__targets(__top(),6));for(const s of its){s.inner=1;const a2=await p.evaluate(i=>__aim(i),s.i);if(!a2)continue;await p.mouse.move(a2[0],a2[1]);await step('hover',200,s);await p.evaluate(()=>{window.__lit?.clear()});await p.mouse.down();await step("down",LITE?117:250,s);await p.mouse.up();await step('up',500,s);if(await p.evaluate(()=>__pops())<=pops)break}}
        for(let k=0;k<3&&await p.evaluate(()=>__pops())>pops;k++){await p.keyboard.press('Escape');await step('escape',700,t)}}
      else if(!LITE&&!inner&&t.press){await p.mouse.down();await p.mouse.up();await step('again',800,t)}
      await p.mouse.move(2,2);await step('leave',250,t)}
    for(const t of targets)await use(t)
    await p.evaluate(()=>{__watch=null;unmount()})
   }catch(e){out.err=e.message.slice(0,200);p=null}
   out.ms=Date.now()-t0;fs.appendFileSync(OUT,JSON.stringify(out)+'\n')}}
 await Promise.all([worker(),worker()]);if(q.length)console.log('LEFT',q.length)}
const INPAGE=`(()=>{
 addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(a)e.preventDefault()});
 const SEL='button,[role=button],[role=tab],[role=checkbox],[role=radio],[role=switch],[role=option],[role^=menuitem],[role=combobox],[role=treeitem],[role=slider],a[href],input:not([type=hidden]),textarea,summary,[contenteditable=true],[data-glass-pick],[data-glass-item]'
 const seen=(e)=>{const r=e.getBoundingClientRect();return r.width>6&&r.height>6&&e.checkVisibility({opacityProperty:true,visibilityProperty:true})&&!e.disabled&&e.getAttribute('aria-disabled')!=='true'&&!e.closest('[inert]')}
 let T=[]
 window.__targets=(box,max)=>{if(!box)return[];const sig=new Set,o=[];for(const e of box.querySelectorAll(SEL)){if(!seen(e))continue;const r=e.getBoundingClientRect();const k=[e.tagName,e.getAttribute('role'),e.dataset.slot,Math.round(r.height/4),Math.abs(r.width-r.height)<3,String(e.className).replace(/\\s+/g,' ').slice(0,160)].join('|');if(sig.has(k))continue;sig.add(k);const i=T.push(e)-1;const inp=/INPUT|TEXTAREA/.test(e.tagName)||e.isContentEditable;o.push({i,n:__name(e),slot:e.dataset.slot||'',role:e.getAttribute('role')||e.tagName.toLowerCase(),h:Math.round(r.height),w:Math.round(r.width),pick:e.hasAttribute('data-glass-pick'),item:e.hasAttribute('data-glass-item'),host:!!e.closest('[data-glass-host]'),self:e.hasAttribute('data-glass-host'),inGlass:!!e.closest('[data-glass-host],[data-glass-popup]'),press:!inp})}
  const st=Math.max(1,o.length/max);const pick=[];for(let k=0;k<o.length&&pick.length<max;k+=st)pick.push(o[Math.floor(k)]);return pick}
 window.__aim=(i)=>{const e=T[i];if(!e||!e.isConnected||!seen(e))return null;let r=e.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight){e.scrollIntoView({block:'center'});r=e.getBoundingClientRect()}
  const host=e.closest('[data-glass-host]');__watch=()=>{if(!e.isConnected)return null;const s=getComputedStyle(e),r=e.getBoundingClientRect(),h=host&&host!==e?host.getBoundingClientRect():null;let sh=0,gl=0;for(const [k,v] of (window.__lit??new Map)){if(k?.isConnected){sh=Math.max(sh,v[0]);gl=Math.max(gl,v[1],v[2])}}
   return [+r.width.toFixed(1),+r.height.toFixed(1),s.scale,+(+s.opacity).toFixed(2),s.backgroundColor,h?+h.width.toFixed(1):0,+sh.toFixed(2),+gl.toFixed(2)]}
  return [r.left+Math.min(r.width/2,r.width-4),r.top+r.height/2]}
 const pops=()=>[...document.querySelectorAll('[role=dialog],[role=alertdialog],[role=menu],[role=listbox],[data-glass-popup]')].filter(e=>e.getClientRects().length&&!e.closest('[data-closed],[data-ending-style]')&&e.checkVisibility({visibilityProperty:true}))
 window.__pops=()=>pops().length; window.__top=()=>pops().pop()
})()`
