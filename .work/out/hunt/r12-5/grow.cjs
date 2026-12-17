// Which mounts are still in memory after 12 rounds? OPEN=1 presses the first trigger before taking it away.
const ids=(process.env.IDS??'glass-input-basic').split(',')
module.exports=async({ok,open})=>{
  const p=await open('life',{nogl:!process.env.GL,width:900,height:760,wait:400,theme:'light'}),cdp=await p.context().newCDPSession(p)
  await cdp.send('Performance.enable')
  const m=async()=>{for(let i=0;i<3;i++){await cdp.send('HeapProfiler.collectGarbage');await p.waitForTimeout(40)}const r=Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(x=>[x.name,x.value]));return[r.Nodes,r.JSEventListeners,(r.JSHeapUsedSize/1e6).toFixed(1)]}
  for(const id of ids){
    await p.evaluate(async(id)=>{await load(id);window.W=[]},id);const out=[]
    for(let k=0;k<+(process.env.N??12);k++){
      await p.evaluate(()=>{mount();const s=document.querySelector('[data-stage]');W.push(new WeakRef(s))});await p.waitForTimeout(150)
      if(process.env.OPEN){const t=await p.evaluate(()=>{const s=document.querySelector('[data-stage]');const e=[...s.querySelectorAll('[aria-haspopup],[role=combobox]')].find(e=>e.getClientRects().length)??s.querySelector('button,input,textarea,[tabindex]');if(!e)return null;const b=e.getBoundingClientRect();return[b.left+Math.min(40,b.width/2),b.top+b.height/2,s.dataset.stage.includes('context')]});if(t)await p.mouse.click(t[0],t[1],{button:t[2]?'right':'left'});await p.waitForTimeout(200)}
      await p.evaluate(()=>unmount());await p.waitForTimeout(60)
      if(k%4===3){await p.waitForTimeout(400);out.push((await m()).join('/'))}
    }
    const alive=await p.evaluate(()=>W.map(r=>r.deref()?1:0).join(''))
    const n=[...alive].filter(c=>c==='1').length;console.log(n>3?'FAIL':'PASS',id,alive,out.join('  '))
  }
}
