const S='/tmp/claude-0/s/327986534439/scratchpad/demos-',fs=require('fs');let n0=0,off=0
for(const n of ['wide','phone'])for(let a=0;a<3;a++){const f=t=>`${S}${t}-${n}-${a}.json`;if(!fs.existsSync(f('s6'))||!fs.existsSync(f('main')))continue;const A=JSON.parse(fs.readFileSync(f('s6'))),B=JSON.parse(fs.readFileSync(f('main')))
for(const d in B){n0++;const x=A[d],y=B[d],key=e=>e[0].split('.').slice(0,2).join('.');if(!x){console.log(n,d,'missing');continue}
if(x.length===y.length&&x.every((e,i)=>key(e)===key(y[i]))){const bad=x.map((e,i)=>[e,y[i]]).filter(([e,f])=>[1,2,3,4].some(i=>Math.abs(e[i]-f[i])>1));if(bad.length){off++;console.log(n,d,bad.length,JSON.stringify(bad[0][1]),'->',JSON.stringify(bad[0][0].slice(1)))}}else{off++;console.log(n,d,'DOM',y.length,x.length)}}}
console.log(n0,'compared',off,'differ')
