// node brief.cjs <old round> <new round> <commit before the old round's repairs' base for docs3> 
const fs=require('fs'),[,,o,n,base]=process.argv;let s=fs.readFileSync(`.work/HUNT${o}.md`,'utf8')
const lists=[...s.matchAll(/^([1-7])\. ([a-z0-9-]+(?:, [a-z0-9-]+)+)$/gm)].map(m=>m[2].split(', ')).slice(0,7)
if(lists.flat().length!==100||new Set(lists.flat()).size!==100)throw lists.flat().length
const out=Array.from({length:7},()=>[]);lists.forEach((l,i)=>l.forEach((x,k)=>{const c=[1,2,3,4,5,6].map(d=>(i+d)%7).sort((a,b)=>out[a].length-out[b].length||((a*5+k*2+ +n)%7)-((b*5+k*2+ +n)%7))[0];out[c].push(x)}))
const cut=(a,b,t)=>{const i=s.indexOf(a),j=b?s.indexOf(b,i):s.length;if(i<0||j<0)throw a;s=s.slice(0,i)+t+s.slice(j)}
module.exports={cut,out,o,n,base,get:()=>s,set:(x)=>{s=x}}
