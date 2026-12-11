module.exports=async({open})=>{
 const samp=(p,click,js,ms)=>p.evaluate(([click,js,ms])=>new Promise(r=>{const f=eval(js),o=[];document.querySelector(click).click();const t0=performance.now();const k=()=>{const t=performance.now()-t0;o.push(Math.round(t)+':'+f());t<ms?requestAnimationFrame(k):r(o.filter((x,i,a)=>!i||x.split(':')[1]!==a[i-1].split(':')[1]).join(' '))};k()}),[click,js,ms])
 for(const reduced of [false,true]){
  let p=await open('glass-data-table-basic',{reduced});console.log('sort',reduced,await samp(p,'thead button',"()=>[...document.querySelectorAll('tbody tr')].slice(0,3).map(e=>Math.round(new DOMMatrix(getComputedStyle(e).transform).m42)).join()",700));await p.context().close()
  p=await open('glass-data-table-detail',{reduced});console.log('detail',reduced,await samp(p,'tbody button',"()=>Math.round(document.querySelector('[data-glass-detail]')?.getBoundingClientRect().height)",600));await p.context().close()
 }
}
