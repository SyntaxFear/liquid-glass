// Tab through each demo: every control reached once, a ring by pixel, no trap
const fs=require('fs'),{ids}=require('./run.cjs'),{PNG}=require('/tmp/claude-0/s/327986534439/scratchpad/axe/node_modules/pngjs')
module.exports=async(x)=>{const theme=process.env.THEME||'dark',L=process.env.IDS?process.env.IDS.split(','):ids;const fc=process.env.FORCED?{forcedColors:'active'}:{}
 await x.each(L,async(id)=>{const p=await x.page(id,{theme,height:1000,...fc});if(process.env.CSS)await p.addStyleTag({content:process.env.CSS});const say=(...a)=>console.log(id,'|',...a)
  const tabs=await p.evaluate(()=>{const F='a[href],button,input,select,textarea,[tabindex],[contenteditable=true],video[controls],audio[controls],summary';window.T=[...document.querySelectorAll(F)].filter(e=>e.tabIndex>=0&&!e.disabled&&!e.closest('[inert]')&&e.type!=='hidden'&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden'&&!(e.type==='radio'&&!e.checked));window.G=new Map();return T.length})
  await p.mouse.move(2,990);let A=PNG.sync.read(await p.screenshot());let n=0,prev=null
  for(;n<60;n++){await p.keyboard.press('Tab');await p.waitForTimeout(330)
   const r=await p.evaluate(()=>{const e=document.activeElement;if(!e||e===document.body)return null;const k=G.get(e)||0;G.set(e,k+1);const b=e.getBoundingClientRect();let q=e,vb=b;while(q&&(vb.width<6||vb.height<6)&&q.parentElement){q=q.parentElement;vb=q.getBoundingClientRect()};return{k,b:[b.x,b.y,b.width,b.height].map(Math.round),v:[vb.x,vb.y,vb.width,vb.height],sy:scrollY,nm:e.tagName.toLowerCase()+'.'+(e.dataset.slot||e.getAttribute('role')||e.type||'')+'«'+(e.getAttribute('aria-label')||e.textContent||e.value||'').trim().slice(0,30)+'»'}})
   if(!r)break;if(r.k){say('AGAIN',r.nm,'after',n);break}
   const B=PNG.sync.read(await p.screenshot());const pad=8;const [X,Y,W,H]=r.v;let ch=0,blue=0
   for(let y=Math.max(0,Y-pad|0);y<Math.min(B.height,Y+H+pad);y++)for(let q=Math.max(0,X-pad|0);q<Math.min(B.width,X+W+pad);q++){const i=(y*B.width+q)*4;const d=Math.abs(A.data[i]-B.data[i])+Math.abs(A.data[i+1]-B.data[i+1])+Math.abs(A.data[i+2]-B.data[i+2]);if(d>60){ch++;if(Math.abs(B.data[i]-50)<40&&Math.abs(B.data[i+1]-145)<35&&B.data[i+2]>200)blue++}}
   const per=2*(Math.min(W,900)+H);if(process.env.V||ch<per*.6||(!process.env.FORCED&&blue<per*.6))say(`RING? ${r.nm} box ${r.b} changed ${ch} blue ${blue} of ~${Math.round(per*2)}`)
   if(r.b[1]<0||r.b[1]+r.b[3]>1000)say('OUT OF SIGHT',r.nm,r.b.join())
   A=B}
  const miss=await p.evaluate(()=>T.filter(e=>!G.has(e)&&e.isConnected&&e.tabIndex>=0).map(e=>e.outerHTML.slice(0,130)));if(miss.length)say('NOT REACHED',miss.length,miss.slice(0,3).join(' ## '));if(n>=60)say('60 stops and no end');say('stops',n,'of',tabs)
  await p.context().close()},4)}
