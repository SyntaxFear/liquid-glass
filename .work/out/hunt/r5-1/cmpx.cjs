for(const n of ['wide','phone']){const A=require(`./mx-def-e7-${n}.json`),B=require(`./mx-def-main-${n}.json`);const o={}
for(const c in B)for(const id in B[c]){const x=A[c][id],y=B[c][id];if(!Array.isArray(y)||!Array.isArray(x)){if(c==='block|')console.log(n,id,'no el',x,y);continue}
if([0,1,2,3,6].some(i=>Math.abs(x[i]-y[i])>1)||x[7]>1!==y[7]>1)(o[id]??=[]).push(`${c.slice(0,-1)} ${x[0]}x${x[1]}@${x[2]},${x[3]} s${x[6]} -> ${y[0]}x${y[1]}@${y[2]},${y[3]} s${y[6]}`)}
console.log('==',n);for(const k in o)console.log(k,'|',o[k].join(' ; '))}
