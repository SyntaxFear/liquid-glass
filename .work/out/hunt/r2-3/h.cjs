process.env.BARS=process.env.BARS??'1'
const D=__dirname
exports.D=D
// what is open, where, what has the focus
exports.st=(p)=>p.evaluate(()=>{const r=e=>{const b=e.getBoundingClientRect();return [b.left,b.top,b.right,b.bottom].map(x=>Math.round(x*10)/10).join(',')}
 const vis=[...document.querySelectorAll('[data-glass-popup],[role=menu],[role=dialog]')].filter(e=>e.getBoundingClientRect().width>1&&getComputedStyle(e).visibility!=='hidden'&&!e.closest('[data-glass-popup] [data-glass-popup]:not(:popover-open)')&&(e.checkVisibility?.({opacityProperty:true})??true))
 const f=document.activeElement;return {win:innerWidth+'x'+innerHeight+(document.documentElement.scrollWidth>innerWidth?' PAGE-WIDE '+document.documentElement.scrollWidth:''),open:[...new Set(vis)].map(e=>(e.getAttribute('role')||'')+(e.getAttribute('aria-label')?'('+e.getAttribute('aria-label')+')':'')+'['+r(e)+'] '+(e.innerText||'').replace(/\s+/g,' ').slice(0,40)),focus:f===document.body?'BODY':(f.getAttribute('aria-label')||f.innerText||f.tagName).replace(/\s+/g,' ').slice(0,40)+' '+(f.getAttribute('role')||f.tagName)}})
exports.go=(f)=>async({open})=>{const run=async(name,id,opt,g)=>{const t=Date.now();const p=await open(id,opt);const s=(n)=>p.screenshot({path:`${D}/${n}.png`});try{await g(p,s,async(l)=>console.log(' ',l,JSON.stringify(await exports.st(p))))}catch(e){console.log(' ERR',e.message.slice(0,250))}await p.context().close();console.log('^',name,Date.now()-t)};await f(run)}
