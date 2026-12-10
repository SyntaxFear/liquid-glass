for(const n of ['wide','phone']){const A=require(`./mx-def-e7-${n}.json`),B=require(`./mx-def-main-${n}.json`);const o={}
for(const c in B)for(const id in B[c]){const y=B[c][id],x=A[c][id];if(!Array.isArray(y))continue;const f=[];if(y[0]<8)f.push('thin '+y[0]);if(y[1]<4)f.push('flat '+y[1]);if(y[7]>1&&!/fit|abs|td/.test(c))f.push('over +'+y[7]+' (e7 '+x[7]+')');if(c.startsWith('rowNarrow')&&y[8]>1)f.push('');if(f.join(''))(o[id]??=[]).push(c.slice(0,-1)+' '+f.join(' '))}
console.log('==',n);for(const k in o)console.log(k,'|',o[k].join(' ; '))}
const B=require('./mx-def-main-wide.json');for(const c of ['rowText','rowNarrow','gridAuto','fit'])console.log(c,Object.entries(B[c+'|']).filter(e=>Array.isArray(e[1])).map(([k,v])=>k+':'+v[0]+'x'+v[1]).join(' '))
