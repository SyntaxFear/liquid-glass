const fs=require('fs');const D=__dirname;const ids=fs.readFileSync(D+'/all.txt','utf8').trim().split('\n').filter(i=>!fs.existsSync(`${D}/ax/${i}.json`))
fs.mkdirSync(D+'/ax',{recursive:true})
module.exports=async({open})=>{const t0=Date.now();let k=0
 const one=async()=>{while(k<ids.length&&Date.now()-t0<68000){const id=ids[k++];try{const p=await open(id,{nogl:true,height:1000});const c=await p.context().newCDPSession(p)
  const nodes=(await c.send('Accessibility.getFullAXTree')).nodes;const by=new Map(nodes.map(n=>[n.nodeId,n]));const out=[]
  const walk=(n,d)=>{if(!n)return;const r=n.role?.value;let dd=d;if(!n.ignored&&r!=='InlineTextBox'&&r!=='none'){out.push([d,r,n.name?.value||'',n.description?.value||'',(n.properties||[]).filter(x=>!/focusable|editable|settable|multiline|root|focused|labelledby|describedby|controls|live|atomic|relevant|owns/.test(x.name)).map(x=>x.name+'='+x.value.value).join(' ')]);dd=d+1}for(const i of n.childIds||[])walk(by.get(i),dd)}
  walk(nodes[0],0);fs.writeFileSync(`${D}/ax/${id}.json`,JSON.stringify(out));await p.context().close()}catch(e){console.log(id,e.message.slice(0,80))}}}
 await Promise.all([one(),one(),one(),one()]);console.log('left',ids.length-k)}
