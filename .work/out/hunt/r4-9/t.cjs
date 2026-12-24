const {samp}=require('./s.cjs'),wait=ms=>new Promise(r=>setTimeout(r,ms))
const rows=()=>[...document.querySelectorAll('tbody tr')].slice(0,9).map(e=>e.dataset.glassRow.slice(0,5)+Math.round(e.getBoundingClientRect().y)+(+getComputedStyle(e).opacity<1?'/'+(+getComputedStyle(e).opacity).toFixed(1):'')).join(' ')+' | '+Math.round(document.getElementById('after').getBoundingClientRect().y)
const del=(p,...i)=>p.evaluate(i=>window.rows(w=>w.filter(r=>!i.includes(r.id))),i)
module.exports=async({open})=>{
 for(const [qs,o] of [['page=6',{}],['n=7',{}],['page=6&sticky=1',{}],['page=6&detail=1',{}],['n=7&stack=1',{width:420}],['n=7&cls=max-h-60',{}],['page=6',{reduced:true}]]) { const p=await open('z-table&'+qs,{nogl:true,...o}); console.log('\n#',qs,JSON.stringify(o)); 
  if(qs.includes('detail')) { await p.locator('tbody button').nth(1).click(); await wait(500) }
  console.log('three fast',await samp(p,rows,async()=>{await del(p,'r01');await wait(80);await del(p,'r02');await wait(80);await del(p,'r04')},600,12))
  console.log('sort then delete midway',await samp(p,rows,async()=>{await p.evaluate(()=>sort([{id:'id',desc:true}]));await wait(90);await del(p,'r06','r22')},600,10))
  console.log('put in first',await samp(p,rows,()=>p.evaluate(()=>window.rows(w=>[{id:'z9',name:'New',total:1},...w])),500,8))
  await p.context().close() }
}
