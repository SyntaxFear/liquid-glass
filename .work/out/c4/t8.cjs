process.env.BARS='1'
module.exports=async({open})=>{const p=await open('s-older',{theme:'dark',nogl:true,phone:true,query:'n=10&grow=1&total=600&delay=120'});const c=await p.context().newCDPSession(p)
 await p.evaluate(()=>{const B=document.querySelector('[data-slot=scroll-area-viewport]');const d=Object.getOwnPropertyDescriptor(Element.prototype,'scrollTop');window.L=[];const t0=performance.now(),T=()=>Math.round(performance.now()-t0);const g=()=>Math.round(d.get.call(B));Object.defineProperty(B,'scrollTop',{get(){return d.get.call(this)},set(v){L.push(T()+' SET '+Math.round(v)+' was '+g());d.set.call(this,v)}})
  const top=()=>B.getBoundingClientRect().top;let was;const V=()=>[...B.querySelectorAll('[data-glass-message]')].filter(e=>{const r=e.getBoundingClientRect();return r.bottom>top()&&r.top<top()+B.clientHeight}).map(e=>e.dataset.i+'@'+Math.round(e.getBoundingClientRect().top-top()));
  B.addEventListener('scroll',()=>L.push(T()+' scroll '+g()+' h'+B.scrollHeight+' '+V()[0]),{capture:true});
  new ResizeObserver(()=>L.push(T()+' RO h'+B.scrollHeight+' '+g()+' '+V()[0])).observe(B.querySelector('[role=log]'))
  const f=()=>{L.push(T()+' frame '+g()+' h'+B.scrollHeight+' '+V().slice(0,3));requestAnimationFrame(f)};f()})
 const box=await p.locator('[data-slot=scroll-area-viewport]').boundingBox(),x=box.x+box.width/2,y=box.y+80;const t=(type,yy)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y:yy}]})
 for(let i=0;i<(+process.env.I||12);i++){for(let g=0;g<4;g++){await t('touchStart',y);for(let k=1;k<=14;k++){await t('touchMove',y+k*17);await p.waitForTimeout(12)}await t('touchEnd');await p.waitForTimeout(250)}await p.waitForTimeout(500+Math.random()*60)}
 const L=await p.evaluate(()=>L);let prev;L.forEach((l,i)=>{const m=l.match(/frame (\d+) h(\d+) (.*)/);if(!m)return;const at=Object.fromEntries(m[3].split(',').map(s=>s.split('@')));if(prev)for(const k in prev)if(at[k]!==undefined){if(Math.abs(at[k]-prev[k])>80)console.log('JUMP\n'+L.slice(Math.max(0,i-9),i+4).join('\n'));break}prev=at})
}
