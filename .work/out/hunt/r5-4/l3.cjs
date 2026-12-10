module.exports=async({open,ok})=>{const O={nogl:true,theme:'dark',width:1000,height:900};
 for(const s of ['sort12','sort40','sort2000']){const p=await open(s,O)
 const track=(fn,ms=700)=>p.evaluate(([f,ms])=>new Promise(r=>{const o=[],t=performance.now();const g=()=>{const c=document.querySelector('[data-case]');o.push(Math.round(performance.now()-t)+':'+Math.round(c.firstElementChild.getBoundingClientRect().height));performance.now()-t<ms?requestAnimationFrame(g):r(o)};eval(f);g()}),[fn,ms])
 const thin=(a)=>a.filter((_,i)=>i%Math.ceil(a.length/25)==0).join(' ')
 console.log(s,'none',thin(await track('so.set([])',2500)));console.log(s,'back',thin(await track(`so.many(${s.slice(4)})`,s=='sort2000'?12000:2500)));console.log(' del',thin(await track("so.del('r1')",1500)))
 await p.context().close()}}
