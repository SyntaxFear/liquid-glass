const fs=require('fs'),path=require('path'),T=process.env.TREE||'d4',I=+process.env.I||0,N=+process.env.N||4
const ids=fs.readdirSync('/home/user/liquid-glass/.work/trees/d4/src/docs/demos').filter(f=>f.endsWith('.tsx')).map(f=>f.slice(0,-4)).filter((d,k)=>process.env.IDS?new RegExp(process.env.IDS).test(d):k%N===I)
module.exports=async({open,browser,url})=>{const out={},q=ids.flatMap(d=>[[d,0],[d,1]]),S=path.join(__dirname,'lay-'+T);fs.mkdirSync(S,{recursive:true})
 await Promise.all([0,1,2].map(async()=>{for(let e;e=q.shift();){const [d,ph]=e;try{const p=await open(d,{theme:'dark',nogl:true,reduced:true,...(ph?{phone:true,deviceScaleFactor:1}:{})});
  out[d+(ph?' ph':'')]=await p.evaluate(()=>[...document.querySelectorAll('main *')].filter(e=>!/^(STYLE|SCRIPT|PATH|path|circle|line|CANVAS)$/.test(e.tagName)).map(e=>{const r=e.getBoundingClientRect();return [e.tagName+(e.dataset.slot?'.'+e.dataset.slot:''),r.left,r.top,r.width,r.height].map(x=>typeof x==='number'?Math.round(x*2)/2:x).join(',')}));
  await p.screenshot({path:path.join(S,d+(ph?'-ph':'')+'.png')});await p.context().close()}catch(x){console.log(d,x.message.slice(0,100))}}}))
 fs.writeFileSync(path.join(__dirname,`lay-${T}-${I}.json`),JSON.stringify(out));console.log(T,I,Object.keys(out).length)}
