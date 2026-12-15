const fs=require('fs'),path=require('path');const audit=require('./audit.js')
const all=fs.readdirSync('/home/user/liquid-glass/src/docs/demos').map(f=>f.replace('.tsx','')).filter(d=>!/sweep/.test(d))
const [i,n]=(process.env.PART||'0/1').split('/').map(Number)
module.exports=async({open})=>{const list=(process.env.D?process.env.D.split(','):all.filter((_,k)=>k%n===i));const T=Date.now();const out=path.join(__dirname,process.env.OUT||'phone');fs.mkdirSync(out,{recursive:true})
 const q=[...list];await Promise.all([0,1,2,3,4,5].map(async()=>{while(q.length&&Date.now()-T<85000){const d=q.shift();if(fs.existsSync(path.join(out,d+'.json')))continue;try{const p=await open(d,{nogl:true,phone:true});const r=await p.evaluate(audit);fs.writeFileSync(path.join(out,d+'.json'),JSON.stringify(r));await p.context().close()}catch(e){console.log(d,e.message.slice(0,200))}}}));console.log('left',q.length)}
