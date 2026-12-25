// lab with fixtures of mine (fx/*.tsx, demo ids starting with zz-)
const L=require('../../tools/lib.cjs'),fs=require('fs'),path=require('path')
const w=fs.writeFileSync
const b=L.build
L.build=(t)=>{fs.writeFileSync=(f,d,...a)=>{ if(String(f).includes('/.lab/')&&f.endsWith('main.tsx')){fs.mkdirSync(path.join(path.dirname(f),'fx'),{recursive:true});for(const x of fs.readdirSync(path.join(__dirname,'fx')))fs.copyFileSync(path.join(__dirname,'fx',x),path.join(path.dirname(f),'fx',x)); d=d.replace("const q =","Object.assign(demos,Object.fromEntries(Object.entries(import.meta.glob('./fx/*.tsx')).map(([k,v])=>['../../src/docs/demos/'+k.slice(5),v])))\nconst q =")} return w(f,d,...a)};try{return b(t)}finally{fs.writeFileSync=w}}
module.exports=L
if(require.main===module){const[t,f]=process.argv.slice(2);L.run(t,require(path.resolve(f)))}
