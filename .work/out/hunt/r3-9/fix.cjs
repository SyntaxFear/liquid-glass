// node fix.cjs <script>: main with the repairs of patches.cjs tried, and my demos
const fs=require('fs'),path=require('path');const w=fs.writeFileSync
fs.writeFileSync=(f,d,...a)=>{ if(/vite\.config\.ts$/.test(f)) d=d.replace("plugins: [",`plugins: [{ name:'patch', enforce:'pre', transform(code,id){ const n=id.split('/').pop().split('?')[0]; const L=(${JSON.stringify(require('./patches.cjs'))})[n]; if(!L||!/liquid-glass\\/[^/]*$/.test(id))return; for(const [a,b] of L){ if(!code.includes(a)) throw new Error('patch not found in '+n+': '+a.slice(0,60)); code=code.replace(a,()=>b) } return code } }, `); return w(f,d,...a)}
process.env.FIX='1'; require('./my.cjs')
