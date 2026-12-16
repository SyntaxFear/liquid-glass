module.exports=async({open,ok})=>{
 const BUSY=()=>{const f=()=>{const t=performance.now();while(performance.now()-t<45);requestAnimationFrame(f)};requestAnimationFrame(f)}
 const FIRST=()=>{const O=window.IntersectionObserver;window.IntersectionObserver=class extends O{constructor(cb,o){super((e,s)=>{if(e.length>1&&e[0].isIntersecting!==e.at(-1).isIntersecting)window.__two=(window.__two??0)+1;cb([e[0]],s)},o)}}}
 const HOLD=first=>{const O=window.IntersectionObserver;window.__two=0;window.IntersectionObserver=class extends O{constructor(cb,o){let all=[],timer=0;super((e,s)=>{all.push(...e);clearTimeout(timer);timer=setTimeout(()=>{const b=all;all=[];if(b[0].isIntersecting!==b.at(-1).isIntersecting)window.__two++;cb(first?[b[0]]:b,s)},300)},o)}}}
 const round=async(p,side)=>{await p.evaluate(s=>[...document.querySelectorAll('main button')].find(b=>b.textContent.trim()===s).click(),side)
  // drawn at all within 4 s?
  const r=await p.evaluate(async()=>{const t0=performance.now();for(;;){await new Promise(f=>setTimeout(f,60));const c=document.querySelector('[role=dialog] canvas');if(c&&c.width>1){const g=c.getContext('2d');if(!g)return'no 2d';const d=g.getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=4*97)if(d[i]>0)n++;if(n>20)return Math.round(performance.now()-t0)}if(performance.now()-t0>4000)return-1}})
  await p.keyboard.press('Escape');await p.waitForFunction(()=>!document.querySelector('[role=dialog]'),null,{timeout:20000});return r}
 for(const first of [false,true]){const p=await open('glass-zz-sheets');await p.addInitScript(HOLD,first);await p.reload();await p.waitForSelector('main button');await p.waitForTimeout(2500)
  for(const side of first?['right','bottom']:['bottom','top','left','right']){const S=[];for(let i=0;i<8;i++)S.push(await round(p,side));const two=await p.evaluate(()=>{const n=window.__two;window.__two=0;return n});const none=S.filter(x=>x===-1).length
   if(first)console.log(`control (first of a batch) ${side}: ${none} of 8 empty; mixed batches ${two}`);else ok(`batched, ${side}: 0 of 8 empty`,none===0,`mixed batches ${two}; ${S.join(' ')}`)}
  await p.context().close()}
 const p=await open('glass-zz-sheets',{reduced:true})
 for(const side of ['step left','step right','step top']){await p.evaluate(s=>[...document.querySelectorAll('main button')].find(b=>b.textContent.trim()===s).click(),side);await p.waitForTimeout(1500)
  const s=await p.evaluate(async()=>{const d=document.querySelector('[role=dialog]');const at=()=>{const r=d.getBoundingClientRect();return[Math.round(r.left),Math.round(r.top)]};const from=at(),S=[];d.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',code:'Escape',bubbles:true,cancelable:true}));for(;;){if(!d.isConnected)break;S.push([...at(),+(+getComputedStyle(d).opacity).toFixed(2)]);await new Promise(requestAnimationFrame)}return{from,held:d.style.getPropertyValue('--glass-sheet-held'),S}})
  ok(`${side}: stands still`,s.S.every(x=>Math.abs(x[0]-s.from[0])<2&&Math.abs(x[1]-s.from[1])<2),JSON.stringify([s.from,s.held,s.S.at(-1)]))}
 await p.context().close()
}
