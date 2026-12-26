const { PNG } = require('/home/user/liquid-glass/.work/deps/axe/node_modules/pngjs'),fs=require('fs')
module.exports=async({open})=>{ const p=await open('All',{width:700,height:900,wait:400}); const sets={one:['Input'],two:['Button','Input'],four:['Input','InputGroup','Textarea','PasswordInput'],bar:['SplitButton','CopyButton','Toolbar'],plain:['Heading','Input','Text']}; let k=0
 for(const [n,ids] of Object.entries(sets)){ const at=async(t)=>{await p.mouse.move(690,890);const o={};for(const id of ids){o[id]=await p.locator(`[data-xcell="${id}"]`).screenshot({path:t?`${__dirname}/th-${n}-${id}-${t}.png`:undefined})}return o}
  await p.evaluate(()=>{document.documentElement.dataset.theme='light'}); await p.evaluate(([ids,k])=>window.show({ids,p:{},k}),[ids,++k]); await p.waitForTimeout(2000)
  await p.evaluate(()=>{document.documentElement.dataset.theme='dark'}); await p.waitForTimeout(2500); const a=await at('a'); await p.waitForTimeout(5000); const l=await at(''); await p.evaluate(()=>{window.dispatchEvent(new Event('scroll'));document.dispatchEvent(new Event('scroll'))}); await p.waitForTimeout(1500); const s=await at('')
  await p.evaluate(([ids,k])=>window.show({ids,p:{},k}),[ids,++k]); await p.waitForTimeout(2500); const f=await at('f')
  const diff=(x,y)=>{const A=PNG.sync.read(x),B=PNG.sync.read(y);let n=0,m=0;for(let i=0;i<A.data.length;i+=4){const d=Math.abs(A.data[i]-B.data[i]);if(d>10)n++;m=Math.max(m,d)}return n+'/'+m}
  for(const id of ids)console.log(n,id,'2.5s',diff(a[id],f[id]),'7.5s',diff(l[id],f[id]),'after scroll',diff(s[id],f[id])) } }
