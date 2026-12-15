const a=require('./sz-main.json'),b=require('./sz-e7.json')
const byC={}
for(const id in a){const A=Object.fromEntries(a[id].map(s=>{const i=s.lastIndexOf(':');return[s.slice(0,i),+s.slice(i+1)]})),B=Object.fromEntries((b[id]??[]).map(s=>{const i=s.lastIndexOf(':');return[s.slice(0,i),+s.slice(i+1)]}));const d=[];for(const k in A)if(Math.abs(A[k]-B[k])>2)d.push(`${k} ${B[k]}->${A[k]}`);if(d.length)console.log(id,d.join(' · '))}
console.log('--- tiny on main');for(const id in a){const t=a[id].filter(s=>+s.slice(s.lastIndexOf(':')+1)<30);if(t.length&&t.length<60)console.log(id,t.join(' · ').slice(0,300))}
