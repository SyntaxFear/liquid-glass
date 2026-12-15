const lib=require('/home/user/liquid-glass/.work/tools/lib.cjs'),fs=require('fs'),path=require('path')
const cp=require('child_process'),ex=cp.execSync,tree=lib.tree
lib.tree=(t)=>t==='e7'||t==='fx'?__dirname+'/'+t:tree(t)
// our scenes go beside the demos of the lab
cp.execSync=(c,o)=>{const m=/\.lab\/\d+/.exec(c);if(m){const lab=path.join(o.cwd,m[0]);fs.copyFileSync(__dirname+'/scenes/mx.tsx',lab+'/mx.tsx');let s=fs.readFileSync(lab+'/main.tsx','utf8');s=s.replace("const q =","const demosX = 0\nconst q =").replace('Promise.all(ids.map((d) =>','Promise.all(ids.map((d) => d === "mx" ? import("./mx") as any :');fs.writeFileSync(lab+'/main.tsx',s)}return ex(c,o)}
if(require.main===module){const [t,f,e]=process.argv.slice(2);lib.run(t,require(path.resolve(f)),{engine:e})}
module.exports=lib
