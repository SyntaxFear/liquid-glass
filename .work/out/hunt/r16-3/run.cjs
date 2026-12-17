// helpers shared by the scripts
const T=(p,n)=>p.waitForTimeout(n)
module.exports=(open,ok)=>{const only=(process.env.ONLY||'').split(',').filter(Boolean)
 const S=async(n,f,o={})=>{if(only.length&&!only.includes(n))return;const p=await open(n,{nogl:true,wait:900,...o});const log=()=>p.evaluate(()=>window.log.splice(0));const say=async(k,v)=>console.log(' ',n,'|',k,'|',typeof v==='string'?v:JSON.stringify(v),JSON.stringify(await log()));const b=(name,o)=>p.getByRole('button',{name,exact:true,...o});try{p.setDefaultTimeout(5000);await f(p,say,b)}catch(e){console.log('!!',n,e.message.slice(0,500))}await p.context().close()}
 const foc=(p)=>p.evaluate(()=>{const a=document.activeElement;return a.tagName+'|'+(a.getAttribute('aria-label')||a.innerText||a.id||'').slice(0,50)})
 const txt=(p,q)=>p.evaluate((q)=>[...document.querySelectorAll(q)].map(e=>(e.innerText||'').replace(/\s+/g,' ').trim()),q)
 const box=(p,q)=>p.evaluate((q)=>[...document.querySelectorAll(q)].map(e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(v=>Math.round(v*10)/10)}),q)
 const fd=(p,q='form')=>p.evaluate((q)=>[...new FormData(document.querySelector(q))].map(([k,v])=>k+'='+(typeof v==='string'?v.slice(0,40):v)),q)
 return {S,T,foc,txt,box,fd}}
