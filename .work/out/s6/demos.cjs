const fs=require('fs'),T=process.argv[2]
const all=fs.readdirSync('/home/user/liquid-glass/src/docs/demos').filter(f=>f.endsWith('.tsx')).map(f=>f.slice(0,-4))
const [a,b]=(process.env.PART||'0/1').split('/').map(Number),ids=all.filter((_,i)=>i%b===a)
module.exports=async({open})=>{for(const [n,o] of [['wide',{}],['phone',{phone:true}]]){const res={};const chunks=[];for(let i=0;i<ids.length;i+=6)chunks.push(ids.slice(i,i+6))
const work=async()=>{for(let c;(c=chunks.shift());){const p=await open(c.join(','),{nogl:true,reduced:true,...o});await p.waitForTimeout(900)
Object.assign(res,await p.evaluate(()=>Object.fromEntries([...document.querySelectorAll('[data-stage]')].map(s=>{const o=s.getBoundingClientRect();return [s.dataset.stage,[...s.querySelectorAll('*')].filter(e=>!e.closest('svg')||e.tagName=='svg').filter(e=>!/^(STYLE|SCRIPT|CANVAS)$/.test(e.tagName)).map(e=>{const r=e.getBoundingClientRect();return [e.tagName+'.'+(e.dataset.slot||'')+'.'+String(e.className.baseVal??e.className).slice(0,50),Math.round(r.x-o.x),Math.round(r.y-o.y),Math.round(r.width*2)/2,Math.round(r.height*2)/2]})]}))));await p.context().close()}}
await Promise.all([work(),work()]);fs.writeFileSync(`/tmp/claude-0/s/327986534439/scratchpad/demos-${T}-${n}-${a}.json`,JSON.stringify(res))}}
