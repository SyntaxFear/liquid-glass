const A=require('./mx-cls-e7-wide.json'),B=require('./mx-cls-main-wide.json');const o={}
for(const key in B)for(const id in B[key]){const x=A[key][id],y=B[key][id];if(!Array.isArray(y)||!Array.isArray(x)||id==='CopyText'||id==='Fab')continue
if([0,1,6].some(i=>Math.abs(x[i]-y[i])>1)){const [c,k]=key.split('|');((o[id]??={})[k]??=[]).push(`${c} ${x[0]}x${x[1]}>${y[0]}x${y[1]}`)}}
for(const id in o)console.log('# '+id+'\n'+Object.entries(o[id]).map(([k,l])=>'   '+k+' | '+l.join(' ; ')).join('\n'))
