module.exports=async({open,ok})=>{
 const BUSY=()=>{const f=()=>{const t=performance.now();while(performance.now()-t<45);requestAnimationFrame(f)};requestAnimationFrame(f)}
 const FIRST=()=>{const O=window.IntersectionObserver;window.IntersectionObserver=class extends O{constructor(cb,o){super((e,s)=>{if(e.length>1&&e[0].isIntersecting!==e.at(-1).isIntersecting)window.__two=(window.__two??0)+1;cb([e[0]],s)},o)}}}
 const round=async(p,side)=>{await p.evaluate(s=>[...document.querySelectorAll('main button')].find(b=>b.textContent.trim()===s).click(),side)
  // drawn at all within 4 s?
  const r=await p.evaluate(async()=>{const t0=performance.now();for(;;){await new Promise(f=>setTimeout(f,60));const c=document.querySelector('[role=dialog] canvas');if(c&&c.width>1){const g=c.getContext('2d');if(!g)return'no 2d';const d=g.getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=4*97)if(d[i]>0)n++;if(n>20)return Math.round(performance.now()-t0)}if(performance.now()-t0>4000)return-1}})
  await p.keyboard.press('Escape');await p.waitForFunction(()=>!document.querySelector('[role=dialog]'),null,{timeout:20000});return r}
 let p=await open('glass-zz-sheets');await p.evaluate(BUSY);let empty=0
 for(const side of ['bottom','top','left','right']){const S=[];for(let i=0;i<8;i++)S.push(await round(p,side));empty+=S.filter(x=>x===-1).length;ok(`${side}: 8 of 8 have glass`,S.every(x=>typeof x==='number'&&x>0),S.join(' '))}
 await p.context().close()
 // the control: observers told the first of a batch, as before the repair
 p=await open('glass-zz-sheets');await p.addInitScript(FIRST);await p.reload();await p.waitForSelector('main button');await p.waitForTimeout(1200);await p.evaluate(BUSY);const S=[];for(let i=0;i<8;i++)S.push(await round(p,'right'));console.log('control, first entry only, right:',S.join(' '),'| batches that disagree:',await p.evaluate(()=>window.__two??0));await p.context().close()
 // B
 p=await open('glass-zz-sheets',{reduced:true})
 for(const side of ['bottom','top','left','right','step bottom','step top','step left','step right']){await p.evaluate(s=>[...document.querySelectorAll('main button')].find(b=>b.textContent.trim()===s).click(),side);await p.waitForTimeout(900)
  const s=await p.evaluate(async()=>{const d=document.querySelector('[role=dialog]');const at=()=>{const r=d.getBoundingClientRect();return[Math.round(r.left),Math.round(r.top)]};const from=at(),S=[],t0=performance.now();d.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',code:'Escape',bubbles:true,cancelable:true}));await new Promise(done=>{const f=()=>{const t=Math.round(performance.now()-t0);if(!d.isConnected)return S.push([t,'gone']),done();S.push([t,...at(),+(+getComputedStyle(d).opacity).toFixed(2)]);t>5000?done():requestAnimationFrame(f)};f()});return{from,S}})
  const live=s.S.filter(x=>x[1]!=='gone');ok(`reduced, ${side}: stands and fades`,live.every(x=>Math.abs(x[1]-s.from[0])<2&&Math.abs(x[2]-s.from[1])<2)&&live.at(-1)[3]===0&&s.S.at(-1)[1]==='gone',JSON.stringify([s.from,live.at(-1),s.S.at(-1)]))}
 await p.context().close()
}
